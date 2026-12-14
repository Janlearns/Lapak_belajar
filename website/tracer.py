"""Mesin visualisasi: menjalankan kode baris demi baris dan merekam isi memori.

Dipakai di dua tempat:
  1. build.py (di laptop) untuk merekam contoh bawaan, supaya bisa dibuka tanpa menunggu.
  2. Pyodide (di browser) untuk kode yang kamu ketik sendiri.
"""
import ast
import builtins
import io
import sys
import traceback
import types

NAMA_FILE = "<kode>"
LEWATI = {"<listcomp>", "<genexpr>", "<dictcomp>", "<setcomp>", "<lambda>"}


class _Batas(BaseException):
    """Dilempar saat jumlah langkah melewati batas."""


def _angka(x):
    s = repr(x)
    if isinstance(x, float) and len(s) > 10:
        s = f"{x:.6g}"
    return s


def _potong(s, n=160):
    return s if len(s) <= n else s[: n - 1] + "…"


class Perekam:
    def __init__(self, kode, maks=600):
        self.kode, self.maks = kode, maks
        self.langkah, self.pool, self._kunci = [], [], {}
        self.hidup, self.idmap = [], {}
        self.out = io.StringIO()
        self.stack = []
        self.baris = {}
        self._petakan(ast.parse(kode))

    def _petakan(self, pohon):
        """Baris mana saja yang termasuk satu pernyataan (untuk pernyataan multi-baris)."""
        for n in ast.walk(pohon):
            if isinstance(n, ast.stmt):
                akhir = n.end_lineno
                badan = getattr(n, "body", None)
                if isinstance(badan, list) and badan:
                    akhir = max(n.lineno, badan[0].lineno - 1)
                for b in range(n.lineno, akhir + 1):
                    lama = self.baris.get(b)
                    if lama is None or (akhir - n.lineno) < (lama[1] - lama[0]):
                        self.baris[b] = (n.lineno, akhir)

    # ---------- mengubah objek Python menjadi data yang bisa digambar ----------
    def nilai(self, x, heap, dalam=0):
        if x is None or isinstance(x, (bool, int, float, complex)):
            return ["p", _angka(x)]
        if isinstance(x, (str, bytes)):
            return ["p", _potong(repr(x), 90)]
        if type(x).__module__ == "numpy" and hasattr(x, "item") and getattr(x, "ndim", 1) == 0:
            return ["p", _angka(x.item())]
        kunci = id(x)
        if kunci not in self.idmap:
            self.idmap[kunci] = len(self.idmap) + 1
            self.hidup.append(x)
        nomor = self.idmap[kunci]
        if nomor not in heap:
            heap[nomor] = None
            heap[nomor] = self.objek(x, heap, dalam + 1)
        return ["r", nomor]

    def objek(self, x, heap, dalam):
        t = type(x).__name__
        if dalam > 7:
            return {"t": "lain", "n": t, "x": "…"}
        if isinstance(x, (list, tuple, set, frozenset)):
            isi = list(x)
            return {"t": "urut", "n": t, "j": len(isi),
                    "i": [self.nilai(v, heap, dalam) for v in isi[:24]]}
        if isinstance(x, dict):
            isi = list(x.items())
            return {"t": "dict", "n": t, "j": len(isi),
                    "i": [[self.nilai(k, heap, dalam), self.nilai(v, heap, dalam)] for k, v in isi[:24]]}
        if isinstance(x, types.FunctionType):
            c = x.__code__
            return {"t": "fungsi", "n": "fungsi", "x": f"{x.__name__}({', '.join(c.co_varnames[:c.co_argcount])})"}
        modul = type(x).__module__ or ""
        if modul.startswith("numpy") and hasattr(x, "shape"):
            return self.larik(x)
        if modul.startswith("pandas"):
            if t == "DataFrame":
                return {"t": "tabel", "n": f"DataFrame {x.shape[0]} baris × {x.shape[1]} kolom",
                        "k": [""] + [str(c) for c in x.columns[:8]] + (["…"] if x.shape[1] > 8 else []),
                        "b": [[str(i)] + [self._sel(v) for v in r[:8]] + (["…"] if x.shape[1] > 8 else [])
                              for i, r in zip(x.index[:6], x.head(6).itertuples(index=False))],
                        "s": x.shape[0] > 6}
            if t == "Series":
                return {"t": "tabel", "n": f"Series ({len(x)} nilai)", "k": ["", str(x.name) if x.name is not None else "nilai"],
                        "b": [[str(i), self._sel(v)] for i, v in list(x.items())[:8]], "s": len(x) > 8}
        if isinstance(x, type):
            return {"t": "fungsi", "n": "class", "x": x.__name__}
        if getattr(type(x), "__module__", "") == "__main__":
            return {"t": "dict", "n": "objek " + t, "j": len(vars(x)),
                    "i": [[["p", k], self.nilai(v, heap, dalam)] for k, v in vars(x).items()]}
        try:
            r = _potong(" ".join(repr(x).split()))
        except Exception:
            r = "…"
        if modul.startswith("sklearn"):
            hasil = []
            for k, v in sorted(vars(x).items()):
                if k.endswith("_") and not k.startswith("_") and (isinstance(v, (int, float)) or hasattr(v, "shape")):
                    if getattr(v, "size", 1) <= 12:
                        hasil.append([["p", k], self.nilai(v, heap, dalam)])
            return {"t": "model", "n": t, "x": r, "i": hasil[:6]}
        return {"t": "lain", "n": t, "x": r}

    def _sel(self, v):
        return _angka(v.item() if hasattr(v, "item") else v).strip("'")

    def larik(self, x):
        judul = f"array {' × '.join(map(str, x.shape))}"
        if x.ndim == 1:
            return {"t": "larik", "n": judul, "b": [[self._sel(v) for v in x[:12]]], "s": x.shape[0] > 12}
        if x.ndim == 2:
            return {"t": "larik", "n": judul, "b": [[self._sel(v) for v in r[:8]] for r in x[:6]],
                    "s": x.shape[0] > 6 or x.shape[1] > 8}
        return {"t": "lain", "n": judul, "x": ""}

    # ---------- merekam ----------
    def _tampil(self, k, v):
        if k.startswith("_") or k == "cek" or isinstance(v, types.ModuleType):
            return False
        if isinstance(v, (type, types.FunctionType, types.BuiltinFunctionType)) or callable(v) and not hasattr(v, "fit") and not hasattr(v, "transform"):
            return getattr(v, "__module__", None) == "__main__"
        return True

    def potret(self, frame, jenis, baris, tambahan=None):
        heap, bingkai = {}, []
        for f in self.stack:
            nama = f.f_code.co_name
            isi = f.f_globals if nama == "<module>" else f.f_locals
            bingkai.append([nama if nama != "<module>" else "global",
                            [[k, self.nilai(v, heap)] for k, v in list(isi.items()) if self._tampil(k, v)]])
        if tambahan is not None and bingkai:
            bingkai[-1][1].append(["nilai kembali", self.nilai(tambahan[0], heap)])
        ringkas = {}
        for nomor, o in heap.items():
            kunci = repr(o)
            if kunci not in self._kunci:
                self._kunci[kunci] = len(self.pool)
                self.pool.append(o)
            ringkas[nomor] = self._kunci[kunci]
        self.langkah.append({"e": jenis, "l": baris, "o": len(self.out.getvalue()), "f": bingkai, "h": ringkas})
        if len(self.langkah) >= self.maks:
            raise _Batas()

    def jejak(self, frame, event, arg):
        c = frame.f_code
        if c.co_filename != NAMA_FILE or c.co_name in LEWATI:
            return None
        if event == "call":
            self.stack.append(frame)
            frame.f_locals  # memastikan argumen sudah terbaca
            return self.jejak
        if event == "line":
            rentang = self.baris.get(frame.f_lineno, (frame.f_lineno,) * 2)
            if self.langkah:
                s = self.langkah[-1]
                if rentang[1] > rentang[0] and s["l"] == list(rentang) and s.get("d") == len(self.stack):
                    return self.jejak
            self.potret(frame, "baris", list(rentang))
            self.langkah[-1]["d"] = len(self.stack)
        elif event == "return":
            if c.co_name != "<module>" and not isinstance(arg, _Batas):
                rentang = self.baris.get(frame.f_lineno, (frame.f_lineno,) * 2)
                self.potret(frame, "kembali", list(rentang), (arg,))
            if c.co_name != "<module>":
                self.stack.pop()
        return self.jejak

    def jalan(self):
        pohon = ast.parse(self.kode)
        # impor dilakukan lebih dulu tanpa direkam, supaya perekaman tetap cepat
        for n in ast.walk(pohon):
            if isinstance(n, (ast.Import, ast.ImportFrom)):
                try:
                    exec(compile(ast.Module([n], []), "<impor>", "exec"), {})
                except Exception:
                    pass
        g = {"__name__": "__main__", "__builtins__": builtins}
        galat, terpotong, lama = None, False, sys.stdout
        modul_lama = sys.modules.get("__main__")
        kompil = compile(self.kode, NAMA_FILE, "exec")
        sys.stdout = self.out
        try:
            sys.settrace(self.jejak)
            exec(kompil, g)
        except _Batas:
            terpotong = True
        except BaseException as e:
            sys.settrace(None)
            galat = pesan_galat(e)
        finally:
            sys.settrace(None)
            sys.stdout = lama
            if modul_lama is not None:
                sys.modules["__main__"] = modul_lama
        if not terpotong and self.stack:
            self.maks += 5
            self.stack = self.stack[:1]
            self.potret(self.stack[0], "galat" if galat else "selesai", [galat["baris"]] * 2 if galat and galat["baris"] else [0, 0])
        return {"langkah": self.langkah, "pool": self.pool, "out": self.out.getvalue(),
                "galat": galat, "terpotong": terpotong}


def pesan_galat(e):
    baris = None
    if isinstance(e, SyntaxError):
        baris = e.lineno
    for f in traceback.extract_tb(e.__traceback__):
        if f.filename == NAMA_FILE:
            baris = f.lineno
    return {"jenis": type(e).__name__, "pesan": e.msg if isinstance(e, SyntaxError) else str(e), "baris": baris}


def ambil_gambar():
    """Semua grafik matplotlib yang terbuka, sebagai PNG base64."""
    if "matplotlib.pyplot" not in sys.modules:
        return []
    import base64
    plt, gambar = sys.modules["matplotlib.pyplot"], []
    for n in plt.get_fignums():
        b = io.BytesIO()
        plt.figure(n).savefig(b, format="png", dpi=110, bbox_inches="tight")
        gambar.append(base64.b64encode(b.getvalue()).decode())
    plt.close("all")
    return gambar


def rekam(kode, maks=600):
    try:
        r = Perekam(kode, maks).jalan()
        r["gambar"] = ambil_gambar()
        return r
    except SyntaxError as e:
        return {"langkah": [], "pool": [], "out": "", "galat": pesan_galat(e), "terpotong": False, "gambar": []}


def jalankan(kode, periksa=None):
    """Menjalankan kode biasa; bila `periksa` diisi, jalankan juga pemeriksa codework."""
    out, hasil, galat, lama = io.StringIO(), [], None, sys.stdout
    g = {"__name__": "__main__", "__builtins__": builtins}
    sys.stdout = out
    try:
        exec(compile(kode, NAMA_FILE, "exec"), g)
    except BaseException as e:
        galat = pesan_galat(e)
    finally:
        sys.stdout = lama
    gambar = ambil_gambar()
    if periksa and not galat:
        def cek(nama, uji):
            try:
                ok, catatan = bool(uji()), ""
            except NameError as e:
                ok, catatan = False, f"Nama {getattr(e, 'name', '')!r} belum ada di kodemu."
            except Exception as e:
                ok, catatan = False, f"{type(e).__name__}: {e}"
            hasil.append({"nama": nama, "ok": ok, "catatan": catatan})
        g["cek"], g["KELUARAN"], g["KODE"] = cek, out.getvalue(), kode
        sys.stdout = io.StringIO()
        try:
            exec(compile(periksa, "<pemeriksa>", "exec"), g)
        except Exception as e:
            hasil.append({"nama": "Pemeriksaan bisa berjalan", "ok": False, "catatan": f"{type(e).__name__}: {e}"})
        finally:
            sys.stdout = lama
    return {"out": out.getvalue(), "galat": galat, "gambar": gambar, "hasil": hasil}

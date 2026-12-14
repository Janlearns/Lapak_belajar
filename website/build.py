"""Membangun data website dari content/*.md.

Pakai:  python build.py          (semua materi)
        python build.py reg rid  (materi tertentu)

Yang dikerjakan:
  - mengubah teks materi menjadi HTML
  - menjalankan setiap contoh kode dan merekam isi memorinya (untuk visualisasi)
  - memastikan solusi tiap codework lolos pemeriksaan, dan kode awalnya belum lolos
Butuh: numpy, pandas, scikit-learn, statsmodels, matplotlib.
"""
import base64
import html
import json
import os
import re
import sys
import warnings
from pathlib import Path

os.environ["MPLBACKEND"] = "AGG"
warnings.filterwarnings("ignore")
import tracer  # noqa: E402

AKAR = Path(__file__).parent
URUTAN = ["git", "ai", "reg", "rid", "cls", "adv", "cv", "uns"]
masalah = []


# ---------- markdown kecil ----------
def sebaris(t):
    simpan = []

    def kode(m):
        simpan.append("<code>" + html.escape(m[1]) + "</code>")
        return f"\x00{len(simpan) - 1}\x00"

    t = re.sub(r"`([^`]+)`", kode, t)
    t = re.sub(r"&(?!\w+;|#)", "&amp;", t)
    t = re.sub(r"<(?!/?(sub|sup|br|b|i)\b)", "&lt;", t)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2" target="_blank" rel="noopener">\1</a>', t)
    t = re.sub(r"\[([^\]]+)\]\((#/[^)]+)\)", r'<a href="\2">\1</a>', t)  # tautan ke halaman lain di situs ini
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", t)
    return re.sub(r"\x00(\d+)\x00", lambda m: simpan[int(m[1])], t)


def blok_rumus(isi):
    """Rumus, lalu (boleh kosong) --arti berisi baris 'simbol :: arti' dan --baca berisi cara membacanya."""
    batas = isi.index("--arti") if "--arti" in isi else len(isi)
    rumus, arti = isi[:batas], isi[batas + 1:]
    h = "<div class='rumus'>" + "<br>".join(sebaris(x) for x in rumus) + "</div>"
    if not arti:
        return h
    b = arti.index("--baca")
    simbol = [x.split(" :: ", 1) for x in arti[:b]]
    for c in set(re.findall(r"[^\w\s=+(),.'\"-]|[\u0370-\u03ff]", "".join(rumus))) - set("".join(k for k, _ in simbol)) - set("−×→^"):
        masalah.append(f"simbol {c} belum dijelaskan di rumus {rumus[0]}")
    h += "<div class='simbol'><b class='cap'>Arti tiap simbol</b><dl>"
    h += "".join(f"<div><dt>{html.escape(k)}</dt><dd>{sebaris(v)}</dd></div>" for k, v in simbol)
    return h + f"</dl><p><b>Cara bacanya:</b> {sebaris(' '.join(arti[b + 1:]))}</p></div>"


def markdown(teks):
    out, baris, i = [], teks.strip("\n").split("\n"), 0
    while i < len(baris):
        b = baris[i]
        if not b.strip():
            i += 1
        elif b.startswith("```"):
            j = i + 1
            while not baris[j].startswith("```"):
                j += 1
            out.append("<pre class='teks'>" + html.escape("\n".join(baris[i + 1:j])) + "</pre>")
            i = j + 1
        elif b.startswith("### "):
            out.append(f"<h3>{sebaris(b[4:])}</h3>")
            i += 1
        elif b.startswith("|"):
            j = i
            while j < len(baris) and baris[j].startswith("|"):
                j += 1
            sel = [[sebaris(c.strip()) for c in r.strip().strip("|").split("|")] for r in baris[i:j]]
            kepala = "".join(f"<th>{c}</th>" for c in sel[0])
            isi = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in sel[2:])
            out.append(f"<div class='gulir'><table><thead><tr>{kepala}</tr></thead><tbody>{isi}</tbody></table></div>")
            i = j
        elif re.match(r"(- |\d+\. )", b):
            tag = "ul" if b.startswith("- ") else "ol"
            butir = []
            while i < len(baris) and (re.match(r"(- |\d+\. )", baris[i]) or baris[i].startswith("  ")):
                if baris[i].startswith("  "):
                    butir[-1] += " " + baris[i].strip()
                else:
                    butir.append(re.sub(r"^(- |\d+\. )", "", baris[i]))
                i += 1
            out.append(f"<{tag}>" + "".join(f"<li>{sebaris(x)}</li>" for x in butir) + f"</{tag}>")
        else:
            j = i
            while j < len(baris) and baris[j].strip() and not re.match(r"(- |\d+\. |\||### |```)", baris[j]):
                j += 1
            out.append("<p>" + sebaris(" ".join(x.strip() for x in baris[i:j])) + "</p>")
            i = j
    return "".join(out)


# ---------- pembaca blok ----------
def sintaks(baris):
    hasil = []
    for b in baris:
        if " :: " in b:
            k, v = b.split(" :: ", 1)
            hasil.append([k.strip().strip("`"), sebaris(v.strip())])
    return hasil


def bagian(isi):
    """Memecah isi blok berdasarkan baris '--nama'."""
    r, nama = {"": []}, ""
    for b in isi:
        m = re.match(r"--(\w+)$", b)
        if m:
            nama = m[1]
            if nama == "petunjuk":
                r.setdefault("petunjuk", []).append([])
            else:
                r[nama] = []
        elif nama == "petunjuk":
            r[nama][-1].append(b)
        else:
            r[nama].append(b)
    return r


def rapi(baris):
    return "\n".join(baris).strip("\n")


def blok_contoh(arg, isi, modul):
    ident, judul = [x.strip() for x in arg.split("|")]
    p = bagian(isi)
    kode = rapi(p["kode"])
    rekam = tracer.rekam(kode, 400)
    if rekam["galat"] and "galat" not in p:
        masalah.append(f"{modul}/{ident}: {rekam['galat']}")
    if rekam["terpotong"]:
        masalah.append(f"{modul}/{ident}: langkah terlalu banyak")
    gambar = []
    for n, g in enumerate(rekam.pop("gambar")):
        nama = f"plots/{modul}-{ident}-{n}.png"
        (AKAR / nama).write_bytes(base64.b64decode(g))
        gambar.append(nama)
    for s in rekam["langkah"]:
        s.pop("d", None)
    for k, _ in sintaks(p.get("sintaks", [])):
        if k not in kode:
            masalah.append(f"{modul}/{ident}: potongan sintaks tidak ada di kode: {k}")
    print(f"   contoh {ident:22} {len(rekam['langkah']):4} langkah")
    return {"id": ident, "judul": judul, "pengantar": markdown(rapi(p[""])), "kode": kode,
            "sintaks": sintaks(p.get("sintaks", [])), "simpulan": markdown(rapi(p.get("simpulan", []))),
            "rekam": rekam, "gambar": gambar}


def blok_git(arg, isi, modul):
    ident, judul = [x.strip() for x in arg.split("|")]
    awal, langkah, intro = [], [], []
    for b in isi:
        if b.startswith("! "):
            awal.append(b[2:])
        elif b.startswith("$ "):
            langkah.append({"c": b[2:], "t": []})
        elif langkah:
            langkah[-1]["t"].append(b)
        else:
            intro.append(b)
    for s in langkah:
        s["s"] = sintaks(s["t"])
        s["t"] = markdown("\n".join(b for b in s["t"] if " :: " not in b))
    return {"id": ident, "judul": judul, "pengantar": markdown(rapi(intro)), "awal": awal, "langkah": langkah}


def blok_latihan(arg, isi, modul):
    ident, judul, tingkat = [x.strip() for x in arg.split("|")]
    p = bagian(isi)
    d = {"id": ident, "judul": judul, "tingkat": tingkat, "soal": markdown(rapi(p[""])),
         "petunjuk": [markdown(rapi(x)) for x in p.get("petunjuk", [])], "bahas": markdown(rapi(p.get("bahas", [])))}
    if "awal" in p or modul == "git" and "mulai" not in p:
        d.update(jenis="git", awal=[x for x in p.get("awal", []) if x.strip()], solusi=[x for x in p["solusi"] if x.strip()],
                 cek=[[y.strip() for y in x.split(" :: ", 1)] for x in p["cek"] if x.strip()])
        return d
    d.update(jenis="py", mulai=rapi(p["mulai"]), solusi=rapi(p["solusi"]), cek=rapi(p["cek"]))
    r = tracer.jalankan(d["solusi"], d["cek"])
    if r["galat"] or not r["hasil"] or not all(x["ok"] for x in r["hasil"]):
        masalah.append(f"{modul}/{ident}: solusi gagal: {r['galat']} {[x for x in r['hasil'] if not x['ok']]}")
    r = tracer.jalankan(d["mulai"], d["cek"])
    if not r["galat"] and all(x["ok"] for x in r["hasil"]):
        masalah.append(f"{modul}/{ident}: kode awal sudah lolos")
    print(f"   latihan {ident}")
    return d


def blok_kuis(isi):
    soal = []
    for b in isi:
        if b.startswith("? "):
            soal.append({"t": sebaris(b[2:]), "p": [], "b": 0, "j": ""})
        elif b.startswith(("- ", "+ ")):
            if b[0] == "+":
                soal[-1]["b"] = len(soal[-1]["p"])
            soal[-1]["p"].append(sebaris(b[2:]))
        elif b.startswith("> "):
            soal[-1]["j"] = sebaris(b[2:])
    for s in soal:
        assert len(s["p"]) >= 2 and s["j"], s
    return soal


def baca(modul):
    baris = (AKAR / "content" / f"{modul}.md").read_text("utf-8").split("\n")
    d = {"id": modul, "bab": [], "latihan": [], "kuis": [], "contoh": {}, "git": {}}
    bab, buf, i = None, [], 0
    pagar = False  # sedang di dalam blok kode berpagar: jangan baca "# " sebagai judul

    def kuras():
        if bab is not None and "\n".join(buf).strip():
            bab["isi"].append({"h": markdown("\n".join(buf))})
        buf.clear()

    while i < len(baris):
        b = baris[i]
        if b.startswith("```"):
            pagar = not pagar
        if pagar:
            buf.append(b)
            i += 1
            continue
        if b.startswith(":::"):
            jenis, _, arg = b[3:].strip().partition(" ")
            j = i + 1
            while baris[j].strip() != ":::":
                j += 1
            isi = baris[i + 1:j]
            kuras()
            if jenis == "contoh":
                c = blok_contoh(arg, isi, modul)
                d["contoh"][c["id"]] = c
                bab["isi"].append({"c": c["id"]})
            elif jenis == "git":
                c = blok_git(arg, isi, modul)
                d["git"][c["id"]] = c
                bab["isi"].append({"g": c["id"]})
            elif jenis == "latihan":
                d["latihan"].append(blok_latihan(arg, isi, modul))
            elif jenis == "kuis":
                d["kuis"] += blok_kuis(isi)
            elif jenis == "widget":
                bab["isi"].append({"w": arg.strip()})
            elif jenis == "rumus":
                bab["isi"].append({"h": blok_rumus([x for x in isi if x.strip()])})
            elif jenis == "diskusi":
                bab["isi"].append({"h": f"<details class='diskusi'><summary>{sebaris(arg.strip())}</summary>{markdown(rapi(isi))}</details>"})
            elif jenis in ("gampang", "catatan", "penting", "koreksi", "analogi"):
                nama = {"gampang": "Gampangnya", "catatan": "Catatan", "penting": "Penting", "koreksi": "Catatan untuk slide", "analogi": "Analogi"}[jenis]
                bab["isi"].append({"h": f"<div class='kotak {jenis}'><b class='cap'>{nama}</b>{markdown(rapi(isi))}</div>"})
            else:
                raise SystemExit(f"blok tidak dikenal: {jenis}")
            i = j + 1
            continue
        if b.startswith("# "):
            d["judul"] = b[2:]
        elif b.startswith("## "):
            kuras()
            bab = {"judul": b[3:], "isi": []}
            d["bab"].append(bab)
        elif bab is None and ": " in b:
            k, v = b.split(": ", 1)
            d[k] = v
        else:
            buf.append(b)
        i += 1
    kuras()
    return d


def utama():
    pilih = sys.argv[1:] or URUTAN
    (AKAR / "js/data").mkdir(parents=True, exist_ok=True)
    (AKAR / "plots").mkdir(exist_ok=True)
    (AKAR / "js/data/tracer.js").write_text(
        "window.TRACER=" + json.dumps((AKAR / "tracer.py").read_text("utf-8")) + ";\n", "utf-8")
    for m in pilih:
        print(m)
        d = baca(m)
        teks = json.dumps(d, ensure_ascii=False, separators=(",", ":"))
        (AKAR / "js/data" / f"{m}.js").write_text(f"(window.MATERI=window.MATERI||{{}}).{m}={teks};\n", "utf-8")
        print(f"   {len(d['bab'])} bab, {len(d['latihan'])} codework, {len(d['kuis'])} kuis, {len(teks) // 1024} KB")
    if masalah:
        print("\nADA MASALAH:")
        for x in masalah:
            print(" -", x)
        raise SystemExit(1)
    print("\nSemua contoh jalan dan semua solusi lolos.")


if __name__ == "__main__":
    utama()

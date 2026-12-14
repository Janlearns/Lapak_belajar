/* Menjalankan Python di browser lewat Pyodide, di dalam worker supaya halaman tidak macet
   dan perulangan tanpa akhir bisa dihentikan. */
const Python = (() => {
  const VERSI = 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/';
  const isiWorker = `
    importScripts('${VERSI}pyodide.js');
    const lapor = t => postMessage({ lapor: t });
    const siap = (async () => {
      lapor('Mengunduh Python (sekitar 12 MB, hanya pertama kali)…');
      const py = await loadPyodide({ indexURL: '${VERSI}' });
      py.FS.writeFile('tracer.py', TRACER);
      py.runPython("import os, sys, warnings; os.environ['MPLBACKEND']='AGG'; sys.path.insert(0, '.'); warnings.filterwarnings('ignore'); import tracer, json");
      return py;
    })();
    siap.catch(() => {});
    onmessage = async ({ data }) => {
      try {
        const py = await siap;
        const galatPaket = [];
        await py.loadPackagesFromImports(data.kode + '\\n' + (data.periksa || ''), {
          messageCallback: t => { if (/^Loading/.test(t)) lapor('Memuat library: ' + t.replace('Loading ', '')); },
          errorCallback: t => galatPaket.push(t),
        });
        if (galatPaket.length) throw new Error('Library gagal diunduh: ' + galatPaket[0]);
        lapor('Menjalankan…');
        py.globals.set('_kode', data.kode); py.globals.set('_periksa', data.periksa || '');
        const teks = py.runPython(data.mode === 'rekam' ? 'json.dumps(tracer.rekam(_kode, 1000))' : 'json.dumps(tracer.jalankan(_kode, _periksa or None))');
        postMessage({ id: data.id, hasil: JSON.parse(teks) });
      } catch (e) { postMessage({ id: data.id, gagal: String(e && e.message || e) }); }
    };`;
  let worker = null, nomor = 0, tunggu = new Map(), pendengar = () => {};

  function nyala() {
    if (worker) return;
    const url = URL.createObjectURL(new Blob([`const TRACER=${JSON.stringify(window.TRACER)};\n${isiWorker}`], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = ({ data }) => {
      if (data.lapor) return pendengar(data.lapor);
      const t = tunggu.get(data.id); if (!t) return;
      tunggu.delete(data.id);
      if (data.gagal) { mati(); t.no(new Error(data.gagal)); } else t.ya(data.hasil);
    };
    worker.onerror = () => mati(new Error('jaringan'));
  }
  function mati(sebab) {
    if (worker) worker.terminate();
    worker = null;
    if (sebab) { tunggu.forEach(t => t.no(sebab)); tunggu.clear(); }
  }
  function kirim(mode, kode, periksa, lapor) {
    nyala(); pendengar = lapor || (() => {});
    return new Promise((ya, no) => { const id = ++nomor; tunggu.set(id, { ya, no }); worker.postMessage({ id, mode, kode, periksa }); });
  }
  return {
    jalankan: (kode, periksa, lapor) => kirim('jalan', kode, periksa, lapor),
    rekam: (kode, lapor) => kirim('rekam', kode, null, lapor),
    hentikan: () => mati(new Error('dihentikan')),
  };
})();

const ARTI_GALAT = {
  NameError: 'Ada nama yang belum dibuat. Periksa ejaannya, atau apakah baris yang membuatnya sudah dijalankan lebih dulu.',
  SyntaxError: 'Python tidak bisa membaca baris ini. Biasanya karena kurung, tanda kutip, atau titik dua yang kurang.',
  IndentationError: 'Spasi di awal baris tidak sesuai. Isi blok (setelah titik dua) harus menjorok 4 spasi.',
  TypeError: 'Tipe datanya tidak cocok untuk operasi ini, misalnya menjumlahkan angka dengan teks atau None.',
  ValueError: 'Tipenya benar, tetapi nilainya tidak bisa dipakai. Periksa bentuk data (shape) dan isinya.',
  KeyError: 'Kunci atau nama kolom itu tidak ada. Periksa ejaannya, termasuk huruf besar dan kecil.',
  IndexError: 'Posisi yang diminta di luar isi list. Ingat, posisi dimulai dari 0.',
  AttributeError: 'Objek ini tidak punya atribut atau fungsi dengan nama itu. Periksa ejaan dan tipe objeknya.',
  ZeroDivisionError: 'Ada pembagian dengan nol.',
  ModuleNotFoundError: 'Library itu tidak tersedia di sini. Yang bisa dipakai antara lain numpy, pandas, scikit-learn, statsmodels, dan matplotlib.',
  NotFittedError: 'Modelnya belum dilatih. Panggil .fit(...) sebelum .predict(...).',
};
function kotakGalat(g) {
  return el('div.galat', null,
    el('b', null, g.jenis + (g.baris ? ` di baris ${g.baris}` : '')), el('pre', null, g.pesan),
    ARTI_GALAT[g.jenis] && el('p', null, ARTI_GALAT[g.jenis]));
}
function kotakGagal(e) {
  const t = e.message === 'dihentikan' ? 'Dihentikan. Tekan tombolnya lagi untuk menjalankan ulang.'
    : /jaringan|fetch|import|NetworkError|diunduh/i.test(e.message) ? 'Python belum bisa diunduh. Fitur menjalankan kode butuh internet. Periksa koneksi lalu coba lagi. Materi dan visualisasi contoh tetap bisa dibuka tanpa internet.'
      : 'Kode tidak bisa dijalankan: ' + e.message;
  return el('div.galat', null, el('p', null, t));
}

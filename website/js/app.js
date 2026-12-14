/* Navigasi dan halaman. Alamat: #/<materi>/<bagian>/<nomor>, misalnya #/reg/materi/2 */
const URUTAN = ['git', 'ai', 'reg', 'rid', 'cls', 'adv', 'cv', 'uns'];
const M = window.MATERI, utama = document.getElementById('utama');
const TAB = [['materi', 'Materi'], ['kode', 'Kode'], ['codework', 'Codework'], ['kuis', 'Kuis']];
const ke = (...a) => '#/' + a.join('/');
const kepala = (kecil, judul) => el('header.kepala', null, el('p', null, kecil), el('h1', null, judul));

/* ---------- contoh kode: baca, pahami sintaks, lalu langkahi ---------- */
function Contoh(m, c) {
  const daftar = barisKode(c.kode), baris = c.kode.split('\n'), tempat = el('div');
  const sorot = k => [...daftar.children].forEach((x, i) => x.classList.toggle('sorot', !!k && baris[i].includes(k)));
  const tabel = el('dl.sintaks', null, c.sintaks.flatMap(([k, v]) => {
    const masuk = () => sorot(k), keluar = () => sorot(null);
    return [el('dt', { tabindex: 0, onmouseenter: masuk, onmouseleave: keluar, onfocus: masuk, onblur: keluar }, el('code', null, k)), el('dd', { onmouseenter: masuk, onmouseleave: keluar, html: v })];
  }));
  const baca = el('div.belah.baca', null,
    el('div', null, daftar, el('b.label', null, 'Keluaran'), el('pre.keluar', null, c.rekam.out || ' '), c.gambar.map(g => el('img.grafik', { src: g, alt: 'Grafik hasil kode', loading: 'lazy' }))),
    el('div', null, el('h4', null, 'Bedah sintaks'), tabel));
  const t1 = el('button.utama', { type: 'button', onclick: () => ubah() }, 'Jalankan langkah demi langkah');
  let visual = false;
  const ubah = () => { visual = !visual; t1.textContent = visual ? 'Kembali ke penjelasan sintaks' : 'Jalankan langkah demi langkah'; t1.classList.toggle('utama', !visual); tempat.replaceChildren(visual ? Visual(c.kode, c.rekam, c.sintaks, c.gambar) : baca); };
  tempat.append(baca);
  return el('section.contoh', { id: 'contoh-' + c.id }, el('h3', null, c.judul), el('div', { html: c.pengantar }),
    el('div.tombol', null, t1, el('button', { type: 'button', onclick: () => { Simpan.taruh('playground', c.kode); location.hash = '#/playground'; } }, 'Ubah di Playground')),
    tempat, c.simpulan && el('div.simpulan', { html: c.simpulan }));
}
const ContohGit = d => el('section.contoh', { id: 'contoh-' + d.id }, el('h3', null, d.judul), el('div', { html: d.pengantar }), SkenarioGit(d));

/* ---------- halaman materi ---------- */
function halamanMateri(m, i) {
  const d = M[m], b = d.bab[i], kunci = `bab/${m}/${i}`;
  const selesai = el('button', { type: 'button', onclick: () => { Simpan.taruh(kunci, Simpan.ambil(kunci) ? null : 1); tandai(); sisi(); } });
  const tandai = () => { const s = Simpan.ambil(kunci); selesai.textContent = s ? '✓ Sudah selesai' : 'Tandai selesai'; selesai.classList.toggle('sudah', !!s); };
  tandai();
  const art = el('article', null, i === 0 && el('div.pembuka', { html: sampul(m) }), kepala(`${d.pendek}, bab ${i + 1} dari ${d.bab.length}`, b.judul),
    b.isi.map(x => x.h ? el('div.teks', { html: x.h }) : x.c ? Contoh(m, d.contoh[x.c]) : x.g ? ContohGit(d.git[x.g]) : Widget[x.w]()),
    el('footer.kaki', null, selesai, el('div', null,
      i > 0 && el('a.tbl', { href: ke(m, 'materi', i - 1) }, '← ' + d.bab[i - 1].judul),
      i < d.bab.length - 1 ? el('a.tbl.utama', { href: ke(m, 'materi', i + 1), onclick: () => { Simpan.taruh(kunci, 1); } }, d.bab[i + 1].judul + ' →')
        : el('a.tbl.utama', { href: ke(m, 'codework'), onclick: () => { Simpan.taruh(kunci, 1); } }, 'Kerjakan codework →'))));
  const istilah = tandaiIstilah(art, m).sort((a, b) => a.nama.localeCompare(b.nama));
  if (istilah.length) art.querySelector('.kaki').before(el('section.istilah2', null, el('h3', null, 'Kata aneh di bab ini'), el('p', null, 'Lupa artinya? Klik saja katanya.'), el('div', null, istilah.map(k => tautIstilah(k, k.nama, 'keping')))));
  return art;
}

/* ---------- semua contoh kode di satu materi ---------- */
function halamanKode(m, i) {
  const d = M[m], semua = [...Object.values(d.git).map(x => [x.judul, () => ContohGit(x)]), ...Object.values(d.contoh).map(x => [x.judul, () => Contoh(m, x)])];
  i = Math.min(i, semua.length - 1);
  const art = el('article', null, kepala(m === 'git' ? 'Pilih satu cerita, lalu jalankan perintahnya satu per satu' : 'Pilih satu contoh, baca artinya, lalu jalankan pelan-pelan', 'Semua contoh kode'),
    el('div.pilih', null, semua.map(([j], n) => el('a' + (n === i ? '.aktif' : ''), { href: ke(m, 'kode', n) }, j))), semua[i][1]());
  tandaiIstilah(art, m);
  return art;
}

/* ---------- codework ---------- */
function daftarCek(hasil, netral) {
  return el('ul.cek', null, hasil.map(h => el('li' + (h.ok ? '.ok' : netral ? '.nanti' : ''), null, el('b', { 'aria-label': h.ok ? 'Lolos' : 'Belum' }, h.ok ? '✓' : netral ? '○' : '✗'), el('span', null, h.nama), h.catatan && el('small', null, h.catatan))));
}
function halamanCodework(m, i) {
  const d = M[m], l = d.latihan[i], kunci = `latihan/${m}/${l.id}`, hasil = el('div', { 'aria-live': 'polite' });
  const lolos = () => { if (Simpan.ambil(kunci)) return; Simpan.taruh(kunci, 1); sisi(); pilih(); };
  const nav = el('div.pilih');
  const pilih = () => nav.replaceChildren(...d.latihan.map((x, n) => el('a' + (n === i ? '.aktif' : ''), { href: ke(m, 'codework', n) }, (Simpan.ambil(`latihan/${m}/${x.id}`) ? '✓ ' : '') + x.judul)));
  pilih();
  const sukses = () => el('div.sukses', null, el('b', null, 'Semua pemeriksaan lolos.'), i < d.latihan.length - 1 ? el('a.tbl.utama', { href: ke(m, 'codework', i + 1) }, 'Soal berikutnya →') : el('a.tbl.utama', { href: ke(m, 'kuis') }, 'Lanjut ke kuis →'));
  const bantuan = el('div.bantuan', null, l.petunjuk.map((p, n) => el('details', null, el('summary', null, `Petunjuk ${n + 1}`), el('div', { html: p }))));
  const soal = el('header.soal', null, kepala(`Soal ${i + 1} dari ${d.latihan.length}, ${l.tingkat.toLowerCase()}`, l.judul), el('div.teks', { html: l.soal }));
  tandaiIstilah(soal, m);

  if (l.jenis === 'git') {
    const periksa = sim => {
      const h = l.cek.map(([nama, uji]) => { let ok = false; try { ok = !!new Function('g', 's', `return (${uji})`)(sim, sim.s); } catch { ok = false; } return { nama, ok }; });
      hasil.replaceChildren(daftarCek(h, true)); if (h.every(x => x.ok)) { hasil.append(sukses()); lolos(); }
    };
    const t = TerminalGit(l.awal, periksa);
    bantuan.append(el('details', null, el('summary', null, 'Lihat solusi'), el('ol.kode.sh', null, l.solusi.map(x => el('li', { html: warnaiSh(x) })))));
    return el('article', null, nav, soal, el('div.belah.soalgit', null, el('div', null, el('b.label', null, 'Pemeriksaan (otomatis)'), hasil), el('div', null, bantuan)), el('div.tombol', null, el('button', { type: 'button', onclick: t.ulang }, 'Ulang dari awal')), t.el);
  }

  const ed = buatEditor(Simpan.ambil('kode/' + kunci, l.mulai), { berubah: v => Simpan.taruh('kode/' + kunci, v === l.mulai ? null : v), jalankan: () => cek() });
  const tempatVisual = el('div');
  const { tombol, jalankan } = pelari(ed, hasil, tempatVisual);
  const bCek = el('button.utama', { type: 'button', onclick: () => cek() }, 'Periksa jawaban');
  const cek = () => jalankan(bCek, l.cek, r => {
    hasil.replaceChildren(...[r.hasil.length ? daftarCek(r.hasil) : null, r.hasil.length && r.hasil.every(x => x.ok) ? sukses() : null, ...keluaran(r)].filter(Boolean));
    if (r.hasil.length && r.hasil.every(x => x.ok)) lolos();
  });
  bantuan.append(el('details', null, el('summary', null, 'Lihat solusi'), el('p', null, 'Coba sendiri dulu. Kalau sudah dibuka, tutup lagi dan tulis ulang tanpa melihat.'), barisKode(l.solusi)));
  return el('article', null, nav, soal, el('div.belah', null,
    el('div', null, el('div.tombol', null, bCek, tombol, el('button', { type: 'button', onclick: () => { if (confirm('Kembalikan kode ke kondisi awal? Tulisanmu di soal ini akan hilang.')) ed.nilai = l.mulai; } }, 'Reset')), ed.el),
    el('div', null, hasil, bantuan)), tempatVisual);
}

/* Tombol Jalankan + Visualisasikan, dipakai codework dan playground */
function keluaran(r) {
  return [r.galat && kotakGalat(r.galat), r.out && el('b.label', null, 'Keluaran'), r.out && el('pre.keluar', null, r.out), ...(r.gambar || []).map(g => el('img.grafik', { src: 'data:image/png;base64,' + g, alt: 'Grafik hasil kode' })),
    !r.galat && !r.out && !(r.gambar || []).length && el('p.hampa', null, 'Kode berjalan tanpa keluaran. Pakai print(...) untuk menampilkan sesuatu.')];
}
function pelari(ed, hasil, tempatVisual) {
  let sibuk = false;
  async function kerja(b, janji, selesai) {
    if (sibuk) return; sibuk = true;
    const status = el('p', null, 'Menyiapkan…'); let detik = 0;
    const waktu = setInterval(() => { detik++; hitung.textContent = detik > 2 ? ` ${detik} detik` : ''; }, 1000), hitung = el('span');
    hasil.replaceChildren(el('div.proses', null, status, hitung, el('button', { type: 'button', onclick: () => Python.hentikan() }, 'Hentikan')));
    try { const r = await janji(t => { status.textContent = t; }); selesai(r); } catch (e) { hasil.replaceChildren(kotakGagal(e)); } finally { clearInterval(waktu); sibuk = false; }
  }
  const bJalan = el('button', { type: 'button', onclick: () => jalankan(bJalan, null, r => hasil.replaceChildren(...keluaran(r).filter(Boolean))) }, 'Jalankan');
  const jalankan = (b, periksa, selesai) => { tempatVisual.replaceChildren(); return kerja(b, l => Python.jalankan(ed.nilai, periksa, l), selesai); };
  const bVisual = el('button', { type: 'button', onclick: () => {
    const kode = ed.nilai;
    kerja(bVisual, l => Python.rekam(kode, l), r => {
      hasil.replaceChildren(...(r.galat ? [kotakGalat(r.galat)] : [el('p.hampa', null, 'Visualisasi ada di bawah.')]));
      if (r.langkah.length) { tempatVisual.replaceChildren(el('section.contoh', null, el('h3', null, 'Langkah demi langkah'), Visual(kode, r, [], r.gambar.map(g => 'data:image/png;base64,' + g)))); tempatVisual.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    });
  } }, 'Visualisasikan');
  return { tombol: [bJalan, bVisual], jalankan, bJalan };
}

/* ---------- kuis ---------- */
function halamanKuis(m) {
  const d = M[m], kunci = 'kuis/' + m, jawab = {}, skor = el('p.skor', { 'aria-live': 'polite' });
  const hitung = () => { const n = Object.keys(jawab).length, b = Object.values(jawab).filter(Boolean).length; skor.textContent = n ? `${b} benar dari ${n} yang dijawab, total ${d.kuis.length} soal` : Simpan.ambil(kunci) != null ? `Skor terbaikmu: ${Simpan.ambil(kunci)} dari ${d.kuis.length}` : `${d.kuis.length} soal. Jawaban langsung diperiksa.`; if (n === d.kuis.length && b > (Simpan.ambil(kunci) ?? -1)) { Simpan.taruh(kunci, b); sisi(); } };
  hitung();
  return el('article', null, kepala(d.pendek, 'Kuis'), skor, d.kuis.map((s, i) => {
    const jelas = el('p.alasan', { hidden: true }), fs = el('fieldset', null, el('legend', { html: `${i + 1}. ${s.t}` }), s.p.map((p, j) => el('button', { type: 'button', html: p, onclick: e => {
      if (i in jawab) return; jawab[i] = j === s.b;
      [...fs.querySelectorAll('button')].forEach((b, n) => { b.setAttribute('aria-disabled', 'true'); if (n === s.b) b.classList.add('benar'); });
      if (j !== s.b) e.currentTarget.classList.add('salah');
      jelas.hidden = false; jelas.innerHTML = `<b>${j === s.b ? 'Benar.' : 'Belum tepat.'}</b> ${s.j}`; hitung();
    } })), jelas); return fs;
  }), el('div.tombol', null, el('button', { type: 'button', onclick: () => rute() }, 'Ulangi kuis')));
}

const AWAL_PLAYGROUND = `# Tulis kode Python apa saja di sini
angka = [4, 8, 15]
total = 0

for x in angka:
    # Tambahkan satu per satu
    total += x

rata = total / len(angka)
print("Rata-rata:", rata)
`;
function halamanPlayground() {
  const hasil = el('div', { 'aria-live': 'polite' }, el('p.hampa', null, 'Keluaran muncul di sini. Saat pertama kali dipakai, Python diunduh dulu.')), tempat = el('div');
  const ed = buatEditor(Simpan.ambil('playground', AWAL_PLAYGROUND), { berubah: v => Simpan.taruh('playground', v), jalankan: () => p.bJalan.click() });
  const p = pelari(ed, hasil, tempat);
  p.tombol[1].classList.add('utama');
  return el('article', null, kepala('Tempat bebas mencoba kode. Salah pun tidak apa-apa.', 'Playground'), el('p', null, 'numpy, pandas, scikit-learn, statsmodels, dan matplotlib bisa dipakai. Tekan Ctrl+Enter untuk menjalankan.'),
    el('div.belah', null, el('div', null, el('div.tombol', null, p.tombol, el('button', { type: 'button', onclick: () => { if (confirm('Ganti isi editor dengan contoh awal?')) ed.nilai = AWAL_PLAYGROUND; } }, 'Reset')), ed.el), el('div', null, hasil)), tempat);
}

/* ---------- navigasi ---------- */
const persen = m => { const d = M[m], n = d.bab.filter((_, i) => Simpan.ambil(`bab/${m}/${i}`)).length + d.latihan.filter(l => Simpan.ambil(`latihan/${m}/${l.id}`)).length; return Math.round(n / (d.bab.length + d.latihan.length) * 100); };
let aktif = {};
function sisi() {
  document.getElementById('daftar').replaceChildren(...URUTAN.map((m, n) => {
    const buka = aktif.m === m, p = persen(m);
    return el('div' + (buka ? '.buka' : ''), null,
      el('a.modul', { href: ke(m, 'materi', 0), 'aria-current': buka ? 'true' : null }, el('span', null, `${n + 1}. ${M[m].pendek}`), el('small', null, p ? p + '%' : '')),
      buka && el('ol', null, M[m].bab.map((b, i) => el('li', null, el('a', { href: ke(m, 'materi', i), 'aria-current': aktif.t === 'materi' && aktif.i === i ? 'page' : null }, (Simpan.ambil(`bab/${m}/${i}`) ? '✓ ' : '') + b.judul)))));
  }), el('a.modul.main', { href: '#/kamus', 'aria-current': aktif.m === 'kamus' ? 'page' : null }, 'Kamus'), el('a.modul.main', { href: '#/playground', 'aria-current': aktif.m === 'playground' ? 'page' : null }, 'Playground Python'));
}
function tutupSisi() { document.body.classList.remove('sisi-buka'); document.getElementById('buka').setAttribute('aria-expanded', 'false'); }
const LAIN = { beranda: ['Belajar Data Science', halamanBeranda], kamus: ['Kamus', halamanKamus], playground: ['Playground', halamanPlayground] };
function rute() {
  let [, m, t, i] = location.hash.split('/');
  if (!M[m] && !LAIN[m]) m = 'beranda';
  if (LAIN[m]) aktif = { m };
  else {
    if (!TAB.some(x => x[0] === t)) t = 'materi';
    const n = t === 'codework' ? M[m].latihan.length : t === 'materi' ? M[m].bab.length : 99;
    aktif = { m, t, i: Math.max(0, Math.min(n - 1, parseInt(i) || 0)) };
  }
  const d = M[aktif.m], tab = document.getElementById('tab');
  sisi();
  document.getElementById('judul').textContent = d ? d.judul : '';
  document.body.classList.toggle('beranda', aktif.m === 'beranda');
  document.documentElement.style.setProperty('--aksen', WARNA[aktif.m === 'playground' ? 'reg' : aktif.m === 'kamus' ? 'cls' : aktif.m] || WARNA.git);
  if (jendela.matches(':popover-open')) jendela.hidePopover();
  tab.replaceChildren(...(d ? TAB.map(([k, n]) => el('a', { href: ke(aktif.m, k, 0), 'aria-current': k === aktif.t ? 'page' : null }, n)) : []));
  document.title = (d ? (aktif.t === 'materi' ? d.bab[aktif.i].judul : TAB.find(x => x[0] === aktif.t)[1] + ' ' + d.pendek) : LAIN[aktif.m][0]) + (aktif.m === 'beranda' ? '' : ' | Belajar Data Science');
  utama.replaceChildren(!d ? LAIN[aktif.m][1](t) : { materi: halamanMateri, kode: halamanKode, codework: halamanCodework, kuis: halamanKuis }[aktif.t](aktif.m, aktif.i));
  scrollTo(0, 0); tutupSisi();
  const kini = document.querySelector('#daftar [aria-current=page]'); if (kini) kini.scrollIntoView({ block: 'nearest' });
}
document.getElementById('buka').onclick = () => { const b = document.body.classList.toggle('sisi-buka'); document.getElementById('buka').setAttribute('aria-expanded', b); };
document.getElementById('tirai').onclick = tutupSisi;
document.querySelector('.lompat').onclick = e => { e.preventDefault(); utama.focus(); };
document.getElementById('hari').textContent = `Hari ${new Date().toLocaleDateString('id-ID', { weekday: 'long' })}, belajar yuk!`;
document.getElementById('tema').onclick = () => { const g = document.documentElement.classList.toggle('gelap'); Simpan.taruh('gelap', g ? 1 : null); };
addEventListener('hashchange', rute);
rute();

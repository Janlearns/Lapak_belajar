/* Visualisasi langkah demi langkah untuk Python: kode di kiri, isi memori di kanan. */

/* Komentar yang menjelaskan baris a..b: komentar tepat di atasnya dan komentar di dalamnya */
function penjelasanBaris(baris, a, b) {
  const o = [];
  for (let i = a - 2; i >= 0 && /^\s*#/.test(baris[i]); i--) o.unshift(baris[i].trim().replace(/^#\s*/, ''));
  for (let i = a - 1; i < b; i++) {
    const m = baris[i].match(/^\s*#\s*(.*)$/) || baris[i].match(/\s#\s+([^"']*)$/);
    if (m) o.push(m[1]);
  }
  return o.join(' ');
}

/* Bilah tombol yang dipakai visualisasi Python dan Git */
function bilahLangkah(jumlah, ganti, satuan) {
  let kini = 0, waktu = null;
  const geser = el('input', { type: 'range', min: 0, max: jumlah, value: 0, 'aria-label': 'Posisi langkah', oninput: () => ke(+geser.value) });
  const info = el('span.info', { 'aria-live': 'polite' });
  const tombol = (teks, judul, aksi, kelas) => el('button' + (kelas || ''), { type: 'button', onclick: aksi, title: judul, 'aria-label': judul }, teks);
  const awal = tombol('⏮', 'Ke awal', () => ke(0)), mundur = tombol('Mundur', 'Langkah sebelumnya (panah kiri)', () => ke(kini - 1));
  const maju = tombol('Berikutnya', 'Langkah berikutnya (panah kanan)', () => ke(kini + 1), '.utama'), akhir = tombol('⏭', 'Ke akhir', () => ke(jumlah));
  const putar = tombol('Putar', 'Putar otomatis', () => (waktu ? stop() : mulai()));
  const stop = () => { clearInterval(waktu); waktu = null; putar.textContent = 'Putar'; };
  const mulai = () => {
    if (kini >= jumlah) ke(0);
    putar.textContent = 'Jeda';
    waktu = setInterval(() => { if (!putar.isConnected || kini >= jumlah) stop(); else ke(kini + 1, true); }, 1300);
  };
  function ke(n, otomatis) {
    if (!otomatis && waktu) stop();
    kini = Math.max(0, Math.min(jumlah, n));
    geser.value = kini;
    info.textContent = `${satuan} ${kini} dari ${jumlah}`;
    awal.disabled = mundur.disabled = kini === 0; maju.disabled = akhir.disabled = kini === jumlah;
    ganti(kini);
  }
  const e = el('div.bilah', null, el('div.tombol', null, awal, mundur, maju, akhir, putar), geser, info);
  return { el: e, ke, tombolPanah(kotak) {
    kotak.addEventListener('keydown', ev => {
      if (/INPUT|TEXTAREA/.test(ev.target.tagName)) return;
      if (ev.key === 'ArrowRight') { ke(kini + 1); ev.preventDefault(); }
      if (ev.key === 'ArrowLeft') { ke(kini - 1); ev.preventDefault(); }
    });
  } };
}

/* rekam = hasil tracer.py, sintaks = [[potongan, penjelasan], ...], gambar = daftar alamat gambar */
function Visual(kode, rekam, sintaks = [], gambar = []) {
  const L = rekam.langkah, P = rekam.pool, baris = kode.split('\n');
  const daftar = barisKode(kode), li = [...daftar.children];
  const jelas = el('div.jelas', { 'aria-live': 'polite' });
  const keluar = el('pre.keluar'), bingkai = el('div.bingkai'), objek = el('div.objek');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'panah'); svg.setAttribute('aria-hidden', 'true');
  const papan = el('div.papan', null, bingkai, objek, svg), tempatGambar = el('div.gambar');
  const lihat = n => L[n];

  const ringkas = (v, s) => {
    if (v[0] === 'p') return v[1];
    const o = P[s.h[v[1]]];
    if (o.t === 'urut') { const [a, b] = o.n === 'tuple' ? '()' : /set/.test(o.n) ? '{}' : '[]'; return o.j > 8 ? `${o.n} berisi ${o.j} nilai` : a + o.i.map(x => ringkas(x, s)).join(', ') + b; }
    if (o.t === 'dict') return o.j > 6 ? `${o.n} berisi ${o.j} pasangan` : '{' + o.i.map(([k, x]) => ringkas(k, s) + ': ' + ringkas(x, s)).join(', ') + '}';
    return o.t === 'fungsi' ? o.x : o.n;
  };
  const sidik = (v, s, d = 0) => {
    if (v[0] === 'p' || d > 5) return v[1];
    const o = P[s.h[v[1]]];
    const anak = o.t === 'urut' ? o.i : o.t === 'dict' || o.t === 'model' ? o.i.flat() : [];
    return v[1] + '#' + s.h[v[1]] + '(' + anak.map(x => sidik(x, s, d + 1)).join() + ')';
  };
  /* apa yang berubah antara dua langkah, dalam kalimat */
  function perubahan(a, b) {
    const o = [], ubah = new Set();
    if (b.f.length > a.f.length) {
      const [nama, isi] = b.f[b.f.length - 1];
      o.push(`Masuk ke fungsi <code>${esc(nama)}</code>` + (isi.length ? ' dengan ' + isi.map(([k, v]) => `<code>${esc(k)} = ${esc(ringkas(v, b))}</code>`).join(', ') : '') + '.');
    }
    b.f.forEach(([nama, isi], i) => {
      const lama = a.f[i] && a.f[i][0] === nama ? new Map(a.f[i][1]) : new Map();
      isi.forEach(([k, v]) => {
        const l = lama.get(k);
        if (l && sidik(l, a) === sidik(v, b)) return;
        ubah.add(i + '/' + k);
        if (b.f.length > a.f.length && i === b.f.length - 1) return;
        const nilai = `<code>${esc(ringkas(v, b))}</code>`;
        o.push(k === 'nilai kembali' ? `Fungsi <code>${esc(nama)}</code> mengembalikan ${nilai}.`
          : l && ringkas(l, a) !== ringkas(v, b) ? `<code>${esc(k)}</code> berubah dari <code>${esc(ringkas(l, a))}</code> menjadi ${nilai}.`
            : l ? `Isi <code>${esc(k)}</code> diperbarui.` : `<code>${esc(k)}</code> dibuat, nilainya ${nilai}.`);
      });
    });
    if (b.f.length < a.f.length) o.unshift(`Keluar dari fungsi <code>${esc(a.f[a.f.length - 1][0])}</code>.`);
    if (b.o > a.o) o.push(`Tercetak: <code>${esc(rekam.out.slice(a.o, b.o).trim().split('\n')[0])}</code>` + (rekam.out.slice(a.o, b.o).trim().includes('\n') ? ' dan seterusnya.' : ''));
    return { o, ubah };
  }

  const nilaiEl = (v) => v[0] === 'p' ? el('span.nilai' + (/^['"]/.test(v[1]) ? '.teks' : ''), null, v[1]) : el('span.titik', { 'data-ke': v[1], title: 'menunjuk ke objek di sebelahnya' });
  const tabel = (kepala, b, sisa) => el('table', null, kepala && el('tr', null, kepala.map(k => el('th', null, k))),
    b.map(r => el('tr', null, r.map((x, i) => el(kepala && i === 0 ? 'th' : 'td', null, x)))), sisa && el('tr', null, el('td', { colspan: 20 }, '…')));
  function objekEl(id, o) {
    let isi;
    if (o.t === 'urut') isi = o.i.length ? el('table', null, el('tr.urut', null, o.i.map((_, i) => el('th', null, /set/.test(o.n) ? '' : i)), o.j > o.i.length && el('th')),
      el('tr', null, o.i.map(v => el('td', null, nilaiEl(v))), o.j > o.i.length && el('td', null, '…'))) : el('i', null, 'kosong');
    else if (o.t === 'dict' || o.t === 'model') isi = el('div', null, o.t === 'model' && el('code.resep', null, o.x),
      o.i.length ? el('table', null, o.i.map(([k, v]) => el('tr', null, el('th', null, nilaiEl(k)), el('td', null, nilaiEl(v))))) : o.t === 'dict' && el('i', null, 'kosong'));
    else if (o.t === 'tabel') isi = tabel(o.k, o.b, o.s);
    else if (o.t === 'larik') isi = tabel(null, o.b, o.s);
    else isi = el('code', null, o.x);
    return el('div.obj', { 'data-id': id }, el('small', null, o.n), isi);
  }

  function gambarPanah() {
    const k = papan.getBoundingClientRect();
    if (!k.width) return;
    svg.setAttribute('width', papan.scrollWidth); svg.setAttribute('height', papan.scrollHeight);
    const geserX = papan.scrollLeft;
    svg.innerHTML = '<defs><marker id="mata" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="context-stroke"/></marker></defs>'
      + [...papan.querySelectorAll('.titik')].map(t => {
        const tuju = objek.querySelector(`[data-id="${t.dataset.ke}"]`); if (!tuju) return '';
        const a = t.getBoundingClientRect(), b = tuju.getBoundingClientRect();
        const x1 = a.left + a.width / 2 - k.left + geserX, y1 = a.top + a.height / 2 - k.top, x2 = b.left - k.left + geserX - 1, y2 = b.top - k.top + 26;
        const d = Math.max(24, Math.abs(x2 - x1) / 2);
        return `<path d="M${x1} ${y1}C${x1 + d} ${y1} ${x2 - d} ${y2} ${x2} ${y2}" class="${t.closest('.ubah') ? 'baru' : ''}" marker-end="url(#mata)"/>`;
      }).join('');
  }

  function tampil(n) {
    const s = lihat(n), lalu = n ? lihat(n - 1) : null;
    li.forEach((x, i) => {
      const di = r => r && r.l[0] && i + 1 >= r.l[0] && i + 1 <= r.l[1];
      x.className = (di(s) && s.e !== 'selesai' ? (s.e === 'galat' ? 'rusak ' : 'kini ') : '') + (di(lalu) ? 'lalu' : '');
    });
    const fokus = daftar.querySelector('.kini,.rusak,.lalu');
    if (fokus) { const a = fokus.offsetTop - daftar.offsetTop; if (a < daftar.scrollTop + 22 || a > daftar.scrollTop + daftar.clientHeight - 66) daftar.scrollTop = a - daftar.clientHeight / 2; }

    const { o, ubah } = lalu ? perubahan(lalu, s) : { o: [], ubah: new Set() };
    const [a, b] = s.l, teksBaris = a ? baris.slice(a - 1, b).join('\n') : '';
    const kom = a ? penjelasanBaris(baris, a, b) : '', cocok = sintaks.filter(([k]) => teksBaris.includes(k));
    jelas.replaceChildren(...[
      o.length ? el('div.efek', null, el('b', null, 'Yang baru terjadi'), el('ul', null, o.map(x => el('li', { html: x })))) : null,
      s.e === 'selesai' ? el('div.lanjut', null, el('b', null, 'Program selesai'), el('p', null, 'Semua baris sudah dijalankan.'))
        : s.e === 'galat' ? kotakGalat(rekam.galat)
          : s.e === 'kembali' ? el('div.lanjut', null, el('b', null, 'Fungsi akan ditutup'), el('p', null, 'Nilainya dikirim ke baris yang memanggil, lalu variabel di dalam fungsi ini dihapus.'))
            : el('div.lanjut', null, el('b', null, a === b ? `Berikutnya: baris ${a}` : `Berikutnya: baris ${a} sampai ${b}`), kom && el('p', null, kom),
              cocok.length ? el('dl', null, cocok.flatMap(([k, v]) => [el('dt', null, el('code', null, k)), el('dd', { html: v })])) : null),
    ].filter(Boolean));

    const cetak = rekam.out.slice(0, s.o); keluar.textContent = cetak || ''; keluar.classList.toggle('kosong', !cetak); keluar.scrollTop = keluar.scrollHeight;
    bingkai.replaceChildren(...s.f.map(([nama, isi], i) => el('div.frame' + (i === s.f.length - 1 ? '.aktif' : ''), null, el('b', null, i ? `Fungsi ${nama}` : 'Variabel global'),
      isi.length ? el('table', null, isi.map(([k, v]) => el('tr' + (ubah.has(i + '/' + k) ? '.ubah' : ''), null, el('th', null, k), el('td', null, nilaiEl(v))))) : el('i', null, 'belum ada variabel'))));
    // objek disusun per kedalaman: yang ditunjuk variabel di kolom pertama, isinya di kolom berikutnya
    const dalam = new Map(); let antre = s.f.flatMap(([, isi]) => isi.map(x => x[1])).filter(v => v[0] === 'r').map(v => v[1]);
    for (let d = 0; antre.length; d++) {
      const lanjut = [];
      antre.forEach(id => {
        if (dalam.has(id)) return; dalam.set(id, d);
        const ob = P[s.h[id]]; (ob.t === 'urut' ? ob.i : ob.t === 'dict' || ob.t === 'model' ? ob.i.flat() : []).forEach(v => { if (v[0] === 'r') lanjut.push(v[1]); });
      });
      antre = lanjut;
    }
    const kolom = []; dalam.forEach((d, id) => { (kolom[d] = kolom[d] || []).push(objekEl(id, P[s.h[id]])); });
    objek.replaceChildren(...kolom.map(k => el('div.kolom', null, k)));
    tempatGambar.replaceChildren(...(n === L.length - 1 ? gambar.map(g => el('img', { src: g, alt: 'Grafik hasil kode' })) : []));
    gambarPanah();
  }

  if (!L.length) return el('div.visual', null, rekam.galat && kotakGalat(rekam.galat));
  const bilah = bilahLangkah(L.length - 1, tampil, 'Langkah');
  const e = el('div.visual', null, bilah.el,
    rekam.terpotong && el('p.peringatan', null, `Kode ini punya sangat banyak langkah. Yang direkam hanya ${L.length} langkah pertama.`),
    el('div.belah', null,
      el('div', null, daftar, el('p.kunci', null, el('span.lalu', null, 'baru dijalankan'), el('span.kini', null, 'berikutnya')), jelas),
      el('div', null, el('b.label', null, 'Keluaran program'), keluar, el('b.label', null, 'Isi memori'), papan, tempatGambar)));
  bilah.tombolPanah(e);
  new ResizeObserver(gambarPanah).observe(papan);
  bilah.ke(0);
  return e;
}

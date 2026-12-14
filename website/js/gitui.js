/* Tampilan simulator Git: empat area, terminal, dan skenario langkah demi langkah. */

/* Menggambar riwayat commit dari atas (terbaru) ke bawah, dengan satu lajur per cabang */
function grafCommit(sim, ujung, label, lama) {
  const C = sim.s.commits, ada = new Set();
  ujung.forEach(h => sim.leluhur(h).forEach(x => ada.add(x)));
  const urut = [...ada].sort((a, b) => C[b].t - C[a].t);
  if (!urut.length) return el('p.hampa', null, 'Belum ada commit');
  const T = 46, X = 16, lajur = [], pos = {};
  let lebar = 1;
  urut.forEach((h, i) => {
    let j = lajur.indexOf(h); if (j < 0) { j = lajur.indexOf(null); if (j < 0) j = lajur.length; }
    for (let k = 0; k < lajur.length; k++) if (lajur[k] === h) lajur[k] = null;
    pos[h] = [j, i];
    const p = C[h].parents; lajur[j] = p[0] && !lajur.includes(p[0]) ? p[0] : null;
    if (p[1] && !lajur.includes(p[1])) { const k = lajur.indexOf(null); if (k < 0) lajur.push(p[1]); else lajur[k] = p[1]; }
    lebar = Math.max(lebar, lajur.length);
  });
  const xy = h => [12 + pos[h][0] * X, 18 + pos[h][1] * T];
  const garis = urut.flatMap(h => C[h].parents.filter(p => pos[p]).map(p => {
    const [x1, y1] = xy(h), [x2, y2] = xy(p);
    return `<path d="${x1 === x2 ? `M${x1} ${y1}V${y2}` : x2 < x1 ? `M${x1} ${y1}V${y2 - T + 8}C${x1} ${y2 - 12} ${x2} ${y2 - 22} ${x2} ${y2}` : `M${x1} ${y1}C${x1} ${y1 + 26} ${x2} ${y1 + 18} ${x2} ${y1 + T - 8}V${y2}`}"/>`;
  }));
  const titik = urut.map(h => { const [x, y] = xy(h); return `<circle cx="${x}" cy="${y}" r="6" class="l${pos[h][0] % 3}${lama && !lama.has(h) ? ' baru' : ''}"/>`; });
  const g = el('div.graf', { style: `--lajur:${lebar * X + 12}px` });
  g.innerHTML = `<svg width="${lebar * X + 12}" height="${urut.length * T}" aria-hidden="true">${garis.join('')}${titik.join('')}</svg>`;
  g.append(el('ol', null, urut.map(h => el('li' + (lama && !lama.has(h) ? '.baru' : ''), { title: `${h} oleh ${C[h].penulis}` },
    el('div', null, el('code', null, h), (label[h] || []).map(([t, k]) => el('span.cap-' + k, null, t))), el('span.pesan', null, C[h].pesan)))));
  return g;
}

/* Empat kolom keadaan. `lama` = keadaan sebelumnya, untuk menandai yang baru */
function panelGit(sim, lama, buka) {
  const s = sim.s, r = sim.status(), label = {}, labelR = {};
  const tambah = (o, h, t, k) => { if (h) (o[h] = o[h] || []).push([t, k]); };
  if (sim.ujung()) tambah(label, sim.ujung(), 'HEAD', 'kepala');
  Object.entries(s.branches).forEach(([b, h]) => tambah(label, h, b, b === s.head && !s.lepas ? 'aktif' : 'cabang'));
  Object.entries(s.lacak).forEach(([b, h]) => tambah(label, h, b, 'lacak'));
  const status = {};
  r.baru.forEach(f => { status[f] = ['belum dilacak', 'merah']; }); r.ubah.forEach(([f, j]) => { status[f] = [j === 'deleted' ? 'dihapus' : 'diubah', 'merah']; });
  r.konflik.forEach(f => { status[f] = ['conflict', 'bentrok']; }); r.abai.forEach(f => { status[f] = ['diabaikan', 'abu']; });
  const berkas = (f, st) => {
    const isi = [el('code', null, f), st && el('span.st.' + st[1], null, st[0])];
    const baru = lama && lama.s.files[f] !== s.files[f];
    return el('li' + (baru ? '.baru' : ''), null, buka ? el('button', { type: 'button', onclick: () => buka(f), title: 'Buka dan edit' }, isi) : el('div', { title: s.files[f] || '' }, isi));
  };
  const commitLama = lama && new Set(Object.keys(lama.s.commits));
  const dulu = (url) => { if (!lama || !lama.s.server[url]) return new Set(); const d = new Set(); Object.values(lama.s.server[url].branches).forEach(h => lama.leluhur(h).forEach(x => d.add(x))); return d; };
  const lokal = new Set(); if (lama) [...Object.values(lama.s.branches), ...Object.values(lama.s.lacak)].forEach(h => lama.leluhur(h).forEach(x => lokal.add(x)));
  const jauh = Object.keys(s.server);
  const daftarHapus = r.ubah.filter(x => x[1] === 'deleted').map(x => x[0]);
  const kolom = (kelas, judul, sub, ...isi) => el('section.' + kelas, null, el('h4', null, judul), el('p', null, sub), ...isi);
  const NAMA = { 'new file': 'baru', modified: 'diubah', deleted: 'dihapus' };
  const tajuk = url => { const n = Object.entries(s.remotes).find(([, u]) => u === url); return url.replace('https://github.com/', '').replace('.git', '') + (n ? ` (${n[0]})` : ''); };
  return el('div.panelgit', null,
    kolom('wd', 'Working directory', 'File yang kamu edit',
      Object.keys(s.files).length + daftarHapus.length ? el('ul', null, Object.keys(s.files).sort().map(f => berkas(f, status[f])), daftarHapus.map(f => berkas(f, status[f]))) : el('p.hampa', null, 'Folder kosong'),
      buka && el('button.kecil', { type: 'button', onclick: () => buka(null) }, 'File baru')),
    kolom('sa', 'Staging area', 'Siap masuk commit',
      r.staged.length ? el('ul', null, r.staged.map(([f, j]) => el('li' + (lama && lama.s.index[f] !== s.index[f] ? '.baru' : ''), null, el('div', { title: s.index[f] || '' }, el('code', null, f), el('span.st.hijau', null, NAMA[j]))))) : el('p.hampa', null, 'Kosong')),
    kolom('lr', 'Local repository', s.ada ? `Kamu di ${s.lepas ? 'commit ' + s.lepas : 'branch ' + s.head}` : 'Belum ada, jalankan git init',
      s.ada ? grafCommit(sim, [sim.ujung(), ...Object.values(s.branches), ...Object.values(s.lacak)].filter(Boolean), label, lama && (lokal.size || commitLama) ? lokal : null) : null),
    kolom('gh', 'GitHub (remote)', jauh.length ? 'Yang dilihat tim' : 'Belum terhubung',
      jauh.map(url => {
        const b = s.server[url].branches, lb = {}; Object.entries(b).forEach(([n, h]) => tambah(lb, h, n, n === 'main' ? 'aktif' : 'cabang'));
        return el('div', null, el('code.alamat', null, tajuk(url)), grafCommit(sim, Object.values(b), lb, lama ? dulu(url) : null));
      }),
      s.pr.map(p => el('p.pr', null, el('span.st.' + (p.buka ? 'hijau' : 'ungu'), null, p.buka ? 'PR terbuka' : 'PR di-merge'), ` #${p.no} ${p.judul}`))));
}

const barisTerminal = (c, r) => el('div', null, el('div.cmd', { html: '<b>$</b> ' + warnaiSh(c) }), r.out && el('pre' + (r.ok ? '' : '.gagal'), null, r.out));

/* Skenario: perintah yang bisa dilangkahi maju dan mundur */
function SkenarioGit(d) {
  const kotak = el('ol.kode.sh', { tabindex: 0, 'aria-label': 'Daftar perintah' }, d.langkah.map(x => el('li', { html: warnaiSh(x.c) })));
  const jelas = el('div.jelas', { 'aria-live': 'polite' }), term = el('div.terminal'), tempat = el('div');
  const bilah = bilahLangkah(d.langkah.length, n => {
    const sim = GitSim.dari(d.awal); let sebelum = null; const log = [];
    for (let i = 0; i < n; i++) { if (i === n - 1) { sebelum = new GitSim(); sebelum.s = JSON.parse(JSON.stringify(sim.s)); } log.push([d.langkah[i].c, sim.jalan(d.langkah[i].c)]); }
    [...kotak.children].forEach((x, i) => { x.className = i === n - 1 ? 'lalu' : i === n ? 'kini' : ''; });
    const x = d.langkah[n - 1];
    jelas.replaceChildren(x ? el('div.lanjut', null, el('b', null, 'Baru dijalankan: '), el('code', null, x.c), el('div', { html: x.t }),
      x.s.length ? el('dl', null, x.s.flatMap(([k, v]) => [el('dt', null, el('code', null, k)), el('dd', { html: v })])) : null)
      : el('div.lanjut', null, el('b', null, 'Keadaan awal'), el('p', null, 'Tekan Berikutnya untuk menjalankan perintah pertama.')));
    term.replaceChildren(...log.map(([c, r]) => barisTerminal(c, r))); term.scrollTop = term.scrollHeight;
    tempat.replaceChildren(panelGit(sim, sebelum));
  }, 'Perintah');
  const e = el('div.visual.git', null, bilah.el, el('div.belah', null, el('div', null, kotak, jelas), el('div', null, el('b.label', null, 'Terminal'), term)), tempat);
  bilah.tombolPanah(e); bilah.ke(0);
  return e;
}

/* Terminal bebas. `setelah(sim)` dipanggil tiap perintah, dipakai codework untuk memeriksa */
function TerminalGit(awal, setelah) {
  let sim, sebelum = null, riwayat = [], posisi = 0;
  const layar = el('div'), tempat = el('div'), penyunting = el('div');
  const input = el('input', { type: 'text', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Perintah terminal', placeholder: 'ketik perintah, misalnya git status' });
  const term = el('div.terminal.hidup', { onclick: () => { if (!getSelection().toString()) input.focus({ preventScroll: true }); } }, layar, el('form', { onsubmit: e => { e.preventDefault(); jalan(input.value); input.value = ''; } }, el('b', null, '$'), input));
  const klon = () => { const g = new GitSim(); g.s = JSON.parse(JSON.stringify(sim.s)); return g; };
  function segar() { tempat.replaceChildren(panelGit(sim, sebelum, buka)); setelah && setelah(sim); }
  function jalan(c) {
    c = c.trim(); if (!c) return;
    riwayat.push(c); posisi = riwayat.length;
    if (c === 'clear') { layar.replaceChildren(); return; }
    sebelum = klon();
    layar.append(barisTerminal(c, sim.jalan(c))); term.scrollTop = term.scrollHeight; segar();
  }
  function buka(f) {
    const nama = el('input', { type: 'text', value: f || '', placeholder: 'nama-file.py', 'aria-label': 'Nama file', readonly: !!f });
    const isi = el('textarea', { rows: 6, spellcheck: 'false', 'aria-label': 'Isi file' }); isi.value = f ? sim.s.files[f] || '' : '';
    penyunting.replaceChildren(el('form.sunting', { onsubmit: e => {
      e.preventDefault(); if (!nama.value.trim()) return nama.focus();
      sebelum = klon(); sim.s.files[nama.value.trim()] = isi.value; penyunting.replaceChildren(); segar();
    } }, nama, isi, el('div.tombol', null, el('button.utama', { type: 'submit' }, 'Simpan file'), el('button', { type: 'button', onclick: () => penyunting.replaceChildren() }, 'Tutup'))));
    (f ? isi : nama).focus();
  }
  function ulang() { sim = GitSim.dari(awal); sebelum = null; layar.replaceChildren(el('pre', null, 'Ketik "help" untuk daftar perintah.')); penyunting.replaceChildren(); segar(); }
  input.onkeydown = e => {
    if (e.key === 'ArrowUp' && posisi > 0) { input.value = riwayat[--posisi]; e.preventDefault(); }
    if (e.key === 'ArrowDown') { posisi = Math.min(riwayat.length, posisi + 1); input.value = riwayat[posisi] || ''; }
  };
  ulang();
  return { el: el('div.visual.git', null, term, penyunting, tempat), ulang, jalan };
}

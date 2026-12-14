/* Pembantu umum: membuat elemen, menyimpan progres, pewarnaan kode, dan editor. */
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* el('div.kelas', {onclick}, anak...) */
function el(tanda, atribut, ...anak) {
  const [tag, ...kelas] = tanda.split('.');
  const e = document.createElement(tag || 'div');
  if (kelas.length) e.className = kelas.join(' ');
  for (const [k, v] of Object.entries(atribut || {})) {
    if (v == null || v === false) continue;
    if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...anak.flat().filter(x => x != null && x !== false));
  return e;
}

/* ---------- progres di browser ini ---------- */
const Simpan = {
  kunci: 'belajar-ds',
  data: {},
  muat() { try { this.data = JSON.parse(localStorage.getItem(this.kunci)) || {}; } catch { this.data = {}; } },
  ambil(k, bawaan) { return k in this.data ? this.data[k] : bawaan; },
  taruh(k, v) {
    if (v === null) delete this.data[k]; else this.data[k] = v;
    try { localStorage.setItem(this.kunci, JSON.stringify(this.data)); } catch { /* mode privat: progres hanya bertahan selama halaman terbuka */ }
  },
};
Simpan.muat();

/* ---------- pewarnaan ---------- */
const POLA_PY = /(#[^\n]*)|((?:\b[rbf]{1,2})?(?:"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|\b(False|None|True|and|as|break|class|continue|def|del|elif|else|except|finally|for|from|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g;
function warnaiPy(kode) {
  let o = '', akhir = 0;
  kode.replace(POLA_PY, (m, kom, str, kunci, angka, fungsi, i) => {
    o += esc(kode.slice(akhir, i)) + `<i class="${kom ? 'k' : str ? 's' : kunci ? 'w' : angka ? 'n' : 'f'}">${esc(m)}</i>`;
    akhir = i + m.length;
  });
  return o + esc(kode.slice(akhir));
}
function warnaiSh(b) {
  return esc(b).replace(/^(\s*)(git|gh|echo|cat|ls|rm|teman|cd)\b( [a-z]+)?/, '$1<i class="w">$2$3</i>')
    .replace(/(&quot;.*?&quot;)/g, '<i class="s">$1</i>').replace(/( #.*)$/, '<i class="k">$1</i>').replace(/( --?[a-zA-Z][\w-]*)/g, '<i class="n">$1</i>');
}

/* Kode per baris; dipakai untuk menampilkan contoh */
function barisKode(kode) {
  const html = warnaiPy(kode).split('\n');
  return el('ol.kode', { tabindex: 0, 'aria-label': 'Kode' }, html.map((h, i) => el('li', { 'data-l': i + 1, html: h || ' ' })));
}

/* Editor sederhana: textarea transparan di atas kode berwarna */
function buatEditor(isi, { berubah, jalankan, label } = {}) {
  const pre = el('pre', { 'aria-hidden': 'true' }), nomor = el('div.nomor', { 'aria-hidden': 'true' });
  const ta = el('textarea', { spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', wrap: 'off', 'aria-label': label || 'Editor kode Python' });
  const kotak = el('div.editor', null, nomor, el('div.lapis', null, pre, ta));
  const gambar = () => {
    const n = ta.value.split('\n').length;
    pre.innerHTML = warnaiPy(ta.value) + '\n';
    nomor.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
    ta.style.height = pre.style.minHeight = Math.max(n, 6) * 22 + 24 + 'px';
  };
  const sisip = t => { ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); };
  ta.value = isi;
  ta.oninput = () => { gambar(); berubah && berubah(ta.value); };
  ta.onscroll = () => { pre.style.transform = `translateX(${-ta.scrollLeft}px)`; };
  let lepas = false; // Esc lalu Tab: pindah fokus keluar editor
  ta.onkeydown = e => {
    if (e.key === 'Escape') { lepas = true; return; }
    if (e.key === 'Tab' && !lepas) {
      e.preventDefault();
      const a = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1, b = ta.selectionEnd;
      if (!e.shiftKey && ta.selectionStart === b) return sisip('    ');
      const teks = ta.value.slice(a, b), baru = e.shiftKey ? teks.replace(/^ {1,4}/gm, '') : teks.replace(/^/gm, '    ');
      ta.setRangeText(baru, a, b, 'select'); ta.dispatchEvent(new Event('input'));
    } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); jalankan && jalankan(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const b = ta.value.slice(ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1, ta.selectionStart);
      sisip('\n' + b.match(/^ */)[0] + (/:\s*(#.*)?$/.test(b) ? '    ' : ''));
    }
    lepas = false;
  };
  gambar();
  return { el: kotak, get nilai() { return ta.value; }, set nilai(v) { ta.value = v; ta.dispatchEvent(new Event('input')); }, fokus: () => ta.focus() };
}

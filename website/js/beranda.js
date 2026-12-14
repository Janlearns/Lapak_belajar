/* Halaman depan: gambar garis, kata besar yang berganti, dan kartu tiap materi. */
const WARNA = { git: '#ff9a3d', ai: '#74dce6', reg: '#f7dc3f', rid: '#ffa9e7', cls: '#52d6a6', adv: '#bda9ff', cv: '#ff8a7a', uns: '#93c6ff', kamus: '#efeae1', playground: '#191919' };

/* Semua gambar sampul berukuran 360 x 240 */
const GAMBAR = {
  git: '<path class="g" d="M20 160H340M110 160C145 160 137 80 172 80H230C270 80 270 160 310 160"/><circle class="h" cx="50" cy="160" r="17"/><circle class="p" cx="110" cy="160" r="17"/><circle class="p" cx="172" cy="80" r="17"/><circle class="p" cx="228" cy="80" r="17"/><circle class="h" cx="300" cy="160" r="22"/>',
  ai: '<path class="g" d="M180 62V34"/><circle class="m" cx="180" cy="28" r="11"/><rect class="p" x="90" y="62" width="180" height="130" rx="26"/><rect class="h" x="70" y="104" width="20" height="44"/><rect class="h" x="270" y="104" width="20" height="44"/><g class="mata"><circle class="h" cx="143" cy="115" r="13"/><circle class="h" cx="217" cy="115" r="13"/></g><path class="g" d="M142 153Q180 180 218 153"/><path class="g" d="M180 192V240"/>',
  reg: '<path class="g" d="M50 24V206H330"/><path class="t" d="M66 186L316 48"/><circle class="h" cx="92" cy="152" r="10"/><circle class="h" cx="128" cy="172" r="10"/><circle class="h" cx="160" cy="112" r="10"/><circle class="h" cx="206" cy="128" r="10"/><circle class="h" cx="240" cy="66" r="10"/><circle class="h" cx="290" cy="84" r="10"/>',
  rid: '<path class="g" d="M36 206H324"/><rect class="h" x="54" y="46" width="38" height="160"/><rect class="p" x="110" y="96" width="38" height="110"/><rect class="m" x="166" y="138" width="38" height="68"/><rect class="p" x="222" y="180" width="38" height="26"/><path class="g pts" d="M278 206V120H316V206"/><path class="g" d="M129 30V72M117 60L129 74L141 60M185 72V114M173 102L185 116L197 102"/>',
  cls: '<path class="t" d="M206 14L146 226"/><circle class="h" cx="62" cy="70" r="17"/><circle class="h" cx="122" cy="52" r="17"/><circle class="h" cx="84" cy="128" r="17"/><circle class="h" cx="50" cy="186" r="17"/><circle class="h" cx="120" cy="176" r="17"/><rect class="p" x="232" y="36" width="33" height="33"/><rect class="p" x="290" y="72" width="33" height="33"/><rect class="p" x="222" y="106" width="33" height="33"/><rect class="p" x="284" y="150" width="33" height="33"/><rect class="p" x="206" y="178" width="33" height="33"/>',
  adv: '<path class="g" d="M14 214H346M76 214V130M180 214V110M288 214V136"/><circle class="h" cx="76" cy="100" r="46"/><path class="p" d="M180 22L238 138H122Z"/><circle class="m" cx="288" cy="108" r="42"/><path class="g" d="M76 214V120M76 146L96 126"/>',
  cv: '<g transform="translate(176 126)"><path class="p" d="M0 0L0 -96A96 96 0 0 1 91.3 -29.7Z" transform="translate(22 -24)"/><path class="h" d="M0 0L91.3 -29.7A96 96 0 0 1 56.4 77.7Z"/><path class="h" d="M0 0L56.4 77.7A96 96 0 0 1 -56.4 77.7Z"/><path class="h" d="M0 0L-56.4 77.7A96 96 0 0 1 -91.3 -29.7Z"/><path class="h" d="M0 0L-91.3 -29.7A96 96 0 0 1 0 -96Z"/><path class="potong" d="M0 0L91.3 -29.7M0 0L56.4 77.7M0 0L-56.4 77.7M0 0L-91.3 -29.7M0 0L0 -96"/></g><circle class="m" cx="226" cy="62" r="8"/><circle class="m" cx="250" cy="82" r="6"/>',
  uns: '<path class="g" d="M112 118C60 92 58 182 118 168"/><path class="p" d="M236 108C268 104 264 70 300 62L312 78C284 92 288 140 240 156Z"/><path class="h" d="M108 96H244C256 130 250 176 222 194H130C102 176 96 130 108 96Z"/><path class="p" d="M124 94C130 66 222 66 228 94Z"/><circle class="m" cx="176" cy="60" r="10"/><path class="g pts" d="M60 220H320"/>',
  kamus: '<path class="p" d="M180 62C146 40 92 40 48 54V200C92 186 146 186 180 208C214 186 268 186 312 200V54C268 40 214 40 180 62Z"/><path class="g" d="M180 62V208M72 88Q116 78 156 92M72 116Q116 106 156 120M72 144Q116 134 156 148"/><text x="246" y="158" text-anchor="middle" class="tanya-besar">?</text>',
  playground: '<text x="34" y="86" class="mono">&gt;&gt;&gt; kue = 3</text><text x="34" y="122" class="mono">&gt;&gt;&gt; kue + 2</text><text x="36" y="158" class="mono kuning">5</text><text x="34" y="194" class="mono">&gt;&gt;&gt; </text><rect class="kursor" x="84" y="176" width="13" height="24"/>',
};
const sampul = m => `<svg viewBox="0 0 360 240" aria-hidden="true">${GAMBAR[m]}</svg>`;

/* Anak yang mengajari robot. Isi papan tulis mengikuti kata besar di bawahnya. */
const ADEGAN = `<svg viewBox="0 0 760 400" role="img" aria-label="Gambar garis: seorang anak menunjuk papan tulis, dan sebuah robot memperhatikan">
  <path class="tanah" d="M54 383Q120 377 214 383M268 385Q380 378 500 385M548 383Q640 377 722 383"/>
  <path class="tinta" d="M306 300L284 382M462 300L484 382"/>
  <foreignObject x="260" y="52" width="248" height="252"><div xmlns="http://www.w3.org/1999/xhtml" class="papan-tulis"></div></foreignObject>
  <g class="anak">
    <path class="isi" d="M104 222L88 372L106 378L136 262L166 378L186 372L172 222Z"/>
    <path class="tinta" d="M88 372Q70 374 66 382H106M186 372Q206 374 210 382H168"/>
    <path class="putih" d="M106 142Q138 128 168 142L176 232Q138 246 98 232Z"/>
    <path class="tinta" d="M102 168Q138 178 170 168M100 190Q138 200 172 190M99 212Q138 222 175 212"/>
    <path class="tinta" d="M108 144Q72 164 66 196Q64 210 98 214"/>
    <path class="tinta tunjuk" d="M166 144Q206 158 246 124L262 110M246 124L258 126"/>
    <path class="tinta" d="M130 134V118M146 134V118"/>
    <circle class="putih" cx="138" cy="90" r="32"/>
    <path class="isi" d="M104 92C96 48 128 38 146 48C168 44 178 66 172 84C150 84 136 78 128 66C126 80 116 90 104 92Z"/>
    <circle class="isi" cx="98" cy="54" r="15"/><circle class="isi" cx="176" cy="50" r="13"/>
    <g class="mata"><ellipse class="isi" cx="146" cy="94" rx="2.6" ry="4"/><ellipse class="isi" cx="161" cy="93" rx="2.6" ry="4"/></g>
    <path class="tinta tipis" d="M146 107Q153 112 160 106"/>
  </g>
  <g class="robot">
    <path class="tinta" d="M612 306V376M656 306V376M592 382Q594 372 612 372V382ZM636 382Q638 372 656 372V382Z"/>
    <rect class="isi" x="584" y="198" width="100" height="112" rx="6"/>
    <circle class="lampu" cx="634" cy="236" r="13"/><path class="garis-putih" d="M606 270H662M606 286H662"/>
    <path class="tinta" d="M684 216Q716 236 706 280"/><circle class="putih" cx="705" cy="290" r="9"/>
    <g class="lambai"><path class="tinta" d="M584 216Q548 206 552 160"/><circle class="putih" cx="552" cy="150" r="9"/></g>
    <path class="tinta" d="M624 198V182M644 198V182"/>
    <rect class="putih" x="576" y="98" width="116" height="84" rx="18"/>
    <path class="tinta" d="M634 98V74"/><circle class="isi" cx="634" cy="66" r="8"/>
    <g class="mata"><circle class="isi" cx="612" cy="134" r="7"/><circle class="isi" cx="650" cy="134" r="7"/></g>
    <path class="tinta tipis" d="M616 158Q630 166 646 158"/>
  </g></svg>`;

function halamanBeranda() {
  const KATA = { git: 'GitHub', ai: 'Kenalan dengan AI', reg: 'Menebak angka', rid: 'Rem untuk model', cls: 'Memilah-milah', adv: 'Hutan pohon', cv: 'Ujian berkali-kali', uns: 'Meringkas data' };
  const kata = el('a.kata'), titik = el('div.titik2'), hero = el('section.hero', null, el('div.adegan', { html: ADEGAN }), el('h1', null, el('small', null, 'Kita belajar (pelan-pelan)…'), kata), titik,
    el('div.tombol', null, el('a.tbl', { href: '#/kamus' }, 'Buka Kamus')));
  let i = 0, diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const papan = hero.querySelector('.papan-tulis');
  const tampil = n => {
    i = n; const m = URUTAN[n];
    kata.textContent = KATA[m]; kata.href = ke(m, 'materi', 0);
    kata.classList.remove('masuk'); void kata.offsetWidth; kata.classList.add('masuk');
    papan.innerHTML = sampul(m); papan.style.background = WARNA[m];
    [...titik.children].forEach((b, j) => b.setAttribute('aria-current', j === n ? 'true' : 'false'));
  };
  titik.append(...URUTAN.map((m, n) => el('button', { type: 'button', 'aria-label': M[m].pendek, onclick: () => { diam = true; tampil(n); } })));
  tampil(0);
  const jam = setInterval(() => { if (!hero.isConnected) return clearInterval(jam); if (!diam && !document.hidden && !hero.querySelector('.kata:hover, .kata:focus-visible')) tampil((i + 1) % URUTAN.length); }, 3400);

  const TINGGI = ['git', 'reg', 'adv', 'uns', 'playground'];
  const kartu = (m, judul, href, tag) => el('section.kartu' + (TINGGI.includes(m) ? '.tinggi' : ''), null,
    el('a.sampul', { href, tabindex: -1, 'aria-hidden': 'true', style: `background:${WARNA[m]}`, html: sampul(m) }),
    el('h2', null, el('a', { href }, judul)), el('p.tag', null, tag));
  const JUDUL = { git: 'Git & GitHub: tombol save untuk kodinganmu', ai: 'AI & machine learning: mengajari komputer lewat contoh', reg: 'Regresi: menebak angka pakai penggaris', rid: 'Ridge & Lasso: rem supaya tidak menghafal', cls: 'Klasifikasi: memilah seperti baju kotor', adv: 'Random forest: seratus pohon ikut memilih', cv: 'Cross-validation: ujian berkali-kali supaya adil', uns: 'Unsupervised: meringkas data seperti memotret teko' };
  const daftar = URUTAN.map(m => { const p = persen(m); return kartu(m, JUDUL[m], ke(m, 'materi', 0), [...TAB.map(([k, n]) => el('a', { href: ke(m, k, 0) }, n)), p ? el('span', null, p + '% selesai') : null].filter(Boolean)); });
  daftar.push(kartu('kamus', 'Kamus: semua istilah aneh, pakai bahasa sehari-hari', '#/kamus', [el('a', { href: '#/kamus' }, KAMUS.length + ' istilah')]),
    kartu('playground', 'Playground: tulis kode Python bebas', '#/playground', [el('a', { href: '#/playground' }, 'Python')]));
  return el('article.depan', null, hero, el('div.grid-kartu', null, daftar));
}

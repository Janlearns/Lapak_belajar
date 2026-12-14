/* Widget interaktif di dalam materi. Tiap fungsi mengembalikan satu elemen. */
const Widget = (() => {
  const acak = benih => () => { benih = (benih * 1664525 + 1013904223) % 4294967296; return benih / 4294967296; };
  const normal = r => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
  const fmt = (x, d = 2) => (Object.is(x, -0) || Math.abs(x) < 10 ** -d / 2 ? 0 : x).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
  const rata = a => a.reduce((x, y) => x + y, 0) / a.length;
  let nomor = 0;

  function geser(label, min, max, langkah, nilai, ubah, teks = x => x) {
    const o = el('output'), id = 'w' + (++nomor);
    const i = el('input', { type: 'range', id, min, max, step: langkah, value: nilai, oninput: () => { o.textContent = teks(+i.value); ubah(+i.value); } });
    o.textContent = teks(nilai);
    return { el: el('div.geser', null, el('label', { for: id }, label), i, o), set(v) { i.value = v; o.textContent = teks(+i.value); } };
  }
  const angka = daftar => daftar.map(([k, v, c]) => el('div' + (c ? '.' + c : ''), null, el('dt', null, k), el('dd', null, v)));
  const bungkus = (judul, kiri, ...kanan) => el('figure.widget', null, el('figcaption', null, judul), el('div.belah', null, el('div', null, kiri), el('div.kendali', null, kanan)));

  /* Bidang gambar: koordinat data → piksel */
  function bidang(x0, x1, y0, y1, label = '', W = 460, H = 320) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label);
    const X = x => 40 + (x - x0) / (x1 - x0) * (W - 52), Y = y => H - 44 - (y - y0) / (y1 - y0) * (H - 68);
    return { svg, X, Y, W, H,
      balik(e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); return [x0 + (q.x - 40) / (W - 52) * (x1 - x0), y0 + (H - 44 - q.y) / (H - 68) * (y1 - y0)]; },
      sumbu(nx, ny, tx = [], ty = []) {
        return `<path class="sumbu" d="M40 24V${H - 44}H${W - 8}"/><text x="${W - 8}" y="${H - 8}" text-anchor="end">${nx}</text><text x="44" y="15">${ny}</text>`
          + tx.map(t => `<text x="${X(t)}" y="${H - 28}" text-anchor="middle">${t.toLocaleString('id-ID')}</text>`).join('') + ty.map(t => `<text x="35" y="${Y(t) + 4}" text-anchor="end">${t.toLocaleString('id-ID')}</text><path class="kisi" d="M40 ${Y(t)}H${W - 8}"/>`).join('');
      },
      kurva(f, n = 120) { let d = ''; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), f(x))); d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); } return d; } };
  }

  function garis() {
    const D = [[60, 1.4], [100, 2.6], [140, 2.5], [180, 4.1], [230, 4.2], [280, 5.9], [330, 6.0], [380, 7.9]];
    const b = bidang(0, 420, 0, 9, 'Harga rumah terhadap luas bangunan beserta garis regresi'), stat = el('dl.angka');
    let b0 = 3, b1 = 0.005;
    const mx = rata(D.map(d => d[0])), my = rata(D.map(d => d[1])), sst = D.reduce((s, d) => s + (d[1] - my) ** 2, 0);
    const ols1 = D.reduce((s, d) => s + (d[0] - mx) * (d[1] - my), 0) / D.reduce((s, d) => s + (d[0] - mx) ** 2, 0), ols0 = my - ols1 * mx;
    const min = D.reduce((s, d) => s + (d[1] - ols0 - ols1 * d[0]) ** 2, 0);
    function gambar() {
      const e = D.map(([x, y]) => y - b0 - b1 * x), sse = e.reduce((s, v) => s + v * v, 0);
      b.svg.innerHTML = `<defs><clipPath id="kg"><rect x="40" y="20" width="412" height="256"/></clipPath></defs>` + b.sumbu('Luas (m²)', 'Harga (miliar)', [100, 200, 300, 400], [2, 4, 6, 8]) + '<g clip-path="url(#kg)">'
        + D.map(([x, y], i) => { const s = Math.abs(b.Y(y) - b.Y(y - e[i])), t = Math.min(b.Y(y), b.Y(y - e[i])); return `<rect class="kuadrat" x="${e[i] > 0 ? b.X(x) - s : b.X(x)}" y="${t}" width="${s}" height="${s}"/>`; }).join('')
        + `<path class="model" d="M${b.X(0)} ${b.Y(b0)}L${b.X(420)} ${b.Y(b0 + b1 * 420)}"/></g>` + D.map(([x, y]) => `<circle class="data" cx="${b.X(x)}" cy="${b.Y(y)}" r="5"/>`).join('');
      stat.replaceChildren(...angka([['Harga', `${fmt(b0)} + ${fmt(b1, 4)} × luas`], ['SSE (total luas kotak)', fmt(sse), sse < min * 1.02 ? 'bagus' : ''], ['MAE', fmt(rata(e.map(Math.abs))) + ' miliar'], ['MSE', fmt(sse / D.length)], ['R²', fmt(1 - sse / sst)]]));
    }
    const g0 = geser('Intercept (β₀)', -2, 6, 0.05, b0, v => { b0 = v; gambar(); }, v => fmt(v)), g1 = geser('Koefisien (β₁)', -0.01, 0.04, 0.0005, b1, v => { b1 = v; gambar(); }, v => fmt(v, 4));
    gambar();
    return bungkus('Cari garis dengan SSE terkecil', b.svg, g0.el, g1.el, el('button.utama', { type: 'button', onclick: () => { b0 = ols0; b1 = ols1; g0.set(b0); g1.set(b1); gambar(); } }, 'Tampilkan garis OLS'), stat);
  }

  function selesaikan(A, v) { // eliminasi Gauss
    const n = v.length, M = A.map((r, i) => [...r, v[i]]);
    for (let i = 0; i < n; i++) {
      let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
      [M[i], M[p]] = [M[p], M[i]];
      for (let k = i + 1; k < n; k++) { const f = M[k][i] / (M[i][i] || 1e-12); for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
    }
    const x = Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) x[i] = (M[i][n] - M[i].slice(i + 1, n).reduce((s, a, j) => s + a * x[i + 1 + j], 0)) / (M[i][i] || 1e-12);
    return x;
  }
  function polinomial() {
    const r = acak(11), asli = x => Math.sin(2 * Math.PI * x) * 2 + 4;
    const buat = n => Array.from({ length: n }, (_, i) => { const x = (i + 0.2 + 0.6 * r()) / n; return [x, asli(x) + normal(r) * 0.55]; });
    const latih = buat(14), uji = buat(40);
    const b = bidang(0, 1, 0, 8, 'Data latih, data uji, dan kurva model polinomial'), stat = el('dl.angka'), vonis = el('p.vonis');
    let d = 1, la = -6;
    function latihModel(d, a) { // polinomial Legendre di [-1, 1] supaya hitungannya stabil
      const fitur = x => { const t = 2 * x - 1, p = [1, t]; for (let k = 2; k <= d; k++) p[k] = ((2 * k - 1) * t * p[k - 1] - (k - 1) * p[k - 2]) / k; return p.slice(0, d + 1); };
      const F = latih.map(([x]) => fitur(x)), n = d + 1;
      const A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => F.reduce((s, f) => s + f[i] * f[j], 0) + (i === j && i ? a * i ** 2 : 0)));
      const w = selesaikan(A, Array.from({ length: n }, (_, i) => F.reduce((s, f, k) => s + f[i] * latih[k][1], 0)));
      return { f: x => fitur(x).reduce((s, v, i) => s + v * w[i], 0), besar: w.slice(1).reduce((s, v) => s + Math.abs(v), 0) };
    }
    const rmse = (f, D) => Math.sqrt(rata(D.map(([x, y]) => (y - f(x)) ** 2)));
    function gambar() {
      const a = la <= -6 ? 0 : 10 ** la, m = latihModel(d, a), el1 = rmse(m.f, latih), eu = rmse(m.f, uji);
      b.svg.innerHTML = `<defs><clipPath id="kp"><rect x="40" y="20" width="412" height="256"/></clipPath></defs>` + b.sumbu('x', 'y', [], [2, 4, 6])
        + `<g clip-path="url(#kp)"><path class="asli" d="${b.kurva(asli)}"/><path class="model" d="${b.kurva(m.f, 240)}"/></g>`
        + uji.map(([x, y]) => `<circle class="uji" cx="${b.X(x)}" cy="${b.Y(y)}" r="3"/>`).join('') + latih.map(([x, y]) => `<circle class="data" cx="${b.X(x)}" cy="${b.Y(y)}" r="5"/>`).join('');
      const [t, j] = el1 > 0.95 ? ['Underfit', 'kedua error tinggi, model terlalu kaku.'] : eu > 1.45 * el1 ? ['Overfit', 'error latih kecil, tetapi error uji jauh lebih besar.'] : ['Good fit', 'kedua error rendah dan berdekatan.'];
      vonis.replaceChildren(el('b', null, t), ': ' + j);
      stat.replaceChildren(...angka([['RMSE latih', fmt(el1)], ['RMSE uji', eu > 99 ? '> 99' : fmt(eu)], ['Total besar koefisien', m.besar > 9999 ? '> 9.999' : fmt(m.besar, 1)]]));
    }
    gambar();
    return bungkus('Kompleksitas dan regularisasi', [b.svg, el('p.kunci', null, el('span.k-data', null, 'data latih'), el('span.k-uji', null, 'data uji'), el('span.k-asli', null, 'pola sebenarnya'), el('span.k-model', null, 'model'))],
      geser('Derajat polinomial', 1, 13, 1, d, v => { d = v; gambar(); }).el, geser('Alpha (Ridge)', -6, 3, 0.25, la, v => { la = v; gambar(); }, v => v <= -6 ? '0 (OLS)' : (10 ** v).toLocaleString('id-ID', { maximumSignificantDigits: 2 })).el,
      vonis, stat, el('p', null, 'Coba: naikkan derajat ke 13 sampai overfit, lalu naikkan alpha perlahan.'));
  }

  function kfold() {
    const isi = el('div.fold'); let k = 5, i = 0; const skor = n => [0.82, 0.86, 0.79, 0.88, 0.84, 0.81, 0.87, 0.83, 0.85, 0.80][n];
    const ket = el('p');
    function gambar() {
      isi.style.setProperty('--k', k);
      isi.replaceChildren(...Array.from({ length: k }, (_, b) => el('div' + (b === i ? '.kini' : b > i ? '.nanti' : ''), null, el('span', null, `Iterasi ${b + 1}`), Array.from({ length: k }, (_, f) => el('i' + (f === b ? '.val' : ''), null, f === b ? 'Val' : k > 6 ? '' : 'Latih')), el('b', null, b <= i ? fmt(skor(b)) : ''))));
      const s = Array.from({ length: i + 1 }, (_, n) => skor(n));
      ket.textContent = `Iterasi ${i + 1}: fold ${i + 1} menjadi validation, ${k - 1} fold lain untuk training. Rata-rata skor sejauh ini ${fmt(rata(s), 3)}${i === k - 1 ? ', dan inilah estimasi performanya.' : '.'}`;
    }
    const g = geser('Iterasi', 1, 5, 1, 1, v => { i = v - 1; gambar(); });
    const gk = geser('Jumlah fold (k)', 2, 10, 1, 5, v => { k = v; i = Math.min(i, k - 1); g.el.querySelector('input').max = k; g.set(i + 1); gambar(); });
    gambar();
    return bungkus('Setiap fold bergantian menjadi validation', isi, g.el, gk.el, ket, el('p.kecil', null, 'Skor di kanan hanya contoh.'));
  }

  /* Membandingkan strategi pembagian pada 12 baris yang sama */
  function skema() {
    const N = 12, kelas = i => i < 8 ? 'biru' : 'oranye', GRUP = [...'AABCCCABBDDD'], semua = Array.from({ length: N }, (_, i) => i);
    const dari = daftar => daftar.map(v => ({ v, l: semua.filter(i => !v.includes(i)) }));
    const S = {
      'Hold-out': [dari([[1, 6, 10]]), 'Hanya satu putaran. Skornya bergantung pada tiga baris ini saja.'],
      'K-Fold': [dari([[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11]]), 'Potongan berurutan. Karena kelasnya terurut, oranye menumpuk di putaran terakhir.'],
      'K-Fold acak': [dari([[2, 5, 9], [0, 3, 7], [6, 8, 11], [1, 4, 10]]), 'Oranye lebih tersebar, tetapi pembagiannya tetap soal keberuntungan.'],
      'Stratified': [dari([[0, 5, 9], [2, 7, 11], [1, 4, 8], [3, 6, 10]]), 'Setiap validation berisi 2 biru dan 1 oranye, sama dengan perbandingan aslinya.'],
      'Group': [dari(['A', 'B', 'C', 'D'].map(g => semua.filter(i => GRUP[i] === g))), 'Setiap kelompok utuh di satu sisi. Akibatnya perbandingan kelas bisa tidak seimbang.'],
      'Time Series': [[4, 6, 8, 10].map(b => ({ l: semua.slice(0, b), v: [b, b + 1] })), 'Validation selalu setelah training. Baris yang belum terjadi tidak dipakai (kotak pudar).'],
      'Shuffle Split': [dari([[1, 5, 8], [5, 7, 10], [0, 8, 11], [3, 5, 10]]), 'Setiap putaran diacak ulang. Baris 6 terpilih tiga kali, sedangkan baris 3, 5, 7, dan 10 tidak pernah.'],
      'Leave-One-Out': [dari(semua.map(i => [i])), '12 baris berarti 12 putaran, masing-masing menguji satu baris.'],
    };
    let aktif = 'K-Fold'; const isi = el('div.skema'), ket = el('p.vonis'), bocor = el('p'), pilih = el('div.pilih', { role: 'group', 'aria-label': 'Strategi pembagian' });
    const baris = (nama, sel, akhir = '') => el('div', null, el('span', null, nama), sel, el('b', null, akhir));
    function gambar() {
      const [putaran, teks] = S[aktif];
      pilih.replaceChildren(...Object.keys(S).map(n => el('button' + (n === aktif ? '.aktif' : ''), { type: 'button', 'aria-pressed': String(n === aktif), onclick: () => { aktif = n; gambar(); pilih.querySelector('.aktif').focus(); } }, n)));
      isi.replaceChildren(baris('Baris', semua.map(i => el('i.polos', null, i + 1)), 'Oranye'), baris('Kelas', semua.map(i => el('i.k-' + kelas(i), { title: kelas(i) }))), baris('Grup', semua.map(i => el('i.polos', null, GRUP[i]))),
        ...putaran.map((p, n) => baris('Ke-' + (n + 1), semua.map(i => { const c = p.v.includes(i) ? 'val' : p.l.includes(i) ? 'latih' : 'absen'; return el('i.' + c, { title: `Baris ${i + 1}: ${c === 'val' ? 'validation' : c === 'latih' ? 'training' : 'tidak dipakai'}` }, c === 'val' ? 'V' : ''); }), `${p.v.filter(i => kelas(i) === 'oranye').length} / ${p.v.length}`)));
      ket.textContent = teks;
      const b = [...new Set(putaran.flatMap(p => p.v.filter(i => p.l.some(j => GRUP[j] === GRUP[i])).map(i => GRUP[i])))].sort();
      bocor.textContent = b.length ? `Kelompok yang terpecah ke training dan validation: ${b.join(', ')}.` : 'Tidak ada kelompok yang terpecah.';
    }
    gambar();
    return el('figure.widget', null, el('figcaption', null, 'Baris mana yang menjadi validation?'), pilih, isi, el('p.kunci', null, el('span.k-latih', null, 'training'), el('span.k-val', null, 'validation (V)'), el('span.k-absen', null, 'tidak dipakai')), ket, bocor, el('p.hampa', null, 'Kolom Oranye: jumlah oranye dari seluruh isi validation.'));
  }

  function nested() {
    const K = 5, isi = el('div.fold'), ket = el('p'); let o = 0, d = 0; isi.style.setProperty('--k', K);
    function gambar() {
      const sisa = Array.from({ length: K }, (_, i) => i).filter(i => i !== o), selesai = d === sisa.length;
      const baris = (nama, f, c = '') => el('div' + c, null, el('span', null, nama), Array.from({ length: K }, (_, i) => f(i)), el('b'));
      isi.replaceChildren(baris('Luar', i => el('i' + (i === o ? '.uji' : ''), null, i === o ? 'Uji' : 'Latih')),
        ...sisa.map((v, n) => baris('Dalam ' + (n + 1), i => i === o ? el('i.absen') : el('i' + (i === v ? '.val' : ''), null, i === v ? 'Val' : 'Latih'), n > d ? '.nanti' : '')),
        baris('Nilai', i => el('i' + (i === o ? '.uji' : ''), null, i === o ? 'Uji' : 'Latih'), selesai ? '' : '.nanti'));
      ket.textContent = selesai ? `Hyperparameter terbaik sudah dipilih. Latih ulang dengan empat fold biru, lalu nilai di fold ${o + 1}. Ini menghasilkan satu skor luar.`
        : `Fold ${o + 1} disimpan dan tidak ikut memilih. Di loop dalam, fold ${sisa[d] + 1} menjadi validation untuk membandingkan semua kandidat hyperparameter.`;
    }
    const gd = geser('Langkah loop dalam', 1, K, 1, 1, v => { d = v - 1; gambar(); }, v => v === K ? 'nilai' : v);
    const go = geser('Fold luar', 1, K, 1, 1, v => { o = v - 1; d = 0; gd.set(1); gambar(); });
    gambar();
    return bungkus('Loop di dalam loop', isi, go.el, gd.el, ket);
  }

  function knn() {
    const r = acak(5), K = [['oranye', 45, 80], ['biru', 25, 28], ['merah', 75, 32]];
    const D = K.flatMap(([c, x, y]) => Array.from({ length: 11 }, () => [x + normal(r) * 12, y + normal(r) * 11, c])).map(([x, y, c]) => [Math.max(3, Math.min(97, x)), Math.max(3, Math.min(97, y)), c]);
    const b = bidang(0, 100, 0, 100, 'Titik data tiga kelas dan satu titik baru yang akan ditebak'), hasil = el('p.vonis'), stat = el('dl.angka'); let q = [56, 54], k = 3, bobot = false;
    function gambar() {
      const u = D.map(d => [Math.hypot(d[0] - q[0], d[1] - q[1]), d]).sort((a, c) => a[0] - c[0]).slice(0, k), s = {};
      u.forEach(([j, d]) => { s[d[2]] = (s[d[2]] || 0) + (bobot ? 1 / (j || 1e-6) : 1); });
      const maks = Math.max(...Object.values(s)), m = Object.keys(s).filter(c => Math.abs(s[c] - maks) < 1e-9);
      b.svg.innerHTML = b.sumbu('feature 1', 'feature 2') + u.map(([, d]) => `<path class="tetangga" d="M${b.X(q[0])} ${b.Y(q[1])}L${b.X(d[0])} ${b.Y(d[1])}"/>`).join('')
        + D.map(d => `<circle class="c-${d[2]}${u.some(x => x[1] === d) ? ' pilih' : ''}" cx="${b.X(d[0])}" cy="${b.Y(d[1])}" r="5.5"/>`).join('')
        + `<circle class="baru c-${m.length === 1 ? m[0] : ''}" cx="${b.X(q[0])}" cy="${b.Y(q[1])}" r="9"/><text x="${b.X(q[0])}" y="${b.Y(q[1]) + 4.5}" text-anchor="middle" class="tanya">?</text>`;
      hasil.replaceChildren(el('b', null, m.length > 1 ? 'Seri: ' + m.join(' / ') : 'Prediksi: ' + m[0]));
      const tot = Object.values(s).reduce((a, c) => a + c, 0);
      stat.replaceChildren(...angka(K.map(([c]) => ['Suara ' + c, bobot ? fmt((s[c] || 0) / tot * 100, 0) + '%' : String(s[c] || 0), 'c-' + c])));
    }
    b.svg.classList.add('klik'); let seret = false;
    const pindah = e => { const [x, y] = b.balik(e); q = [Math.max(0, Math.min(100, x)), Math.max(0, Math.min(100, y))]; gambar(); };
    b.svg.onpointerdown = e => { seret = true; b.svg.setPointerCapture(e.pointerId); pindah(e); }; b.svg.onpointermove = e => seret && pindah(e); b.svg.onpointerup = b.svg.onpointercancel = () => { seret = false; };
    gambar();
    const cb = el('input', { type: 'checkbox', onchange: () => { bobot = cb.checked; gambar(); } });
    return bungkus('Klik atau seret titik tanda tanya', b.svg, geser('Jumlah tetangga (k)', 1, 15, 1, k, v => { k = v; gambar(); }).el, el('label.centang', null, cb, ' weights="distance": yang lebih dekat suaranya lebih kuat'), hasil, stat);
  }

  function sigmoid() {
    const b = bidang(-8, 8, 0, 1, 'Kurva sigmoid'), stat = el('dl.angka'), vonis = el('p.vonis'); let t = 1.4, am = 0.5;
    const f = x => 1 / (1 + Math.exp(-x));
    function gambar() {
      const p = f(t);
      b.svg.innerHTML = b.sumbu('logit (t)', 'peluang (p)', [-8, -4, 0, 4, 8], [0.25, 0.5, 0.75, 1]) + `<path class="ambang" d="M40 ${b.Y(am)}H452"/><path class="model" d="${b.kurva(f)}"/><path class="tetangga" d="M${b.X(t)} ${b.Y(0)}V${b.Y(p)}H40"/><circle class="data" cx="${b.X(t)}" cy="${b.Y(p)}" r="7"/>`;
      vonis.replaceChildren(el('b', null, p >= am ? 'Kelas: ya' : 'Kelas: tidak'), `, karena ${fmt(p)} ${p >= am ? '≥' : '<'} ${fmt(am)}`);
      stat.replaceChildren(...angka([['Logit', fmt(t, 1)], ['Odds = p / (1 − p)', fmt(p / (1 - p))], ['Peluang', fmt(p * 100, 1) + '%']]));
    }
    gambar();
    return bungkus('Dari logit ke peluang', b.svg, geser('Logit (t)', -8, 8, 0.1, t, v => { t = v; gambar(); }, v => fmt(v, 1)).el, geser('Ambang', 0.05, 0.95, 0.05, am, v => { am = v; gambar(); }, v => fmt(v)).el, vonis, stat);
  }

  function gini() {
    const S = [{ n: 'Feature 1', v: [6, 3, 3, 8] }, { n: 'Feature 2', v: [1, 10, 8, 1] }], isi = el('div.pohon'), vonis = el('p.vonis');
    const g = (a, b) => a + b ? 1 - (a / (a + b)) ** 2 - (b / (a + b)) ** 2 : 0, gs = v => { const n = v.reduce((a, b) => a + b, 0); return n ? ((v[0] + v[1]) * g(v[0], v[1]) + (v[2] + v[3]) * g(v[2], v[3])) / n : 0; };
    const segarkan = [];
    function hitung() { segarkan.forEach(f => f()); const [a, b] = S.map(s => gs(s.v)); vonis.replaceChildren(el('b', null, Math.abs(a - b) < 1e-9 ? 'Sama baiknya' : (a < b ? 'Feature 1' : 'Feature 2') + ' lebih baik'), ' karena gini yang lebih kecil berarti isi kotaknya lebih rapi.'); }
    S.forEach((s, si) => {
      const tot = el('output');
      isi.append(el('div', null, el('b', null, s.n), el('div.cabang', null, [0, 2].map(k => {
        const bar = el('div.batang'), o = el('output');
        segarkan.push(() => { const [a, b] = [s.v[k], s.v[k + 1]]; bar.style.setProperty('--p', a + b ? a / (a + b) * 100 + '%' : '50%'); o.textContent = 'gini ' + fmt(g(a, b), 3); });
        return el('div.daun', null, ['ya', 'tidak'].map((t, j) => { const i = el('input', { type: 'number', min: 0, max: 99, value: s.v[k + j], id: `gini${si}${k + j}`, oninput: () => { s.v[k + j] = Math.max(0, Math.floor(+i.value) || 0); hitung(); } }); return el('label', null, i, ' ' + t); }), bar, o);
      })), tot));
      segarkan.push(() => { tot.textContent = 'Gini split: ' + fmt(gs(s.v), 3); });
    });
    hitung();
    return el('figure.widget', null, el('figcaption', null, 'Bandingkan dua split'), isi, vonis);
  }

  function ambang() {
    const r = acak(21), D = [...Array.from({ length: 30 }, () => [Math.min(0.98, Math.max(0.02, 0.66 + normal(r) * 0.17)), 1]), ...Array.from({ length: 70 }, () => [Math.min(0.98, Math.max(0.02, 0.33 + normal(r) * 0.17)), 0])];
    const tinggi = D.map(() => r()), b = bidang(0, 1, 0, 1, 'Sebaran skor model untuk kelas positif dan negatif', 460, 190), c = bidang(0, 1, 0, 1, 'Kurva ROC', 460, 230), cm = el('div.cm'), stat = el('dl.angka'); let t = 0.5;
    const hitung = t => { let tp = 0, fp = 0, fn = 0, tn = 0; D.forEach(([s, y]) => { if (s >= t) y ? tp++ : fp++; else y ? fn++ : tn++; }); return { tp, fp, fn, tn }; };
    const roc = Array.from({ length: 101 }, (_, i) => hitung(1 - i / 100)).map(m => [m.fp / 70, m.tp / 30]), auc = roc.slice(1).reduce((s, p, i) => s + (p[0] - roc[i][0]) * (p[1] + roc[i][1]) / 2, 0) + (1 - roc[100][0]);
    function gambar() {
      const m = hitung(t), rec = m.tp / (m.tp + m.fn), pre = m.tp + m.fp ? m.tp / (m.tp + m.fp) : 0;
      b.svg.innerHTML = b.sumbu('peluang dari model', '', [0, 0.25, 0.5, 0.75, 1]) + `<rect class="daerah" x="${b.X(t)}" y="24" width="${b.X(1) - b.X(t)}" height="${b.Y(0) - 24}"/>` + D.map(([s, y], i) => `<circle class="c-${y ? 'oranye' : 'biru'}" cx="${b.X(s)}" cy="${b.Y(0.08 + tinggi[i] * 0.84)}" r="4"/>`).join('') + `<path class="ambang" d="M${b.X(t)} 24V${b.Y(0)}"/>`;
      c.svg.innerHTML = c.sumbu('False positive rate', 'True positive rate (recall)', [0, 0.5, 1], [0.5, 1]) + `<path class="asli" d="M${c.X(0)} ${c.Y(0)}L${c.X(1)} ${c.Y(1)}"/><path class="model" d="M${c.X(0)} ${c.Y(0)}${roc.map(p => `L${c.X(p[0])} ${c.Y(p[1])}`).join('')}L${c.X(1)} ${c.Y(1)}"/><circle class="data" cx="${c.X(m.fp / 70)}" cy="${c.Y(rec)}" r="7"/><text x="${c.X(0.62)}" y="${c.Y(0.2)}">AUC ${fmt(auc)}</text>`;
      cm.replaceChildren(el('table', null, el('tr', null, el('td'), el('th', null, 'Ditebak ya'), el('th', null, 'Ditebak tidak')), el('tr', null, el('th', null, 'Aktual ya'), el('td.benar', null, `TP ${m.tp}`), el('td.salah', null, `FN ${m.fn}`)), el('tr', null, el('th', null, 'Aktual tidak'), el('td.salah', null, `FP ${m.fp}`), el('td.benar', null, `TN ${m.tn}`))));
      stat.replaceChildren(...angka([['Accuracy', fmt((m.tp + m.tn) / 100)], ['Recall', fmt(rec)], ['Precision', m.tp + m.fp ? fmt(pre) : 'tidak ada'], ['F1', fmt(pre + rec ? 2 * pre * rec / (pre + rec) : 0)]]));
    }
    gambar();
    return bungkus('Geser ambang, lihat akibatnya', [b.svg, el('p.kunci', null, el('span.k-oranye', null, '30 positif'), el('span.k-biru', null, '70 negatif')), c.svg], geser('Ambang', 0, 1, 0.01, t, v => { t = v; gambar(); }, v => fmt(v)).el, cm, stat, el('p', null, 'Ambang rendah: recall tinggi, precision turun. Ambang tinggi: sebaliknya.'));
  }

  function pca() {
    const T = [[-1, -1.04], [0, -1.04], [-1, 0.45], [1, 0.45], [1, 1.19]], b = bidang(-2, 2, -2, 2, 'Lima titik, garis yang bisa diputar, dan proyeksinya', 400, 400), stat = el('dl.angka'), vonis = el('p.vonis'); let s = 10;
    const X = x => 200 + x * 95, Y = y => 200 - y * 95, ss = a => T.reduce((j, [x, y]) => j + (x * Math.cos(a) + y * Math.sin(a)) ** 2, 0), maks = ss(Math.PI / 4), total = T.reduce((j, [x, y]) => j + x * x + y * y, 0);
    function gambar() {
      const a = s * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), v = ss(a);
      b.svg.innerHTML = `<path class="sumbu" d="M10 200H390M200 10V390"/><text x="388" y="216" text-anchor="end">x</text><text x="208" y="20">y</text><path class="tegak" d="M${X(n * 2)} ${Y(-c * 2)}L${X(-n * 2)} ${Y(c * 2)}"/><path class="model" d="M${X(-c * 2)} ${Y(-n * 2)}L${X(c * 2)} ${Y(n * 2)}"/>`
        + T.map(([x, y]) => { const d = x * c + y * n; return `<path class="tetangga" d="M${X(x)} ${Y(y)}L${X(d * c)} ${Y(d * n)}"/><circle class="proyeksi" cx="${X(d * c)}" cy="${Y(d * n)}" r="4.5"/><circle class="data" cx="${X(x)}" cy="${Y(y)}" r="6"/>`; }).join('');
      vonis.replaceChildren(...(v > maks * 0.998 ? [el('b', null, 'Ketemu PC1!'), ' Garis putus-putus yang tegak lurus adalah PC2.'] : ['Terus putar. SS masih bisa lebih besar.']));
      stat.replaceChildren(...angka([['SS garis ini', fmt(v), v > maks * 0.998 ? 'bagus' : ''], ['Variasi tersimpan', fmt(v / total * 100, 0) + '%']]));
    }
    const g = geser('Sudut garis', 0, 180, 1, s, v => { s = v; gambar(); }, v => v + '°'); gambar();
    return bungkus('Putar garis sampai SS terbesar', b.svg, g.el, el('button.utama', { type: 'button', onclick: () => { s = 45; g.set(45); gambar(); } }, 'Tunjukkan PC1'), vonis, stat);
  }

  function gitBebas() {
    const t = TerminalGit(['git config --global user.name "Kamu"', 'git config --global user.email "kamu@contoh.com"']);
    return el('figure.widget', null, el('figcaption', null, 'Terminal bebas'), el('div.tombol', null, el('button', { type: 'button', onclick: t.ulang }, 'Ulang dari awal')), t.el);
  }
  return { garis, polinomial, kfold, skema, nested, knn, sigmoid, gini, ambang, pca, 'git-bebas': gitBebas };
})();

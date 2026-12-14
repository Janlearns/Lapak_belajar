/* Simulator Git kecil untuk belajar. Bukan Git asli: hanya perintah yang dibahas di materi.
   Semua keadaan (working directory, staging, commit, remote) disimpan di objek biasa supaya bisa digambar. */
(function (root) {
  const salin = o => JSON.parse(JSON.stringify(o));
  const sama = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const rx = p => p.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  const jamak = (n, k) => `${n} ${k}${n === 1 ? '' : 's'}`;

  class GitSim {
    constructor() {
      this.s = {
        ada: false, files: {}, index: {}, commits: {}, branches: {}, head: 'main', lepas: null,
        remotes: {}, lacak: {}, upstream: {}, gabung: null, config: {}, server: {}, pr: [], stash: [],
        folder: 'project-saya', jam: 0, n: 0,
      };
    }
    static dari(daftar) { const g = new GitSim(); (daftar || []).forEach(c => g.jalan(c)); return g; }

    /* ---------- pembantu ---------- */
    hash(isi) {
      let h = 0x811c9dc5; const t = isi + '#' + (++this.s.n);
      for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
      return ('0000000' + h.toString(16)).slice(-7);
    }
    ujung() { return this.s.lepas || this.s.branches[this.s.head] || null; }
    pohon(h) { return h && this.s.commits[h] ? this.s.commits[h].tree : {}; }
    leluhur(h) {
      const d = new Set(), t = [h];
      while (t.length) { const x = t.pop(); if (!x || d.has(x)) continue; d.add(x); t.push(...this.s.commits[x].parents); }
      return d;
    }
    cari(ref) {
      const s = this.s; if (!ref) return null;
      const m = ref.match(/^(.*?)(~(\d*)|\^)$/);
      if (m) { let h = this.cari(m[1]), n = m[3] ? +m[3] : 1; while (n-- && h) h = s.commits[h].parents[0]; return h || null; }
      if (ref === 'HEAD' || ref === '@') return this.ujung();
      if (s.branches[ref]) return s.branches[ref];
      if (s.lacak[ref]) return s.lacak[ref];
      const k = Object.keys(s.commits).filter(h => h.startsWith(ref));
      return ref.length >= 4 && k.length === 1 ? k[0] : null;
    }
    tambahCommit(pesan, tree, parents, penulis) {
      const h = this.hash(pesan + JSON.stringify(tree) + parents);
      this.s.commits[h] = { pesan, tree: salin(tree), parents, penulis: penulis || this.s.config['user.name'] || 'Kamu', t: ++this.s.jam };
      return h;
    }
    pindahUjung(h) { if (this.s.lepas) this.s.lepas = h; else this.s.branches[this.s.head] = h; }
    abaikan(nama) {
      const pola = (this.s.files['.gitignore'] || '').split('\n').map(x => x.trim()).filter(x => x && x[0] !== '#');
      return pola.some(p => {
        if (p.endsWith('/')) return nama.startsWith(p) || nama.includes('/' + p);
        const re = new RegExp('^' + rx(p).replace(/\*/g, '[^/]*') + '$');
        return re.test(nama) || re.test(nama.split('/').pop());
      });
    }
    status() {
      const s = this.s, t = this.pohon(this.ujung());
      const r = { staged: [], ubah: [], baru: [], konflik: s.gabung ? s.gabung.konflik.slice() : [], abai: [] };
      new Set([...Object.keys(t), ...Object.keys(s.index)]).forEach(f => {
        if (r.konflik.includes(f)) return;
        if (!(f in t)) r.staged.push([f, 'new file']);
        else if (!(f in s.index)) r.staged.push([f, 'deleted']);
        else if (t[f] !== s.index[f]) r.staged.push([f, 'modified']);
      });
      new Set([...Object.keys(s.files), ...Object.keys(s.index)]).forEach(f => {
        if (r.konflik.includes(f)) return;
        if (!(f in s.index)) (this.abaikan(f) ? r.abai : r.baru).push(f);
        else if (!(f in s.files)) r.ubah.push([f, 'deleted']);
        else if (s.files[f] !== s.index[f]) r.ubah.push([f, 'modified']);
      });
      return r;
    }
    bersih() { const r = this.status(); return !r.staged.length && !r.ubah.length && !r.konflik.length; }
    keluarkan(h) { // isi working directory mengikuti commit h; file yang belum dilacak dibiarkan
      const t = this.pohon(h);
      Object.keys(this.s.index).forEach(f => { if (!(f in t)) delete this.s.files[f]; });
      Object.assign(this.s.files, salin(t)); this.s.index = salin(t);
    }
    halangan(h) { // file yang perubahannya akan tertimpa
      const t = this.pohon(h), kini = this.pohon(this.ujung()), r = this.status();
      return [...new Set([...r.staged.map(x => x[0]), ...r.ubah.map(x => x[0])])].filter(f => t[f] !== kini[f])
        .concat(r.baru.filter(f => f in t && t[f] !== this.s.files[f]));
    }
    beda(a, b) { // daftar baris berawalan ' ', '-', atau '+'
      const x = a == null || a === '' ? [] : a.split('\n'), y = b == null || b === '' ? [] : b.split('\n');
      const L = Array.from({ length: x.length + 1 }, () => Array(y.length + 1).fill(0));
      for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--)
        L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      const o = []; let i = 0, j = 0;
      while (i < x.length || j < y.length) {
        if (i < x.length && j < y.length && x[i] === y[j]) { o.push(' ' + x[i]); i++; j++; }
        else if (i < x.length && (j >= y.length || L[i + 1][j] >= L[i][j + 1])) o.push('-' + x[i++]);
        else o.push('+' + y[j++]);
      }
      return o;
    }
    teksBeda(f, a, b) {
      return [`diff --git a/${f} b/${f}`, a == null ? '--- /dev/null' : `--- a/${f}`, b == null ? '+++ /dev/null' : `+++ b/${f}`, ...this.beda(a, b)].join('\n');
    }
    bedaPohon(a, b) {
      return [...new Set([...Object.keys(a), ...Object.keys(b)])].sort().filter(f => a[f] !== b[f]).map(f => this.teksBeda(f, a[f], b[f])).join('\n');
    }
    ringkas(a, b) {
      let n = 0, p = 0, m = 0;
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach(f => {
        if (a[f] === b[f]) return; n++;
        this.beda(a[f], b[f]).forEach(l => { if (l[0] === '+') p++; if (l[0] === '-') m++; });
      });
      return ` ${jamak(n, 'file')} changed` + (p ? `, ${jamak(p, 'insertion')}(+)` : '') + (m ? `, ${jamak(m, 'deletion')}(-)` : '');
    }

    /* ---------- merge tiga arah ---------- */
    gabungIsi(dasar, kita, dia, nama) {
      if (kita === dia) return [kita, false];
      if (dasar === kita) return [dia, false];
      if (dasar === dia) return [kita, false];
      const A = (dasar || '').split('\n'), B = (kita || '').split('\n'), C = (dia || '').split('\n');
      const blok = (b, c) => ['<<<<<<< HEAD', ...b, '=======', ...c, '>>>>>>> ' + nama];
      if (dasar != null && A.length === B.length && A.length === C.length) {
        const o = []; let konflik = false;
        for (let i = 0; i < A.length; i++) {
          if (B[i] === C[i] || A[i] === C[i]) { o.push(B[i]); continue; }
          if (A[i] === B[i]) { o.push(C[i]); continue; }
          let j = i; while (j < A.length && A[j] !== B[j] && A[j] !== C[j] && B[j] !== C[j]) j++;
          o.push(...blok(B.slice(i, j), C.slice(i, j))); konflik = true; i = j - 1;
        }
        return [o.join('\n'), konflik];
      }
      let d = 0; while (d < Math.min(B.length, C.length) && B[d] === C[d]) d++;
      let e = 0; while (e < Math.min(B.length, C.length) - d && B[B.length - 1 - e] === C[C.length - 1 - e]) e++;
      return [[...B.slice(0, d), ...blok(B.slice(d, B.length - e), C.slice(d, C.length - e)), ...B.slice(B.length - e)].join('\n'), true];
    }
    lakukanMerge(h, nama, pesan, noff) {
      const s = this.s, kini = this.ujung();
      if (s.gabung) throw 'error: Merging is not possible because you have unmerged files.\nfatal: Exiting because of an unresolved conflict.';
      if (!h) throw `merge: ${nama} - not something we can merge`;
      if (!kini) { this.pindahUjung(h); this.keluarkan(h); return 'Fast-forward'; }
      if (this.leluhur(kini).has(h)) return 'Already up to date.';
      const hal = this.halangan(h);
      if (hal.length) throw `error: Your local changes to the following files would be overwritten by merge:\n\t${hal.join('\n\t')}\nPlease commit your changes or stash them before you merge.\nAborting`;
      if (this.leluhur(h).has(kini) && !noff) {
        const r = this.ringkas(this.pohon(kini), this.pohon(h));
        this.keluarkan(h); this.pindahUjung(h);
        return `Updating ${kini}..${h}\nFast-forward\n${r}`;
      }
      const L = this.leluhur(kini); let dasar = null;
      this.leluhur(h).forEach(x => { if (L.has(x) && (!dasar || s.commits[x].t > s.commits[dasar].t)) dasar = x; });
      const o = this.pohon(dasar), a = this.pohon(kini), b = this.pohon(h), hasil = {}, konflik = [];
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach(f => {
        if (a[f] === b[f] || o[f] === b[f]) { if (f in a) hasil[f] = a[f]; return; }
        if (o[f] === a[f]) { if (f in b) hasil[f] = b[f]; return; }
        const [isi, k] = this.gabungIsi(o[f], a[f], b[f], nama); hasil[f] = isi; if (k) konflik.push(f);
      });
      const bebas = {}; Object.keys(s.files).forEach(f => { if (!(f in s.index)) bebas[f] = s.files[f]; });
      s.files = Object.assign(bebas, salin(hasil)); s.index = salin(hasil);
      if (konflik.length) {
        konflik.forEach(f => { if (f in a) s.index[f] = a[f]; else delete s.index[f]; });
        s.gabung = { h, nama, konflik, pesan };
        return konflik.map(f => `Auto-merging ${f}\nCONFLICT (content): Merge conflict in ${f}`).join('\n') + '\nAutomatic merge failed; fix conflicts and then commit the result.';
      }
      this.pindahUjung(this.tambahCommit(pesan, hasil, [kini, h]));
      return `Merge made by the 'ort' strategy.\n${this.ringkas(a, hasil)}`;
    }

    /* ---------- terminal ---------- */
    pecah(b) {
      const r = [];
      b.replace(/"((?:[^"\\]|\\.)*)"|'([^']*)'|(>>|>)|([^\s"'>]+)/g, (m, d, t, o, k) => {
        r.push(d !== undefined ? d.replace(/\\"/g, '"') : t !== undefined ? t : o || k);
      });
      return r;
    }
    jalan(baris) {
      const simpan = salin(this.s);
      baris = baris.trim();
      if (!baris || baris[0] === '#') return { out: '', ok: true };
      if (!/^echo|^teman/.test(baris)) baris = baris.replace(/\s+#\s.*$/, '');
      try {
        const a = this.pecah(baris), p = a[0];
        if (p === 'git') return { out: this.git(a.slice(1)) || '', ok: true };
        if (p === 'gh') return { out: this.gh(a.slice(1)) || '', ok: true };
        if (this['sh_' + p]) return { out: this['sh_' + p](a.slice(1)) || '', ok: true };
        throw `${p}: perintah ini tidak ada di simulator. Ketik "help" untuk daftar perintah.`;
      } catch (e) {
        if (typeof e === 'string') return { out: e, ok: false };
        this.s = simpan;
        return { out: 'Simulator gagal membaca perintah itu: ' + e.message, ok: false };
      }
    }
    sh_help() {
      return 'File   : ls, cat <file>, echo "isi" > file, echo "isi" >> file, rm <file>, touch <file>\n'
        + 'Git    : init clone status add restore commit log diff show branch switch checkout\n'
        + '         merge push pull fetch revert reset remote config rm stash\n'
        + 'GitHub : gh repo create <nama>, gh repo fork <url>, gh pr create --title "..", gh pr merge\n'
        + 'Tim    : teman <file> "isi baru" "pesan commit"   (simulasi: Alice push ke GitHub)\n'
        + 'Lain   : clear, help';
    }
    sh_ls() { return Object.keys(this.s.files).sort().join('\n'); }
    sh_pwd() { return '/home/kamu/' + this.s.folder; }
    sh_cd(a) { if (a[0]) this.s.folder = a[0]; }
    sh_mkdir() { return ''; }
    sh_cat(a) { if (!(a[0] in this.s.files)) throw `cat: ${a[0]}: No such file or directory`; return this.s.files[a[0]]; }
    sh_touch(a) { a.forEach(f => { if (!(f in this.s.files)) this.s.files[f] = ''; }); }
    sh_rm(a) {
      a.filter(x => x[0] !== '-').forEach(f => {
        const k = Object.keys(this.s.files).filter(x => x === f || x.startsWith(f.replace(/\/?$/, '/')));
        if (!k.length) throw `rm: cannot remove '${f}': No such file or directory`;
        k.forEach(x => delete this.s.files[x]);
      });
    }
    sh_echo(a) {
      const i = a.findIndex(x => x === '>' || x === '>>');
      if (i < 0) return a.join(' ');
      const isi = a.slice(0, i).filter(x => x !== '-e').join(' ').replace(/\\n/g, '\n'), f = a[i + 1];
      if (!f) throw "syntax error near unexpected token `newline'";
      this.s.files[f] = a[i] === '>>' && this.s.files[f] ? this.s.files[f] + '\n' + isi : isi;
    }
    sh_teman(a) { // simulasi: rekan satu tim push ke GitHub
      const hulu = a[a.length - 1] === '--upstream'; if (hulu) a.pop();
      const url = this.s.remotes[hulu ? 'upstream' : 'origin'];
      if (!url) throw 'teman: belum ada remote ' + (hulu ? 'upstream' : 'origin');
      const b = this.s.server[url].branches, h = b.main, t = salin(this.pohon(h)), pesan = a[2] || 'Ubah ' + a[0];
      t[a[0]] = (a[1] || '').replace(/\\n/g, '\n');
      b.main = this.tambahCommit(pesan, t, h ? [h] : [], 'Alice');
      return `(simulasi) Alice push 1 commit ke ${hulu ? 'repository asli' : 'GitHub'}: ${pesan}`;
    }
    sh_laptopbaru() { // khusus skenario: kosongkan sisi local, isi GitHub tetap
      Object.assign(this.s, { ada: false, files: {}, index: {}, branches: {}, head: 'main', lepas: null, remotes: {}, lacak: {}, upstream: {}, gabung: null, folder: '~' });
    }
    perlu() { if (!this.s.ada) throw 'fatal: not a git repository (or any of the parent directories): .git'; }

    /* ---------- GitHub CLI ---------- */
    gh(a) {
      const s = this.s, x = a[0] + ' ' + a[1];
      if (x === 'repo create') {
        const url = `https://github.com/kamu/${a[2] || s.folder}.git`;
        if (!s.server[url]) s.server[url] = { branches: {} };
        return `✓ Created repository kamu/${a[2] || s.folder} on GitHub\n  ${url}`;
      }
      if (x === 'repo fork') {
        const url = (a[2] || '').replace(/^(?!https)/, 'https://github.com/').replace(/(\.git)?$/, '.git');
        if (!s.server[url]) throw `GraphQL: Could not resolve to a Repository: ${a[2]}`;
        const f = url.replace(/github\.com\/[^/]+/, 'github.com/kamu');
        s.server[f] = { branches: salin(s.server[url].branches), fork: url };
        return `✓ Created fork\n  ${f}`;
      }
      this.perlu();
      const url = s.remotes.origin; if (!url) throw 'no git remotes found';
      const srv = s.server[url], tuju = srv.fork || url;
      if (x === 'pr create') {
        const b = s.head;
        if (b === 'main' && !srv.fork) throw 'pull request create failed: kamu masih di main. Buat branch dulu.';
        if (!srv.branches[b]) throw `pull request create failed: branch ${b} belum di-push ke GitHub.`;
        const i = a.indexOf('--title');
        s.pr.push({ no: s.pr.length + 1, judul: i > 0 ? a[i + 1] : s.commits[srv.branches[b]].pesan, dari: b, asal: url, tuju, buka: true });
        return `Creating pull request for ${b} into main\n  ${tuju.replace('.git', '')}/pull/${s.pr.length}`;
      }
      if (x === 'pr merge') {
        const p = s.pr.find(p => p.buka); if (!p) throw 'no open pull requests found';
        const T = s.server[p.tuju].branches, h = s.server[p.asal].branches[p.dari], sim = new GitSim();
        sim.s = salin(s); Object.assign(sim.s, { branches: { main: T.main }, head: 'main', lepas: null, gabung: null, files: {}, index: {} });
        sim.keluarkan(T.main);
        sim.lakukanMerge(h, p.dari, `Merge pull request #${p.no} dari ${p.dari}`, true);
        if (sim.s.gabung) throw 'X Pull request belum bisa di-merge: ada conflict. Selesaikan dulu di branch-mu.';
        s.commits = sim.s.commits; s.n = sim.s.n; s.jam = sim.s.jam; T.main = sim.s.branches.main; p.buka = false;
        return `✓ Merged pull request #${p.no} (${p.judul})`;
      }
      if (x === 'pr list') return s.pr.map(p => `#${p.no}  ${p.judul}  ${p.dari}  ${p.buka ? 'OPEN' : 'MERGED'}`).join('\n') || 'no open pull requests';
      throw 'gh: perintah ini tidak ada di simulator.';
    }

    /* ---------- perintah git ---------- */
    git(a) {
      const c = a.shift();
      if (!c) return 'usage: git <command> [<args>]';
      if (c === '--version' || c === 'version') return 'git version 2.47.0 (simulator)';
      const f = this['g_' + c.replace(/-/g, '_')];
      if (!f) throw `git: '${c}' is not a git command (atau belum ada di simulator). Ketik "help".`;
      if (!['init', 'clone', 'config'].includes(c)) this.perlu();
      return f.call(this, a, this.s);
    }
    g_config(a, s) {
      const k = a.filter(x => !x.startsWith('--'));
      if (a.includes('--list')) return Object.entries(s.config).map(([k, v]) => `${k.toLowerCase()}=${v}`).join('\n');
      if (k.length === 1) return s.config[k[0]] || '';
      s.config[k[0]] = k[1];
    }
    g_init(a, s) {
      if (s.ada) return 'Reinitialized existing Git repository';
      s.ada = true; s.head = s.config['init.defaultBranch'] || 'main';
      return `Initialized empty Git repository in /home/kamu/${s.folder}/.git/`;
    }
    g_clone(a, s) {
      const url = a[0];
      if (!url) throw 'fatal: You must specify a repository to clone.';
      if (!s.server[url]) throw `remote: Repository not found.\nfatal: repository '${url}' not found`;
      if (s.ada) throw 'fatal: simulator hanya memuat satu repository local. Tekan "Ulang dari awal" dulu.';
      const nama = url.split('/').pop().replace('.git', ''), B = s.server[url].branches;
      Object.assign(s, { ada: true, folder: nama, files: {}, index: {}, head: 'main' });
      s.remotes.origin = url;
      Object.entries(B).forEach(([b, h]) => { s.lacak['origin/' + b] = h; });
      if (B.main) { s.branches.main = B.main; s.upstream.main = 'origin/main'; this.keluarkan(B.main); }
      return `Cloning into '${nama}'...\nremote: Enumerating objects, done.\nReceiving objects: 100%, done.`;
    }
    g_status(a, s) {
      const r = this.status(), o = [s.lepas ? `HEAD detached at ${s.lepas}` : `On branch ${s.head}`], up = s.upstream[s.head], k = this.ujung();
      if (up && s.lacak[up] && k && !s.lepas) {
        const L = this.leluhur(k), R = this.leluhur(s.lacak[up]);
        const d = [...L].filter(x => !R.has(x)).length, b = [...R].filter(x => !L.has(x)).length;
        o.push(d && b ? `Your branch and '${up}' have diverged,\nand have ${d} and ${b} different commits each, respectively.`
          : d ? `Your branch is ahead of '${up}' by ${jamak(d, 'commit')}.\n  (use "git push" to publish your local commits)`
            : b ? `Your branch is behind '${up}' by ${jamak(b, 'commit')}, and can be fast-forwarded.\n  (use "git pull" to update your local branch)`
              : `Your branch is up to date with '${up}'.`);
      }
      const daftar = (judul, saran, isi) => isi.length && o.push(`\n${judul}:\n  (use "${saran}")\n` + isi.map(x => '\t' + x).join('\n'));
      if (!k) o.push('\nNo commits yet');
      if (s.gabung) o.push(r.konflik.length ? '\nYou have unmerged paths.\n  (fix conflicts and run "git commit")' : '\nAll conflicts fixed but you are still merging.\n  (use "git commit" to conclude merge)');
      daftar('Changes to be committed', 'git restore --staged <file>..." to unstage', r.staged.map(x => `${x[1]}:   ${x[0]}`));
      daftar('Unmerged paths', 'git add <file>..." to mark resolution', r.konflik.map(x => `both modified:   ${x}`));
      daftar('Changes not staged for commit', 'git add <file>..." to update what will be committed', r.ubah.map(x => `${x[1]}:   ${x[0]}`));
      daftar('Untracked files', 'git add <file>..." to include in what will be committed', r.baru);
      if (!r.staged.length && !r.konflik.length && !s.gabung) o.push('\n' + (r.ubah.length ? 'no changes added to commit (use "git add" and/or "git commit -a")'
        : r.baru.length ? 'nothing added to commit but untracked files present (use "git add" to track)'
          : k ? 'nothing to commit, working tree clean' : 'nothing to commit (create/copy files and use "git add" to track)'));
      return o.join('\n').replace(/(to unstage|to mark resolution|to update what will be committed|to include in what will be committed)"\)/g, '$1)');
    }
    g_add(a, s) {
      if (!a.length) throw 'Nothing specified, nothing added.';
      const semua = a.includes('.') || a.includes('-A') || a.includes('--all'), paksa = a.includes('-f');
      const ada = [...new Set([...Object.keys(s.files), ...Object.keys(s.index)])];
      let pilih = [];
      if (semua) pilih = ada.filter(f => f in s.index || !this.abaikan(f));
      else a.filter(p => p[0] !== '-').forEach(p => {
        const re = new RegExp('^' + rx(p.replace(/\/$/, '')).replace(/\*/g, '.*') + '(/.*)?$'), k = ada.filter(f => re.test(f));
        if (!k.length) throw `fatal: pathspec '${p}' did not match any files`;
        if (!paksa && k.every(f => this.abaikan(f) && !(f in s.index))) throw `The following paths are ignored by one of your .gitignore files:\n${p}\nhint: Use -f if you really want to add them.`;
        pilih.push(...k.filter(f => f in s.index || paksa || !this.abaikan(f)));
      });
      pilih.forEach(f => {
        if (f in s.files) s.index[f] = s.files[f]; else delete s.index[f];
        if (s.gabung) s.gabung.konflik = s.gabung.konflik.filter(x => x !== f);
      });
    }
    g_rm(a, s) {
      const simpan = a.includes('--cached'), o = [];
      a.filter(x => x[0] !== '-').forEach(p => {
        const k = Object.keys(s.index).filter(f => f === p || f.startsWith(p.replace(/\/?$/, '/')));
        if (!k.length) throw `fatal: pathspec '${p}' did not match any files`;
        k.forEach(f => { delete s.index[f]; if (!simpan) delete s.files[f]; o.push(`rm '${f}'`); });
      });
      return o.join('\n');
    }
    g_restore(a, s) {
      const st = a.includes('--staged'), t = this.pohon(this.ujung());
      let k = a.filter(x => x[0] !== '-'); if (k[0] === '.') k = Object.keys(s.index);
      if (!k.length) throw 'fatal: you must specify path(s) to restore';
      k.forEach(f => {
        if (!(f in s.index) && !(st && f in t)) throw `error: pathspec '${f}' did not match any file(s) known to git`;
        if (!st) s.files[f] = s.index[f]; else if (f in t) s.index[f] = t[f]; else delete s.index[f];
      });
    }
    g_commit(a, s) {
      let pesan = null;
      a.forEach((x, i) => { if (/^-a?m$/.test(x) || x === '--message') pesan = a[i + 1]; });
      if (a.some(x => /^-a/.test(x) || x === '--all')) Object.keys(s.index).forEach(f => { if (f in s.files) s.index[f] = s.files[f]; else delete s.index[f]; });
      if (!s.config['user.name'] || !s.config['user.email']) throw 'Author identity unknown\n\n*** Please tell me who you are.\n\nRun\n  git config --global user.email "you@example.com"\n  git config --global user.name "Your Name"';
      if (s.gabung && s.gabung.konflik.length) throw "error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nfatal: Exiting because of an unresolved conflict.";
      const k = this.ujung();
      if (a.includes('--amend')) {
        if (!k) throw 'fatal: You have nothing to amend.';
        const c = s.commits[k], h = this.tambahCommit(pesan || c.pesan, s.index, c.parents.slice());
        this.pindahUjung(h);
        return `[${s.head} ${h}] ${pesan || c.pesan}\n${this.ringkas(this.pohon(c.parents[0]), s.index)}`;
      }
      if (!s.gabung && sama(Object.entries(this.pohon(k)).sort(), Object.entries(s.index).sort())) throw this.g_status([], s);
      if (pesan === null && s.gabung) pesan = s.gabung.pesan;
      if (pesan === null) throw 'Simulator tidak membuka editor teks. Pakai: git commit -m "pesan"';
      if (!pesan) throw 'Aborting commit due to empty commit message.';
      const h = this.tambahCommit(pesan, s.index, k ? (s.gabung ? [k, s.gabung.h] : [k]) : []);
      s.gabung = null; this.pindahUjung(h);
      return `[${s.lepas ? 'detached HEAD' : s.head}${k ? '' : ' (root-commit)'} ${h}] ${pesan}\n${this.ringkas(this.pohon(k), s.index)}`;
    }
    label(h) {
      const s = this.s, r = [];
      if (this.ujung() === h) r.push(s.lepas ? 'HEAD' : `HEAD -> ${s.head}`);
      Object.entries(s.lacak).forEach(([b, x]) => { if (x === h) r.push(b); });
      Object.entries(s.branches).forEach(([b, x]) => { if (x === h && (b !== s.head || s.lepas)) r.push(b); });
      return r.length ? ` (${r.join(', ')})` : '';
    }
    g_log(a, s) {
      if (!this.ujung()) throw `fatal: your current branch '${s.head}' does not have any commits yet`;
      const ref = a.find(x => x[0] !== '-');
      const awal = a.includes('--all') ? [this.ujung(), ...Object.values(s.branches), ...Object.values(s.lacak)] : [ref ? this.cari(ref) : this.ujung()];
      if (awal.includes(null)) throw `fatal: ambiguous argument '${ref}': unknown revision`;
      const k = new Set(); awal.forEach(h => this.leluhur(h).forEach(x => k.add(x)));
      let d = [...k].sort((x, y) => s.commits[y].t - s.commits[x].t);
      const n = a.map(x => x.match(/^-n?(\d+)$/)).find(Boolean); if (n) d = d.slice(0, +n[1]);
      if (a.includes('--graph')) return this.grafik(d);
      return d.map(h => a.includes('--oneline') ? `${h}${this.label(h)} ${s.commits[h].pesan}`
        : `commit ${h}${this.label(h)}\nAuthor: ${s.commits[h].penulis}\n\n    ${s.commits[h].pesan}\n`).join('\n');
    }
    grafik(d) {
      const s = this.s, lajur = [], o = [];
      d.forEach(h => {
        let i = lajur.indexOf(h); if (i < 0) { i = lajur.length; lajur.push(h); }
        o.push(lajur.map((x, j) => (j === i ? '*' : '|')).join(' ') + ` ${h}${this.label(h)} ${s.commits[h].pesan}`);
        const p = s.commits[h].parents; lajur[i] = p[0];
        if (p[1] && !lajur.includes(p[1])) { lajur.splice(i + 1, 0, p[1]); o.push(lajur.slice(0, i + 1).map(() => '|').join(' ') + '\\'); }
        for (let j = lajur.length - 1; j >= 0; j--) {
          if (!lajur[j]) lajur.splice(j, 1);
          else if (lajur.indexOf(lajur[j]) !== j) { lajur.splice(j, 1); o.push(lajur.slice(0, j).map(() => '|').join(' ') + '/'); }
        }
      });
      return o.join('\n');
    }
    g_diff(a, s) {
      const k = a.filter(x => x[0] !== '-');
      if (a.includes('--staged') || a.includes('--cached')) return this.bedaPohon(this.pohon(this.ujung()), s.index);
      const w = {}; Object.keys(s.index).forEach(f => { if (f in s.files) w[f] = s.files[f]; });
      const [x, y] = k.length && k[0].includes('..') ? k[0].split('..') : k;
      if (x && this.cari(x)) return this.bedaPohon(this.pohon(this.cari(x)), y ? this.pohon(this.cari(y)) : w);
      if (x) { const ambil = o => (x in o ? { [x]: o[x] } : {}); return this.bedaPohon(ambil(s.index), ambil(w)); }
      return this.bedaPohon(s.index, w);
    }
    g_show(a, s) {
      const h = this.cari(a[0] || 'HEAD'); if (!h) throw `fatal: ambiguous argument '${a[0]}': unknown revision`;
      const c = s.commits[h];
      return `commit ${h}\nAuthor: ${c.penulis}\n\n    ${c.pesan}\n\n${this.bedaPohon(this.pohon(c.parents[0]), c.tree)}`;
    }
    g_branch(a, s) {
      const k = a.filter(x => x[0] !== '-'), o = a.filter(x => x[0] === '-').join('');
      if (/-[dD]/.test(o)) {
        const b = k[0], h = s.branches[b];
        if (!h) throw `error: branch '${b}' not found`;
        if (b === s.head) throw `error: cannot delete branch '${b}' used by worktree at '/home/kamu/${s.folder}'`;
        if (/-d/.test(o) && !this.leluhur(this.ujung()).has(h)) throw `error: the branch '${b}' is not fully merged\nhint: If you are sure you want to delete it, run 'git branch -D ${b}'`;
        delete s.branches[b]; delete s.upstream[b];
        return `Deleted branch ${b} (was ${h}).`;
      }
      if (/-[mM]/.test(o)) {
        const l = s.head, b = k[0]; if (b === l) return '';
        if (s.branches[l]) { s.branches[b] = s.branches[l]; delete s.branches[l]; }
        if (s.upstream[l]) { s.upstream[b] = s.upstream[l]; delete s.upstream[l]; }
        s.head = b; return '';
      }
      if (k.length) {
        if (s.branches[k[0]]) throw `fatal: a branch named '${k[0]}' already exists`;
        const h = k[1] ? this.cari(k[1]) : this.ujung(); if (!h) throw `fatal: not a valid object name: '${k[1] || s.head}'`;
        s.branches[k[0]] = h; return '';
      }
      const d = Object.keys(s.branches).sort().map(b => (b === s.head && !s.lepas ? '* ' : '  ') + b);
      if (/-a/.test(o)) Object.keys(s.lacak).forEach(b => d.push('  remotes/' + b));
      return d.join('\n');
    }
    pindah(b, s) {
      const h = s.branches[b];
      if (s.gabung) throw 'fatal: cannot switch branch while merging';
      const hal = this.halangan(h);
      if (hal.length) throw `error: Your local changes to the following files would be overwritten by checkout:\n\t${hal.join('\n\t')}\nPlease commit your changes or stash them before you switch branches.\nAborting`;
      const r = this.status(), bawa = {};
      [...r.staged, ...r.ubah].forEach(([f]) => { bawa[f] = [s.files[f], s.index[f]]; });
      this.keluarkan(h);
      Object.entries(bawa).forEach(([f, [w, i]]) => {
        if (w === undefined) delete s.files[f]; else s.files[f] = w;
        if (i === undefined) delete s.index[f]; else s.index[f] = i;
      });
      s.head = b; s.lepas = null;
      return `Switched to branch '${b}'`;
    }
    g_switch(a, s) {
      const i = a.findIndex(x => x === '-c' || x === '--create');
      if (i >= 0) {
        const b = a[i + 1]; if (!b) throw "error: switch `c' requires a value";
        if (s.branches[b]) throw `fatal: a branch named '${b}' already exists`;
        if (this.ujung()) s.branches[b] = this.ujung();
        s.head = b; s.lepas = null; return `Switched to a new branch '${b}'`;
      }
      const b = a[0];
      if (b === s.head && !s.lepas) return `Already on '${b}'`;
      if (s.branches[b]) return this.pindah(b, s);
      if (!s.lacak['origin/' + b]) throw `fatal: invalid reference: ${b}`;
      s.branches[b] = s.lacak['origin/' + b]; s.upstream[b] = 'origin/' + b;
      return this.pindah(b, s) + `\nbranch '${b}' set up to track 'origin/${b}'.`;
    }
    g_checkout(a, s) {
      if (a[0] === '-b') return this.g_switch(['-c', a[1]], s);
      if (a[0] === '--') return this.g_restore(a.slice(1), s);
      if (s.branches[a[0]] || s.lacak['origin/' + a[0]]) return this.g_switch(a, s);
      const h = this.cari(a[0]); if (!h) throw `error: pathspec '${a[0]}' did not match any file(s) known to git`;
      this.keluarkan(h); s.lepas = h;
      return `Note: switching to '${h}'.\n\nYou are in 'detached HEAD' state.`;
    }
    g_merge(a, s) {
      if (a.includes('--abort')) { if (!s.gabung) throw 'fatal: There is no merge to abort'; s.gabung = null; this.keluarkan(this.ujung()); return ''; }
      const b = a.find(x => x[0] !== '-'); if (!b) throw 'fatal: No branch specified';
      return this.lakukanMerge(this.cari(b), b, `Merge branch '${b}'`, a.includes('--no-ff'));
    }
    g_remote(a, s) {
      if (a[0] === 'add') {
        if (s.remotes[a[1]]) throw `error: remote ${a[1]} already exists.`;
        s.remotes[a[1]] = a[2]; if (!s.server[a[2]]) s.server[a[2]] = { branches: {} };
        return '';
      }
      if (a[0] === 'remove') { delete s.remotes[a[1]]; return ''; }
      if (a[0] === '-v') return Object.entries(s.remotes).map(([n, u]) => `${n}\t${u} (fetch)\n${n}\t${u} (push)`).join('\n');
      return Object.keys(s.remotes).join('\n');
    }
    g_fetch(a, s) {
      const r = a.find(x => x[0] !== '-') || 'origin', url = s.remotes[r], o = [];
      if (!url) throw `fatal: '${r}' does not appear to be a git repository`;
      Object.entries(s.server[url].branches).forEach(([b, h]) => {
        const k = `${r}/${b}`; if (s.lacak[k] === h) return;
        o.push(s.lacak[k] ? `   ${s.lacak[k]}..${h}  ${b} -> ${k}` : ` * [new branch]      ${b} -> ${k}`); s.lacak[k] = h;
      });
      return o.length ? `From ${url}\n${o.join('\n')}` : '';
    }
    g_pull(a, s) {
      const k = a.filter(x => x[0] !== '-'), up = s.upstream[s.head] || '', r = k[0] || up.split('/')[0] || 'origin';
      if (!s.remotes[r]) throw `fatal: '${r}' does not appear to be a git repository`;
      if (!k.length && !up) throw 'There is no tracking information for the current branch.\nPlease specify which branch you want to merge with.\n\n    git pull <remote> <branch>';
      const b = k[1] || up.split('/').slice(1).join('/') || s.head, o = this.g_fetch([r], s), h = s.lacak[`${r}/${b}`];
      if (!h) throw `fatal: couldn't find remote ref ${b}`;
      const m = this.lakukanMerge(h, `${r}/${b}`, `Merge branch '${b}' of ${s.remotes[r]}`);
      return (o ? o + '\n' : '') + m;
    }
    g_push(a, s) {
      const u = a.includes('-u') || a.includes('--set-upstream'), k = a.filter(x => x[0] !== '-');
      const r = k[0] || 'origin', b = k[1] || s.head, url = s.remotes[r], t = `${r}/${b}`;
      if (!url) throw `fatal: '${r}' does not appear to be a git repository\nfatal: Could not read from remote repository.`;
      if (!k.length && !s.upstream[b]) throw `fatal: The current branch ${b} has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin ${b}`;
      const h = s.branches[b], B = s.server[url].branches, l = B[b];
      if (!h) throw `error: src refspec ${b} does not match any`;
      if (l && l !== h && !this.leluhur(h).has(l) && !a.includes('--force') && !a.includes('-f'))
        throw `To ${url}\n ! [rejected]        ${b} -> ${b} (${s.lacak[t] === l ? 'non-fast-forward' : 'fetch first'})\nerror: failed to push some refs to '${url}'\nhint: Updates were rejected because the remote contains work that you do not\nhint: have locally. Use 'git pull' before pushing again.`;
      if (u) s.upstream[b] = t;
      const ekor = u ? `\nbranch '${b}' set up to track '${t}'.` : '';
      B[b] = h; s.lacak[t] = h;
      if (l === h) return 'Everything up-to-date' + ekor;
      return `To ${url}\n${l ? `   ${l}..${h}  ${b} -> ${b}` : ` * [new branch]      ${b} -> ${b}`}${ekor}`;
    }
    g_revert(a, s) {
      const r = a.find(x => x[0] !== '-'), h = this.cari(r); if (!h) throw `fatal: bad revision '${r}'`;
      if (!this.bersih()) throw 'error: your local changes would be overwritten by revert.\nhint: commit your changes or stash them to proceed.';
      const c = s.commits[h]; if (c.parents.length > 1) throw `error: commit ${h} is a merge but no -m option was given.\nfatal: revert failed`;
      const p = this.pohon(c.parents[0]), lama = this.pohon(this.ujung()), k = salin(lama);
      new Set([...Object.keys(p), ...Object.keys(c.tree)]).forEach(f => {
        if (p[f] === c.tree[f]) return;
        const [isi, bentrok] = this.gabungIsi(c.tree[f], k[f], p[f], 'parent of ' + h);
        if (bentrok) throw `error: could not revert ${h}... ${c.pesan}\nhint: ${f} sudah berubah lagi setelah commit itu.`;
        if (isi === undefined) delete k[f]; else k[f] = isi;
      });
      const n = this.tambahCommit(`Revert "${c.pesan}"`, k, [this.ujung()]);
      this.keluarkan(n); this.pindahUjung(n);
      return `[${s.head} ${n}] Revert "${c.pesan}"\n${this.ringkas(lama, k)}`;
    }
    g_reset(a, s) {
      const r = a.find(x => x[0] !== '-') || 'HEAD', h = this.cari(r);
      if (!h) { if (r in s.index) return this.g_restore(['--staged', r], s); throw `fatal: ambiguous argument '${r}': unknown revision`; }
      if (a.includes('--hard')) { this.keluarkan(h); s.gabung = null; } else if (!a.includes('--soft')) s.index = salin(this.pohon(h));
      this.pindahUjung(h);
      return a.includes('--hard') ? `HEAD is now at ${h} ${s.commits[h].pesan}` : '';
    }
    g_stash(a, s) {
      if (a[0] === 'pop') { const x = s.stash.pop(); if (!x) throw 'No stash entries found.'; Object.assign(s.files, x); return 'Dropped refs/stash@{0}'; }
      const r = this.status(), x = {};
      [...r.staged, ...r.ubah].forEach(([f]) => { if (f in s.files) x[f] = s.files[f]; });
      if (!Object.keys(x).length) return 'No local changes to save';
      s.stash.push(x); this.keluarkan(this.ujung());
      return `Saved working directory and index state WIP on ${s.head}`;
    }
  }
  root.GitSim = GitSim;
  if (typeof module !== 'undefined') module.exports = { GitSim };
})(typeof window !== 'undefined' ? window : globalThis);

# Git dan GitHub untuk Data Science
pendek: Git & GitHub
ringkas: Melacak perubahan, bekerja bersama tim, dan menyimpan karya dengan rapi.

## Kenapa perlu Git
:::gampang
Pernah main game yang bisa di-**save**? Kalau kalah, kamu tinggal balik ke save terakhir.

**Git** itu tombol save untuk kodinganmu. Setiap kali kodenya sudah oke, kamu save. Kalau besok kodenya rusak, kamu balik ke save kemarin.

**GitHub** itu tempat menaruh semua save itu di internet, supaya teman bisa lihat dan laptop rusak pun kodenya aman.
:::
Bayangkan kamu mengerjakan analisis penjualan selama seminggu. Tanpa alat bantu, isi foldermu biasanya berakhir seperti ini:

```
analisis_final.ipynb
analisis_final_v2.ipynb
analisis_final_v2_REVISI.ipynb
analisis_final_v2_REVISI_beneran.ipynb
```

Folder seperti itu bikin bingung. Ada tiga pertanyaan yang tidak bisa dijawab:

- **Mana yang paling baru?** Namanya saja tidak jelas. `v2` atau `REVISI` dulu?
- **Siapa yang mengubah?** Kalau dikerjakan berdua, tidak ketahuan siapa menulis apa.
- **Bisa balik ke kemarin?** Kalau hari ini rusak, kamu cuma bisa menebak file mana yang masih jalan.

Dengan Git, filenya cukup **satu**: `analisis.ipynb`. Semua versi lamanya disimpan rapi oleh Git di belakang layar.

### Git dan GitHub itu dua hal berbeda

| | Git | GitHub |
|---|---|---|
| Apa itu | Program yang menyimpan riwayat perubahan | Situs untuk menaruh hasil Git |
| Letaknya | Di laptopmu | Di internet |
| Butuh internet? | Tidak, kecuali saat kirim atau ambil | Ya |
| Dipakai untuk | Menyimpan versi, mencoba ide baru, melihat riwayat | Berbagi kode dan kerja bareng teman |
| Saingannya | Mercurial, SVN | GitLab, Bitbucket |

Git bisa dipakai sendiri tanpa GitHub. Tetapi GitHub tidak bisa apa-apa tanpa Git.

:::analogi
Git itu seperti **kamera**: memotret kondisi kodemu. GitHub itu seperti **album di internet**: tempat fotonya dipajang supaya orang lain bisa lihat.
:::

### Empat alasan data scientist butuh Git

1. **Bisa balik ke versi lama.** Minggu lalu modelmu benar 87%, hari ini cuma 81%. Dengan Git, kamu bisa lihat apa yang berubah, lalu kembali ke versi yang bagus.
2. **Hasilnya bisa diulang.** Kalau laporanmu mencatat "dibuat dari save nomor `9f8e7d`", siapa pun bisa mengambil kode yang sama persis.
3. **Enak kerja bareng.** Beberapa orang bisa mengerjakan project yang sama tanpa saling menghapus. Kalau bentrok, Git memberi tahu.
4. **Jadi bukti kerja.** Perekrut bisa melihat hasil kerjamu di GitHub.

:::diskusi Kalau Google Drive juga punya riwayat versi, kenapa tidak pakai itu saja?
Google Drive menyimpan versi **per file**, otomatis, tanpa catatan. Git menyimpan **satu project sekaligus**, dan kamu menulis catatan di setiap save. Kamu juga bisa membuat "jalur percobaan" lalu menggabungkannya. Untuk kodingan, tiga hal itu penting.
:::

## Local, remote, dan tiga area Git
:::gampang
Bayangkan mau mengirim paket:

1. Barang berserakan di **meja**. Ini file yang sedang kamu edit.
2. Kamu pilih barang, masukkan ke **kardus**. Ini `git add`.
3. Kardusnya **dilakban dan diberi label**. Ini `git commit`.
4. Kardusnya **dikirim lewat kurir**. Ini `git push`. Baru sekarang temanmu bisa melihat.

Semua perintah Git di bab ini cuma memindahkan barang dari satu tempat ke tempat berikutnya.
:::
**Repository** (biasa disingkat *repo*) itu folder project yang diawasi Git. Satu project biasanya ada di dua tempat:

- **Local**: yang ada di laptopmu. Bisa dipakai tanpa internet.
- **Remote**: yang ada di GitHub. Nama panggilannya `origin`. Di sinilah kamu dan teman-teman saling bertukar kode.

Tiga perintah untuk memindahkan kode di antara keduanya:

| Perintah | Arah | Kapan dipakai |
|---|---|---|
| `git clone` | GitHub → laptop | Sekali di awal, untuk menyalin semuanya |
| `git push` | laptop → GitHub | Setelah commit, supaya teman bisa lihat |
| `git pull` | GitHub → laptop | Sebelum mulai kerja, untuk mengambil yang terbaru |

:::penting
`git commit` cuma menyimpan di **laptopmu**. Teman **belum bisa lihat apa-apa** sampai kamu menjalankan `git push`.
:::

### Tiga area di laptopmu

Di laptopmu sendiri ada tiga tempat. Kalau bagian ini sudah paham, perintah Git lainnya jadi gampang.

1. **Working directory** = meja. File yang kamu lihat dan edit di VS Code.
2. **Staging area** = kardus yang masih terbuka. Isinya perubahan yang sudah kamu pilih dengan `git add`.
3. **Local repository** = lemari berisi kardus yang sudah dilakban. Isinya bertambah setiap kamu `git commit`.

:::analogi
Salah memasukkan barang ke kardus? Tinggal keluarkan lagi sebelum dilakban. Itulah gunanya ada kardus dulu, tidak langsung kirim.
:::

### Kenapa harus lewat kardus dulu?

Misalnya hari ini kamu mengerjakan dua hal: membetulkan error di `cleaning.py` dan mencoba grafik baru di `plot.py`.

Dua hal itu tidak berhubungan, jadi sebaiknya dua kardus: `git add cleaning.py` lalu commit, baru `git add plot.py` lalu commit. Nanti kalau grafiknya ternyata jelek, kamu bisa membuang kardus grafiknya saja. Perbaikan error-nya tetap aman.

Tekan **Berikutnya** di bawah ini. Lihat filenya pindah dari kolom ke kolom.

:::git tiga-area | Perjalanan satu file melewati tiga area
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! gh repo create project-saya
! git remote add origin https://github.com/kamu/project-saya.git
$ echo "def rata(x): return sum(x) / len(x)" > analysis.py
File baru dibuat. Posisinya masih di **meja** (working directory). Git belum mengenalnya, jadi disebut *untracked* (belum diawasi).
echo "..." :: menampilkan teks di terminal
> analysis.py :: mengalihkan teks itu ke dalam file `analysis.py` (isi lama ditimpa; `>>` untuk menambah di bawahnya)
$ git status
`git status` cuma bertanya: "sekarang keadaannya bagaimana?" Tidak mengubah apa pun, jadi aman dipakai sesering mungkin.
git status :: melihat file mana yang berubah dan sudah sampai di mana
$ git add analysis.py
Perubahannya masuk **kardus** (staging area). Yang masuk adalah isi file *saat ini*. Kalau diedit lagi, kamu harus `git add` lagi.
git add :: memasukkan perubahan ke staging
analysis.py :: nama file yang dipilih
$ git status
Sekarang file muncul di bagian *Changes to be committed*. Artinya siap masuk commit berikutnya.
$ git commit -m "Tambah fungsi rata-rata"
Kardusnya dilakban dan masuk lemari (**local repository**). Lihat ada lingkaran baru. Kolom GitHub masih kosong.
git commit :: menyimpan isi staging sebagai satu commit
-m "..." :: *message*, pesan commit. Tanpa `-m`, Git membuka editor teks
$ git push -u origin main
Baru sekarang commit sampai di **GitHub** dan bisa dilihat tim.
git push :: mengirim commit ke remote
-u :: menghubungkan branch local dengan branch di remote, cukup sekali. Berikutnya tinggal `git push`
origin :: nama remote tujuan
main :: nama branch yang dikirim
:::

## Commit dan siklus kerja harian
:::gampang
**Commit** itu seperti **memotret** seluruh project. Sekali jepret, kondisi semua file hari itu tersimpan selamanya.

Di balik setiap foto, kamu menulis catatan kecil: "Tambah grafik penjualan". Jadi nanti gampang mencari foto yang mana.

Kumpulan foto yang berurutan itulah **riwayat** project-mu.
:::
Di dalam satu commit (satu foto) tersimpan:

- **Isi semua file** saat itu.
- **Nomor foto** (namanya *hash*), seperti `9f8e7d`. Dipakai kalau kamu mau kembali ke foto itu. Aslinya panjang, tetapi 7 huruf pertama sudah cukup.
- **Catatan** darimu: apa yang berubah dan kenapa.
- **Nama pemotret dan tanggalnya**.
- **Foto sebelumnya** (namanya *parent* atau induk). Dari sini Git tahu urutannya.

Dua kata yang akan sering muncul:

- **`main`**: nama jalur utama project-mu.
- **`HEAD`**: tanda "**kamu ada di sini**", seperti titik biru di Google Maps. `HEAD -> main` artinya kamu sedang di jalur `main`.

### Yang dilakukan setiap hari

Enam langkah ini diulang terus setiap kali kerja. Lama-lama hafal sendiri:

| Langkah | Perintah | Tujuan |
|---|---|---|
| 1 | `git pull` | Ambil dulu kerjaan terbaru dari teman |
| 2 | Edit | Kerjakan kodemu |
| 3 | `git status` | Lihat apa saja yang berubah |
| 4 | `git add` | Pilih yang mau disimpan |
| 5 | `git commit` | Simpan |
| 6 | `git push` | Kirim ke GitHub |

:::git siklus | Satu hari kerja, dari pull sampai push
Temanmu Alice sudah push satu commit tadi pagi. Kamu mulai bekerja.
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! gh repo create project-saya
! git remote add origin https://github.com/kamu/project-saya.git
! echo "# Analisis penjualan" > README.md
! git add .
! git commit -m "Commit awal"
! git push -u origin main
! teman sales.py "qty = [3, 5, 7]" "Tambah data contoh"
$ git pull
Selalu mulai dari sini. Commit Alice turun ke laptopmu, dan file `sales.py` muncul di working directory.
git pull :: gabungan dari `git fetch` (ambil) dan `git merge` (gabungkan)
$ echo "print(sum(qty))" >> sales.py
Kamu menambah satu baris. File ini sudah dilacak, jadi statusnya *modified*.
>> :: menambahkan teks di akhir file tanpa menghapus isi lama
$ git status
Pastikan hanya file yang kamu maksud yang berubah.
$ git diff
`git diff` memperlihatkan **isi** perubahannya. Baris berawalan `+` ditambahkan, baris berawalan `-` dihapus.
git diff :: membandingkan working directory dengan staging
$ git add sales.py
Pilih perubahan untuk commit.
$ git commit -m "Hitung total qty"
Satu commit, satu tujuan.
$ git push
Kirim ke GitHub. Karena branch sudah terhubung lewat `-u` sebelumnya, cukup `git push` saja.
:::

### Cek pemahaman dari slide

:::diskusi Apa beda Git dan GitHub?
Git itu program di laptop untuk menyimpan versi kode. GitHub itu situs di internet untuk menaruh dan berbagi hasilnya.
:::
:::diskusi Kamu sudah commit tiga kali, tetapi temanmu tidak melihatnya di GitHub. Kenapa?
Karena commit cuma tersimpan di laptopmu. Kamu belum menjalankan `git push`. Kardusnya sudah dilakban, tetapi belum dikirim.
:::
:::diskusi Sebutkan tiga area di Git dan perintah yang memindahkan file antar area.
Meja (working directory) → kardus (staging area) dengan `git add`. Kardus → lemari (local repository) dengan `git commit`.
:::

## Setup pertama kali, init, dan clone
:::gampang
Sebelum dipakai, Git perlu **kenalan** dulu: "Namamu siapa? Emailmu apa?" Cukup sekali per laptop.

Setelah itu ada dua cara mulai:

- Foldernya **sudah ada di laptop**? Pakai `git init`. Artinya "Git, tolong awasi folder ini".
- Project-nya **sudah ada di GitHub**? Pakai `git clone`. Artinya "salin semuanya ke laptopku".
:::
### Kenalan, cukup sekali per laptop

```
git --version
git config --global user.name  "Nama Kamu"
git config --global user.email "kamu@contoh.com"
git config --global init.defaultBranch main
git config --global --list
```

- `git --version` mengecek apakah Git sudah terpasang.
- `user.name` dan `user.email` adalah namamu di setiap commit. Pakai email yang **sama dengan akun GitHub**.
- `init.defaultBranch main` memberi nama jalur utama `main`.
- `--global` artinya berlaku untuk semua project di laptop ini.
- `--list` menampilkan semua pengaturan, buat mengecek.

:::catatan
Kadang `git pull` berhenti dan muncul tulisan *Need to specify how to reconcile divergent branches*. Tenang, itu cuma Git bertanya "mau digabung dengan cara apa?" Jalankan `git config --global pull.rebase false` sekali saja, dan ia tidak akan bertanya lagi.
:::

### Dua cara mulai

**`git init`**: dipakai kalau foldernya sudah ada di laptop. Git membuat folder kecil tersembunyi bernama `.git` untuk menyimpan riwayat.

**`git clone`**: dipakai kalau project-nya sudah ada di GitHub. Semua file **dan riwayatnya** ikut tersalin. Alamat `origin` juga langsung terpasang.

Cara membuat repo di GitHub: klik **+**, pilih **New repository**, isi nama, pilih Public (semua orang bisa lihat) atau Private (hanya kamu), lalu **Create**.

:::git init | Dari folder biasa menjadi repository di GitHub
! echo "import pandas as pd" > analisis.py
$ git status
Folder ini belum diawasi Git, jadi Git bingung. Pesan *not a git repository* paling sering ditemui pemula. Artinya: "ini bukan folder Git".
$ git config --global user.name "Budi"
Isi identitas. Tanpa ini, commit akan ditolak.
git config :: membaca atau mengubah pengaturan Git
--global :: berlaku untuk semua repository di laptop ini
user.name :: nama pengaturan yang diubah
$ git config --global user.email "budi@contoh.com"
Pakai email yang sama dengan akun GitHub.
$ git init
Folder `.git` dibuat. Riwayatnya masih kosong.
git init :: mengubah folder saat ini menjadi repository
$ git branch -M main
Memastikan nama branch utamanya `main`.
git branch :: mengelola branch
-M :: mengganti nama branch aktif (*move*), dipaksa walaupun nama itu sudah ada
$ git add .
Titik berarti semua perubahan di folder ini. Cek dulu dengan `git status` sebelum memakainya.
. :: folder saat ini beserta isinya
$ git commit -m "Commit awal"
Ini commit pertamamu. Belum ada foto sebelumnya, jadi ia berdiri sendiri.
$ gh repo create project-saya
Di kelas, langkah ini dilakukan lewat tombol **New repository** di situs GitHub. `gh` adalah versi terminalnya.
gh :: GitHub CLI, program terpisah dari Git
$ git remote add origin https://github.com/kamu/project-saya.git
Memberi tahu Git alamat repository di GitHub.
git remote add :: mendaftarkan remote baru
origin :: nama panggilan untuk alamat itu
$ git push -u origin main
Kirim commit pertama. Setelah ini repository di GitHub terisi.
:::

:::git clone | Mulai dari repository yang sudah ada
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! gh repo create repo
! git remote add origin https://github.com/kamu/repo.git
! echo "# Repo tim" > README.md
! git add .
! git commit -m "Commit awal"
! echo "print('halo')" > main.py
! git add .
! git commit -m "Tambah main.py"
! git push -u origin main
! laptopbaru
$ git clone https://github.com/kamu/repo.git
Semua isi project disalin ke folder baru bernama `repo`.
git clone :: menyalin repository beserta riwayatnya
https://github.com/kamu/repo.git :: alamat dari tombol **Code** di halaman GitHub
$ cd repo
Masuk ke folder hasil clone. Kalau lupa, perintah berikutnya gagal dengan *not a git repository*.
$ git remote -v
Project hasil clone sudah tahu alamat GitHub-nya. Kamu tidak perlu mendaftarkan lagi.
-v :: *verbose*, menampilkan alamat lengkapnya
$ git log --oneline
Semua riwayatnya ikut, bukan cuma file versi terakhir.
:::

## Operasi dasar: status, add, commit, log, diff
:::gampang
Lima perintah ini yang paling sering kamu pakai. Anggap saja sedang ngobrol dengan Git:

- `git status` → "Sekarang keadaannya bagaimana?"
- `git add` → "Yang ini tolong dimasukkan kardus."
- `git commit` → "Simpan."
- `git log` → "Lihat daftar simpanan."
- `git diff` → "Apa bedanya dengan yang tadi?"
:::
### Menyimpan perubahan

```
git status
git add src/analysis.py
git add .                  # semua perubahan
git status
git commit -m "Tambah fungsi ringkasan"

git commit -am "Perbaiki typo"   # add + commit file yang sudah dilacak
```

- `git add <file>` memilih satu file. Ini yang paling aman.
- `git add .` memilih **semuanya**. Cepat, tetapi hati-hati: file rahasia atau file raksasa bisa ikut. Cek `git status` dulu.
- `git commit -am` itu jalan pintas: add dan commit sekaligus. Tetapi **hanya untuk file yang sudah dikenal Git**. File baru tetap harus di-`add` dulu.

### Melihat riwayat dan perbedaan

| Perintah | Menampilkan |
|---|---|
| `git log` | Daftar lengkap semua commit |
| `git log --oneline` | Daftar singkat, satu baris per commit |
| `git log --oneline --graph --all` | Daftar yang digambar dengan cabangnya |
| `git diff` | Perubahan yang **masih di meja** (belum di-add) |
| `git diff --staged` | Perubahan yang **sudah di kardus** (sudah di-add) |
| `git show 9f8e7d` | Isi satu commit |

`git diff` dan `git diff --staged` sering tertukar. Ingat saja: yang pertama melihat **meja**, yang kedua melihat **kardus**. Coba sendiri di bawah ini.

:::git diff | Kapan diff kosong dan kapan terisi
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! echo "qty = [3, 5, 7]" > sales.py
! git add .
! git commit -m "Data awal"
$ echo "print(sum(qty))" >> sales.py
Satu baris ditambahkan di working directory.
$ git diff
Ada isinya, karena perubahannya masih di meja.
git diff :: melihat perubahan yang belum di-add
$ git add sales.py
Perubahan pindah ke staging.
$ git diff
Kosong! Tenang, perubahannya tidak hilang. Ia sudah pindah ke kardus, jadi mejanya bersih.
$ git diff --staged
Nah, di sini tempatnya. Biasakan mengecek ini tepat sebelum commit.
--staged :: melihat yang sudah di kardus
$ git commit -m "Hitung total penjualan"
Simpan sebagai commit.
$ git log --oneline
Commit terbaru selalu paling atas.
--oneline :: hash pendek dan pesan, satu baris per commit
$ git show HEAD
Melihat isi commit terakhir. `HEAD` bisa diganti hash apa pun.
HEAD :: commit tempat kamu berada sekarang
:::

### Pesan commit yang baik

| Baik | Buruk |
|---|---|
| Tambah fungsi hitung rata-rata qty | update |
| Perbaiki error parsing tanggal di sales.csv | fix |
| Pisahkan cleaning data ke modul sendiri | asdf |

Cara menulis catatan yang baik: mulai dengan **kata kerja**, lalu sebut **apa** yang berubah. Bayangkan temanmu membacanya tiga bulan lagi, apakah ia paham?

Ingat juga: **satu commit, satu tujuan**. Kalau catatanmu penuh kata "dan", pecah jadi beberapa commit.

## Berbagi: push, pull, dan fetch
:::gampang
Anggap GitHub itu **mading kelas**:

- `git push` = kamu **menempel** hasil kerjamu di mading.
- `git pull` = kamu **mengambil** hasil kerja teman dari mading, langsung digabung ke bukumu.
- `git fetch` = kamu **mengintip** mading dulu, belum menggabungkan apa-apa.

Kadang tempelanmu ditolak. Itu karena temanmu baru menempel sesuatu dan kamu belum membacanya. Ambil dulu (`pull`), baru tempel lagi (`push`).
:::
- **`git push`** mengirim commit dari laptop ke GitHub.
- **`git pull`** mengambil commit dari GitHub **dan langsung menggabungkannya**.
- **`git fetch`** cuma mengambil, belum menggabungkan. Cocok kalau mau lihat-lihat dulu.

```
git push origin main
git push -u origin fitur/baru   # pertama kali untuk branch baru
git pull
git fetch                       # ambil tanpa menggabungkan
```

### Push ditolak (rejected)

Ini terjadi kalau di GitHub ada kerjaan teman yang belum ada di laptopmu. Git menolak supaya kerjaan temanmu **tidak tertimpa**. Cara membereskannya: `git pull`, lalu `git push` lagi.

:::git rejected | Push ditolak dan cara membereskannya
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! gh repo create project-saya
! git remote add origin https://github.com/kamu/project-saya.git
! echo "# Analisis" > README.md
! git add .
! git commit -m "Commit awal"
! git push -u origin main
$ echo "x = 1" > budi.py
Kamu mengerjakan file baru.
$ git add budi.py
$ git commit -m "Tambah budi.py"
Commit tersimpan di local.
$ teman alice.py "y = 2" "Tambah alice.py"
Di saat yang sama, Alice sudah kirim duluan. Lihat kolom GitHub: ada commit yang tidak kamu punya. (`teman` itu perintah pura-pura di website ini, bukan perintah Git asli.)
$ git push
**Ditolak.** Tulisannya *the remote contains work that you do not have locally*. Artinya: "di GitHub ada kerjaan yang belum kamu punya". Tidak ada yang rusak.
$ git fetch
Ambil kerjaan Alice, tetapi belum digabung. Tanda `origin/main` di gambar bergerak, sedangkan `main` milikmu masih diam.
git fetch :: mengambil kabar terbaru dari GitHub, tanpa menggabungkan
$ git status
Git bilang jalurnya *diverged* (bercabang): kamu punya 1 commit baru, GitHub juga punya 1 commit baru.
$ git pull
Digabung. Kamu dan Alice mengedit file yang berbeda, jadi tidak bentrok. Git membuat satu commit khusus untuk menyatukannya.
$ git push
Sekarang diterima, karena laptopmu sudah punya semua kerjaan yang ada di GitHub.
:::

:::penting
Jangan pakai `git push --force` kalau push ditolak. `--force` artinya **paksa**: kerjaan Alice di GitHub bisa hilang tertimpa punyamu.
:::

## .gitignore dan membatalkan dengan aman
:::gampang
Dua hal penting di bab ini:

**1. Daftar "jangan dibawa".** Waktu pindahan, ada barang yang tidak boleh ikut truk: brankas (password) dan kulkas raksasa (dataset besar). Kamu tulis daftarnya di file bernama `.gitignore`, dan Git akan pura-pura tidak melihatnya.

**2. Tombol undo.** Salah itu biasa. Git punya beberapa tombol undo. Pilihnya tergantung: barangnya masih di meja, sudah di kardus, atau sudah dikirim?
:::
### .gitignore: apa yang jangan dilacak

`.gitignore` itu file tulisan biasa. Satu baris berisi satu nama file atau folder yang harus diabaikan Git.

```
# Python
__pycache__/
.venv/
.ipynb_checkpoints/

# Rahasia dan data besar
.env
*.key
data/raw/
*.zip

# OS / editor
.DS_Store
```

| Tulisan | Artinya |
|---|---|
| `.env` | File bernama persis `.env` |
| `*.key` | Semua file yang berakhiran `.key`. Bintang artinya "apa saja" |
| `data/raw/` | Semua isi folder `data/raw` |
| `# ...` | Catatan untuk manusia, dilewati Git |

:::penting
`.gitignore` hanya mempan untuk file yang **belum pernah di-commit**.

Kalau `.env` terlanjur masuk, jalankan `git rm --cached .env`. Artinya "berhenti mengawasi file ini". Tetapi foto lamanya masih ada, jadi password yang bocor **harus diganti**.
:::

:::git gitignore | Menjaga file rahasia tetap di laptop
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! echo "import os" > app.py
! echo "API_KEY=rahasia123" > .env
! echo "data mentah 2 GB" > data/raw/sales.csv
$ git status
Bahaya! File rahasia `.env` dan data raksasa ikut terdaftar. Kalau sekarang `git add .`, dua-duanya ikut masuk.
$ echo ".env\ndata/raw/" > .gitignore
Buat `.gitignore` berisi dua pola. `\n` berarti ganti baris.
.env :: pola pertama: file `.env`
data/raw/ :: pola kedua: seluruh isi folder `data/raw`
$ git status
Kedua file hilang dari daftar, tetapi masih ada di laptopmu. Yang tersisa `app.py` dan `.gitignore` sendiri.
$ git add .
Sekarang aman.
$ git commit -m "Tambah aplikasi dan gitignore"
File `.gitignore` sendiri memang sebaiknya ikut di-commit, supaya semua teman memakai daftar yang sama.
:::

### Tombol undo

Tanyakan dulu: **perubahannya sudah sampai mana?**

| Keadaannya | Perintahnya | Aman? |
|---|---|---|
| Sudah di kardus (terlanjur `git add`) | `git restore --staged <file>` | Aman, isi file tetap |
| Masih di meja, editannya mau dibuang | `git restore <file>` | **Hati-hati**, editan hilang selamanya |
| Baru di-commit, catatannya salah | `git commit --amend` | Aman kalau **belum di-push** |
| Sudah di-push, ternyata salah | `git revert <hash>` | Aman |

`git revert` tidak menghapus foto lama. Ia membuat foto **baru** yang isinya kebalikannya. Seperti menulis "maaf, yang tadi dibatalkan". Teman-temanmu tidak bingung, karena tidak ada yang hilang.

Yang harus dihindari kalau kerja bareng: `git reset --hard` dan `git push --force`. Keduanya **menghapus** foto yang mungkin sudah dipakai teman.

:::git undo | Empat cara membatalkan
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! gh repo create project-saya
! git remote add origin https://github.com/kamu/project-saya.git
! echo "harga = 100" > config.py
! git add .
! git commit -m "Commit awal"
! git push -u origin main
$ echo "harga = 999" > config.py
Anggap ini editan yang salah.
$ git add config.py
Dan terlanjur masuk staging.
$ git restore --staged config.py
**Batal add.** File keluar dari kardus, tetapi isinya tetap seperti yang kamu ketik.
git restore :: mengembalikan file ke kondisi sebelumnya
--staged :: yang dikeluarkan adalah isi kardus, filenya sendiri tidak berubah
$ git restore config.py
**Buang editan.** File kembali ke `harga = 100`. Yang ini tidak bisa dibalikkan lagi.
$ echo "diskon = 0.1" > promo.py
Sekarang buat perubahan yang benar.
$ git add promo.py
$ git commit -m "Tmabah promo"
Pesannya salah ketik.
$ git commit --amend -m "Tambah promo"
**Betulkan commit terakhir.** Perhatikan nomornya berubah, karena Git sebenarnya membuat foto baru dan membuang yang lama. Makanya cuma boleh dipakai sebelum di-push.
--amend :: mengganti commit terakhir
$ git push
Sekarang commit sudah dibagikan.
$ git revert HEAD
**Batalkan commit yang sudah dikirim.** Muncul commit baru bernama *Revert*, dan `promo.py` hilang dari folder.
git revert :: membuat commit baru yang isinya kebalikan dari commit itu
HEAD :: commit terakhir. Bisa juga hash seperti `9f8e7d`
$ git push
Aman untuk tim, karena riwayatnya cuma bertambah, tidak ada yang dihapus.
:::

## Branch dan merge
:::gampang
**Branch** itu seperti **kertas coret-coret**.

Kamu punya buku tugas yang rapi (`main`). Kamu mau mencoba ide baru, tetapi takut bukunya kotor. Jadi kamu fotokopi dulu, lalu coret-coret di fotokopiannya.

- Idenya bagus? Salin hasilnya ke buku. Itu namanya **merge**.
- Idenya jelek? Buang kertasnya. Bukumu tetap bersih.
:::
Membuat branch di Git itu sangat cepat dan hampir tidak makan tempat, jadi jangan ragu memakainya.

- **Aman**: mencoba-coba tanpa merusak `main`.
- **Barengan**: banyak orang bisa kerja di waktu yang sama.
- **Rapi**: satu branch untuk satu tujuan.

```
git branch                       # daftar branch, yang aktif bertanda *
git switch -c fitur/baru         # buat + pindah
git switch main                  # pindah
git push -u origin fitur/baru
git branch -d fitur/baru         # hapus (setelah di-merge)
```

:::catatan
Di tutorial lama kamu akan melihat `git checkout -b fitur/baru`. Itu sama saja dengan `git switch -c fitur/baru`. Yang `switch` lebih baru dan lebih gampang diingat.
:::

### Dua cara menggabungkan

- **Fast-forward**: selama kamu coret-coret, buku aslinya tidak berubah. Jadi hasilnya tinggal disalin. Riwayatnya tetap lurus.
- **Merge commit**: selama kamu coret-coret, buku aslinya **juga** diisi orang lain. Git membuat satu commit khusus untuk menyatukan dua-duanya.

:::git fast-forward | Merge yang lurus (fast-forward)
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! echo "data = [3, 5, 7]" > stats.py
! git add .
! git commit -m "Data awal"
$ git switch -c fitur/rata-rata
Buat kertas coretan baru sekaligus pindah ke sana. Tanda `HEAD` sekarang ada di branch baru. Isi filenya belum berubah.
git switch :: pindah branch
-c :: *create*, buat branch baru dulu
fitur/rata-rata :: nama branch. Garis miring hanya bagian dari nama
$ echo "rata = sum(data) / len(data)" >> stats.py
Edit di branch ini.
$ git commit -am "Tambah rata-rata"
Yang maju cuma `fitur/rata-rata`. `main` diam di tempat.
-am :: gabungan `-a` (add semua file yang sudah dilacak) dan `-m` (pesan)
$ git switch main
Balik ke `main`. Lihat isi `stats.py`: baris rata-rata "hilang". Tenang, ia aman di branch satunya.
$ git merge fitur/rata-rata
`main` tidak berubah dari tadi, jadi tinggal dimajukan. Gampang.
git merge :: menggabungkan branch yang disebut **ke** branch tempat kamu berada
$ git branch -d fitur/rata-rata
Kertas coretannya sudah tidak perlu, hapus saja. Isinya sudah pindah ke `main`.
-d :: *delete*. Git menolak kalau branch belum di-merge
:::

:::git merge-commit | Merge dengan dua jalur (merge commit)
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! echo "data = [3, 5, 7]" > stats.py
! git add .
! git commit -m "Data awal"
$ git switch -c exp/median
Branch percobaan.
$ echo "def median(x): return sorted(x)[len(x) // 2]" > median.py
$ git add median.py
$ git commit -m "Coba median"
Satu commit di branch percobaan.
$ git switch main
$ echo "# Statistik sederhana" > README.md
Sementara itu `main` juga berkembang.
$ git add README.md
$ git commit -m "Tambah README"
Sekarang jalurnya bercabang dua.
$ git merge exp/median
Git membuat **merge commit**. Lihat, ada dua garis yang masuk ke sana. Isi dua jalur sekarang lengkap di folder.
$ git log --oneline --graph --all
Tanda `*` itu commit, garisnya menunjukkan jalur.
--graph :: menggambar garis cabang
--all :: semua branch, bukan hanya yang aktif
:::

### Kebiasaan memberi nama branch

| Nama branch | Isi |
|---|---|
| `main` | Selalu rapi dan bisa dijalankan |
| `feat/<nama>` | Menambah sesuatu yang baru |
| `fix/<nama>` | Membetulkan error |
| `exp/<nama>` | Coba-coba, boleh dibuang |

Jangan biarkan branch terlalu lama. Makin cepat digabung, makin kecil kemungkinan bentrok.

## Merge conflict dan pull request
:::gampang
Kamu dan temanmu mengedit **kalimat yang sama** di buku yang sama. Kamu menulis "biru", ia menulis "merah". Git bingung: yang benar yang mana?

Git tidak mau menebak. Ia berhenti dan bertanya kepadamu. Itu namanya **conflict**.

Jadi conflict **bukan error**. Tidak ada yang rusak dan tidak ada yang hilang. Kamu tinggal memilih: "biru", "merah", atau "ungu".
:::
Conflict muncul kalau:

- Dua orang mengubah **baris yang sama**.
- Satu orang menghapus file yang sedang diedit orang lain.

Git menandai tempat yang bentrok di dalam file, seperti ini:

```
<<<<<<< HEAD
Project latihan Git oleh Bob.
=======
Project latihan Git oleh Alice.
>>>>>>> origin/main
```

Cara membacanya: di atas `=======` adalah tulisan**mu**. Di bawahnya adalah tulisan **temanmu**.

### Lima langkah membereskannya

1. **Cari** tanda `<<<<<<<` di dalam file.
2. **Pilih** mau pakai yang mana, atau gabungkan dua-duanya.
3. **Hapus semua tanda** `<<<<<<<`, `=======`, dan `>>>>>>>`.
4. Jalankan **`git add`** untuk bilang "file ini sudah beres".
5. Jalankan **`git commit`**, lalu push.

:::git conflict | Conflict dari awal sampai beres
! git config --global user.name "Bob"
! git config --global user.email "bob@contoh.com"
! git init
! gh repo create latihan
! git remote add origin https://github.com/kamu/latihan.git
! echo "Project latihan Git" > README.md
! git add .
! git commit -m "Commit awal"
! git push -u origin main
$ teman README.md "Project latihan Git oleh Alice." "Tambah nama Alice"
Alice mengubah baris pertama README dan sudah push. (perintah simulasi)
$ echo "Project latihan Git oleh Bob." > README.md
Kamu (Bob) mengubah **baris yang sama** tanpa pull dulu.
$ git commit -am "Tambah nama Bob"
$ git push
Ditolak, karena remote punya commit Alice.
$ git pull
Git mencoba menggabungkan, tetapi ada baris yang bentrok. *Automatic merge failed* artinya "aku tidak bisa memutuskan, kamu saja".
$ cat README.md
Inilah tanda-tanda conflict di dalam file.
cat :: menampilkan isi file di terminal
$ echo "Project latihan Git oleh Alice dan Bob." > README.md
Tulis isi yang benar dan buang semua tandanya. Biasanya ini dilakukan di VS Code.
$ git add README.md
Beri tahu Git bahwa file ini sudah selesai.
$ git commit -m "Gabungkan nama Alice dan Bob"
Beres. Commit ini menyatukan dua jalur.
$ git push
Sekarang diterima.
:::

:::catatan
Supaya jarang conflict: `git pull` dulu sebelum kerja, commit sedikit-sedikit, dan bagi tugas supaya tidak mengedit baris yang sama.

Panik di tengah conflict? Jalankan `git merge --abort`. Semuanya kembali seperti sebelum digabung.
:::

### Pull request: minta izin sebelum menggabungkan

**Pull request** (disingkat **PR**) itu seperti bilang ke teman: "Ini hasil kerjaku. Tolong dicek dulu sebelum masuk buku utama, ya." Temanmu membaca, memberi komentar, lalu menyetujui.

1. **Buat branch** dan kerjakan di sana.
2. **Push** branch itu ke GitHub.
3. **Buka PR** dengan tombol *Compare & pull request*.
4. **Teman mengecek** dan memberi komentar. Kalau ada yang dibetulkan, push lagi saja. PR-nya ikut berubah.
5. **Merge**: digabung ke `main`.

Di PR, tulis apa yang berubah, kenapa, dan cara mengeceknya. Setelah digabung, jangan lupa `git switch main` dan `git pull` supaya laptopmu ikut terbaru.

:::git pr | Pull request dari awal sampai akhir
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! gh repo create project-saya
! git remote add origin https://github.com/kamu/project-saya.git
! echo "# Analisis" > README.md
! git add .
! git commit -m "Commit awal"
! git push -u origin main
$ git switch -c feat/ringkasan
Langkah 1: branch baru untuk satu tujuan.
$ echo "def ringkas(df): return df.describe()" > ringkasan.py
$ git add ringkasan.py
$ git commit -m "Tambah fungsi ringkasan"
$ git push -u origin feat/ringkasan
Langkah 2: branch dikirim ke GitHub. `main` di GitHub belum berubah.
-u origin feat/ringkasan :: wajib untuk push pertama sebuah branch baru
$ gh pr create --title "Tambah fungsi ringkasan"
Langkah 3: membuka pull request. Di situs GitHub, ini tombol **Compare & pull request**.
$ gh pr merge
Langkah 4 dan 5: sudah disetujui, lalu digabung. Di situs, ini tombol **Merge pull request**. Lihat: `main` di GitHub maju, tetapi `main` di laptopmu belum.
$ git switch main
$ git pull
Langkah yang paling sering dilupakan: mengambil hasil merge ke laptop.
$ git branch -d feat/ringkasan
Bersihkan branch yang sudah selesai.
:::

## Kolaborasi: fork, README, dan login
:::gampang
Mau ikut membantu project **milik orang lain**? Kamu tidak boleh langsung mencoret bukunya. Caranya:

1. **Fork**: fotokopi bukunya, simpan di akun GitHub-mu.
2. **Clone**: bawa fotokopiannya ke laptop.
3. Kerjakan, lalu kirim ke fotokopianmu.
4. **Pull request**: "Pak, ini saran perbaikan dari saya. Boleh dimasukkan?"
:::
### Fork, clone, branch: apa bedanya?

| | Fork | Clone | Branch |
|---|---|---|---|
| Apa yang terjadi | Menyalin project orang ke akun GitHub-mu | Menyalin project dari GitHub ke laptop | Membuat jalur coret-coret di dalam satu project |
| Hasilnya ada di | GitHub | Laptop | Project yang sama |
| Dipakai saat | Membantu project orang lain | Mulai kerja di laptop | Mengerjakan satu hal baru |

### Urutan membantu project orang lain

**Fork** → **clone** → buat **branch** → **commit dan push** ke fork-mu → buka **pull request** ke project aslinya.

Sambil kamu bekerja, project aslinya terus berubah. Supaya fotokopianmu tidak basi, daftarkan juga alamat project aslinya. Nama panggilannya biasanya `upstream`.

:::git fork | Berkontribusi ke repository orang lain
! git config --global user.name "Budi"
! git config --global user.email "budi@contoh.com"
! git init
! git remote add origin https://github.com/pemilik/repo.git
! echo "# Repo terkenal" > README.md
! git add .
! git commit -m "Commit awal pemilik"
! git push -u origin main
! laptopbaru
$ gh repo fork pemilik/repo
Menyalin repository orang lain ke akunmu. Di situs GitHub, ini tombol **Fork** di kanan atas.
$ git clone https://github.com/kamu/repo.git
Clone **fork milikmu**, bukan repository aslinya. Perhatikan nama akun di alamatnya.
$ git remote -v
`origin` menunjuk ke fork milikmu.
$ git remote add upstream https://github.com/pemilik/repo.git
Daftarkan repository asli sebagai remote kedua.
upstream :: nama yang lazim dipakai untuk repository asli
$ teman docs.md "Panduan" "Tambah docs" --upstream
Repository asli mendapat commit baru dari orang lain. (perintah simulasi)
$ git fetch upstream
Ambil commit terbaru dari repository asli.
$ git merge upstream/main
Gabungkan ke main milikmu, supaya fork tidak tertinggal.
upstream/main :: branch `main` milik remote `upstream`
$ git switch -c fix/typo
Buat branch untuk kontribusimu.
$ echo "# Repo yang terkenal" > README.md
$ git commit -am "Perbaiki judul README"
$ git push -u origin fix/typo
Push ke **fork-mu**, karena itu satu-satunya tempat yang kamu punya izin.
$ gh pr create --title "Perbaiki judul README"
PR dikirim dari fork-mu ke repository asli. Sekarang pemiliknya yang memutuskan.
:::

### README, Issues, dan License

- **README.md** itu halaman depan project. Isinya: ini project apa, cara menjalankannya, dan hasilnya.
- **Issues** itu daftar tugas, error, dan ide. Kalau kamu menulis `Closes #12` di PR, tugas nomor 12 otomatis dicentang selesai.
- **License** itu aturan pakai: orang lain boleh apa dengan kodemu. Yang populer namanya MIT, artinya "silakan pakai, asal sebut namaku". Kalau tidak ada license, orang lain sebenarnya tidak punya izin memakai kodemu.

### Login: HTTPS atau SSH

| | HTTPS + token | SSH key |
|---|---|---|
| Cocok untuk | Pemula | Yang sudah sering pakai |
| Alamatnya | `https://github.com/...` | `git@github.com:...` |
| Persiapan | Buat **token** (password khusus) di Settings GitHub | Buat **kunci** dengan `ssh-keygen`, lalu daftarkan ke GitHub |
| Saat ditanya password | Tempel token, **bukan** password akunmu | Tidak ditanya lagi |

:::penting
Token itu sama rahasianya dengan password. Jangan dibagikan, jangan di-commit.
:::

### Apa yang masuk repository data science

| Boleh masuk | Jangan masuk |
|---|---|
| Kode dan notebook | Data yang sangat besar atau rahasia |
| README, requirements.txt | Password dan API key (file `.env`) |
| Data kecil untuk contoh | Model yang ukurannya besar |
| Gambar dan tabel hasil yang kecil | Notebook yang isinya gambar raksasa |

GitHub menolak file di atas 100 MB. Data besar simpan saja di Kaggle atau Google Drive, lalu tulis link-nya di README.

## Handson, error umum, dan portfolio
:::gampang
Ini bab untuk **latihan**. Cuma ada satu pesan: jangan takut salah.

Error dari Git kelihatannya galak, padahal isinya cuma memberi tahu "ini dulu yang harus dikerjakan". Baca pelan-pelan, cocokkan dengan tabel di bawah, beres.
:::
### Alur handson 50 menit

| Langkah | Kegiatan | Waktu |
|---|---|---|
| 1 | Setup Git (user, email, branch default) | 5 menit |
| 2 | Buat repository dan file di GitHub | 7 menit |
| 3 | Clone, commit, dan push dari laptop | 10 menit |
| 4 | Edit lewat branch dan pull request di web | 8 menit |
| 5 | Branching dan merge lokal | 8 menit |
| 6 | Simulasi conflict berpasangan | 7 menit |
| 7 | Fork dan pull request ke repo teman | 5 menit |

Semuanya bisa kamu coba di tab **Codework**, atau main bebas di terminal ini. Klik nama file di kolom working directory untuk mengeditnya.

:::widget git-bebas
:::

### Error umum dan solusinya

| Pesan | Artinya | Solusi |
|---|---|---|
| `fatal: not a git repository` | Kamu salah folder, ini bukan folder Git | `cd` ke foldernya, atau `git init` |
| `Authentication failed` | GitHub tidak menerima password biasa | Pakai token atau SSH |
| `rejected (non-fast-forward)` | Ada kerjaan teman yang belum kamu ambil | `git pull` dulu, baru push |
| `CONFLICT (content)` | Dua orang mengubah baris yang sama | Buka file, pilih isinya, `git add`, `git commit` |

### GitHub sebagai pajangan karya

- **Foldernya rapi**: `data/`, `notebooks/`, `src/`, dan `requirements.txt`.
- **README-nya jelas**: masalahnya apa, datanya apa, hasilnya apa. Banyak orang cuma baca ini, jadi taruh hasil utamanya di atas.
- **Catatan commit-nya enak dibaca**: orang bisa melihat prosesmu. Satu commit besar bernama "final" tidak bercerita apa-apa.
- **Pin project terbaikmu**: paling banyak 6 di halaman profil.

### Kaggle dan GitHub bersama

| Kaggle | GitHub |
|---|---|
| Tempat pamer analisis dan ikut lomba | Tempat pamer project lengkap |
| Menunjukkan kamu jago mengolah data | Menunjukkan kamu rapi menulis kode |
| Dapat komentar dan upvote | Kelihatan riwayat kerjanya |
| Cocok untuk coba-coba cepat | Cocok untuk project jadi |

Taruh link dua-duanya di CV dan LinkedIn.

:::latihan commit-pertama | Commit pertamamu | Mudah
Kamu punya folder berisi `analisis.py`, belum menjadi repository.

1. Atur `user.name` dan `user.email` (isi bebas).
2. Jadikan folder ini repository.
3. Simpan `analisis.py` dalam satu commit dengan pesan yang jelas, minimal 10 karakter.
--awal
echo "import pandas as pd" > analisis.py
--cek
Nama dan email sudah diatur :: s.config['user.name'] && s.config['user.email']
Folder sudah menjadi repository :: s.ada
Ada commit yang memuat analisis.py :: 'analisis.py' in g.pohon(g.ujung())
Pesan commit minimal 10 karakter :: g.ujung() && s.commits[g.ujung()].pesan.length >= 10
--petunjuk
Mulai dengan `git config --global user.name "Nama Kamu"`, lalu lakukan hal yang sama untuk `user.email`.
--petunjuk
Urutan sesudahnya: `git init`, `git add analisis.py`, lalu `git commit -m "..."`.
--solusi
git config --global user.name "Budi"
git config --global user.email "budi@contoh.com"
git init
git add analisis.py
git commit -m "Tambah skrip analisis awal"
:::

:::latihan pilih-staging | Satu commit, satu tujuan | Mudah
Ada dua file yang berubah untuk alasan berbeda: `cleaning.py` (perbaikan bug) dan `plot.py` (grafik baru).

Simpan sebagai **dua commit terpisah**: yang pertama hanya berisi `cleaning.py`, yang kedua hanya berisi `plot.py`.
--awal
git config --global user.name "Budi"
git config --global user.email "budi@contoh.com"
git init
echo "# Project" > README.md
git add .
git commit -m "Commit awal"
echo "df = df.dropna()" > cleaning.py
echo "df.plot()" > plot.py
--cek
Ada tiga commit di main :: g.ujung() && g.leluhur(g.ujung()).size === 3
Commit kedua hanya menambah cleaning.py :: (t => 'cleaning.py' in t && !('plot.py' in t))(g.pohon(g.cari('HEAD~1')))
Commit terakhir memuat keduanya :: (t => 'cleaning.py' in t && 'plot.py' in t)(g.pohon(g.ujung()))
Tidak ada perubahan tersisa :: g.bersih() && g.status().baru.length === 0
--petunjuk
Jangan pakai `git add .` karena keduanya akan ikut. Sebutkan nama filenya.
--petunjuk
Pola yang diulang dua kali: `git add <satu file>` lalu `git commit -m "..."`. Kalau terlanjur, batalkan dengan `git restore --staged plot.py`.
--solusi
git add cleaning.py
git commit -m "Perbaiki baris kosong saat cleaning"
git add plot.py
git commit -m "Tambah grafik penjualan"
:::

:::latihan rahasia | Selamatkan file rahasia | Mudah
Folder ini berisi `app.py`, `.env` (API key), dan `data/raw/sales.csv` (2 GB). Buat `.gitignore`, lalu commit hanya yang pantas.
--awal
git config --global user.name "Budi"
git config --global user.email "budi@contoh.com"
git init
echo "import os" > app.py
echo "API_KEY=rahasia123" > .env
echo "data mentah" > data/raw/sales.csv
--cek
app.py ada di commit :: 'app.py' in g.pohon(g.ujung())
.gitignore ikut di-commit :: '.gitignore' in g.pohon(g.ujung())
.env tidak ada di commit mana pun :: g.ujung() && Object.values(s.commits).every(c => !('.env' in c.tree))
Data mentah tidak ada di commit mana pun :: g.ujung() && Object.values(s.commits).every(c => !Object.keys(c.tree).some(f => f.startsWith('data/raw/')))
.env masih ada di folder :: '.env' in s.files
--petunjuk
Tulis isi file lewat terminal: `echo ".env\ndata/raw/" > .gitignore`.
--petunjuk
Setelah itu cek `git status`. Kalau `.env` sudah tidak muncul, `git add .` aman dijalankan.
--solusi
echo ".env\ndata/raw/" > .gitignore
git add .
git commit -m "Tambah aplikasi dan gitignore"
:::

:::latihan branch-merge | Kerja di branch lalu gabungkan | Sedang
Buat branch `feat/median`, tambahkan file `median.py` di sana dengan satu commit, gabungkan ke `main`, lalu hapus branch-nya.
--awal
git config --global user.name "Budi"
git config --global user.email "budi@contoh.com"
git init
echo "data = [3, 5, 7]" > stats.py
git add .
git commit -m "Data awal"
--cek
Kamu berada di main :: s.head === 'main' && !s.lepas
median.py sudah ada di main :: 'median.py' in g.pohon(s.branches.main)
Branch feat/median sudah dihapus :: g.ujung() && !s.branches['feat/median'] && g.leluhur(g.ujung()).size >= 2
--petunjuk
`git switch -c feat/median` membuat branch sekaligus pindah.
--petunjuk
Merge dilakukan **dari** branch tujuan. Jadi `git switch main` dulu, baru `git merge feat/median`.
--solusi
git switch -c feat/median
echo "def median(x): return sorted(x)[len(x) // 2]" > median.py
git add median.py
git commit -m "Tambah fungsi median"
git switch main
git merge feat/median
git branch -d feat/median
:::

:::latihan undo-push | Membatalkan commit yang sudah di-push | Sedang
Commit terakhir "Naikkan harga 10x" ternyata salah, dan **sudah di-push**. Batalkan efeknya tanpa menghapus riwayat, lalu kirim ke GitHub.
--awal
git config --global user.name "Budi"
git config --global user.email "budi@contoh.com"
git init
gh repo create toko
git remote add origin https://github.com/kamu/toko.git
echo "harga = 100" > config.py
git add .
git commit -m "Harga awal"
echo "harga = 1000" > config.py
git commit -am "Naikkan harga 10x"
git push -u origin main
--cek
Isi config.py kembali ke harga = 100 :: s.files['config.py'] === 'harga = 100'
Commit yang salah masih ada di riwayat :: [...g.leluhur(g.ujung())].some(h => s.commits[h].pesan === 'Naikkan harga 10x')
Ada commit baru setelahnya :: g.leluhur(g.ujung()).size >= 3
GitHub sudah menerima perubahan :: s.server[s.remotes.origin].branches.main === g.ujung()
--petunjuk
`git reset --hard` akan menghapus riwayat. Cari perintah yang **menambah** commit pembalik.
--petunjuk
`git revert HEAD`, lalu `git push`.
--solusi
git revert HEAD
git push
:::

:::latihan conflict | Selesaikan conflict dengan Alice | Sulit
Kamu dan Alice sama-sama mengubah baris pertama `README.md`. Commit-mu ada di laptop, commit Alice sudah ada di GitHub.

Buat supaya GitHub memuat kedua pekerjaan, dengan README yang menyebut **Alice** dan **Bob**, tanpa penanda conflict yang tertinggal.
--awal
git config --global user.name "Bob"
git config --global user.email "bob@contoh.com"
git init
gh repo create latihan
git remote add origin https://github.com/kamu/latihan.git
echo "Project latihan Git" > README.md
git add .
git commit -m "Commit awal"
git push -u origin main
teman README.md "Project latihan Git oleh Alice" "Tambah nama Alice"
echo "Project latihan Git oleh Bob" > README.md
git commit -am "Tambah nama Bob"
--cek
Merge sudah selesai :: !s.gabung && g.ujung() && s.commits[g.ujung()].parents.length === 2
README menyebut Alice dan Bob :: /Alice/.test(g.pohon(g.ujung())['README.md']) && /Bob/.test(g.pohon(g.ujung())['README.md'])
Tidak ada penanda conflict :: !/<<<<|====|>>>>/.test(g.pohon(g.ujung())['README.md'])
GitHub memuat hasil akhirnya :: s.server[s.remotes.origin].branches.main === g.ujung()
--petunjuk
Jalankan `git pull` untuk memunculkan conflict, lalu `cat README.md` untuk melihat penandanya.
--petunjuk
Klik `README.md` di kolom working directory untuk mengeditnya, atau timpa dengan `echo "..." > README.md`. Setelah itu `git add` dan `git commit`.
--petunjuk
Langkah terakhir: `git push`.
--solusi
git pull
echo "Project latihan Git oleh Alice dan Bob" > README.md
git add README.md
git commit -m "Gabungkan nama Alice dan Bob"
git push
:::

:::latihan pull-request | Alur pull request lengkap | Sulit
Tambahkan file `ringkasan.py` ke `main` di GitHub **lewat pull request**. Setelah di-merge, pastikan `main` di laptopmu ikut terbaru.

Di simulator, tombol di situs GitHub diwakili `gh pr create --title "..."` dan `gh pr merge`.
--awal
git config --global user.name "Budi"
git config --global user.email "budi@contoh.com"
git init
gh repo create project-saya
git remote add origin https://github.com/kamu/project-saya.git
echo "# Analisis" > README.md
git add .
git commit -m "Commit awal"
git push -u origin main
--cek
Ada pull request yang sudah di-merge :: s.pr.some(p => !p.buka)
main di GitHub memuat ringkasan.py :: 'ringkasan.py' in g.pohon(s.server[s.remotes.origin].branches.main)
Kamu berada di main :: s.head === 'main'
main di laptop sama dengan GitHub :: s.pr.length > 0 && s.branches.main === s.server[s.remotes.origin].branches.main
--petunjuk
Kerjakan di branch baru, commit, lalu `git push -u origin <nama-branch>`.
--petunjuk
Setelah `gh pr merge`, main di laptopmu masih lama. `git switch main` lalu `git pull`.
--solusi
git switch -c feat/ringkasan
echo "def ringkas(df): return df.describe()" > ringkasan.py
git add ringkasan.py
git commit -m "Tambah fungsi ringkasan"
git push -u origin feat/ringkasan
gh pr create --title "Tambah fungsi ringkasan"
gh pr merge
git switch main
git pull
:::

:::kuis
? Kamu sudah menjalankan `git add` dan `git commit`. Di mana perubahanmu sekarang?
- Di GitHub, bisa dilihat tim
+ Di local repository, di laptopmu
- Di staging area
> Commit hanya memindahkan isi staging ke local repository. Untuk sampai ke GitHub perlu `git push`.
? `git diff` tidak menampilkan apa-apa, padahal kamu baru mengedit file. Apa penyebab yang paling mungkin?
- Editanmu hilang
+ Perubahannya sudah di-`git add`
- Kamu belum push
> `git diff` membandingkan working directory dengan staging. Setelah di-add keduanya sama. Pakai `git diff --staged`.
? Commit yang salah sudah di-push ke branch bersama. Perintah yang aman?
- `git reset --hard` lalu `git push --force`
- `git commit --amend`
+ `git revert <hash>`
> Revert menambah commit pembalik tanpa menulis ulang riwayat yang sudah dipakai orang lain.
? Apa beda `git fetch` dan `git pull`?
+ `fetch` hanya mengambil, `pull` mengambil lalu menggabungkan
- `pull` hanya mengambil, `fetch` mengambil lalu menggabungkan
- Keduanya sama
> `git pull` = `git fetch` + `git merge`.
? Kapan Git melakukan fast-forward saat merge?
- Saat kedua branch punya commit baru
+ Saat branch tujuan belum punya commit baru sejak cabangnya dibuat
- Saat terjadi conflict
> Penunjuk branch cukup dimajukan, tidak perlu commit penggabung.
? `.env` sudah terlanjur di-commit dan di-push. Apa yang paling penting dilakukan?
- Menambahkan `.env` ke `.gitignore`, selesai
+ Mengganti API key yang bocor, lalu berhenti melacak file itu
- Menghapus file dari laptop
> Isinya tetap ada di riwayat, jadi anggap kuncinya sudah diketahui orang. `.gitignore` tidak berlaku untuk file yang sudah dilacak.
? Kamu ingin memperbaiki typo di repository orang lain yang tidak memberimu izin push. Langkah pertama?
+ Fork
- Branch di repository itu
- `git push --force`
> Fork membuat salinan di akunmu. Dari sana kamu clone, commit, push, dan membuka pull request ke repository asli.
:::

/* Kamus istilah. Mau menambah istilah? Salin satu blok di bawah, lalu ganti isinya.
   ## Kelompok
   = Nama | ejaan lain | !Ejaan yang huruf besar-kecilnya harus sama
   Tanda * di depan nama: hanya muncul di halaman Kamus, tidak dijadikan tautan di materi. */
const ISI_KAMUS = String.raw`
## Git dan GitHub
= Git | !Git
Apa: Program di laptop yang mencatat setiap perubahan file, supaya kamu bisa balik ke versi lama.
Ibarat: Tombol **save** di game. Kalau kalah, tinggal kembali ke save terakhir.
Contoh: Kemarin skripsimu bagus, hari ini berantakan. Dengan Git, kamu bisa kembali ke versi kemarin.
= GitHub | !GitHub
Apa: Website untuk menyimpan project Git di internet, supaya aman dan bisa dikerjakan bareng.
Ibarat: Git itu **kameranya**, GitHub itu **album fotonya** di internet.
Contoh: Laptop rusak? Project-mu masih ada di GitHub.
= Repository | repo
Apa: Satu folder project yang semua perubahannya dicatat Git.
Ibarat: **Album foto** untuk satu acara. Isinya semua foto, dari awal sampai sekarang.
Contoh: Folder "tugas-akhir" yang sudah diberi perintah git init.
= Local | local repository
Apa: Yang ada di laptopmu sendiri.
Ibarat: Catatan di **buku tulismu**. Temanmu belum bisa melihat.
Contoh: Habis commit tetapi belum push? Perubahannya masih local.
= Remote
Apa: Salinan project yang ada di tempat lain, biasanya di GitHub.
Ibarat: **Mading kelas**. Semua orang bisa melihat yang ditempel di sana.
Contoh: Perintah git push mengirim dari local ke remote.
= Origin
Apa: Nama panggilan untuk alamat project-mu di GitHub.
Ibarat: Nama kontak di HP. Daripada menghafal nomornya, cukup ketik "Mama".
Contoh: "git push origin main" artinya kirim ke alamat bernama origin, cabang main.
= Working directory
Apa: Folder tempat kamu mengedit file sekarang.
Ibarat: **Meja kerja**. Barangnya masih berserakan, belum dibungkus.
Contoh: File yang baru kamu ketik, sebelum di-add.
= Staging area | staging
Apa: Tempat menaruh perubahan yang sudah dipilih untuk disimpan berikutnya.
Ibarat: **Kardus yang belum dilakban**. Kamu pilih dulu barang mana yang dimasukkan.
Contoh: "git add laporan.txt" memasukkan laporan.txt ke kardus.
= Commit
Apa: Menyimpan satu versi project, lengkap dengan catatan dan tanggalnya.
Ibarat: **Memotret** project-mu saat itu juga, lalu menulis keterangan di belakang fotonya.
Contoh: git commit -m "Tambah halaman login"
= Commit message | message
Apa: Catatan pendek yang menjelaskan apa yang berubah.
Ibarat: **Label di kardus**: "Buku kelas 3". Tanpa label, kamu harus bongkar semuanya untuk mencari.
Contoh: Bagus: "Perbaiki rumus diskon". Jelek: "update".
= Hash
Apa: Kode unik untuk setiap commit. Bentuknya campuran huruf dan angka.
Ibarat: **Nomor foto**. Tidak ada dua foto yang nomornya sama.
Contoh: a1b2c3d. Dipakai kalau mau menunjuk satu commit tertentu.
= HEAD | !HEAD
Apa: Penunjuk yang memberi tahu kamu sedang berada di commit mana.
Ibarat: Tanda **"Anda di sini"** di peta mal.
Contoh: HEAD~1 artinya satu commit sebelum posisimu.
= Untracked
Apa: File yang belum pernah dikenalkan ke Git.
Ibarat: **Anak baru** yang namanya belum ada di daftar absen.
Contoh: File baru muncul merah di git status sampai kamu menjalankan git add.
= Modified
Apa: File yang sudah dikenal Git dan isinya baru saja berubah.
Ibarat: Anak yang sudah ada di absen, tetapi hari ini **ganti baju**.
Contoh: Kamu mengedit README.md yang dulu sudah di-commit.
= Branch
Apa: Jalur terpisah untuk mencoba sesuatu tanpa mengganggu versi utama.
Ibarat: **Kertas coret-coret**. Salah pun tidak apa-apa, buku aslinya tetap bersih.
Contoh: Bikin branch "fitur-diskon", coba-coba di sana, main tetap aman.
= *main
Apa: Nama branch utama. Isinya versi yang dianggap sudah benar.
Ibarat: **Buku yang rapi**, hasil salinan dari kertas coret-coret.
Contoh: Di project lama, namanya kadang "master".
= Merge
Apa: Menggabungkan isi satu branch ke branch lain.
Ibarat: **Menyalin** coret-coretan yang sudah benar ke buku rapi.
Contoh: Dari main, jalankan "git merge fitur-diskon".
= Fast-forward
Apa: Merge paling gampang. Branch utama belum berubah, jadi Git cuma memajukan penunjuknya.
Ibarat: Temanmu berhenti, kamu terus jalan di jalan yang sama. Ia tinggal **maju** menyusulmu.
Contoh: Tidak ada commit tambahan yang dibuat.
= Merge commit
Apa: Commit khusus yang menyatukan dua jalur yang sama-sama sudah berubah.
Ibarat: Dua jalan yang tadi bercabang lalu **bertemu lagi** di satu perempatan.
Contoh: Di gambar riwayat, titik ini punya dua garis di belakangnya.
= Conflict | merge conflict | konflik
Apa: Dua orang mengubah **baris yang sama**, jadi Git bingung mau pakai yang mana.
Ibarat: Dua anak mewarnai gambar yang sama. Satu merah, satu biru. **Kamu** yang harus memilih.
Contoh: Di file muncul tanda <<<<<<< dan >>>>>>>. Pilih isinya, hapus tandanya, lalu add dan commit.
= Push
Apa: Mengirim commit dari laptop ke GitHub.
Ibarat: **Menempel** hasil kerjamu di mading.
Contoh: git push
= Pull
Apa: Mengambil perubahan terbaru dari GitHub dan langsung menggabungkannya.
Ibarat: **Mengambil** tempelan baru di mading, lalu memasukkannya ke bukumu.
Contoh: Biasakan git pull sebelum mulai bekerja.
= Fetch
Apa: Mengambil kabar terbaru dari GitHub, tetapi belum digabungkan.
Ibarat: **Mengintip** mading dulu. Belum disalin ke buku.
Contoh: git fetch, lalu lihat dulu apa yang berubah.
= Diverged
Apa: Laptop dan GitHub sama-sama punya commit baru yang berbeda.
Ibarat: Kamu dan temanmu **sama-sama melanjutkan cerita**, tetapi isinya beda.
Contoh: Selesaikan dengan git pull, lalu push lagi.
= Clone
Apa: Mengunduh satu project lengkap dengan seluruh riwayatnya.
Ibarat: **Memfotokopi seluruh album**, bukan cuma foto terakhir.
Contoh: git clone, lalu tempel alamat project-nya.
= Fork
Apa: Menyalin project orang lain ke akun GitHub-mu.
Ibarat: Kamu suka resep tetangga, lalu **menyalinnya ke bukumu sendiri**. Bebas kamu ubah.
Contoh: Fork dulu, ubah, lalu tawarkan lewat pull request.
= Pull request | !PR
Apa: Permintaan supaya perubahanmu diperiksa dulu, lalu digabungkan.
Ibarat: **"Bu guru, tolong cek tugasku** sebelum ditempel di mading."
Contoh: Teman memberi komentar, kamu perbaiki, lalu tombol Merge ditekan.
= Reset
Apa: Memundurkan posisi commit. Dipakai untuk commit yang belum dikirim.
Ibarat: **Memutar balik waktu**. Yang terjadi setelahnya dianggap tidak pernah ada.
Contoh: Hati-hati, git reset --hard ikut membuang editanmu.
= Revert
Apa: Membuat commit **baru** yang isinya kebalikan dari commit lama.
Ibarat: Salah tulis pakai pulpen? Jangan disobek. Tulis **"ralat"** di bawahnya.
Contoh: Aman untuk commit yang sudah di-push, karena riwayatnya tidak dihapus.
= .gitignore | gitignore
Apa: Daftar file yang tidak boleh dicatat Git.
Ibarat: Daftar **"jangan dibawa"** di depan pintu.
Contoh: Tulis .env di sana supaya kata sandimu tidak ikut terkirim.
= Token
Apa: Kunci pengganti kata sandi untuk masuk ke GitHub dari terminal.
Ibarat: **Kartu kamar hotel**. Bisa dimatikan kapan saja tanpa mengganti pintunya.
Contoh: Jangan pernah ditulis di dalam kode.
= Terminal
Apa: Layar hitam tempat memberi perintah ke komputer dengan mengetik.
Ibarat: **Menyuruh lewat chat**, bukan menunjuk dengan mouse.
Contoh: Ketik git status, tekan Enter, komputer menjawab.
= README | !README.md
Apa: Halaman pembuka project: ini apa, dan cara memakainya bagaimana.
Ibarat: **Petunjuk di kotak mainan**.
Contoh: Ditampilkan otomatis di halaman depan project di GitHub.
= Open source
Apa: Project yang kodenya boleh dilihat, dan biasanya boleh dipakai serta diperbaiki orang lain.
Ibarat: Resep masakan yang **ditempel di dinding** untuk semua orang.
Contoh: scikit-learn dan pandas.
= Issue | issues
Apa: Catatan masalah atau ide untuk sebuah project di GitHub.
Ibarat: **Kotak saran**.
Contoh: "Tombol login tidak bisa diklik di HP."

## Dasar AI dan machine learning
= AI | !AI | artificial intelligence | kecerdasan buatan
Apa: Komputer yang mengerjakan hal yang biasanya butuh otak manusia.
Ibarat: **Mainan robot yang bisa berpikir** sedikit: mengenali, menebak, menjawab.
Contoh: Peta yang mencarikan jalan paling cepat.
= Machine learning | !ML
Apa: Bagian dari AI. Komputer belajar sendiri dari **banyak contoh**, bukan diberi aturan satu per satu.
Ibarat: Adik tahu mana kucing karena sering **ditunjukkan kucing**, bukan karena membaca definisinya.
Contoh: Email spam dikenali dari ribuan contoh spam sebelumnya.
= Deep learning
Apa: Machine learning yang memakai jaringan sangat berlapis, cocok untuk gambar, suara, dan bahasa.
Ibarat: **Banyak saringan bertumpuk**. Saringan pertama melihat garis, berikutnya melihat bentuk, berikutnya melihat wajah.
Contoh: Buka kunci HP dengan wajah.
= Generative AI | gen AI
Apa: AI yang **membuat hal baru**: tulisan, gambar, atau suara.
Ibarat: Bukan menebak "ini gambar kucing", tetapi **menggambar kucing**.
Contoh: Chatbot yang menulis puisi.
= Narrow AI
Apa: AI yang cuma pintar di **satu** hal. Semua AI yang ada sekarang termasuk ini.
Ibarat: Juara catur yang **tidak bisa menggoreng telur**.
Contoh: Penyaring spam tidak bisa menyetir mobil.
= General AI | !AGI
Apa: AI yang bisa belajar apa saja seperti manusia. Belum ada.
Ibarat: Anak yang bisa **masak, menyanyi, dan berhitung**.
Contoh: Masih ada di film.
= Reinforcement learning | reinforcement
Apa: Belajar lewat coba-coba. Benar dapat hadiah, salah dapat hukuman.
Ibarat: Melatih anjing. Duduk saat disuruh, **dapat biskuit**.
Contoh: Komputer yang belajar main game sampai jago.
= Supervised learning | supervised
Apa: Belajar dari contoh yang **ada kunci jawabannya**.
Ibarat: Latihan soal yang **jawabannya ada di belakang buku**.
Contoh: Foto kucing yang sudah diberi tulisan "kucing".
= Unsupervised learning | unsupervised
Apa: Belajar dari data yang **tidak ada jawabannya**. Komputer mencari sendiri mana yang mirip.
Ibarat: Diberi sekotak kancing campur, lalu **mengelompokkannya sendiri** menurut warna atau ukuran.
Contoh: Mengelompokkan pembeli yang kebiasaannya mirip.
= Anomaly detection | anomali
Apa: Mencari data yang **aneh sendiri**.
Ibarat: Semua bebek kuning, satu ekor hijau. **Yang hijau ketahuan.**
Contoh: Kartu ATM biasa dipakai 100 ribu, tiba-tiba 20 juta tengah malam.
= Model
Apa: Hasil belajar komputer. Diberi petunjuk, ia memberi tebakan.
Ibarat: **Otak kecil** yang sudah selesai sekolah.
Contoh: Diberi luas rumah, model menjawab kira-kira harganya.
= Algoritma
Apa: Urutan langkah untuk menyelesaikan sesuatu.
Ibarat: **Resep masakan**. Ikuti langkahnya, jadi makanannya.
Contoh: kNN, decision tree, dan regresi linear.
= Dataset
Apa: Kumpulan data yang dipakai untuk belajar, biasanya berbentuk tabel.
Ibarat: **Buku latihan soal**. Satu baris adalah satu soal.
Contoh: Tabel 150 bunga Iris dengan ukuran kelopaknya.
= Fitur | feature | features
Apa: **Petunjuk** yang dipakai untuk menebak. Di tabel, ini satu kolom.
Ibarat: Main tebak hewan: "kakinya empat, suaranya meong". Itu **petunjuknya**.
Contoh: Luas, jumlah kamar, dan lokasi untuk menebak harga rumah.
= Target
Apa: Yang **mau ditebak**. Biasanya ditulis **y**.
Ibarat: **Jawaban** di permainan tebak-tebakan.
Contoh: Harga rumah.
= Label
Apa: Jawaban benar yang sudah ditempelkan ke setiap contoh.
Ibarat: **Stiker nama** di toples: "gula", "garam".
Contoh: Email ini diberi label "spam".
= Predictor
Apa: Nama lain dari fitur: petunjuk untuk menebak. Biasanya ditulis **x**.
Ibarat: Awan gelap itu **tanda** mau hujan.
Contoh: Jarak tempuh untuk menebak harga tiket.
= Noise
Apa: Gangguan acak di data yang tidak ada artinya.
Ibarat: **Suara kresek** di radio. Bukan bagian dari lagunya.
Contoh: Timbangan yang kadang lebih 0,1 kg, kadang kurang.
= *Training
Apa: Proses model belajar dari data. Di kode namanya **fit**.
Ibarat: Anak **belajar dari buku latihan**.
Contoh: model.fit(X_latih, y_latih)
= Generative
Apa: Bersifat membuat sesuatu yang baru.
Ibarat: **Menggambar**, bukan cuma menebak gambar.
Contoh: Membuat musik dari satu kalimat perintah.
= Transparency & Explainability | explainability | transparency
Apa: AI harus bisa menjelaskan **kenapa** ia menjawab begitu.
Ibarat: Di ujian matematika, **tulis caranya**, jangan jawabannya saja.
Contoh: "Pinjaman ditolak karena penghasilanmu kurang", bukan cuma "ditolak".
= Accountability
Apa: Harus jelas **siapa yang bertanggung jawab** kalau AI salah.
Ibarat: Vas pecah. Harus ada yang **mengaku dan membereskan**.
Contoh: Rumah sakit tetap bertanggung jawab walaupun memakai AI.
= Privacy
Apa: Data pribadi orang harus dijaga.
Ibarat: **Buku harian**. Tidak boleh dibaca orang lain tanpa izin.
Contoh: Data pasien tidak boleh dipakai sembarangan.

## Python
= *Variabel
Apa: Nama untuk menyimpan sesuatu.
Ibarat: **Kotak berlabel**. Labelnya "umur", isinya 7.
Contoh: umur = 7
= List
Apa: Daftar berisi banyak nilai yang berurutan. Ditulis dengan kurung siku.
Ibarat: **Kereta** dengan beberapa gerbong. Gerbong pertama nomornya **0**.
Contoh: nilai = [80, 90, 75], lalu nilai[0] isinya 80.
= Tuple
Apa: Seperti list, tetapi isinya **tidak bisa diubah**. Ditulis dengan kurung biasa.
Ibarat: Kereta yang gerbongnya **sudah dilas**.
Contoh: titik = (3, 5)
= Dictionary | kamus
Apa: Tempat menyimpan pasangan **nama dan isi**.
Ibarat: **Buku telepon**. Cari nama Budi, dapat nomornya.
Contoh: umur = {"Budi": 7}, lalu umur["Budi"] isinya 7.
= Array
Apa: Daftar angka milik numpy. Bisa dihitung semuanya sekaligus.
Ibarat: **Satu baris tentara**. Disuruh maju satu langkah, semuanya maju bersamaan.
Contoh: np.array([1, 2, 3]) * 2 hasilnya 2, 4, 6.
= DataFrame
Apa: Tabel di Python, punya baris dan kolom. Asalnya dari pandas.
Ibarat: Satu lembar **Excel**.
Contoh: df["umur"] mengambil kolom umur.
= *Fungsi
Apa: Sekumpulan perintah yang diberi nama, supaya bisa dipanggil berkali-kali.
Ibarat: **Mesin jus**. Masukkan buah, keluar jus. Tidak perlu tahu isinya.
Contoh: def dobel(x): return x * 2, lalu dobel(5) hasilnya 10.
= *Parameter fungsi
Apa: Bahan yang dimasukkan ke fungsi.
Ibarat: **Buah** yang masuk ke mesin jus.
Contoh: Di round(3.14159, 2), angka 2 artinya dua angka di belakang koma.
= *Return
Apa: Hasil yang dikeluarkan fungsi.
Ibarat: **Jus** yang keluar dari mesin.
Contoh: return total / jumlah
= *Loop (for)
Apa: Mengulang perintah yang sama untuk setiap isi daftar.
Ibarat: **Membagikan permen** ke setiap anak, satu per satu, sampai habis.
Contoh: for anak in kelas: print(anak)
= *If / else
Apa: Memilih perintah berdasarkan syarat.
Ibarat: **Kalau hujan** pakai payung, **kalau tidak** pakai topi.
Contoh: if nilai >= 75: print("Lulus")
= List comprehension
Apa: Cara singkat membuat list baru dalam satu baris.
Ibarat: "Ambil **setiap** apel, kupas, taruh di piring baru", dalam satu kalimat.
Contoh: [x * 2 for x in [1, 2, 3]] hasilnya [2, 4, 6].
= Slicing
Apa: Mengambil sebagian isi daftar.
Ibarat: **Memotong roti tawar**: ambil potongan ke-2 sampai ke-4.
Contoh: data[1:4] mengambil nomor 1, 2, dan 3. Nomor 4 tidak ikut.
= *Indeks
Apa: Nomor urut isi daftar. Mulainya dari **0**, bukan 1.
Ibarat: Gedung yang lantai paling bawahnya **lantai 0**.
Contoh: data[-1] mengambil yang paling terakhir.
= F-string
Apa: Tulisan yang bisa disisipi nilai. Diawali huruf f.
Ibarat: **Kartu ucapan dengan titik-titik**: "Halo, ....".
Contoh: f"Umurku {umur}" menjadi "Umurku 7".
= Unpacking
Apa: Membagi isi tuple atau list ke beberapa nama sekaligus.
Ibarat: **Membongkar kotak bekal**: nasi ke piring, jus ke gelas.
Contoh: a, b = (3, 5), maka a isinya 3 dan b isinya 5.
= Library
Apa: Kumpulan kode siap pakai buatan orang lain.
Ibarat: **Kotak perkakas**. Tidak perlu membuat palu sendiri.
Contoh: numpy untuk hitung-hitungan, pandas untuk tabel.
= *Import
Apa: Mengambil library supaya bisa dipakai.
Ibarat: **Mengeluarkan kotak perkakas** dari lemari.
Contoh: import numpy as np. Mulai sekarang dipanggil np saja.
= numpy
Apa: Library untuk menghitung banyak angka dengan cepat.
Ibarat: **Kalkulator super**.
Contoh: np.mean([1, 2, 3]) hasilnya 2.
= pandas
Apa: Library untuk mengolah tabel.
Ibarat: **Excel**, tetapi diperintah lewat kode.
Contoh: pd.read_csv("data.csv")
= matplotlib
Apa: Library untuk membuat grafik.
Ibarat: **Kertas dan pensil warna**.
Contoh: plt.plot(x, y)
= scikit-learn | sklearn
Apa: Library berisi banyak model machine learning siap pakai.
Ibarat: **Toko mainan robot**. Tinggal pilih, lalu latih.
Contoh: from sklearn.linear_model import LinearRegression
= statsmodels
Apa: Library regresi yang laporannya lengkap, cocok untuk menjelaskan alasan.
Ibarat: Dokter yang memberi **hasil lab lengkap**, bukan cuma "sehat".
Contoh: Menampilkan p-value dan koefisien.
= *fit
Apa: Perintah menyuruh model **belajar**.
Ibarat: "Nak, **pelajari buku ini**."
Contoh: model.fit(X, y)
= *predict
Apa: Perintah menyuruh model **menebak**.
Ibarat: "Sekarang, **jawab soal ini**."
Contoh: model.predict(X_baru)
= *transform
Apa: Perintah **mengubah** data memakai yang sudah dipelajari saat fit.
Ibarat: Sudah tahu ukuran cetakannya, sekarang **cetak kuenya**.
Contoh: Data uji cukup transform, jangan fit lagi.
= Pipeline
Apa: Beberapa langkah yang dirangkai jadi satu dan selalu jalan berurutan.
Ibarat: **Ban berjalan di pabrik**: cuci, potong, masak. Tidak ada yang terlewat.
Contoh: make_pipeline(StandardScaler(), LogisticRegression())
= random_state
Apa: Nomor kocokan. Nomor yang sama selalu memberi hasil acak yang sama.
Ibarat: Kocokan kartu yang **bisa diulang persis**.
Contoh: random_state=42. Angkanya bebas.

## Regresi
= Regresi
Apa: Menebak **angka**.
Ibarat: Menebak **berapa** permen di toples.
Contoh: Besok suhunya berapa? Harga rumah ini berapa?
= Linear regression | regresi linear
Apa: Menebak angka dengan menarik **garis lurus** di tengah titik-titik data.
Ibarat: Menaruh **penggaris** di antara titik supaya paling pas.
Contoh: Makin jauh jaraknya, makin mahal tiketnya.
= Intercept
Apa: Angka awal, saat semua petunjuk isinya 0.
Ibarat: Naik taksi: **buka pintu** saja sudah bayar 8 ribu.
Contoh: harga = 8 + 4 × km. Angka 8 itu intercept.
= Koefisien | slope
Apa: Berapa banyak tebakan berubah kalau petunjuknya naik satu.
Ibarat: **Tarif per km** di taksi.
Contoh: harga = 8 + 4 × km. Angka 4 itu koefisien. Tambah 1 km, tambah 4 ribu.
= Residual | residuals
Apa: Selisih jawaban asli dan tebakan.
Ibarat: Anak panah **meleset berapa senti** dari titik tengah.
Contoh: Aslinya 10, ditebak 8. Residual-nya 2.
= OLS | !OLS | ordinary least squares | least squares
Apa: Cara mencari garis terbaik: yang jumlah kuadrat melesetnya paling kecil.
Ibarat: Menggeser penggaris sampai **total melesetnya paling sedikit**.
Contoh: Dipakai LinearRegression di scikit-learn.
= p-value
Apa: Seberapa mungkin pola sekuat ini muncul **cuma karena kebetulan**, kalau sebenarnya tidak ada hubungan.
Ibarat: Koin dilempar 10 kali, gambar terus. Kebetulan, atau **koinnya memang curang**?
Contoh: Di bawah 0,05 biasanya dianggap "bukan sekadar kebetulan".
= Statistically significant | signifikan
Apa: Polanya cukup kuat sehingga sulit dibilang kebetulan.
Ibarat: Adik menebak benar 20 kali berturut-turut. **Pasti bukan asal tebak.**
Contoh: Signifikan tidak sama dengan penting. Pengaruhnya bisa saja tetap kecil.
= Linearity
Apa: Syarat bahwa hubungannya berbentuk garis lurus.
Ibarat: **Tangga** yang tiap anaknya sama tinggi.
Contoh: Kalau datanya melengkung, garis lurus jadi tidak cocok.
= Independence
Apa: Syarat bahwa data satu tidak memengaruhi data lain.
Ibarat: Saat ujian, setiap anak mengerjakan sendiri. **Tidak menyontek**.
Contoh: Suhu hari ini dan kemarin biasanya saling terkait, jadi syarat ini bisa dilanggar.
= Homoscedasticity
Apa: Syarat bahwa besar melesetnya kira-kira **sama rata** di mana-mana.
Ibarat: Pemanah yang melesetnya selalu sekitar 5 cm, **target dekat maupun jauh**.
Contoh: Jelek kalau rumah murah meleset 10 juta, tetapi rumah mahal meleset 1 miliar.
= Normality of residuals | normality
Apa: Syarat bahwa kebanyakan meleset sedikit, dan jarang yang meleset jauh.
Ibarat: **Bentuk bukit**. Ramai di tengah, sepi di pinggir.
Contoh: Dilihat dari histogram residual.
= Multicollinearity | multikolinearitas
Apa: Dua petunjuk atau lebih yang isinya **hampir sama**.
Ibarat: Dua saksi **kembar** yang ceritanya persis. Kita bingung siapa yang benar-benar melihat.
Contoh: "Tinggi dalam cm" dan "tinggi dalam meter" dipakai bersamaan.
= VIF | !VIF
Apa: Angka yang mengukur seberapa "kembar" satu petunjuk dengan petunjuk lain.
Ibarat: **Alat pengukur kemiripan** anak kembar.
Contoh: 1 artinya tidak mirip. Di atas 5 atau 10 biasanya dianggap terlalu mirip.
= MAE | !MAE
Apa: Rata-rata melesetnya berapa. Tidak peduli kurang atau lebih.
Ibarat: "Tebakanku biasanya **meleset 2 permen**."
Contoh: Meleset 1, 2, 3. MAE = 2.
= MSE | !MSE
Apa: Melesetnya dikuadratkan dulu, baru dirata-rata. Meleset jauh dihukum berat.
Ibarat: Telat 1 menit didenda 1, telat 10 menit **didenda 100**.
Contoh: Meleset 1, 2, 3. MSE = (1 + 4 + 9) / 3 = 4,67.
= RMSE | !RMSE
Apa: Akar dari MSE, supaya satuannya kembali seperti semula.
Ibarat: Dendanya **diubah lagi jadi menit**, supaya gampang dibayangkan.
Contoh: MSE 4,67 jadi RMSE 2,16.
= R² | !R²
Apa: Berapa bagian naik turunnya data yang berhasil dijelaskan model. Paling bagus 1.
Ibarat: **Nilai rapor**. 1 artinya sempurna, 0 artinya sama saja dengan selalu menebak rata-rata.
Contoh: R² 0,8 artinya 80% naik turunnya bisa dijelaskan. Bisa minus kalau lebih jelek dari asal tebak rata-rata.
= Adjusted R² | !Adjusted R²
Apa: R² yang dikurangi kalau kamu menambah petunjuk yang tidak berguna.
Ibarat: Nilai kelompok **dipotong** kalau ada anggota yang cuma numpang nama.
Contoh: Dipakai untuk membandingkan model yang jumlah petunjuknya beda.
= Outlier
Apa: Data yang nilainya jauh sekali dari yang lain.
Ibarat: **Jerapah** di barisan anak kucing.
Contoh: Gaji semua 5 juta, satu orang 5 miliar.
= Korelasi
Apa: Seberapa kompak dua hal bergerak bersama. Angkanya dari −1 sampai 1.
Ibarat: Dua anak yang **selalu jalan bareng**. Satu ke kanan, yang lain ikut.
Contoh: Kompak bukan berarti penyebab. Es krim laris dan orang berenang sama-sama naik karena panas.

## Menghafal, rem, dan tombol pengatur
= Overfitting | overfit
Apa: Model **menghafal** soal latihan, jadi bingung saat soalnya baru.
Ibarat: Hafal "2 + 3 = 5", tetapi ditanya "3 + 2" **tidak bisa**.
Contoh: Nilai latihan 100, nilai ujian 60.
= Underfitting | underfit
Apa: Model terlalu sederhana, jadi **belum paham** apa-apa.
Ibarat: Semua hewan dijawab **"kucing"**.
Contoh: Nilai latihan jelek, nilai ujian juga jelek.
= Good fit
Apa: Pas. Paham polanya, tidak cuma menghafal.
Ibarat: Baju yang **ukurannya pas**.
Contoh: Nilai latihan dan ujian sama-sama bagus dan berdekatan.
= Generalisasi
Apa: Kemampuan menjawab soal yang **belum pernah dilihat**.
Ibarat: Bisa naik sepeda sendiri, **naik sepeda teman pun bisa**.
Contoh: Diukur dengan data uji.
= Bias
Apa: Melesetnya selalu **ke arah yang sama**, karena modelnya terlalu kaku.
Ibarat: Anak panah selalu jatuh **di kiri** target.
Contoh: Garis lurus dipakai untuk data yang melengkung. Di pembahasan etika, bias artinya **tidak adil** ke kelompok tertentu.
= Variance
Apa: Tebakannya **berubah-ubah banyak** kalau data latihnya diganti sedikit.
Ibarat: Anak panah jatuh **berantakan ke mana-mana**.
Contoh: Model yang terlalu rumit biasanya variance-nya tinggi.
= Bias-variance trade-off | trade-off | tradeoff
Apa: Yang satu turun, yang lain naik. Harus dicari titik tengahnya.
Ibarat: **Jungkat-jungkit**.
Contoh: Model makin rumit: bias turun, variance naik.
= *Derajat (degree)
Apa: Seberapa melengkung garisnya boleh dibuat.
Ibarat: Derajat 1 itu **penggaris**, derajat tinggi itu **mi keriting**.
Contoh: Derajat 2 bentuknya seperti huruf U.
= Regularisasi | regularization
Apa: Memberi **rem** supaya model tidak menghafal. Koefisien yang terlalu besar didenda.
Ibarat: "Boleh jajan, tetapi **makin banyak makin besar dendanya**."
Contoh: Ridge, Lasso, dan ElasticNet.
= Penalti | penalty
Apa: Denda untuk koefisien yang besar.
Ibarat: **Uang denda** di kelas.
Contoh: Koefisien 10 dendanya lebih besar daripada koefisien 2.
= Ridge
Apa: Rem yang **mengecilkan** semua koefisien, tetapi jarang sampai nol.
Ibarat: Semua mainan **dikecilkan** supaya muat di lemari. Tidak ada yang dibuang.
Contoh: Dendanya memakai kuadrat koefisien (L2).
= Lasso
Apa: Rem yang bisa membuat koefisien jadi **tepat nol**, jadi petunjuknya dibuang.
Ibarat: Beres-beres lemari: yang tidak dipakai **dibuang**.
Contoh: Dari 100 petunjuk, mungkin tersisa 8. Dendanya memakai nilai mutlak (L1).
= ElasticNet | elastic net
Apa: Gabungan Ridge dan Lasso.
Ibarat: **Sebagian dibuang, sisanya dikecilkan**.
Contoh: l1_ratio mengatur campurannya. 1 berarti Lasso penuh, 0 berarti Ridge penuh.
= Alpha
Apa: Seberapa kuat **remnya** diinjak.
Ibarat: **Pedal rem**. Tidak diinjak: ngebut. Diinjak penuh: tidak jalan.
Contoh: alpha 0 sama dengan tanpa rem. Alpha terlalu besar membuat model underfit.
= Sparse
Apa: Kebanyakan isinya nol.
Ibarat: Bioskop yang **kursinya banyak kosong**.
Contoh: Hasil Lasso: 100 koefisien, 92 di antaranya nol.
= Hyperparameter | hyperparameters
Apa: Pengaturan yang **kamu** tentukan sebelum model belajar.
Ibarat: **Tombol api kompor**. Kamu yang putar, bukan masakannya.
Contoh: Jumlah tetangga di kNN, alpha di Ridge.
= Tuning
Apa: Mencoba beberapa pengaturan untuk mencari yang terbaik.
Ibarat: **Memutar tombol radio** sampai suaranya jernih.
Contoh: Coba alpha 0,1, 1, dan 10, lalu pilih yang nilainya paling bagus.
= Grid search | GridSearchCV
Apa: Mencoba **semua** kombinasi pengaturan satu per satu.
Ibarat: Mencoba **semua kunci** di gantungan sampai ketemu yang pas.
Contoh: 3 pilihan × 4 pilihan = 12 kombinasi.
= Random search | RandomizedSearchCV
Apa: Mencoba beberapa kombinasi yang **dipilih acak**.
Ibarat: Kuncinya seribu. Ambil **20 secara acak** saja.
Contoh: Lebih cepat dari grid search kalau pengaturannya banyak.

## Membagi dan merapikan data
= Training set | data training | data latih
Apa: Data untuk **belajar**.
Ibarat: **Buku latihan**.
Contoh: Biasanya 70–80% dari seluruh data.
= Validation | validation set | data validasi
Apa: Data untuk **membandingkan** model dan memilih pengaturan.
Ibarat: **Kuis** atau try out sebelum ujian.
Contoh: Alpha mana yang nilai kuisnya paling bagus?
= Test set | data test | data uji | data testing
Apa: Data untuk menilai model **di paling akhir**. Dibuka satu kali saja.
Ibarat: **Ujian akhir**. Soalnya disimpan di laci.
Contoh: Kalau dibuka berkali-kali, sama saja dengan bocor.
= EDA | !EDA | exploratory data analysis
Apa: Melihat-lihat isi data sebelum bekerja.
Ibarat: **Memeriksa bahan masakan** sebelum memasak.
Contoh: Ada yang kosong? Ada yang aneh? Paling sering angka berapa?
= Praproses | preprocessing | pra-pemrosesan
Apa: Merapikan data supaya bisa dimakan model.
Ibarat: **Mencuci dan memotong** sayur.
Contoh: Mengisi yang kosong, mengubah tulisan jadi angka.
= Missing value | missing values
Apa: Kotak di tabel yang isinya kosong.
Ibarat: **Puzzle yang hilang satu**.
Contoh: Umur Budi tidak diisi. Bisa diganti nilai tengah umur teman-temannya.
= Imputasi | imputation
Apa: Mengisi kotak yang kosong dengan perkiraan masuk akal.
Ibarat: **Menambal** lubang di baju.
Contoh: Diisi rata-rata atau nilai tengah dari data latih.
= Encoding
Apa: Mengubah tulisan menjadi angka.
Ibarat: **Nomor punggung** pemain bola. Nama diganti nomor.
Contoh: Merah jadi 1, biru jadi 2.
= One-hot encoding | one-hot
Apa: Satu kolom pilihan dipecah jadi beberapa kolom berisi 0 atau 1.
Ibarat: **Sederet lampu**. Cuma satu yang menyala.
Contoh: Merah jadi 1 0 0, biru jadi 0 1 0, hijau jadi 0 0 1.
= Label encoding | ordinal encoding
Apa: Setiap pilihan diberi nomor.
Ibarat: **Ukuran baju**: S = 0, M = 1, L = 2.
Contoh: Cocok kalau pilihannya memang punya urutan.
= Target encoding
Apa: Mengganti tulisan dengan rata-rata jawabannya.
Ibarat: "Kelas 3A" diganti **nilai rata-rata kelas 3A**.
Contoh: Rawan bocor, karena memakai jawaban.
= Scaling | feature scaling
Apa: Menyamakan ukuran angka antarkolom.
Ibarat: Umur 10 dan gaji 5.000.000. Kalau tidak disamakan, **gaji berteriak terlalu keras**.
Contoh: Setelah scaling, dua-duanya jadi angka kecil yang sebanding.
= Standardisasi | standardization | StandardScaler
Apa: Scaling supaya rata-ratanya 0 dan sebarannya 1.
Ibarat: Semua anak diukur dari **tinggi rata-rata kelas**: lebih tinggi plus, lebih pendek minus.
Contoh: Hasilnya disebut z-score.
= Normalisasi | MinMaxScaler | min-max
Apa: Scaling supaya angkanya antara 0 dan 1.
Ibarat: Paling pendek jadi **0**, paling tinggi jadi **1**, yang lain di antaranya.
Contoh: Nilai 50, 75, 100 jadi 0, 0,5, 1.
= z-score
Apa: Seberapa jauh sebuah angka dari rata-rata, dihitung dalam langkah standar deviasi.
Ibarat: "Aku **dua langkah** lebih tinggi dari anak rata-rata."
Contoh: Rata-rata 70, sebaran 10. Nilai 90 punya z-score 2.
= Standar deviasi | standard deviation | simpangan baku | simpangan
Apa: Biasanya angkanya menyebar seberapa jauh dari rata-rata.
Ibarat: Kelas yang tingginya **hampir sama** sebarannya kecil. Kelas campur TK dan SMA sebarannya besar.
Contoh: 5, 5, 5 sebarannya 0.
= Nominal
Apa: Pilihan yang tidak punya urutan.
Ibarat: **Warna**. Merah tidak lebih tinggi dari biru.
Contoh: Kota, jenis kelamin, warna.
= Ordinal
Apa: Pilihan yang punya urutan.
Ibarat: **Ukuran baju** S, M, L.
Contoh: Tidak puas, biasa, puas.
= Diskrit
Apa: Angka hasil **menghitung**, selalu bulat.
Ibarat: Jumlah **kelereng**. Tidak ada setengah kelereng.
Contoh: Jumlah anak: 0, 1, 2.
= Kontinu
Apa: Angka hasil **mengukur**, bisa ada komanya.
Ibarat: **Air di gelas**. Bisa berapa saja.
Contoh: Berat 51,3 kg.
= Data leakage | kebocoran data | leakage
Apa: Model tidak sengaja mengintip informasi yang seharusnya belum ia tahu.
Ibarat: **Bocoran soal ujian**. Nilainya bagus, tetapi bohong.
Contoh: Menghitung rata-rata dari seluruh data sebelum dipisah.
= Garbage in, garbage out
Apa: Data jelek membuat hasilnya jelek juga.
Ibarat: **Bahan busuk** tidak bisa jadi masakan enak.
Contoh: Umur diisi 999? Tebakannya ikut ngawur.

## Klasifikasi
= Klasifikasi | classification
Apa: Menebak **masuk kelompok mana**.
Ibarat: **Memilah baju kotor**: putih ke sini, berwarna ke sana.
Contoh: Email ini spam atau bukan?
= Binary | klasifikasi biner
Apa: Pilihannya cuma **dua**.
Ibarat: **Ya atau tidak**.
Contoh: Lulus atau tidak lulus.
= Multiclass
Apa: Pilihannya **lebih dari dua**.
Ibarat: **Kucing, anjing, atau kelinci?**
Contoh: Tiga jenis bunga Iris.
= kNN | k-nearest neighbors | k-NN
Apa: Menebak dengan melihat **tetangga terdekat**, lalu ikut suara terbanyak.
Ibarat: Anak baru duduk di dekat 5 anak. Empat suka bola. Mungkin **ia juga suka bola**.
Contoh: k = 5 artinya bertanya ke 5 tetangga.
= Euclidean
Apa: Jarak **garis lurus**.
Ibarat: **Burung terbang** langsung dari rumah ke sekolah.
Contoh: 3 ke kanan dan 4 ke atas, jaraknya 5.
= Manhattan
Apa: Jarak dengan jalan **berbelok-belok** mengikuti kotak.
Ibarat: **Taksi di kota**. Tidak bisa menembus gedung.
Contoh: 3 ke kanan dan 4 ke atas, jaraknya 7.
= Minkowski
Apa: Rumus jarak umum. Bisa jadi Manhattan atau Euclidean, tergantung angka p.
Ibarat: **Remote** dengan tombol p: tekan 1 jadi taksi, tekan 2 jadi burung.
Contoh: p = 1 Manhattan, p = 2 Euclidean.
= Logistic regression | regresi logistik
Apa: Menebak **peluang** (0% sampai 100%) untuk memilih kelas. Namanya regresi, tetapi dipakai untuk klasifikasi.
Ibarat: **Ramalan cuaca**: "80% hujan", jadi bawa payung.
Contoh: Peluang lulus 0,9, jadi ditebak lulus.
= Logit
Apa: Skor mentah sebelum diubah jadi persen. Boleh berapa saja, minus juga boleh.
Ibarat: **Poin permainan** yang belum dijadikan nilai rapor.
Contoh: Logit 0 sama dengan 50%. Makin besar makin dekat 100%.
= Sigmoid
Apa: Rumus yang mengubah angka apa pun jadi antara **0 dan 1**. Bentuknya seperti huruf S.
Ibarat: **Mesin pemeras**. Angka sebesar apa pun masuk, keluarnya selalu di antara 0 dan 1.
Contoh: Skor 0 jadi 0,5. Skor 5 jadi 0,99. Skor −5 jadi 0,01.
= Odds
Apa: Peluang terjadi dibagi peluang tidak terjadi.
Ibarat: Taruhan bola: **"empat banding satu"**.
Contoh: Peluang 80%. Odds = 0,8 / 0,2 = 4.
= Odds ratio
Apa: Berapa kali lipat odds berubah kalau petunjuknya naik satu.
Ibarat: Setiap tambah 1 jam belajar, **taruhannya naik berapa kali lipat**?
Contoh: Odds ratio 2 artinya odds-nya jadi dua kali.
= Threshold | ambang
Apa: **Batas** untuk memutuskan ya atau tidak.
Ibarat: Tanda **tinggi minimal** di wahana permainan.
Contoh: Batas 0,5. Peluang 0,6 dijawab "ya", peluang 0,4 dijawab "tidak".
= Decision tree | pohon keputusan
Apa: Menebak lewat rangkaian **pertanyaan ya atau tidak**.
Ibarat: Main **tebak hewan**: "Bisa terbang? Punya paruh?"
Contoh: "Hujan? Ya. Punya payung? Tidak." Jadi: di rumah saja.
= *Split
Apa: Satu pertanyaan yang membelah data jadi dua kelompok.
Ibarat: **"Yang pakai kacamata ke kiri, yang tidak ke kanan."**
Contoh: Panjang mahkota kurang dari 2,5 cm?
= *Root, node, dan leaf
Apa: Root = pertanyaan pertama. Node = setiap titik di pohon. Leaf = titik ujung yang berisi jawaban.
Ibarat: Pohon terbalik: **akar di atas, daun di bawah**. Jawabannya ada di daun.
Contoh: Pohon dengan satu pertanyaan punya dua daun.
= Gini | gini impurity
Apa: Angka yang mengukur **seberapa campur aduk** isi satu kelompok. Paling rapi 0. Untuk dua kelas, paling kacau 0,5.
Ibarat: **Kotak permen**. Isinya merah semua: rapi, Gini 0. Separuh merah separuh biru: campur aduk, Gini 0,5.
Contoh: 6 merah dan 3 biru. Gini = 1 − (6/9)² − (3/9)² = 0,44. Pohon memilih pertanyaan yang membuat Gini **paling kecil**. Nama Gini diambil dari nama ilmuwan Italia, Corrado Gini.
= Entropy | entropi
Apa: Sama seperti Gini, mengukur campur aduk, tetapi rumusnya lain. Paling rapi 0. Untuk dua kelas, paling kacau 1.
Ibarat: **Seberapa kaget** kamu saat mengambil permen. Kalau merah semua, tidak kaget sama sekali.
Contoh: Separuh merah dan separuh biru, entropy-nya 1.
= Information gain
Apa: Berkurangnya campur aduk setelah satu pertanyaan diajukan.
Ibarat: Setelah bertanya "punya sayap?", tebakanmu **jadi jauh lebih gampang**. Berarti pertanyaannya bagus.
Contoh: Entropy dari 1 turun ke 0,4. Information gain-nya 0,6.
= Pruning
Apa: Memotong cabang pohon yang tidak berguna supaya tidak menghafal.
Ibarat: **Memangkas tanaman** supaya rapi.
Contoh: Batasi dengan max_depth atau ccp_alpha.
= max_depth
Apa: Paling banyak berapa pertanyaan berturut-turut.
Ibarat: "Kamu cuma boleh bertanya **3 kali**."
Contoh: max_depth=3
= Support vector machine | !SVM | !SVC
Apa: Memisahkan dua kelompok dengan garis yang jaraknya **paling lega** dari keduanya.
Ibarat: Membuat **jalan selebar mungkin** di antara dua kampung.
Contoh: Di scikit-learn namanya SVC.
= Curse of dimensionality
Apa: Makin banyak petunjuk, makin susah mencari tetangga dekat, karena semua data jadi berjauhan.
Ibarat: Cari teman di **lorong sempit** gampang. Di **lapangan bola** susah. Di **gedung 50 lantai** lebih susah lagi.
Contoh: kNN dengan 500 kolom sering jadi jelek.
= Exhaustive search
Apa: Mencoba semua kemungkinan, tidak ada yang dilewat.
Ibarat: Mencari kaus kaki dengan membuka **setiap laci**.
Contoh: Grid search bekerja seperti ini.

## Menilai jawaban
= Confusion matrix
Apa: Tabel yang menghitung jawaban benar dan salah, dipisah menurut jenis salahnya.
Ibarat: Rapor yang tidak cuma menulis "salah 5", tetapi **salahnya di mana**.
Contoh: Isinya TP, TN, FP, dan FN.
= True positive | !TP
Apa: Ditebak **ya**, aslinya memang **ya**.
Ibarat: Alarm bunyi, dan **memang ada api**.
Contoh: Orang sakit ditebak sakit.
= True negative | !TN
Apa: Ditebak **tidak**, aslinya memang **tidak**.
Ibarat: Alarm diam, dan **memang tidak ada api**.
Contoh: Orang sehat ditebak sehat.
= False positive | !FP | type I error | alarm palsu
Apa: Ditebak **ya**, padahal aslinya **tidak**.
Ibarat: Alarm bunyi, ternyata **cuma asap sate**.
Contoh: Email dari bos masuk folder spam.
= False negative | !FN | type II error
Apa: Ditebak **tidak**, padahal aslinya **ya**.
Ibarat: Ada kebakaran, tetapi **alarmnya diam**.
Contoh: Orang sakit dibilang sehat.
= Accuracy | akurasi
Apa: Dari semua tebakan, berapa bagian yang benar.
Ibarat: **Nilai ujian biasa**: benar 80 dari 100 soal.
Contoh: Hati-hati kalau timpang. 99 sehat dan 1 sakit: selalu menjawab "sehat" sudah dapat 99%.
= Precision
Apa: Dari semua yang **ditunjuk**, berapa bagian yang benar.
Ibarat: Menangkap ikan. Dari isi jaring, **berapa yang benar ikan**, bukan sampah?
Contoh: Menunjuk 10 orang, yang benar 8. Precision 0,8.
= Recall | sensitivity | TPR | !TPR
Apa: Dari semua yang **harusnya dicari**, berapa bagian yang ketemu.
Ibarat: Dari semua ikan di kolam, **berapa yang tertangkap**?
Contoh: Ada 20 orang sakit, ketemu 15. Recall 0,75.
= Specificity
Apa: Dari semua yang aslinya "tidak", berapa bagian yang dijawab "tidak".
Ibarat: Dari semua hari tanpa api, **berapa kali alarm tetap tenang**?
Contoh: 100 orang sehat, 90 dibilang sehat. Specificity 0,9.
= F1 | F1-score | F1 score
Apa: Gabungan precision dan recall. Tinggi hanya kalau **dua-duanya** tinggi.
Ibarat: Lomba berpasangan. Kalau satu orang malas, **nilai timnya ikut jatuh**.
Contoh: Precision 1 dan recall 0,1, F1 cuma 0,18.
= ROC | !ROC | kurva ROC
Apa: Garis yang menggambarkan hasil model di **semua** kemungkinan batas.
Ibarat: Memutar **tombol kepekaan alarm** dari paling cuek sampai paling cerewet, lalu mencatat hasilnya.
Contoh: Makin menempel ke pojok kiri atas, makin bagus.
= AUC | !AUC | area under the curve
Apa: Luas daerah di bawah kurva ROC, jadi satu angka. 1 sempurna, 0,5 sama dengan asal tebak.
Ibarat: Diambil satu orang sakit dan satu orang sehat. **Seberapa sering** si sakit diberi skor lebih tinggi?
Contoh: AUC 0,9 artinya 90% pasangan diurutkan dengan benar.
= Imbalanced data | imbalanced | data timpang
Apa: Satu kelas jauh lebih banyak dari yang lain.
Ibarat: 99 anak baju putih, **1 anak baju merah**. Padahal yang merah itu yang dicari.
Contoh: Penipuan cuma 1 dari 1000 transaksi.
= Oversampling
Apa: **Menambah** contoh kelas yang sedikit.
Ibarat: Yang sedikit **difotokopi** supaya seimbang.
Contoh: Cuma boleh dilakukan pada data latih.
= Undersampling
Apa: **Membuang** sebagian contoh kelas yang banyak.
Ibarat: Dari 99 anak baju putih, ajak **beberapa saja**.
Contoh: Cepat, tetapi ada informasi yang hilang.
= SMOTE | !SMOTE
Apa: Membuat contoh **baru** untuk kelas yang sedikit, di antara contoh yang mirip.
Ibarat: Bukan memfotokopi, tetapi **mencampur dua cat merah** jadi merah baru.
Contoh: Pakai pada data latih saja.
= Class weight | class_weight
Apa: Salah menebak kelas yang sedikit dihukum lebih berat.
Ibarat: Salah di soal sulit **dikurangi 10**, di soal biasa dikurangi 1.
Contoh: class_weight="balanced"
= Baseline | model pembanding | DummyClassifier
Apa: Model paling polos sebagai pembanding.
Ibarat: Sebelum bilang larimu cepat, **bandingkan dulu dengan orang berjalan**.
Contoh: Selalu menjawab kelas terbanyak.

## Hutan pohon
= Ensemble
Apa: Menggabungkan banyak model supaya hasilnya lebih baik.
Ibarat: **Tanya penonton**. Seratus kepala lebih baik dari satu.
Contoh: Random forest.
= Random forest
Apa: Banyak pohon keputusan yang bekerja bareng, lalu diambil suara terbanyak.
Ibarat: **Satu hutan** ikut pemilihan. Pilihan terbanyak menang.
Contoh: 100 pohon: 70 bilang "ya", 30 bilang "tidak". Jawabannya "ya".
= Bootstrap | bootstrap sampling
Apa: Mengambil data acak, dan yang sudah diambil **dikembalikan lagi**, jadi bisa terambil dua kali.
Ibarat: Ambil undian, catat, **masukkan lagi ke toples**, kocok lagi.
Contoh: Dari 1, 2, 3, 4, 5 bisa dapat 1, 1, 3, 4, 5.
= Bagging
Apa: Bootstrap, latih banyak model, lalu gabungkan suaranya.
Ibarat: Tiap anak belajar dari **catatan yang sedikit berbeda**, lalu menjawab bersama.
Contoh: Random forest memakai cara ini, ditambah petunjuk yang diacak.
= Out-of-bag | OOB | !OOB
Apa: Data yang kebetulan tidak terambil oleh satu pohon. Bisa dipakai mengujinya.
Ibarat: Soal yang **tidak ada di buku latihanmu**. Cocok jadi ujian gratis.
Contoh: Kira-kira 37% data tidak terambil oleh tiap pohon.
= Feature importance
Apa: Seberapa besar jasa tiap petunjuk untuk tebakan model.
Ibarat: **Daftar pemain terbaik** setelah pertandingan.
Contoh: "Jumlah produk" paling berjasa untuk menebak nasabah pergi.
= n_estimators
Apa: Jumlah pohon di hutan.
Ibarat: Berapa **orang yang ditanya**.
Contoh: n_estimators=100
= Boosting
Apa: Model dibuat berurutan. Yang baru memperbaiki kesalahan yang lama.
Ibarat: Guru kedua **khusus mengajar soal yang tadi salah**.
Contoh: XGBoost dan gradient boosting.
= CRISP-DM | !CRISP-DM
Apa: Enam langkah mengerjakan project data, dari memahami masalah sampai dipakai.
Ibarat: **Memasak untuk tamu**: tanya mau apa, cek bahan, siapkan, masak, cicipi, sajikan.
Contoh: Langkah terlamanya biasanya menyiapkan data.
= Deployment
Apa: Memasang model supaya benar-benar dipakai orang.
Ibarat: Masakannya **disajikan ke meja**, bukan disimpan di dapur.
Contoh: Model dipasang di aplikasi bank.

## Cross-validation
= Cross-validation | !CV | validasi silang
Apa: Menguji model **beberapa kali** dengan bagian data berbeda, lalu mengambil rata-ratanya.
Ibarat: **Lima kali ujian**, bukan satu. Nilainya jadi lebih bisa dipercaya.
Contoh: cross_val_score(model, X, y, cv=5)
= Hold-out
Apa: Membagi data **satu kali** saja: sebagian belajar, sebagian ujian.
Ibarat: **Satu kali ujian**. Bisa beruntung, bisa sial.
Contoh: train_test_split
= Fold
Apa: Satu potongan data.
Ibarat: Satu **potong pizza**.
Contoh: 5-fold artinya dipotong lima.
= K-fold
Apa: Data dipotong k bagian. Tiap potong bergantian jadi soal ujian.
Ibarat: Pizza dipotong 5. Hari ini potong pertama untuk ujian, **besok potong kedua**.
Contoh: 100 data dan 5-fold: tiap putaran 80 belajar, 20 ujian.
= Stratified | stratify | stratifikasi
Apa: Membagi data supaya campuran kelasnya **sama** di setiap bagian.
Ibarat: Bagi permen: setiap anak dapat **4 biru dan 1 merah**.
Contoh: StratifiedKFold atau stratify=y.
= Repeated k-fold
Apa: K-fold yang diulang beberapa kali dengan kocokan berbeda.
Ibarat: Ikut lima ujian, **lalu diulang lagi** dengan soal yang dikocok.
Contoh: 5 potong × 10 ulangan = 50 nilai.
= Leave-one-out | !LOO
Apa: Setiap putaran, cuma **satu** data yang jadi soal ujian.
Ibarat: Sekelas bergiliran, **satu anak** maju ke depan.
Contoh: 30 data berarti 30 putaran.
= Leave-p-out | !LPO
Apa: Seperti leave-one-out, tetapi yang dikeluarkan **p** data, dan semua pasangan dicoba.
Ibarat: Yang maju **dua anak sekaligus**, dan semua pasangan harus kebagian.
Contoh: 10 data dikeluarkan 2, ada 45 putaran.
= Shuffle split | monte carlo
Apa: Kocok data, ambil sebagian untuk ujian, ulangi berkali-kali.
Ibarat: **Undian**. Ada yang terpilih dua kali, ada yang tidak pernah.
Contoh: 20 kali undian, masing-masing 10% data.
= Group k-fold
Apa: Data dari kelompok yang sama tidak boleh dipisah.
Ibarat: **Satu keluarga** harus naik mobil yang sama.
Contoh: Semua foto Budi ada di bahan belajar, atau semuanya di soal ujian.
= Time series | deret waktu
Apa: Data yang punya urutan waktu.
Ibarat: **Buku harian**: Senin, Selasa, Rabu.
Contoh: Penjualan per bulan. Tidak boleh dikocok saat menguji.
= Expanding window
Apa: Bahan belajarnya makin lama makin **panjang**.
Ibarat: Jendela yang **dilebarkan** terus.
Contoh: Belajar 3 bulan, lalu 4 bulan, lalu 5 bulan.
= Sliding window
Apa: Panjang bahan belajarnya **tetap**, tetapi bergeser maju.
Ibarat: **Jendela kereta**. Ukurannya sama, pemandangannya berganti.
Contoh: Selalu 3 bulan terakhir.
= Out-of-fold | !OOF
Apa: Tebakan untuk setiap data, dibuat oleh model yang belum pernah melihatnya.
Ibarat: Tugasmu diperiksa oleh guru yang **tidak membantu mengerjakannya**.
Contoh: cross_val_predict
= Nested cross-validation | nested CV
Apa: Cross-validation di dalam cross-validation. Yang dalam memilih, yang luar menilai.
Ibarat: **Boneka Rusia**. Atau dua juri: satu memilih peserta, satu lagi menilai.
Contoh: 5 luar × 5 dalam × 30 kombinasi = 750 kali belajar.
= Standard error
Apa: Seberapa goyah sebuah **rata-rata**. Makin kecil, makin bisa dipercaya.
Ibarat: Rata-rata dari 100 anak **lebih mantap** daripada dari 3 anak.
Contoh: Dihitung dari simpangan ÷ √k.

## Mengelompokkan dan meringkas
= Clustering | cluster
Apa: Mengelompokkan data yang mirip, **tanpa** diberi tahu nama kelompoknya.
Ibarat: Membereskan mainan: **mobil dengan mobil, boneka dengan boneka**.
Contoh: Mengelompokkan pembeli: yang hemat, yang boros.
= K-means | kmeans
Apa: Mencari k titik tengah, lalu tiap data ikut titik tengah terdekat.
Ibarat: **Tukang es krim** pindah-pindah tempat sampai tepat di tengah pembelinya.
Contoh: k = 3 artinya tiga tukang es krim.
= Centroid
Apa: Titik tengah sebuah kelompok.
Ibarat: **Tempat berdiri** tukang es krim.
Contoh: Dihitung dari rata-rata posisi anggota kelompoknya.
= Dimensi
Apa: Jumlah petunjuk (kolom) di data.
Ibarat: **Jumlah pertanyaan** di formulir.
Contoh: Data dengan umur, tinggi, dan berat punya 3 dimensi.
= Dimensionality reduction | reduksi dimensi
Apa: Meringkas banyak kolom menjadi beberapa saja.
Ibarat: Cerita satu buku **diringkas jadi satu halaman**.
Contoh: 13 kolom diringkas jadi 2, sehingga bisa digambar.
= Data sparsity | sparsity
Apa: Datanya terlalu jarang dibanding ruangnya yang luas.
Ibarat: **Lima orang di stadion**. Serasa kosong.
Contoh: 100 baris data dengan 500 kolom.
= PCA | !PCA | principal component analysis
Apa: Meringkas banyak kolom dengan mencari **sudut pandang** yang paling kelihatan bedanya.
Ibarat: Memotret **teko**. Dari atas cuma kelihatan lingkaran, dari samping kelihatan corong dan gagangnya.
Contoh: 13 kolom wine jadi 2 kolom, PC1 dan PC2.
= Principal component | !PC1 | !PC2
Apa: Kolom baru hasil ringkasan PCA. PC1 paling banyak menyimpan informasi.
Ibarat: **Sudut foto terbaik** (PC1) dan terbaik kedua (PC2).
Contoh: PC1 menyimpan 60%, PC2 menyimpan 20%.
= Proyeksi
Apa: Menjatuhkan titik lurus ke sebuah garis.
Ibarat: **Bayangan** benda di lantai.
Contoh: Posisi bayangan itulah nilai barunya.
= Eigenvector | !eigenvector
Apa: **Arah** garis yang ditemukan PCA.
Ibarat: Arah **jarum kompas**.
Contoh: (0,7, 0,7) artinya miring: ke kanan dan ke atas sama banyak.
= Eigenvalue
Apa: **Seberapa banyak** informasi yang disimpan satu arah.
Ibarat: **Panjang jarumnya**. Makin panjang makin penting.
Contoh: Eigenvalue 1,5 dan 0,5: arah pertama menyimpan 75%.
= Explained variance | explained variance ratio | explained_variance_ratio_
Apa: Berapa persen informasi yang tetap tersimpan setelah diringkas.
Ibarat: Ringkasan buku yang masih memuat **80% ceritanya**.
Contoh: PC1 50% + PC2 30% = 80%.
= Scree plot
Apa: Grafik kepentingan tiap PC, dari terbesar ke terkecil.
Ibarat: **Perosotan**. Curam di awal, landai di akhir.
Contoh: Berhenti di tempat perosotannya mulai landai.
= Elbow | !elbow
Apa: Titik tempat grafik mulai landai.
Ibarat: **Siku** tangan yang ditekuk.
Contoh: Siku di angka 3? Ambil 3.
= Factor analysis | !FA
Apa: Mencari **penyebab tersembunyi** di balik jawaban yang naik turun bareng.
Ibarat: Adik menguap, mengucek mata, dan rewel. Penyebabnya satu: **mengantuk**.
Contoh: Suka rasa, suka porsi, dan suka tampilan ternyata satu faktor: makanan.
= Loading | loadings
Apa: Seberapa kuat satu pertanyaan **nempel** ke satu faktor.
Ibarat: **Magnet**. Mendekati 1 menempel kuat, mendekati 0 lepas.
Contoh: Pelayan ramah punya loading 0,86 ke faktor service.
= Varimax | rotasi varimax
Apa: Memutar faktor supaya tiap pertanyaan jelas nempel ke satu faktor saja.
Ibarat: **Memutar teropong** sampai gambarnya jelas.
Contoh: Sebelum diputar loading-nya 0,5 dan 0,5. Sesudahnya 0,7 dan 0,05.

## Simbol rumus
= *ŷ (y topi)
Apa: Tebakan model. Topinya artinya "ini cuma tebakan".
Ibarat: Anak yang **pakai topi pesulap** sedang menebak. Tanpa topi (y), itu jawaban aslinya.
Contoh: Aslinya y = 10, tebakannya ŷ = 8.
= *β (beta)
Apa: Angka yang menunjukkan seberapa besar pengaruh satu petunjuk. β₀ itu angka awalnya.
Ibarat: **Tarif** per km di taksi. β₀ itu harga buka pintu.
Contoh: ŷ = 8 + 4x. β₀ = 8 dan β₁ = 4.
= *Σ (sigma besar)
Apa: Perintah **jumlahkan semuanya**.
Ibarat: Tombol **total** di kasir.
Contoh: Σ dari 2, 3, dan 5 hasilnya 10.
= *σ (sigma kecil)
Apa: Standar deviasi: biasanya datanya menyebar seberapa jauh dari rata-rata.
Ibarat: Ukuran **satu langkah kaki** dari rata-rata.
Contoh: σ = 10 artinya biasanya beda sekitar 10 dari rata-rata.
= *μ (mu)
Apa: Rata-rata.
Ibarat: Semua permen dikumpulkan lalu **dibagi rata**.
Contoh: Rata-rata 2, 4, dan 6 adalah μ = 4.
= *α (simbol alpha)
Apa: Seberapa galak denda di Ridge dan Lasso.
Ibarat: **Pedal rem**. Makin diinjak, makin pelan.
Contoh: α = 0 artinya tanpa denda.
= *λ (lambda)
Apa: Nama lain dari alpha di beberapa buku.
Ibarat: Satu anak, **dua nama panggilan**.
Contoh: Penalti λ di buku = alpha di scikit-learn, kurang lebih.
= *Angka atau huruf kecil di bawah (xᵢ, x₁)
Apa: Nomor urut. Bukan dikali, bukan dipangkat.
Ibarat: **Nomor absen**. x₁ itu anak nomor 1, x₂ anak nomor 2, xᵢ anak nomor berapa saja.
Contoh: Nilai x₁ = 80, x₂ = 90.
= *Angka kecil di atas (x²)
Apa: Pangkat: dikalikan dirinya sendiri sebanyak angka itu.
Ibarat: **Kotak ubin**. 3² itu 3 baris × 3 kolom = 9 ubin.
Contoh: 2³ = 2 × 2 × 2 = 8.
= *√ (akar)
Apa: Kebalikan dari kuadrat.
Ibarat: Ada 9 ubin berbentuk kotak. **Sisinya berapa?** 3.
Contoh: √16 = 4, karena 4 × 4 = 16.
= *|x| (garis tegak)
Apa: Nilai mutlak: buang tanda minusnya.
Ibarat: Jalan 3 langkah ke depan atau ke belakang, **capeknya sama**: 3 langkah.
Contoh: |−3| = 3.
= *e (angka Euler)
Apa: Angka tetap di matematika, kira-kira 2,718.
Ibarat: Seperti **π** yang selalu 3,14. Angkanya sudah dari sananya.
Contoh: Dipakai di rumus sigmoid.
= *log₂ (logaritma)
Apa: Pertanyaan: 2 pangkat berapa yang hasilnya segini?
Ibarat: Kertas dilipat dua terus. **Berapa kali lipat** supaya jadi 8 bagian? 3 kali.
Contoh: log₂(8) = 3. Dipakai di rumus entropy.
= *ᵀ (transpose)
Apa: Tabelnya direbahkan: baris jadi kolom, kolom jadi baris.
Ibarat: Papan tulis **diputar ke samping**.
Contoh: Tabel 2 baris 3 kolom jadi 3 baris 2 kolom.
= *⁻¹ (invers)
Apa: Kebalikannya. Kalau dikalikan dengan aslinya, hasilnya 1.
Ibarat: **Membuka** kancing yang tadi dipasang.
Contoh: 5⁻¹ = 1/5, karena 5 × 1/5 = 1.
= *· dan × (kali)
Apa: Dua-duanya artinya dikali. Huruf yang menempel juga dikali.
Ibarat: **Tiga cara menulis** hal yang sama.
Contoh: β · x sama dengan β × x sama dengan βx.
= *… (titik tiga)
Apa: Dan seterusnya, dengan pola yang sama.
Ibarat: "Senin, Selasa, … Minggu". **Kamu pasti tahu** yang di tengah.
Contoh: x₁ + x₂ + … + x₅.
= *± (plus minus)
Apa: Bisa lebih segini, bisa kurang segini.
Ibarat: "Aku sampai jam 7, **lebih kurang** 5 menit."
Contoh: 0,93 ± 0,02 artinya sekitar 0,91 sampai 0,95.
= *∞ (tak hingga)
Apa: Besar sekali sampai tidak ada ujungnya.
Ibarat: Menghitung bintang yang **tidak pernah habis**.
Contoh: Peluang tepat 1 punya odds ∞.
`;

const KAMUS = (() => {
  const daftar = []; let kel = '';
  const tebal = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  for (const b of ISI_KAMUS.split('\n')) {
    if (b.startsWith('## ')) kel = b.slice(3);
    else if (b.startsWith('= ')) {
      const [n, ...lain] = b.slice(2).split(' | '), bintang = n[0] === '*', nama = bintang ? n.slice(1) : n;
      const pola = bintang ? lain : lain.includes('!' + nama) ? lain : [nama, ...lain];
      daftar.push({ nama, kel, pola, id: nama.toLowerCase().replace(/²/g, '2').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') });
    } else { const m = b.match(/^(Apa|Ibarat|Contoh): (.+)$/); if (m) daftar[daftar.length - 1][m[1].toLowerCase()] = tebal(m[2]); }
  }
  return daftar;
})();

const { POLA_ISTILAH, cariIstilah } = (() => {
  const kecil = new Map(), persis = new Map();
  for (const k of KAMUS) for (const p of k.pola) p[0] === '!' ? persis.set(p.slice(1), k) : kecil.set(p.toLowerCase(), k);
  const semua = [...kecil.keys(), ...persis.keys()].sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'));
  return { POLA_ISTILAH: new RegExp(`(?<![\\p{L}\\p{N}_.²-])(?:${semua.join('|')})(?![\\p{L}\\p{N}_²]|-\\p{L})`, 'giu'),
    cariIstilah: t => { t = t.replace(/\s+/g, ' '); return persis.get(t) || kecil.get(t.toLowerCase()); } };
})();

const isiIstilah = k => [el('p', { html: k.apa }), el('p.ibarat', null, el('b.cap', null, 'Ibaratnya'), el('span', { html: k.ibarat })), el('p', null, el('b.cap', null, 'Contoh'), el('span', { html: k.contoh }))];

/* Jendela kecil berisi arti. Esc atau klik di luar untuk menutup. */
const jendela = el('div', { id: 'arti', popover: 'auto', role: 'dialog', 'aria-labelledby': 'arti-nama' });
document.body.append(jendela);
function bukaArti(k, asal) {
  jendela.replaceChildren(el('header', null, el('h2', { id: 'arti-nama' }, k.nama), el('button.silang', { type: 'button', autofocus: true, 'aria-label': 'Tutup', onclick: () => jendela.hidePopover() }, '×')), ...isiIstilah(k), el('a', { href: '#/kamus/' + k.id, onclick: () => jendela.hidePopover() }, 'Lihat di Kamus'));
  if (jendela.matches(':popover-open')) jendela.hidePopover();
  jendela.showPopover();
  const r = asal.getBoundingClientRect(), w = jendela.offsetWidth, h = jendela.offsetHeight, lebar = document.documentElement.clientWidth;
  const bawah = r.bottom + 10 + h <= innerHeight - 8, atas = r.top - 10 - h;
  jendela.style.left = Math.max(12, Math.min(lebar - w - 12, r.left - 20)) + 'px';
  jendela.style.top = (bawah ? r.bottom + 10 : atas >= 8 ? atas : Math.max(8, innerHeight - h - 8)) + 'px';
}
addEventListener('scroll', () => { if (jendela.matches(':popover-open') && !jendela.matches(':hover')) jendela.hidePopover(); }, { passive: true });

/* Menjadikan istilah di dalam teks bisa diklik. Tiap istilah ditandai sekali per bagian. */
const LEWATI = 'code, pre, a, button, h1, h2, h3, h4, summary, legend, .rumus, .cap, .label, .kode, .visual, svg, textarea, dt, figcaption, label, output';
function tandaiIstilah(art, m) {
  const cocok = t => { const k = cariIstilah(t); return k && (k.kel === 'Git dan GitHub') === (m === 'git') ? k : null; }; // "label" di bab Git bukan label machine learning
  const ketemu = new Set(); let lihat = new Set();
  const wadah = art.querySelectorAll('.teks, .contoh, .soal .teks');
  for (const w of wadah) {
    if (w.parentElement.closest('.teks, .contoh')) continue;
    if (w.matches('.contoh') || w.querySelector(':scope > h3')) lihat = new Set();
    const jalan = document.createTreeWalker(w, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(LEWATI) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const simpul = []; while (jalan.nextNode()) simpul.push(jalan.currentNode);
    for (const n of simpul) {
      const t = n.data, baru = []; let akhir = 0;
      for (const m of t.matchAll(POLA_ISTILAH)) {
        const k = cocok(m[0]); if (!k) continue;
        ketemu.add(k); if (lihat.has(k)) continue; lihat.add(k);
        baru.push(t.slice(akhir, m.index), tautIstilah(k, m[0])); akhir = m.index + m[0].length;
      }
      if (baru.length) n.replaceWith(...baru, t.slice(akhir));
    }
  }
  // yang hanya muncul di judul atau potongan kode tetap ikut daftar istilah bab
  for (const w of art.querySelectorAll('h1, .teks')) for (const m of w.textContent.matchAll(POLA_ISTILAH)) { const k = cocok(m[0]); if (k) ketemu.add(k); }
  return [...ketemu];
}
const tautIstilah = (k, teks, kelas = 'ist') => el('a.' + kelas, { href: '#/kamus/' + k.id, title: 'Apa itu ' + k.nama + '?', onclick: e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); bukaArti(k, e.currentTarget); } }, teks);

function halamanKamus(id) {
  const hasil = el('div'), kosong = el('p.hampa', { hidden: true }, 'Belum ada istilah itu. Coba kata yang lebih pendek.');
  const info = el('p.hampa', { 'aria-live': 'polite' });
  const kelompok = [...new Set(KAMUS.map(k => k.kel))];
  const kartu = new Map(KAMUS.map(k => [k, el('section.entri', { id: 'k-' + k.id, tabindex: -1 }, el('h3', null, k.nama), ...isiIstilah(k))]));
  const blok = kelompok.map((g, i) => el('div.kelompok', { id: 'kel-' + i }, el('h2', null, g), el('div.entri2', null, KAMUS.filter(k => k.kel === g).map(k => kartu.get(k)))));
  hasil.append(...blok);
  const saring = () => {
    const q = cari.value.trim().toLowerCase(); let n = 0;
    for (const [k, e] of kartu) { const ya = !q || [k.nama, ...k.pola].some(p => p.toLowerCase().includes(q)) || (q.length > 3 && k.apa.toLowerCase().includes(q)); e.hidden = !ya; n += ya; }
    blok.forEach(b => { b.hidden = !b.querySelector('.entri:not([hidden])'); });
    kosong.hidden = n > 0; info.textContent = q ? `${n} istilah ketemu` : `${KAMUS.length} istilah`;
  };
  const cari = el('input', { type: 'search', id: 'cari', placeholder: 'Misalnya: gini', autocomplete: 'off', oninput: saring });
  saring();
  const loncat = el('div.pilih', null, kelompok.map((g, i) => el('button', { type: 'button', onclick: () => { cari.value = ''; saring(); blok[i].scrollIntoView({ block: 'start' }); } }, g)));
  const art = el('article.kamus', null, el('header.kepala', null, el('p', null, 'Semua kata aneh, dijelaskan pakai bahasa sehari-hari'), el('h1', null, 'Kamus')),
    el('label.cari', { for: 'cari' }, 'Cari istilah', cari), info, loncat, kosong, hasil);
  const tuju = KAMUS.find(k => k.id === id);
  if (tuju) requestAnimationFrame(() => requestAnimationFrame(() => { const e = kartu.get(tuju); e.classList.add('tuju'); e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); }));
  return art;
}

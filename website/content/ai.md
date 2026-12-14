# Introduction to AI and ML
pendek: Dasar AI & ML
ringkas: Apa itu AI, apa bedanya dengan machine learning, dan kapan keduanya layak dipakai.

## Apa itu Artificial Intelligence
:::gampang
Anak kecil belum tahu apa itu kucing. Kamu tunjukkan kucing berkali-kali: "ini kucing, ini kucing, ini bukan". Lama-lama ia bisa mengenali kucing sendiri, bahkan kucing yang belum pernah ia lihat.

**AI** (kecerdasan buatan) itu usaha membuat **komputer** bisa melakukan hal pintar seperti itu: mengenali, menebak, memahami, dan memutuskan.
:::
Yang disebut "pintar" di sini misalnya:

- **Belajar** dari contoh (*learning*).
- **Menyimpulkan** dari petunjuk yang ada (*reasoning*).
- **Memahami bahasa** manusia.
- **Mengenali pola**, misalnya wajah di foto.
- **Mengambil keputusan**.

AI tidak harus berpikir persis seperti manusia. Yang penting tugasnya selesai dengan benar.

### AI sudah ada di sekitar kita

| Aplikasi | Yang dilakukan AI | Belajar dari apa |
|---|---|---|
| Netflix, Spotify | Menyarankan film dan lagu | Yang pernah kamu tonton dan dengar |
| Google Maps | Mencari jalan tercepat | Keadaan macet |
| Face ID | Mengenali wajahmu | Bentuk wajahmu |
| Gmail | Menyaring spam | Email yang pernah ditandai spam |
| Toko online | Menyarankan barang | Yang pernah kamu cari dan beli |
| ChatGPT | Menulis teks | Teks yang jumlahnya sangat banyak |

## Jenis-jenis AI
:::gampang
Ada AI yang cuma jago **satu hal**. Misalnya jago catur, tetapi tidak bisa memesan makanan. **Semua AI yang ada sekarang masih golongan ini.**

Ada juga AI yang cuma ada di film: pintar segalanya seperti manusia, bahkan melebihi manusia. Itu belum ada.
:::
AI bisa dikelompokkan dengan dua cara: dilihat dari **seberapa pintar**, atau dari **cara kerjanya**.

### Seberapa pintar? (capabilities)

Pertanyaannya: ia jago satu hal, atau jago segalanya?

| Jenis | Arti | Status |
|---|---|---|
| **Narrow AI** | Jago di **satu** tugas saja. Contoh: penyaran film, pengenal wajah, asisten suara | Sudah ada |
| **General AI** | Pintar di banyak hal, setara manusia | Belum ada |
| **Super AI** | Lebih pintar dari manusia di hampir semua hal | Belum ada |

### Bagaimana cara kerjanya? (functionalities)

Pertanyaannya: ia punya ingatan atau tidak?

| Jenis | Arti | Contoh |
|---|---|---|
| **Reactive machines** | Tidak punya ingatan. Cuma melihat keadaan **sekarang** | Deep Blue, komputer catur yang cuma melihat posisi bidak saat ini |
| **Limited memory** | Punya ingatan, jadi bisa memakai data sebelumnya | Chatbot, asisten virtual, mobil tanpa sopir |
| **Theory of mind** | Paham perasaan dan niat manusia | Masih diteliti |
| **Self-aware AI** | Sadar bahwa dirinya ada | Belum ada |

:::catatan
Satu AI bisa dilihat dari dua sisi sekaligus. ChatGPT misalnya: cuma jago tugas tertentu (*narrow AI*), dan punya ingatan (*limited memory*).
:::

### AI, ML, deep learning: apa bedanya?

Bayangkan **boneka Rusia**: boneka besar berisi boneka kecil, berisi boneka yang lebih kecil lagi. Slide memakai perumpamaan kampus:

| Istilah | Perumpamaan | Isinya |
|---|---|---|
| Artificial Intelligence | Universitas | Semua cara membuat komputer kelihatan pintar |
| Machine Learning | Satu fakultas | Komputer belajar sendiri dari data |
| Neural Networks | Satu jurusan | Cara belajar yang meniru sel otak |
| Deep Learning | Satu peminatan | Neural network yang lapisannya banyak |
| Generative AI | Penerapan paling baru | AI yang bisa **membuat** teks, gambar, atau video |

Jadi semua machine learning itu AI. Tetapi tidak semua AI itu machine learning.

## Apa itu Machine Learning
:::gampang
Cara biasa: kamu menulis **resep** lengkap, komputer tinggal mengikuti.

Cara machine learning: kamu memberi komputer **banyak contoh masakan jadi**, lalu ia mencari resepnya sendiri.

Jadi **machine learning** = komputer belajar dari contoh, bukan dari aturan yang kita tulis satu per satu. Hasil belajarnya disebut **model**.
:::
:::rumus
"A field of study that gives computers the ability to learn without being explicitly programmed."
Arthur Samuel, 1959
:::

Kutipan itu artinya: "bidang yang membuat komputer bisa belajar tanpa harus diprogram langkah demi langkah". Intinya:

- Machine learning adalah **bagian** dari AI.
- Komputer belajar **dari data**, bukan dari aturan buatan kita.
- Gunanya mencari **pola**, lalu **menebak** hal yang baru.

### Contoh: memprediksi harga rumah

| LT (m²) | LB (m²) | KT | KM | Harga (Rp) |
|---|---|---|---|---|
| 1.315 | 590 | 4 | 5 | 27.400.000.000 |
| 720 | 510 | 4 | 4 | 12.800.000.000 |
| 380 | 325 | 3 | 3 | 6.250.000.000 |
| 950 | 620 | 5 | 5 | 21.600.000.000 |
| 610 | 455 | 4 | 3 | 9.750.000.000 |

LT = luas tanah, LB = luas bangunan, KT = kamar tidur, KM = kamar mandi.

- Empat kolom pertama itu **petunjuk**. Namanya **fitur**.
- Kolom harga itu **yang mau ditebak**. Namanya **target**.

Model melihat lima rumah ini dan mencari polanya: "oh, makin luas makin mahal". Setelah itu ia bisa menebak harga rumah keenam.

:::contoh harga-rumah | Melatih model pertama dari tabel di slide
Kode ini memakai lima rumah di atas sebagai bahan belajar, lalu menebak harga rumah baru.
--kode
import pandas as pd
from sklearn.linear_model import LinearRegression

# Tabel dari slide. Harga ditulis dalam miliar supaya mudah dibaca
df = pd.DataFrame({
    "LT": [1315, 720, 380, 950, 610],
    "LB": [590, 510, 325, 620, 455],
    "harga": [27.4, 12.8, 6.25, 21.6, 9.75],
})

# X = fitur (input), ditulis dengan huruf besar karena bentuknya tabel
X = df[["LT", "LB"]]

# y = target (yang ingin ditebak), satu kolom saja
y = df["harga"]

# Siapkan model yang masih kosong, belum tahu apa-apa
model = LinearRegression()

# Proses belajar: model mencari hubungan antara X dan y
model.fit(X, y)

# Rumah baru yang harganya belum diketahui
rumah_baru = pd.DataFrame({"LT": [800], "LB": [500]})

# Gunakan pola yang sudah dipelajari untuk menebak
tebakan = model.predict(rumah_baru)

print(f"Perkiraan harga: {tebakan[0]:.2f} miliar")
--sintaks
import pandas as pd :: memuat library pandas dan memberinya nama pendek `pd`
from sklearn.linear_model import LinearRegression :: mengambil satu kelas saja dari dalam library scikit-learn
pd.DataFrame({ :: membuat tabel dari dictionary. Kunci menjadi nama kolom, list menjadi isi kolom
df[["LT", "LB"]] :: mengambil beberapa kolom. Kurung ganda karena yang diberikan adalah *list* nama kolom, dan hasilnya tetap tabel
df["harga"] :: mengambil satu kolom. Hasilnya Series, bukan tabel
LinearRegression() :: membuat satu model baru yang masih kosong, belum belajar apa-apa
.fit(X, y) :: menyuruh model **belajar** dari contoh. Semua model scikit-learn memakai nama `fit`
.predict(rumah_baru) :: menyuruh model **menebak**. Kolomnya harus sama dengan waktu belajar
tebakan[0] :: mengambil jawaban pertama, karena hasil tebakan selalu berupa deretan
:.2f :: format angka dengan 2 desimal
--simpulan
Ingat urutannya: **siapkan petunjuk (X) dan jawaban (y) → buat model → `fit` (belajar) → `predict` (menebak)**. Hampir semua model nanti memakai empat langkah ini.
:::

:::catatan
Lima rumah itu terlalu sedikit. Ini cuma untuk menunjukkan caranya.
:::

### Bedanya dengan program biasa

| | Pemrograman tradisional | Machine learning |
|---|---|---|
| Yang kamu beri | Data + aturan | Data + jawaban yang benar |
| Yang kamu dapat | Jawaban | Aturannya (model) |
| Kalau keadaan berubah | Aturan ditulis ulang | Model disuruh belajar lagi |

Urutan kerjanya: **kumpulkan data → rapikan → pahami datanya → latih model → menebak → ambil keputusan**.

Dua contoh berikut mengerjakan hal yang sama, yaitu menyaring email spam. Yang pertama dengan cara biasa, yang kedua dengan machine learning.

:::contoh aturan-manual | Cara tradisional: aturan ditulis manusia
--kode
# Aturan dibuat oleh programmer, bukan dari data
kata_terlarang = ["gratis", "menang"]

def cek_spam(email):
    # Periksa setiap kata terlarang satu per satu
    for kata in kata_terlarang:
        # Kalau ketemu satu saja, langsung anggap spam
        if kata in email:
            return "spam"
    # Sampai di sini berarti tidak ada yang cocok
    return "aman"

print(cek_spam("kamu menang undian"))
print(cek_spam("rapat jam dua"))
# Spam baru dengan kata lain akan lolos
print(cek_spam("klaim hadiah sekarang"))
--sintaks
kata_terlarang = [ :: kurung siku membuat *list*, kumpulan nilai berurutan
def cek_spam(email): :: mendefinisikan fungsi bernama `cek_spam` dengan satu masukan bernama `email`
for kata in kata_terlarang: :: mengulang blok di bawahnya, sekali untuk tiap isi list
if kata in email: :: `in` pada teks memeriksa apakah potongan itu ada di dalamnya
return "spam" :: mengembalikan hasil dan **langsung keluar** dari fungsi
--simpulan
Email ketiga jelas spam, tetapi lolos. Kenapa? Karena kita lupa menulis aturan untuk kata "hadiah". Dengan cara ini, kita harus terus menambah aturan sendiri.
:::

:::contoh belajar-spam | Cara machine learning: aturan dipelajari dari contoh
Ini versi mini: model menghitung kata apa yang sering muncul di spam.
--kode
# Data latih: pasangan (isi email, label yang benar)
data = [
    ("klaim hadiah gratis", "spam"),
    ("hadiah menang undian", "spam"),
    ("rapat jam dua", "aman"),
    ("laporan rapat", "aman"),
]

# Skor tiap kata. Positif = cenderung spam, negatif = cenderung aman
skor = {}

# TRAINING: baca semua contoh dan perbarui skor
for email, label in data:
    for kata in email.split():
        # Tambah 1 kalau dari spam, kurangi 1 kalau dari email aman
        arah = 1 if label == "spam" else -1
        skor[kata] = skor.get(kata, 0) + arah

# PREDICTION: jumlahkan skor kata pada email baru
baru = "klaim hadiah sekarang"
total = 0
for kata in baru.split():
    # Kata yang belum pernah dilihat bernilai 0
    total += skor.get(kata, 0)

hasil = "spam" if total > 0 else "aman"
print(total, hasil)
--sintaks
("klaim hadiah gratis", "spam") :: kurung biasa membuat *tuple*, pasangan nilai yang tidak bisa diubah
skor = {} :: dictionary kosong, tempat menyimpan pasangan kunci dan nilai
for email, label in data: :: membongkar tiap pasangan langsung ke dua variabel (*unpacking*)
email.split() :: memecah teks menjadi list kata berdasarkan spasi
1 if label == "spam" else -1 :: `if` satu baris: pilih nilai kiri kalau kondisinya benar, selain itu nilai kanan
skor.get(kata, 0) :: mengambil nilai dari dictionary, atau 0 kalau kuncinya belum ada
total += :: singkatan dari `total = total + ...`
--simpulan
Coba cari: tidak ada satu baris pun yang bilang "hadiah itu spam". Model menemukannya sendiri dari contoh. Kalau nanti spamnya berubah, kita cukup memberi contoh baru.
:::

## Jenis machine learning dan kegunaannya
:::gampang
Ada tiga cara komputer belajar:

- **Belajar dengan kunci jawaban** (*supervised*). Setiap soal ada jawabannya. "Ini kucing. Ini anjing."
- **Belajar tanpa kunci jawaban** (*unsupervised*). Diberi setumpuk foto, disuruh mengelompokkan sendiri yang mirip.
- **Belajar dari hadiah dan hukuman** (*reinforcement*). Seperti melatih anjing: kalau benar dapat camilan.
:::
| Jenis | Belajar dari | Teknik | Contoh |
|---|---|---|---|
| **Supervised** | Data yang **sudah ada jawabannya** (berlabel) | Classification, regression | Menebak harga, menyaring spam |
| **Unsupervised** | Data yang **tidak ada jawabannya** | Clustering, association, dimensionality reduction | Mengelompokkan pelanggan |
| **Reinforcement** | **Hadiah dan hukuman** dari coba-coba | Reward-based learning, sequential decision making | AI di game, robot |
| **Generative AI** | Data yang sangat banyak, lalu **membuat hal baru** | Text-to-text, text-to-image, text-to-video | ChatGPT, pembuat gambar |

### Bingung pakai yang mana? Lihat pertanyaannya

| Mau apa? | Namanya | Contoh |
|---|---|---|
| Menebak **angka** | Regression | Harga rumah, penjualan bulan depan, pemakaian listrik |
| Menebak **pilihan** | Classification | Spam atau bukan, penipuan atau bukan, pelanggan pergi atau bertahan |
| Mencari **kelompok** yang mirip | Clustering | Kelompok pelanggan, kelompok produk |
| Mencari yang **aneh sendiri** | Anomaly detection | Penipuan, mesin yang hampir rusak |

:::catatan
Penipuan muncul di dua baris, kok bisa?

- Kalau datamu sudah ditandai "ini penipuan, ini bukan", pakai **classification**.
- Kalau tidak ada tandanya dan kamu cuma mencari yang aneh, pakai **anomaly detection**.

Jadi yang menentukan: **ada kunci jawabannya atau tidak**.
:::

:::contoh anomali | Anomaly detection sederhana pada sensor mesin
Soal nomor 4 di mini quiz slide: mencari suhu mesin yang tidak wajar.

Caranya memakai **z-score**. Artinya: "angka ini **seberapa jauh** dari rata-rata?" Makin jauh, makin aneh.
--kode
import numpy as np

# Suhu mesin per jam. Ada satu yang janggal
suhu = np.array([70, 71, 69, 72, 70, 95, 71, 70])

# Pusat data
rata = suhu.mean()

# Seberapa menyebar datanya
sebaran = suhu.std()

# Jarak tiap nilai dari rata-rata, dalam satuan standar deviasi
z = (suhu - rata) / sebaran

# Tandai yang jaraknya lebih dari 2
aneh = np.abs(z) > 2

print("z-score :", z.round(2))
print("Anomali :", suhu[aneh])
--sintaks
np.array([ :: membuat array NumPy, yang bisa dihitung sekaligus tanpa perulangan
suhu.mean() :: rata-rata semua elemen
suhu.std() :: standar deviasi: biasanya angka-angkanya menyebar seberapa jauh dari rata-rata
(suhu - rata) / sebaran :: dihitung untuk **semua angka** sekaligus, tidak perlu perulangan
np.abs(z) > 2 :: menanyai semua angka: "jaraknya lebih dari 2?" Jawabannya `True` atau `False`
suhu[aneh] :: mengambil hanya angka yang jawabannya `True`
.round(2) :: membulatkan ke 2 desimal
--simpulan
Tidak ada yang memberi tahu model bahwa 95 itu rusak. Ia ditandai hanya karena **beda sendiri** dari teman-temannya.
:::

## Kapan memakai ML, dan etika AI
:::gampang
Jangan pakai **bom untuk membunuh nyamuk**.

Kalau masalahnya bisa diselesaikan dengan hitungan biasa, pakai hitungan biasa. Machine learning itu untuk masalah yang aturannya susah ditulis, misalnya "bagaimana ciri-ciri foto kucing?"

Dan kalau pun bisa dibuat, tanya dulu: **adil tidak? aman tidak?**
:::
### Pakai ML kalau

- **Datanya cukup** dan memang berhubungan.
- Aturannya **susah ditulis**. Coba saja tulis aturan "ini foto kucing" dengan `if`.
- Tugasnya **diulang terus**, jadi capeknya terbayar.
- Tebakannya **benar-benar berguna**.

### Tidak perlu ML kalau

- Aturannya **gampang dan tetap**. Menghitung PPN cukup dikali.
- Datanya **sangat sedikit**.
- Hitungan biasa **sudah cukup**.

Satu baris `if` yang pasti benar lebih baik daripada model canggih yang cuma kira-kira benar.

### Hal yang harus dipikirkan (etika)

| Soal apa | Tanyakan ini | Contoh masalahnya |
|---|---|---|
| **Bias & discrimination** | Adil tidak untuk semua orang? | Model penerima karyawan yang pilih kasih karena data lamanya pilih kasih |
| **Privacy** | Datanya dipakai dengan izin? | Data kesehatan dipakai untuk iklan |
| **Transparency & explainability** | Bisa dijelaskan alasannya? | Pinjaman ditolak, tetapi tidak ada yang tahu kenapa |
| **Accountability** | Kalau salah, siapa yang tanggung jawab? | Mesin salah mendiagnosis pasien |
| **Safety & reliability** | Tetap aman kalau keadaannya aneh? | Mobil tanpa sopir saat hujan deras |
| **Human & social impact** | Dampaknya apa untuk orang lain? | Orang kehilangan pekerjaan tiba-tiba |

:::penting
Jangan cuma tanya "**bisa** dibuat tidak?" Tanya juga "**pantas** dipakai tidak?"
:::

### Ringkasan

- AI = komputer yang bisa melakukan tugas pintar.
- Machine learning = bagian dari AI, belajar dari contoh.
- AI dikelompokkan dari seberapa pintar dan cara kerjanya.
- ML dipakai untuk menebak angka, menebak pilihan, menyarankan, dan mencari yang aneh.
- Pakai AI dengan adil, aman, dan tetap diawasi manusia.

:::latihan jenis-ml | Pilih pendekatan yang tepat | Mudah
Isi dictionary `jawaban` untuk lima masalah di mini quiz slide. Pilihannya: `"regression"`, `"classification"`, `"clustering"`, `"anomaly detection"`.
--mulai
jawaban = {
    "prediksi pendapatan bulan depan": "",
    "deteksi email spam": "",
    "kelompokkan pelanggan dari perilaku belanja": "",
    "cari pembacaan sensor yang tidak biasa": "",
    "prediksi harga rumah": "",
}
--solusi
jawaban = {
    "prediksi pendapatan bulan depan": "regression",
    "deteksi email spam": "classification",
    "kelompokkan pelanggan dari perilaku belanja": "clustering",
    "cari pembacaan sensor yang tidak biasa": "anomaly detection",
    "prediksi harga rumah": "regression",
}
--cek
cek("Pendapatan bulan depan", lambda: jawaban["prediksi pendapatan bulan depan"].strip().lower() == "regression")
cek("Email spam", lambda: jawaban["deteksi email spam"].strip().lower() == "classification")
cek("Kelompok pelanggan", lambda: jawaban["kelompokkan pelanggan dari perilaku belanja"].strip().lower() == "clustering")
cek("Sensor tidak biasa", lambda: jawaban["cari pembacaan sensor yang tidak biasa"].strip().lower() == "anomaly detection")
cek("Harga rumah", lambda: jawaban["prediksi harga rumah"].strip().lower() == "regression")
--petunjuk
Tanya dulu: jawabannya angka, pilihan, kelompok, atau sesuatu yang aneh sendiri?
:::

:::latihan model-pertama | Latih modelmu sendiri | Sedang
Data jam belajar dan nilai ujian sudah tersedia. Latih `LinearRegression`, lalu simpan perkiraan nilai untuk siswa yang belajar **6 jam** ke variabel `tebakan` (satu angka, bukan array).
--mulai
import pandas as pd
from sklearn.linear_model import LinearRegression

df = pd.DataFrame({"jam": [1, 2, 3, 4, 5], "nilai": [52, 58, 67, 73, 80]})

# 1. Siapkan X (tabel) dan y (satu kolom)

# 2. Buat model lalu latih

# 3. Tebak nilai untuk 6 jam belajar
tebakan = None
print(tebakan)
--solusi
import pandas as pd
from sklearn.linear_model import LinearRegression

df = pd.DataFrame({"jam": [1, 2, 3, 4, 5], "nilai": [52, 58, 67, 73, 80]})

# X harus berbentuk tabel, jadi pakai kurung siku ganda
X = df[["jam"]]
y = df["nilai"]

# Buat model kosong lalu latih
model = LinearRegression()
model.fit(X, y)

# predict mengembalikan array, ambil elemen pertamanya
tebakan = model.predict(pd.DataFrame({"jam": [6]}))[0]
print(tebakan)
--cek
cek("Variabel tebakan berupa satu angka", lambda: float(tebakan) == tebakan)
cek("Nilainya sesuai hasil regresi (sekitar 87,3)", lambda: abs(float(tebakan) - 87.3) < 0.2)
--petunjuk
`X = df[["jam"]]` dengan kurung ganda. Dengan kurung tunggal, scikit-learn akan protes karena bentuknya bukan tabel.
--petunjuk
`model.predict(...)` menghasilkan array. Tambahkan `[0]` di akhir.
:::

:::latihan belajar-kata | Melatih pengklasifikasi kata | Sulit
Lengkapi fungsi `latih(data)` yang mengembalikan dictionary skor kata: **+1** tiap kali kata muncul di ulasan `"positif"`, **-1** tiap kali muncul di ulasan `"negatif"`.

Lalu lengkapi `tebak(skor, teks)`: kembalikan `"positif"` kalau total skornya lebih dari 0, selain itu `"negatif"`.
--mulai
data = [
    ("barang bagus cepat", "positif"),
    ("bagus sekali", "positif"),
    ("barang rusak lambat", "negatif"),
]

def latih(data):
    skor = {}
    # lengkapi di sini
    return skor

def tebak(skor, teks):
    # lengkapi di sini
    return ""

skor = latih(data)
print(skor)
print(tebak(skor, "cepat dan bagus"))
--solusi
data = [
    ("barang bagus cepat", "positif"),
    ("bagus sekali", "positif"),
    ("barang rusak lambat", "negatif"),
]

def latih(data):
    skor = {}
    for teks, label in data:
        # +1 untuk ulasan positif, -1 untuk negatif
        arah = 1 if label == "positif" else -1
        for kata in teks.split():
            skor[kata] = skor.get(kata, 0) + arah
    return skor

def tebak(skor, teks):
    total = 0
    for kata in teks.split():
        # Kata yang belum dikenal tidak mengubah total
        total += skor.get(kata, 0)
    return "positif" if total > 0 else "negatif"

skor = latih(data)
print(skor)
print(tebak(skor, "cepat dan bagus"))
--cek
cek("Skor 'bagus' adalah 2", lambda: latih(data)["bagus"] == 2)
cek("Skor 'barang' adalah 0 (muncul di keduanya)", lambda: latih(data)["barang"] == 0)
cek("Skor 'rusak' adalah -1", lambda: latih(data)["rusak"] == -1)
cek("'cepat dan bagus' ditebak positif", lambda: tebak(latih(data), "cepat dan bagus") == "positif")
cek("Kata yang belum dikenal tidak membuat error", lambda: tebak(latih(data), "halo dunia") == "negatif")
--petunjuk
Butuh dua perulangan bersarang: satu untuk tiap ulasan, satu untuk tiap kata di dalamnya.
--petunjuk
`skor.get(kata, 0)` mengembalikan 0 untuk kata yang belum ada, jadi tidak terjadi KeyError.
:::

:::kuis
? Sistem rekomendasi film termasuk jenis AI apa menurut kemampuannya?
+ Narrow AI
- General AI
- Super AI
> Hanya pintar di satu tugas. General dan Super AI masih teori.
? IBM Deep Blue termasuk jenis apa menurut cara kerjanya?
- Limited memory
+ Reactive machines
- Theory of mind
> Deep Blue menilai posisi bidak saat ini tanpa belajar dari pertandingan sebelumnya.
? Pada machine learning, apa yang **dihasilkan** dari proses belajar?
- Data
+ Aturan atau pola (model)
- Program yang ditulis programmer
> Pemrograman biasa: data + aturan → jawaban. Machine learning: data + jawaban → aturan.
? Kamu punya data transaksi **tanpa label** dan ingin menemukan yang mencurigakan. Pendekatannya?
- Classification
- Regression
+ Anomaly detection
> Tanpa label, classification tidak bisa dilatih.
? Mana yang **tidak** perlu machine learning?
+ Menghitung pajak 11% dari harga
- Mengenali tulisan tangan
- Meramal permintaan barang
> Aturannya sederhana dan pasti, cukup dengan perkalian.
:::

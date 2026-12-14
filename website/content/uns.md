# Unsupervised Machine Learning
pendek: Unsupervised
ringkas: Belajar tanpa label, dan meringkas banyak fitur dengan PCA dan Factor Analysis.

## Belajar tanpa label
:::gampang
Tumpahkan sekotak kancing di depan anak kecil. Tanpa disuruh, ia mulai mengelompokkan: yang merah di sini, yang besar di sana. **Tidak ada yang memberi tahu jawabannya.**

**Unsupervised learning** begitu juga: komputer mencari pola **sendiri**, tanpa kunci jawaban.
:::
Datanya ada, tetapi **kunci jawabannya tidak ada**. Tugas komputer: menemukan pola yang tersembunyi.

### Contoh masalah

| | Review positif/negatif | Rekomendasi film | Feature compression |
|---|---|---|---|
| **Tugas**: disuruh apa? | Memisah review jadi 2 kelompok | Menyarankan film | Meringkas petunjuk yang kebanyakan |
| **Metrik**: cara menilainya? | Dua kelompoknya terpisah jelas tidak? | Berapa persen saran yang akhirnya ditonton | Berapa persen informasi yang hilang |
| **Pengalaman**: belajar dari? | Teks review **tanpa** tanda baik atau buruk | Film yang pernah ditonton banyak orang | Data yang nilainya beragam |

### Dua macam pekerjaannya

- **Clustering** = mengelompokkan **barisnya**. Orang yang mirip dikumpulkan jadi satu.
- **Dimensionality reduction** = meringkas **kolomnya**. Petunjuk yang kebanyakan dipadatkan. Ini yang paling banyak dibahas di modul ini.

### Contoh mengelompokkan

Datanya sama dengan di modul Klasifikasi, tetapi kolom jawabannya dihapus. Jadi pertanyaannya berubah. Bukan "Y akan belanja lagi?", melainkan "**Y mirip siapa?**"

| Customer | Diskon | Rating |
|---|---|---|
| A | Ya | 5 |
| B | Ya | 3 |
| C | Tidak | 2 |
| D | Tidak | 4 |
| E | Ya | 3 |

Hasilnya: Y (Tidak, 5) mirip A dan D. Z (Ya, 3) mirip B, C, dan E.

Komputer tidak memberi nama kelompoknya. **Kita** yang memberi nama, misalnya "pelanggan puas" dan "pelanggan kurang puas".

:::contoh kmeans | Clustering k-means dari nol pada rating customer
**K-means** itu cara mengelompokkan yang paling terkenal. Bayangkan dua **tukang es krim** di taman:

1. Tiap anak pergi ke tukang es krim **terdekat**.
2. Tukang es krim pindah ke **tengah-tengah** pembelinya.
3. Ulangi sampai tidak ada yang pindah.

Ini tambahan, tidak ada di slide.
--kode
rating = {"A": 5, "B": 3, "C": 2, "D": 4, "E": 3}

# Tebakan awal untuk dua pusat kelompok
pusat = [2.0, 5.0]

for putaran in range(2):
    kelompok = [[], []]
    # Langkah 1: tiap customer masuk ke pusat yang paling dekat
    for nama, nilai in rating.items():
        jarak = [abs(nilai - p) for p in pusat]
        kelompok[jarak.index(min(jarak))].append(nama)
    # Langkah 2: pusat pindah ke rata-rata anggotanya
    for i in range(2):
        isi = [rating[n] for n in kelompok[i]]
        pusat[i] = round(sum(isi) / len(isi), 2)

print("Kelompok:", kelompok)
print("Pusat   :", pusat)

# Customer baru ditempatkan ke kelompok terdekat
for nama, nilai in [("Y", 5), ("Z", 3)]:
    jarak = [abs(nilai - p) for p in pusat]
    print(nama, "mirip dengan", kelompok[jarak.index(min(jarak))])
--sintaks
rating.items() :: pasangan (nama, nilai)
kelompok = [[], []] :: list berisi dua list kosong, satu untuk tiap kelompok
[abs(nilai - p) for p in pusat] :: mengukur jarak ke tiap pusat
jarak.index(min(jarak)) :: mencari pusat nomor berapa yang paling dekat
.append(nama) :: menambahkan ke kelompok tersebut
--simpulan
Sama dengan slide! Y bersama A dan D, Z bersama B, C, dan E. Di scikit-learn tinggal `KMeans(n_clusters=2).fit(X)`.
:::

## Curse of dimensionality
:::gampang
Cari teman di **lorong sempit**: gampang, tinggal lihat depan belakang.

Cari teman di **lapangan bola**: lebih susah.

Cari teman di **gedung 50 lantai**: wah, orangnya sama tetapi tempatnya terlalu luas. Semua terasa jauh.

Petunjuk (fitur) itu seperti ruangannya. **Makin banyak petunjuk, makin luas tempatnya**, dan datanya jadi terpencar. Ini namanya **curse of dimensionality**, "kutukan kebanyakan petunjuk".
:::
Makin banyak petunjuk makin bagus? **Tidak selalu.** Infonya memang lebih banyak, tetapi masalahnya juga bertambah.

*Dimensi* itu cuma nama lain dari jumlah petunjuk. Satu petunjuk = garis. Dua petunjuk = kertas. Tiga petunjuk = ruangan. Seratus petunjuk? Tidak bisa dibayangkan, tetapi komputer tetap bisa menghitungnya.

| Masalahnya | Artinya |
|---|---|
| **Data sparsity** | Datanya terpencar, banyak tempat kosong |
| **Jarak kurang bermakna** | Yang dekat dan yang jauh jadi hampir sama. Model yang bertanya ke tetangga (kNN) jadi bingung |
| **Cenderung overfitting** | Banyak "pola" yang sebenarnya cuma kebetulan |
| **Komputasi dan memori** | Komputernya makin lama dan makin berat |

:::contoh kutukan | Membuktikan bahwa jarak kehilangan makna
--kode
import numpy as np

rng = np.random.default_rng(0)

for dimensi in [1, 2, 10, 100, 1000]:
    # 200 titik acak, tiap titik punya sebanyak `dimensi` fitur
    titik = rng.uniform(0, 1, (200, dimensi))
    # Jarak dari titik pertama ke semua titik lainnya
    jarak = np.linalg.norm(titik[1:] - titik[0], axis=1)
    # Mendekati 1 berarti yang terdekat dan terjauh hampir sama jauhnya
    rasio = jarak.min() / jarak.max()
    print(f"{dimensi:5} dimensi: terdekat/terjauh = {rasio:.2f}")
--sintaks
rng.uniform(0, 1, (200, dimensi)) :: tabel acak dengan 200 baris dan `dimensi` kolom
titik[1:] - titik[0] :: menghitung selisih semua titik dengan titik pertama, sekaligus
np.linalg.norm( :: menghitung jarak lurus
axis=1 :: dihitung per baris
jarak.min() / jarak.max() :: jarak terdekat dibagi jarak terjauh. Mendekati 1 artinya semua sama jauhnya
--simpulan
Dengan 1 petunjuk, yang dekat memang jauh lebih dekat. Dengan 1000 petunjuk, hasilnya mendekati 1: **semua titik terasa sama jauhnya**.
:::

Solusinya: **ringkas petunjuknya**, tetapi info pentingnya jangan hilang. Namanya **dimensionality reduction**. Ada dua cara di sini: **PCA** dan **Factor Analysis**.

## PCA: intuisinya
:::gampang
Kamu mau memotret **teko**.

- Dipotret dari **atas**: cuma kelihatan lingkaran. Itu teko atau piring?
- Dipotret dari **samping**: kelihatan gagang dan corongnya. Jelas teko!

Tekonya sama, fotonya sama-sama datar, tetapi **satu sudut jauh lebih jelas**. **PCA** itu tukang foto yang jago mencari **sudut terbaik**.
:::
**PCA** singkatan dari *Principal Component Analysis*. Tugasnya meringkas banyak petunjuk jadi sedikit, tetapi datanya tetap bisa dibedakan.

Kenapa harus bisa dibedakan? Karena kalau semua titik bertumpuk di satu tempat, kita tidak tahu lagi mana yang mana. Jadi "informasi" di PCA artinya: **seberapa menyebar titik-titiknya**. Istilahnya **variasi**.

### Contoh di slide

Ada 5 titik dengan 2 petunjuk, x dan y. Kalau cuma x yang dipakai, yang kelihatan tinggal 3 titik, sisanya bertumpuk. Pakai y saja juga sama.

PCA membuat **garis baru** yang miring, hasil campuran x dan y. Namanya **PC1**. Dilihat dari garis itu, kelima titiknya kelihatan semua! Garis kedua namanya **PC2**.

### Contoh kedua: kebiasaan makan

Tabel di slide berisi 17 jenis makanan di 4 negara: Inggris, Irlandia Utara, Skotlandia, dan Wales. Totalnya 68 angka. Pusing membacanya.

Setelah diringkas PCA, jadi satu gambar dan langsung kelihatan: **Irlandia Utara menyendiri**. Dicek ke tabelnya, ternyata orang di sana makan lebih banyak kentang (1033) dan lebih sedikit buah (674), alkohol (135), dan keju (66).

## PCA: langkah demi langkah
:::gampang
Cara PCA mencari sudut terbaik:

1. Samakan dulu ukuran semua petunjuk.
2. Tancapkan **tongkat** di tengah-tengah titik.
3. **Putar** tongkatnya pelan-pelan. Di setiap posisi, lihat bayangan titik-titik di tongkat itu.
4. Berhenti saat bayangannya **paling menyebar**. Itulah **PC1**!
:::
### Langkah 1: samakan ukurannya

Tiap angka diubah jadi **z-score**, artinya "seberapa jauh dari rata-rata". Setelah ini pusat datanya ada di (0, 0).

:::rumus
z = (x − μ) / σ
--arti
z :: hasilnya: berapa langkah dari rata-rata
x :: angka aslinya
μ :: dibaca "mu". **Rata-ratanya**
σ :: dibaca "sigma kecil", namanya standar deviasi. Biasanya menyebar seberapa jauh, alias ukuran satu "langkah"
/ :: dibagi
--baca
Titik dengan x = 6, rata-ratanya 4, satu langkahnya 2. Jadi z = (6 − 4) / 2 = **1 langkah** di atas rata-rata.
:::

| Titik | x | y | z dari x | z dari y |
|---|---|---|---|---|
| (2, 2) | 2 | 2 | −1 | −1,0 |
| (4, 2) | 4 | 2 | 0 | −1,0 |
| (2, 6) | 2 | 6 | −1 | 0,4 |
| (6, 6) | 6 | 6 | 1 | 0,4 |
| (6, 8) | 6 | 8 | 1 | 1,2 |

Rata-rata x = 4, sebarannya 2. Rata-rata y = 4,8, sebarannya 2,7.

### Langkah 2: buat garis dan lihat bayangannya

Tarik garis apa saja yang lewat tengah. Jatuhkan tiap titik lurus ke garis itu, seperti bayangan. Namanya **proyeksi**. Ukur jarak tiap bayangan ke tengah (d₁, d₂, …), lalu kuadratkan dan jumlahkan:

:::rumus
SS = d₁² + d₂² + d₃² + d₄² + d₅²
--arti
SS :: total seberapa menyebar bayangannya. Singkatan dari *sum of squares*, artinya jumlah kuadrat
d₁ :: jarak bayangan titik pertama ke tengah. d dari kata *distance*
d₂ … d₅ :: jarak bayangan titik kedua sampai kelima. Angka kecilnya cuma nomor urut
² :: dikalikan dirinya sendiri. 3² = 3 × 3 = 9
--baca
Ukur semua jaraknya, kuadratkan satu per satu, lalu jumlahkan.
:::

### Langkah 3 dan 4: putar sampai paling menyebar

**SS** itu angka "seberapa menyebar bayangannya". Putar garisnya, hitung lagi, putar lagi. **Yang SS-nya paling besar, itulah PC1.**

**PC2** itu garis yang **tegak lurus** dengan PC1, membentuk huruf L. Kalau petunjuknya ada 10, bisa dibuat sampai 10 garis.

Coba putar sendiri dan cari SS terbesar:

:::widget pca
:::

:::koreksi
Di slide, garis PC1-nya agak tegak karena cuma ilustrasi. Kalau petunjuknya **dua**, sudah disamakan ukurannya, dan naiknya bareng, PC1 selalu pas miring 45°. Buktikan dengan memutar garis di atas.
:::

:::contoh pca-putar | Mencari PC1 dengan mencoba semua sudut
--kode
import math

# Lima titik dari slide, sudah distandardisasi
titik = [(-1, -1.04), (0, -1.04), (-1, 0.45), (1, 0.45), (1, 1.19)]

ss_terbesar = 0
sudut_terbaik = 0

# Coba garis dari 0 sampai 165 derajat, tiap 15 derajat
for derajat in range(0, 180, 15):
    # Arah garis sebagai vektor dengan panjang 1
    a = math.radians(derajat)
    arah = (math.cos(a), math.sin(a))
    # Jarak proyeksi ke titik (0,0), dikuadratkan, lalu dijumlahkan
    ss = sum((x * arah[0] + y * arah[1]) ** 2 for x, y in titik)
    # Simpan kalau ini yang terbesar sejauh ini
    if ss > ss_terbesar:
        ss_terbesar = ss
        sudut_terbaik = derajat

print("PC1 ada di sudut", sudut_terbaik, "derajat")
print("SS terbesar:", round(ss_terbesar, 2))
--sintaks
range(0, 180, 15) :: dari 0 sampai sebelum 180, melompat 15
math.radians(derajat) :: Python menghitung sudut dengan satuan radian, jadi derajatnya diubah dulu
(math.cos(a), math.sin(a)) :: arah tongkatnya menunjuk ke mana
x * arah[0] + y * arah[1] :: mencari posisi bayangan titik di tongkat
sum((x * arah[0] + y * arah[1]) ** 2 for x, y in titik) :: menjumlahkan kuadrat jarak semua bayangan (SS)
--simpulan
PCA yang asli tidak memutar satu per satu, ia punya jalan pintas matematika (namanya *eigenvector*, artinya "arah istimewa"). Tetapi yang dicari sama: arah yang bayangannya paling menyebar.
:::

:::contoh pca-sklearn | PCA dengan scikit-learn
--kode
import numpy as np
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X = np.array([[2, 2], [4, 2], [2, 6], [6, 6], [6, 8]])

# Langkah 1: standardisasi
Z = StandardScaler().fit_transform(X)

# Cari semua komponen (2 fitur berarti maksimal 2 komponen)
pca = PCA()
skor = pca.fit_transform(Z)

# Tiap baris = resep satu PC dari fitur asli
print("Arah PC:")
print(pca.components_.round(3))

# Berapa bagian variasi yang disimpan tiap PC
print("Porsi variasi:", pca.explained_variance_ratio_.round(3))

# Posisi kelima titik di sumbu PC1
print("Nilai PC1:", skor[:, 0].round(2))
--sintaks
PCA() :: tanpa argumen, semua komponen dihitung. `PCA(n_components=2)` hanya mengambil dua
pca.fit_transform(Z) :: mencari garis terbaik, lalu langsung memindahkan data ke garis itu
pca.components_ :: arah tiap garis. Baris pertama PC1
pca.explained_variance_ratio_ :: tiap garis menyimpan berapa bagian informasi. Totalnya 1
skor[:, 0] :: kolom pertama, yaitu PC1
--simpulan
Dua angka di baris pertama sama besar (0,707), artinya miring 45°. PC1 sendirian sudah menyimpan sekitar 78% informasi. Kelima titik juga tidak ada yang bertumpuk.
:::

:::catatan
Angka di scikit-learn beda sedikit dengan slide. Slide membagi dengan n − 1, sedangkan `StandardScaler` membagi dengan n. Arah garisnya tetap sama. Kalau tandanya terbalik (plus jadi minus), itu juga tidak apa-apa, garisnya sama.
:::

## Menentukan jumlah komponen
:::gampang
Kamu mau pindahan dan kardusnya terbatas. Barang paling penting masuk dulu, lalu yang agak penting. Kapan berhenti? Waktu sisanya **sudah tidak penting-penting amat**.

PCA juga begitu. PC1 paling penting, PC2 berikutnya, dan seterusnya. Kita tinggal memutuskan: **ambil berapa?**
:::
**Scree plot** itu gambar yang menunjukkan seberapa penting tiap PC, dari yang paling penting. Angka pentingnya disebut **eigenvalue**. Ada tiga cara memutuskan:

1. **Ambil yang nilainya di atas 1.** Satu petunjuk asli nilainya 1. Jadi PC yang di bawah 1 malah kalah penting dari petunjuk asli.
2. **Ambil sampai total 70–80%.** Seperti bilang "yang penting 80% infonya sudah terbawa".
3. **Cari sikunya (elbow).** Gambarnya turun tajam lalu melandai, seperti lengan yang ditekuk. Berhenti di sikunya. Di slide, sikunya di PC4.

:::contoh scree | Scree plot pada data kanker payudara (30 fitur)
--kode
import matplotlib.pyplot as plt
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
Z = StandardScaler().fit_transform(X)
pca = PCA().fit(Z)

eigen = pca.explained_variance_
kumulatif = np.cumsum(pca.explained_variance_ratio_)

# Cara 1: hitung eigenvalue yang lebih dari 1
cara1 = int((eigen > 1).sum())

# Cara 2: posisi pertama yang mencapai 80%, ditambah 1 karena mulai dari 0
cara2 = int(np.argmax(kumulatif >= 0.8)) + 1

print("Eigenvalue > 1    :", cara1, "komponen")
print("Kumulatif 80%     :", cara2, "komponen")
print("Kumulatif 5 PC    :", kumulatif[:5].round(2))

# Cara 3: cari siku pada gambar
plt.figure(figsize=(6, 3.4))
plt.plot(range(1, 12), eigen[:11], marker="o")
plt.axhline(1, ls="--", color="gray")
plt.xlabel("Komponen ke-")
plt.ylabel("Eigenvalue")
plt.show()
--sintaks
pca.explained_variance_ :: nilai penting (eigenvalue) tiap PC
np.cumsum( :: dijumlah sambil jalan: 0,44 lalu 0,44 + 0,19, dan seterusnya
(eigen > 1).sum() :: menghitung berapa yang bernilai `True`
np.argmax(kumulatif >= 0.8) :: mencari yang **pertama** kali mencapai 80%
eigen[:11] :: sebelas nilai pertama
--simpulan
Dua cara memberi jawaban beda, 6 dan 5. Itu biasa, tidak ada yang paling benar. Yang penting: 30 petunjuk bisa diringkas jadi sekitar 5, dan infonya hilang kurang dari 20%.
:::

:::diskusi Kapan PCA dipakai dalam pekerjaan data analyst atau data scientist?
1. Menggambar data yang petunjuknya banyak di atas kertas.
2. Supaya model lebih cepat belajar.
3. Menghilangkan petunjuk kembar sebelum regresi.
4. Membuang gangguan kecil.

Jangan pakai PCA kalau kamu harus menjelaskan pengaruh tiap petunjuk. Soalnya setiap PC itu **campuran** dari semua petunjuk, seperti jus buah: susah ditunjuk mana apelnya.
:::

## Factor Analysis (FA)
:::gampang
Temanmu menguap, matanya merah, dan jalannya lemas. Tiga tanda itu penyebabnya **satu**: ia **mengantuk**.

Kamu tidak bisa mengukur "mengantuk" dengan penggaris. Yang kelihatan cuma tanda-tandanya. **Factor Analysis** mencari **penyebab tersembunyi** di balik tanda-tanda itu. Penyebabnya disebut **faktor**.
:::
**Factor Analysis** (disingkat **FA**) bertanya: "kenapa beberapa petunjuk ini naik turun **bareng**? Jangan-jangan penyebabnya sama?"

Contoh di slide: survei restoran dengan enam pertanyaan. Sebenarnya yang dinilai pelanggan cuma **dua hal**:

| Penyebab tersembunyi (faktor) | Yang ditanyakan di survei |
|---|---|
| **Service** | Waktu tunggu, kebersihan, keramahan staf |
| **Makanan** | Rasa, porsi, kesegaran makanan |

Contoh lain: tes kepribadian dengan belasan pertanyaan, ternyata cuma mengukur empat sifat, yaitu kepemimpinan, keaktifan, ambisi, dan mengayomi.

### Loading: seberapa nempel?

**Loading** itu angka "seberapa **nempel** petunjuk ini ke faktornya". Dekat 0 = tidak nempel. Jauh dari 0 (plus atau minus) = nempel sekali. Contoh di slide, nilai kota:

| Fitur | Faktor 1 | Faktor 2 | Faktor 3 |
|---|---|---|---|
| Climate | 0,02 | 0,24 | **0,86** |
| Housing | 0,44 | **0,55** | 0,17 |
| Health | **0,83** | 0,13 | 0,14 |
| Crime | 0,03 | **0,70** | 0,14 |
| Transportation | **0,65** | 0,29 | −0,03 |
| Education | **0,73** | −0,09 | −0,12 |
| Arts | **0,74** | 0,43 | 0,15 |
| Recreation | 0,30 | **0,66** | 0,10 |
| Economics | −0,02 | **0,65** | −0,55 |

Cara membacanya: di tiap faktor, cari yang angkanya paling besar. Lalu pikirkan, "apa kesamaannya?" dan **beri nama**.

- **Faktor 1**: health, arts, education, transportation → kira-kira "layanan publik".
- **Faktor 2**: crime, recreation, economics → "aktivitas ekonomi dan hiburan".
- **Faktor 3**: climate → "iklim".

### Membaca loading dari gambar

Di contoh roti, tiap petunjuk digambar jadi titik. Yang **paling jauh dari tengah** itulah yang paling nempel ke faktornya.

- Paling kiri dan kanan: Oil dan Density → faktor 1 soal **bahan** rotinya.
- Paling atas dan bawah: Fracture, Crispy, dan Hardness → faktor 2 soal **renyahnya** roti.

:::koreksi
Slide menulis "4 feature", tetapi yang disebut ada lima: Oil, Crispy, Hardness, Fracture, dan Density.
:::

### Rotasi: diputar supaya enak dibaca

Pernah memutar peta di tangan supaya lebih gampang dibaca? Petanya tidak berubah, cuma lebih enak dilihat.

**Rotasi varimax** juga begitu. Hasilnya diputar supaya tiap petunjuk nempel jelas ke **satu** faktor saja, tidak setengah-setengah. Di lampiran slide (data pisang), sebelum diputar `Size` nempel ke mana-mana. Setelah diputar, `Size` dan `HarvestTime` jelas ada di faktor pertama.

:::contoh fa | Menemukan faktor service dan makanan
Data survei ini buatan. Enam jawabannya sengaja dibuat dari dua penyebab tersembunyi. Bisakah FA menemukannya?
--kode
import numpy as np
import pandas as pd
from sklearn.decomposition import FactorAnalysis
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(0)
n = 500

# Dua faktor tersembunyi. Di dunia nyata, ini tidak bisa dilihat
service = rng.normal(0, 1, n)
makanan = rng.normal(0, 1, n)

# Enam jawaban yang terlihat = faktor + gangguan acak
df = pd.DataFrame({
    "tunggu": 0.8 * service + rng.normal(0, 0.5, n),
    "bersih": 0.7 * service + rng.normal(0, 0.5, n),
    "ramah": 0.9 * service + rng.normal(0, 0.5, n),
    "rasa": 0.9 * makanan + rng.normal(0, 0.5, n),
    "porsi": 0.7 * makanan + rng.normal(0, 0.5, n),
    "segar": 0.8 * makanan + rng.normal(0, 0.5, n),
})

Z = StandardScaler().fit_transform(df)

# Minta 2 faktor, dengan rotasi varimax supaya mudah dibaca
fa = FactorAnalysis(n_components=2, rotation="varimax", random_state=0)
fa.fit(Z)

# components_ berisi loading. Dibalik (.T) supaya baris = fitur
loading = pd.DataFrame(fa.components_.T, index=df.columns, columns=["Faktor 1", "Faktor 2"])
print(loading.round(2))
--sintaks
0.8 * service + rng.normal(0, 0.5, n) :: jawabannya mengikuti service, ditambah sedikit gangguan
FactorAnalysis(n_components=2, rotation="varimax", random_state=0) :: cari 2 faktor, lalu putar supaya enak dibaca
fa.components_.T :: `.T` memutar tabel: baris jadi kolom
index=df.columns :: nama fitur menjadi label baris
--simpulan
Ketemu! Tiga petunjuk nempel ke satu faktor, tiga lainnya ke faktor satunya. FA menemukan "service" dan "makanan" tanpa diberi tahu. Kalau ada tanda minus, biarkan saja, yang dilihat besarnya.
:::

### PCA atau FA?

| | PCA | Factor Analysis |
|---|---|---|
| Ibaratnya | **Tukang ringkas** | **Detektif** |
| Tujuannya | Memadatkan data, infonya jangan hilang banyak | Mencari **penyebab** di balik data |
| Cara pikirnya | Petunjuk dicampur jadi PC | Faktor menyebabkan petunjuk |
| Menganggap ada gangguan di tiap petunjuk? | Tidak | Ya |
| Gampang diberi nama? | Sering susah | Ya, apalagi setelah diputar |
| Dipakai untuk | Persiapan sebelum model, menggambar data | Kuesioner, psikologi, pemasaran |

## Hands-on: PCA pada data nyata
:::gampang
Saatnya mencoba PCA di data sungguhan: **13 petunjuk** tentang anggur diringkas jadi **2** saja, supaya bisa digambar di kertas.
:::
Di slide, datanya [Banana Quality](https://www.kaggle.com/datasets/l3llff/banana) dan [Semiconductor (SECOM)](https://www.kaggle.com/datasets/paresh2047/uci-semcom) dari Kaggle. Yang kedua punya hampir 600 petunjuk! Di sini kita pakai data bawaan scikit-learn, caranya sama.

:::contoh pca-visual | Dari 13 fitur menjadi gambar 2D
--kode
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.datasets import load_wine
from sklearn.decomposition import PCA
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# 178 anggur dengan 13 pengukuran kimia
wine = load_wine(as_frame=True)

# Label y TIDAK dipakai saat PCA
pipa = make_pipeline(StandardScaler(), PCA(n_components=2))
skor = pipa.fit_transform(wine.data)

pca = pipa[-1]
print("Ukuran awal :", wine.data.shape)
print("Ukuran akhir:", skor.shape)
print("Variasi tersimpan:", round(pca.explained_variance_ratio_.sum(), 3))

# Tiga fitur yang paling berperan di PC1
resep = pd.Series(pca.components_[0], index=wine.data.columns)
print(resep.abs().sort_values(ascending=False).head(3).round(2))

# Label hanya dipakai untuk mewarnai, supaya kita bisa menilai hasilnya
plt.figure(figsize=(6, 4))
plt.scatter(skor[:, 0], skor[:, 1], c=wine.target, s=18)
plt.xlabel("PC1")
plt.ylabel("PC2")
plt.show()
--sintaks
PCA(n_components=2) :: hanya simpan dua komponen pertama
pipa.fit_transform(wine.data) :: menjalankan scaler lalu PCA
skor.shape :: ukuran hasil: 178 baris, 2 kolom
pca.components_[0] :: seberapa besar peran tiap petunjuk di PC1
resep.abs() :: tanda minusnya dibuang, yang dilihat besarnya
c=wine.target :: warna titik berdasarkan jenis anggur
--simpulan
PCA tidak pernah diberi tahu jenis anggurnya, tetapi tiga jenisnya terpisah sendiri. Artinya jenis anggur memang yang paling membuat datanya berbeda-beda.
:::

:::latihan zscore | Standardisasi manual | Mudah
Lengkapi `zscore(data)`. Standar deviasinya dibagi **n − 1**, sama seperti di slide. Hasilnya list yang dibulatkan 1 desimal.
--mulai
def zscore(data):
    n = len(data)
    # 1. rata-rata
    # 2. standar deviasi: akar dari jumlah((x - rata)^2) / (n - 1)
    # 3. (x - rata) / std
    return data

print(zscore([2, 4, 2, 6, 6]))
print(zscore([2, 2, 6, 6, 8]))
--solusi
def zscore(data):
    n = len(data)
    rata = sum(data) / n
    # Variansi sampel: dibagi n - 1
    varians = sum((x - rata) ** 2 for x in data) / (n - 1)
    std = varians ** 0.5
    return [round((x - rata) / std, 1) for x in data]

print(zscore([2, 4, 2, 6, 6]))
print(zscore([2, 2, 6, 6, 8]))
--cek
cek("Fitur x dari slide", lambda: zscore([2, 4, 2, 6, 6]) == [-1, 0, -1, 1, 1])
cek("Fitur y dari slide", lambda: zscore([2, 2, 6, 6, 8]) == [-1.0, -1.0, 0.4, 0.4, 1.2])
cek("Satuan tidak berpengaruh", lambda: zscore([1, 2, 3]) == zscore([100, 200, 300]) == [-1, 0, 1])
--petunjuk
Akar kuadrat ditulis `** 0.5`.
:::

:::latihan jumlah-komponen | Tentukan jumlah komponen | Sedang
Lengkapi dua fungsi:

- `kaiser(eigen)`: banyaknya eigenvalue yang lebih dari 1.
- `kumulatif(eigen, batas)`: **paling sedikit** butuh berapa komponen supaya total bagiannya mencapai `batas` (misalnya 0.8).
--mulai
eigen = [4.0, 2.0, 1.2, 0.5, 0.2, 0.1]

def kaiser(eigen):
    return 0

def kumulatif(eigen, batas):
    return 0

print(kaiser(eigen), kumulatif(eigen, 0.8))
--solusi
eigen = [4.0, 2.0, 1.2, 0.5, 0.2, 0.1]

def kaiser(eigen):
    # True dihitung 1 oleh sum
    return sum(e > 1 for e in eigen)

def kumulatif(eigen, batas):
    total = sum(eigen)
    jalan = 0
    # enumerate(..., 1) memberi nomor mulai dari 1
    for i, e in enumerate(eigen, 1):
        jalan += e
        if jalan / total >= batas:
            return i
    return len(eigen)

print(kaiser(eigen), kumulatif(eigen, 0.8))
--cek
cek("Tiga eigenvalue lebih dari 1", lambda: kaiser([4.0, 2.0, 1.2, 0.5, 0.2, 0.1]) == 3)
cek("Eigenvalue tepat 1 tidak dihitung", lambda: kaiser([2, 1, 0.5]) == 1)
cek("80% tercapai dengan 3 komponen", lambda: kumulatif([4.0, 2.0, 1.2, 0.5, 0.2, 0.1], 0.8) == 3)
cek("50% tercapai dengan 1 komponen", lambda: kumulatif([4.0, 2.0, 1.2, 0.5, 0.2, 0.1], 0.5) == 1)
--petunjuk
Tambahkan eigenvalue satu per satu, lalu `return` begitu proporsinya mencapai batas.
:::

:::latihan loading | Baca tabel loading | Sedang
`loading` berisi potongan tabel dari slide. Buat dictionary `kelompok` yang mencatat tiap petunjuk paling nempel ke **faktor nomor berapa** (1, 2, atau 3). Tanda minusnya diabaikan.
--mulai
loading = {
    "climate": [0.02, 0.24, 0.86],
    "health": [0.83, 0.13, 0.14],
    "crime": [0.03, 0.70, 0.14],
    "education": [0.73, -0.09, -0.12],
    "economics": [-0.02, 0.65, -0.55],
    "uji": [0.10, 0.20, -0.90],
}

kelompok = {}

print(kelompok)
--solusi
loading = {
    "climate": [0.02, 0.24, 0.86],
    "health": [0.83, 0.13, 0.14],
    "crime": [0.03, 0.70, 0.14],
    "education": [0.73, -0.09, -0.12],
    "economics": [-0.02, 0.65, -0.55],
    "uji": [0.10, 0.20, -0.90],
}

kelompok = {}
for fitur, nilai in loading.items():
    # Yang dilihat besarnya, jadi buang tanda minus
    besar = [abs(v) for v in nilai]
    # Posisi mulai dari 0, nomor faktor mulai dari 1
    kelompok[fitur] = besar.index(max(besar)) + 1

print(kelompok)
--cek
cek("climate masuk faktor 3", lambda: kelompok["climate"] == 3)
cek("health dan education masuk faktor 1", lambda: kelompok["health"] == kelompok["education"] == 1)
cek("crime dan economics masuk faktor 2", lambda: kelompok["crime"] == kelompok["economics"] == 2)
cek("Loading negatif yang besar ikut dihitung (uji = 3)", lambda: kelompok["uji"] == 3)
--petunjuk
`besar.index(max(besar))` memberi posisi nilai terbesar, dimulai dari 0.
:::

:::latihan pca-klasifikasi | PCA sebelum klasifikasi | Sulit
Dataset digits punya 64 fitur (gambar 8×8).

1. Buat pipeline `model`: `StandardScaler` → `PCA(n_components=0.8)` → `LogisticRegression(max_iter=2000)`. Angka 0.8 artinya "ambil komponen sampai 80% informasinya terbawa".
2. Latih dengan data latih.
3. Simpan jumlah komponen yang terpilih ke `jumlah`, dan akurasi data uji ke `akurasi`.
--mulai
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_digits(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

model = None
jumlah = None
akurasi = None
--solusi
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_digits(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

# Urutan penting: skala dulu, ringkas, baru klasifikasi
model = make_pipeline(StandardScaler(), PCA(n_components=0.8), LogisticRegression(max_iter=2000))
model.fit(X_train, y_train)

# Langkah pipeline bisa diambil lewat namanya
jumlah = model.named_steps["pca"].n_components_
akurasi = model.score(X_test, y_test)
print(jumlah, round(akurasi, 3))
--cek
cek("Pipeline punya tiga langkah", lambda: len(model.steps) == 3)
cek("PCA menyimpan minimal 80% variasi", lambda: model.named_steps["pca"].explained_variance_ratio_.sum() >= 0.8)
cek("jumlah sesuai komponen yang terpilih", lambda: jumlah == model.named_steps["pca"].n_components_ and jumlah < 64)
cek("akurasi dihitung pada data uji", lambda: abs(akurasi - model.score(X_test, y_test)) < 1e-9 and akurasi > 0.85)
--petunjuk
`make_pipeline` memberi nama otomatis: `model.named_steps["pca"]`. Jumlah komponennya ada di atribut `n_components_`.
:::

:::kuis
? Apa pembeda utama unsupervised learning?
- Datanya lebih sedikit
+ Tidak ada label atau target
- Selalu memakai neural network
> Datanya ada, tetapi jawaban yang benar tidak tersedia.
? Yang **bukan** akibat curse of dimensionality?
- Data makin jarang di dalam ruang
- Jarak antar titik kurang bermakna
+ Model selalu lebih akurat
> Justru cenderung overfitting.
? PC1 adalah garis dengan...
+ Sum of squares jarak proyeksi terbesar
- Sum of squares jarak proyeksi terkecil
- Sudut selalu 0°
> SS terbesar berarti titik paling menyebar di garis itu, jadi variasinya paling banyak tersimpan.
? Kenapa data distandardisasi sebelum PCA?
+ Supaya fitur dengan angka besar tidak otomatis mendominasi
- Supaya labelnya terlihat
- Supaya jumlah fiturnya berkurang
> PCA mengejar variasi terbesar. Tanpa standardisasi, fitur bersatuan besar menang hanya karena satuannya.
? Kamu menganalisis kuesioner 30 pertanyaan dan ingin tahu aspek kepribadian di baliknya. Teknik yang paling cocok?
- PCA
+ Factor Analysis
- Regresi linear
> FA mencari faktor tersembunyi yang bermakna dan bisa diberi nama.
? Loading fitur X pada faktor 1 adalah −0,85. Artinya?
- X tidak berhubungan dengan faktor 1
+ X berhubungan kuat dengan faktor 1, arahnya berlawanan
- Ada kesalahan hitung
> Kekuatan dilihat dari besar mutlaknya, tanda menunjukkan arah.
:::

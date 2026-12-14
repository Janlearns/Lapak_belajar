# Classification Techniques
pendek: Klasifikasi
ringkas: Alur kerja klasifikasi dan tiga model pertama: k-Nearest Neighbors, Logistic Regression, dan Decision Tree.

## Apa artinya "komputer belajar"
:::gampang
**Klasifikasi** itu seperti **memilah baju kotor**: ini putih, ini berwarna. Ada barang masuk, kamu tentukan masuk keranjang mana.

Komputer juga bisa. Beri banyak contoh "ini masuk keranjang A, ini keranjang B", nanti ia bisa memilah sendiri.

Bedanya dengan regresi: regresi menebak **angka**, klasifikasi menebak **keranjang** (kelas).
:::
Menurut Tom Mitchell, komputer disebut **belajar** kalau makin banyak pengalaman, ia makin jago mengerjakan tugasnya. Seperti naik sepeda: makin sering latihan, makin jarang jatuh.

Sebelum menulis kode, jawab tiga pertanyaan ini dulu: **tugasnya apa, cara menilainya apa, belajarnya dari apa?**

| | Handwriting recognition | Customer churn | House pricing |
|---|---|---|---|
| **Tugas**: disuruh apa? | Membaca tulisan tangan | Menebak pelanggan yang mau pergi | Menebak harga rumah |
| **Metrik**: cara menilainya? | Berapa persen kata yang dibaca benar | Berapa persen tebakan yang benar | Melesetnya berapa rupiah |
| **Pengalaman**: belajar dari? | Gambar tulisan dan teks aslinya | Data pelanggan yang dulu pergi atau bertahan | Catatan harga rumah |

### Contoh masalah klasifikasi

| Customer | Diskon | Rating kepuasan (1-5) | Belanja lagi? |
|---|---|---|---|
| A | Ya | 5 | Ya |
| B | Ya | 3 | Ya |
| C | Tidak | 2 | Tidak |
| D | Tidak | 4 | Ya |
| E | Ya | 3 | Tidak |
| **Y** | Tidak | 5 | ? |
| **Z** | Ya | 3 | ? |

Model belajar dari A sampai E, lalu menebak Y dan Z.

Lihat B dan E. Petunjuknya **sama persis** (Ya, 3), tetapi hasilnya beda! Z juga (Ya, 3). Jadi menebak Z itu susah, 50:50. Kalau Y lebih gampang, karena mirip A dan D yang dua-duanya belanja lagi.

:::koreksi
Di slide tertulis "Ya 92%" dan "Tidak 49%". Itu tebakan untuk **dua orang berbeda** (Y dan Z), jadi tidak harus 100% kalau dijumlah. Angka 49% cuma contoh. Kalau pilihannya cuma dua, yang dipilih harusnya minimal 50%.
:::

### Tiga cara belajar, klasifikasi yang mana?

- **Supervised**: ada soal, ada kunci jawaban. **Klasifikasi ada di sini.**
- **Unsupervised**: ada soal, tidak ada kunci jawaban.
- **Reinforcement**: tidak ada soal di awal. Belajar dari coba-coba, kalau benar dapat hadiah.

## Workflow: EDA dan praproses data
:::gampang
Sebelum memasak, kamu **lihat dulu bahannya**, lalu **cuci dan potong**.

- Melihat bahan = **EDA**. Ada yang busuk? Ada yang kurang?
- Mencuci dan memotong = **praproses**. Komputer cuma bisa makan **angka**, jadi tulisan seperti "Jakarta" harus diubah dulu jadi angka.

Bahan busuk tidak bisa jadi masakan enak, sehebat apa pun kokinya.
:::
### 1. Lihat datanya dulu (EDA)

**EDA** singkatan dari *Exploratory Data Analysis*, artinya jalan-jalan melihat isi data. Ada pepatahnya: *garbage in, garbage out*. Sampah masuk, sampah keluar. Yang harus ditanyakan:

- Kolom mana yang mau **ditebak**? (namanya label atau target)
- Kolom mana yang cuma **tanda pengenal**, seperti ID dan nama? Ini dibuang, tidak membantu menebak.
- Isi tiap kolom itu **tulisan atau angka**?

| Isinya | Jenisnya | Contoh | Yang dilihat |
|---|---|---|---|
| Pilihan | **Nominal**: tidak ada urutannya | Kota, warna | Mana yang paling sering muncul (modus) |
| Pilihan | **Ordinal**: ada urutannya | Rendah < sedang < tinggi | Mana yang paling sering, dan urutannya |
| Angka | **Diskrit**: hasil menghitung, selalu bulat | Jumlah anak | Rata-rata, nilai tengah, sebaran |
| Angka | **Kontinu**: hasil mengukur, bisa koma | Berat, suhu | Rata-rata, nilai tengah, sebaran |

**Korelasi** artinya "seberapa kompak". Kalau yang satu naik, yang lain ikut naik? Angka 0 artinya tidak kompak sama sekali, angka 1 artinya kompak sekali.

Di gambar slide (data nasabah bank), yang paling kompak dengan "nasabah pergi" (`Exited`) adalah `NumOfProducts`, jumlah produk yang dipunya: 0,39. Jadi itu petunjuk terkuat di antara yang ditampilkan.

### 2. Rapikan datanya (praproses)

Ini daftar cara merapikan data. Tidak harus dipakai semua, pilih yang perlu:

| Namanya | Artinya |
|---|---|
| Missing value | Ada yang **kosong**. Isi dengan nilai tengah, atau buang barisnya |
| Duplicates | Ada baris **kembar**. Hapus satu |
| Outlier | Ada yang **aneh sendiri**. Salah ketik atau memang begitu? |
| One-hot encoding | Pilihan tanpa urutan → dibuat beberapa kolom isi 0 atau 1 |
| Ordinal encoding | Pilihan berurutan → 0, 1, 2 |
| Target encoding | Pilihan → diganti rata-rata jawabannya. Hati-hati, gampang bocor |
| Label encoding | Yang mau ditebak → diubah jadi angka |
| Feature construction | Membuat petunjuk baru, misalnya "jam" dari "tanggal dan waktu" |
| Feature generalization | Disederhanakan, misalnya kota → provinsi |
| Discretization | Angka → kelompok, misalnya umur → anak, remaja, dewasa |
| Standard scaler | Ukuran disamakan: rata-ratanya jadi 0 |
| Min-max scaler | Ukuran disamakan: paling kecil 0, paling besar 1 |
| Log transform | Menjinakkan angka yang jomplang, misalnya gaji 3 juta dan 3 miliar |

:::contoh praproses | Praproses tabel kecil dengan pandas
--kode
import pandas as pd

df = pd.DataFrame({
    "id": [1, 2, 3, 4],
    "kota": ["Bandung", "Solo", "Bandung", "Medan"],
    "kepuasan": ["rendah", "tinggi", "sedang", "tinggi"],
    "gaji": [5.0, 7.0, None, 12.0],
})

# id hanya identitas, tidak punya pola yang berguna
df = df.drop(columns="id")

# Isi gaji yang kosong dengan median
df["gaji"] = df["gaji"].fillna(df["gaji"].median())

# Kepuasan punya urutan, jadi pakai angka berurutan
urutan = {"rendah": 0, "sedang": 1, "tinggi": 2}
df["kepuasan"] = df["kepuasan"].map(urutan)

# Kota tidak punya urutan, jadi pakai one-hot encoding
df = pd.get_dummies(df, columns=["kota"], dtype=int)

print(df)
--sintaks
df.drop(columns="id") :: membuang kolom. Hasilnya harus disimpan lagi ke `df`
None :: kosong, tidak ada isinya. pandas menuliskannya `NaN`
.fillna( :: mengganti nilai kosong
df["gaji"].median() :: nilai tengah. Lebih aman dari rata-rata kalau ada angka yang nyeleneh
.map(urutan) :: mengganti tiap tulisan dengan angka pasangannya
pd.get_dummies(df, columns=["kota"], dtype=int) :: satu kolom kota dipecah jadi beberapa kolom 0/1. Ini one-hot encoding
--simpulan
Kenapa kota tidak langsung diberi angka 0, 1, 2? Nanti model mengira Medan (2) **lebih besar** dari Bandung (0). Padahal kota tidak ada yang lebih besar urutannya.
:::

## Workflow: pelatihan, evaluasi, interpretasi
:::gampang
Setelah datanya rapi, tinggal tiga langkah:

1. **Latih** = belajar dari soal latihan.
2. **Evaluasi** = ikut ujian.
3. **Interpretasi** = ditanya gurunya, "kenapa jawabannya itu?"

Murid yang bisa menjawab benar **dan** menjelaskan alasannya, itu yang paling dipercaya.
:::
### 3. Latih modelnya

Masukkan data latih, model belajar, jadi. Ibaratnya **latihan soal di kelas**.

### 4. Uji modelnya

Model dites dengan data yang **belum pernah dilihatnya**. Ibaratnya **ujian akhir**.

### Cara membaca hasilnya

1. Nilai **latihannya** bagus? Kalau jelek → belum paham (**underfit**).
2. Nilai latihan dan ujiannya **dekat**? Kalau beda jauh → menghafal (**overfit**).
3. Dua-duanya iya → **modelnya bagus**.

Contoh di slide: latihan 0,81, ujian 0,80. Dekat, jadi tidak menghafal. Bagus!

Tetapi tunggu. Lihat khusus kelas 1: *precision*-nya cuma 0,51. Artinya setiap dua kali model bilang "ini kelas 1", yang benar cuma satu. Nilai totalnya kelihatan bagus, padahal ada yang jelek di dalamnya. Lanjutannya ada di modul Klasifikasi Lanjutan.

### 5. Jelaskan alasannya (interpretasi)

| | Blackbox (kotak hitam) | Whitebox (kotak bening) |
|---|---|---|
| Isinya | Tidak kelihatan | Kelihatan |
| Contoh | Neural network, XGBoost, random forest | k-NN, logistic regression, decision tree |
| Cara tahu alasannya | Butuh alat bantu seperti LIME dan SHAP | Tinggal lihat isinya |

:::diskusi Suatu model menghasilkan metrik 90%. Apakah model tersebut bagus?
Belum tentu! Bayangkan dari 100 orang, 95 sehat dan 5 sakit. Model yang malas dan **selalu bilang "sehat"** sudah benar 95%. Nilainya lebih tinggi dari 90%, padahal tidak pernah menemukan satu pun orang sakit.

Jadi tanya dulu: (1) nilai apa yang dipakai? (2) dites di data latih atau data uji? (3) jumlah tiap kelasnya seimbang tidak?
:::

## Model 1: k-Nearest Neighbors (kNN)
:::gampang
Kamu baru pindah rumah dan penasaran: orang di sini suka bola atau basket? Gampang, **tanya tetangga terdekat**. Kalau 3 dari 5 tetangga suka bola, kemungkinan kamu masuk lingkungan bola.

Itulah **k-Nearest Neighbors**: lihat **k tetangga terdekat**, ikut suara terbanyak. Huruf **k** cuma berarti "berapa tetangga yang ditanya".
:::
kNN sebenarnya tidak belajar apa-apa. Waktu `fit`, ia cuma **menyimpan** data. Waktu `predict`, barulah ia mengukur jarak dan bertanya ke tetangga.

Di slide ada satu titik baru. Coba lihat apa yang terjadi kalau jumlah tetangganya diubah:

| k | Tetangga terdekat | Hasil |
|---|---|---|
| 1 | 1 oranye | oranye |
| 2 | 2 oranye | oranye |
| 3 | 2 oranye, 1 merah | oranye |
| 4 | 2 oranye, 1 merah, 1 biru | oranye |
| 5 | 2 oranye, 2 merah, 1 biru | **seri** oranye/merah |
| 6 | 2 oranye, 3 merah, 1 biru | **merah** |

Nah, jawabannya bisa berubah tergantung k. Coba sendiri: klik di mana saja untuk memindahkan titik barunya, lalu geser k.

:::widget knn
:::

### Berapa tetangga yang ditanya?

- **Terlalu sedikit** (cuma 1): kalau tetangga itu kebetulan aneh, kamu ikut salah. Cenderung **overfit**.
- **Terlalu banyak** (satu kota): jawabannya selalu ikut yang paling banyak di kota. Cenderung **underfit**.
- Kalau pilihannya cuma dua, pakai angka **ganjil** supaya tidak seri.

### Tombol pengaturannya

| Parameter | Arti |
|---|---|
| `n_neighbors` | Berapa tetangga yang ditanya (k) |
| `weights` | `"uniform"` = suara semua tetangga sama. `"distance"` = yang lebih dekat suaranya lebih didengar |
| `metric` | Cara mengukur jarak |
| `p` | Pilihan rumus jaraknya, lihat di bawah |

:::rumus
D(X, Y) = ( Σ |xᵢ − yᵢ|ᵖ )^(1/p)
p = 1 → Manhattan distance,  p = 2 → Euclidean distance
--arti
D(X, Y) :: jarak dari titik X ke titik Y. D dari kata *distance*, artinya jarak
Σ :: namanya sigma. Artinya **jumlahkan semuanya**
xᵢ, yᵢ :: huruf i kecil itu nomor urut. x₁ petunjuk pertama titik X, y₁ petunjuk pertama titik Y
| | :: buang tanda minusnya. Jarak tidak boleh minus, jadi |−3| = 3
ᵖ (p kecil di atas) :: pangkat p: dikalikan dirinya sendiri sebanyak p kali. 3² = 3 × 3
^(1/p) :: kebalikan dari pangkat tadi. Kalau p = 2, ini sama dengan akar
p = 1 → :: kalau p diisi 1, jadinya Manhattan. Kalau diisi 2, jadinya Euclidean
--baca
Lihat beda tiap petunjuk, pangkatkan, jumlahkan semua, lalu batalkan pangkatnya. Keluar deh jaraknya.
:::

Rumus itu namanya **Minkowski**. Kelihatannya seram, artinya cuma "cara mengukur jarak". Ada dua yang terkenal:

- **Manhattan** (p = 1): jalan kaki di kota, harus lewat belokan-belokan.
- **Euclidean** (p = 2): terbang lurus seperti burung.

:::contoh knn-manual | kNN dari nol, memakai tabel di slide
--kode
# (feature 1, feature 2, kelas), enam titik dari tabel di slide
data = [(40, 8, "biru"), (20, 36, "biru"), (38, 72, "oranye"),
        (60, 60, "biru"), (91, 36, "merah"), (95, 75, "oranye")]

# Titik yang ingin ditebak
baru = (80, 60)
k = 3

# Langkah 1: hitung jarak ke semua titik
jarak = []
for x1, x2, kelas in data:
    # Euclidean: akar dari jumlah selisih kuadrat
    d = ((x1 - baru[0]) ** 2 + (x2 - baru[1]) ** 2) ** 0.5
    jarak.append((round(d, 1), kelas))

# Langkah 2: urutkan dari yang terdekat
jarak.sort()

# Langkah 3: ambil k teratas lalu hitung suaranya
suara = {}
for d, kelas in jarak[:k]:
    suara[kelas] = suara.get(kelas, 0) + 1

# Langkah 4: kelas dengan suara terbanyak menang
hasil = max(suara, key=suara.get)
print("Tetangga:", jarak[:k])
print("Suara   :", suara)
print("Prediksi:", hasil)
--sintaks
for x1, x2, kelas in data: :: mengambil data satu per satu, langsung dipecah jadi tiga
baru[0] :: elemen pertama dari tuple `baru`
** 0.5 :: akar kuadrat
jarak.append((round(d, 1), kelas)) :: mencatat jaraknya dan kelasnya. Jarak ditaruh di depan supaya gampang diurutkan
jarak.sort() :: diurutkan dari yang paling dekat
jarak[:k] :: ambil k yang pertama, yaitu tetangga terdekat
suara.get(kelas, 0) + 1 :: tambah satu suara. Kalau belum ada, mulai dari 0
max(suara, key=suara.get) :: cari yang **suaranya** paling banyak
--simpulan
Di sini tiga tetangganya beda semua, masing-masing 1 suara. Seri! Jadi `max` mengambil yang pertama ketemu, yaitu yang **paling dekat**. Coba ubah jadi `k = 5` di Playground, jawabannya berubah.
:::

:::penting
kNN **wajib** disamakan ukurannya dulu (scaling). Bayangkan petunjuknya gaji (jutaan) dan umur (puluhan). Selisih gaji 1 juta kelihatan jauh lebih besar dari selisih umur 30 tahun. Umurnya jadi tidak dianggap.
:::

:::diskusi Bagaimana kalau fiturnya lebih dari 10? Datanya tidak bisa digambar di diagram kartesius.
Bisa, rumusnya tetap jalan. Komputer tidak perlu menggambar.

Masalahnya, kalau petunjuknya **terlalu banyak**, semua orang jadi terasa sama jauhnya. Kata "tetangga terdekat" jadi tidak ada artinya. Namanya *curse of dimensionality*, dibahas di modul Unsupervised.
:::

## Model 2: Logistic Regression
:::gampang
Dokter bertanya beberapa hal: demam? batuk? umur berapa? Tiap jawaban menambah atau mengurangi **skor curiga**. Skornya lalu diubah jadi persen: "kemungkinan sakit 80%".

**Logistic regression** persis begitu: hitung skor, ubah jadi **persen**. Di atas 50% → ya. Di bawah 50% → tidak.
:::
Namanya *regression*, tetapi ini untuk **klasifikasi**. Memang membingungkan. Bedanya dengan linear regression cuma satu: hasilnya dijepit supaya selalu di antara **0 dan 1**, jadi bisa dibaca sebagai peluang.

:::rumus
logit (t) = βₙxₙ + ... + β₂x₂ + β₁x₁ + β₀
p = 1 / (1 + e⁻ᵗ)
--arti
t :: skor mentah, namanya logit. Seperti poin sebelum dijadikan nilai rapor
x₁, x₂, … xₙ :: petunjuknya. x₁ petunjuk pertama, x₂ petunjuk kedua, xₙ petunjuk **terakhir**
β₁, β₂, … βₙ :: dibaca "beta". Seberapa penting tiap petunjuk. Plus mendorong ke "ya", minus mendorong ke "tidak"
β₀ :: "beta nol". Angka awal, sebelum melihat petunjuk apa pun
… :: dan seterusnya, polanya sama
p :: peluang jawabannya "ya", selalu di antara 0 dan 1
1 / ( … ) :: satu dibagi yang di dalam kurung
e :: angka tetap di matematika, kira-kira 2,718. Mirip π yang selalu 3,14
⁻ᵗ :: pangkat minus t. Makin besar skornya, e⁻ᵗ makin kecil, jadi p makin dekat ke 1
--baca
Kalikan tiap petunjuk dengan beratnya, jumlahkan jadi skor, lalu peras skornya supaya jadi angka antara 0 dan 1.
:::

Langkahnya:

1. Kalikan tiap petunjuk dengan angkanya, lalu jumlahkan. Hasilnya **skor mentah**, namanya **logit**. Bisa minus, bisa plus.
2. Masukkan skor itu ke **sigmoid**, yaitu "mesin penjepit" yang mengubah angka apa pun jadi 0 sampai 1.
3. Bandingkan dengan **ambang** (batas), biasanya 0,5.

### Odds dan logit, apa itu?

- **Odds** itu cara bicara orang taruhan: "4 banding 1". Kalau peluangnya 0,8 berarti 0,8 banding 0,2, alias 4 banding 1.
- **Logit** itu odds yang diolah lagi (dilogaritma) supaya bisa minus dan plus. Nol artinya pas di tengah, 50:50.

| p | Odds | Logit |
|---|---|---|
| 0 | 0 | −∞ |
| 0,5 | 1 | 0 |
| 1 | ∞ | ∞ |

Yang perlu diingat cuma ini: logit **plus** → lebih mungkin ya. Logit **minus** → lebih mungkin tidak.

:::widget sigmoid
:::

:::contoh sigmoid | Dari logit ke keputusan
Model dari slide: `logit = 1,5·X3 − 0,9·X2 − 0,1·X1 + 0,8`. Kalau X2 dikecilkan, peluangnya naik atau turun?
--kode
import math

def peluang(x1, x2, x3):
    # Langkah 1: bagian linear, sama seperti linear regression
    logit = 1.5 * x3 - 0.9 * x2 - 0.1 * x1 + 0.8
    # Langkah 2: sigmoid menjepit hasilnya ke antara 0 dan 1
    p = 1 / (1 + math.exp(-logit))
    return logit, p

# X1 dan X3 tetap, hanya X2 yang diturunkan
for x2 in [4, 3, 2, 1]:
    t, p = peluang(1, x2, 1)
    # Langkah 3: bandingkan dengan ambang 0.5
    kelas = "ya" if p >= 0.5 else "tidak"
    print(f"X2={x2}: logit={t:+.1f} peluang={p:.2f} -> {kelas}")
--sintaks
import math :: library matematika bawaan Python
math.exp(-logit) :: bagian dari rumus sigmoid, mesin penjepitnya
return logit, p :: mengembalikan dua nilai
t, p = peluang(1, x2, 1) :: menerima keduanya sekaligus
{t:+.1f} :: 1 desimal dan tanda selalu ditampilkan
--simpulan
Angka di depan X2 itu **minus** (−0,9). Jadi X2 itu tukang mengurangi. Kalau X2 dikecilkan, yang dikurangi makin sedikit, jadi peluang "ya"-nya **naik**.
:::

### Tombol pengaturannya

| Parameter | Arti |
|---|---|
| `penalty` | Jenis dendanya (L1 atau L2), supaya tidak menghafal |
| `C` | Kebalikan dari alpha. **C kecil = denda galak** |
| `class_weight` | `"balanced"` kalau jumlah kelasnya jomplang |
| `solver` | Cara komputer mencari angkanya, biasanya tidak perlu diubah |

:::catatan
Awas tertukar! Di Ridge dan Lasso, `alpha` **besar** = denda galak. Di sini `C` **kecil** = denda galak. Kebalikannya.

Di scikit-learn versi 1.8 ke atas, `penalty` mulai diganti dengan `l1_ratio`. `C` tetap sama.
:::

:::contoh logreg-iris | Logistic regression dan interpretasi koefisiennya
--kode
import numpy as np
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_iris(return_X_y=True, as_frame=True)

# Sederhanakan menjadi dua kelas: virginica (1) atau bukan (0)
y = (y == 2).astype(int)

# stratify menjaga proporsi kelas sama di latih dan testing
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y)

model = make_pipeline(StandardScaler(), LogisticRegression(C=1.0))
model.fit(X_train, y_train)
print("Akurasi latih  :", round(model.score(X_train, y_train), 3))
print("Akurasi testing:", round(model.score(X_test, y_test), 3))

# Koefisien positif = mendorong ke arah virginica
for nama, b in zip(X.columns, model[-1].coef_[0]):
    print(f"{nama:18} {b:+.2f}")

# predict_proba memberi peluang tiap kelas, bukan hanya keputusan akhir
print("Peluang bunga pertama:", model.predict_proba(X_test.iloc[[0]]).round(3))
--sintaks
(y == 2).astype(int) :: ditanya "ini kelas 2 bukan?", jawabannya diubah jadi 1 (ya) atau 0 (bukan)
stratify=y :: dibagi rata, supaya perbandingan kelasnya sama di latihan dan ujian
LogisticRegression(C=1.0) :: `C` adalah kebalikan kekuatan penalti
model[-1].coef_[0] :: mengambil angka-angka (koefisien) dari langkah terakhir, yaitu modelnya
{nama:18} :: rata kiri selebar 18 karakter
model.predict_proba( :: minta **persennya**, bukan cuma ya atau tidak
X_test.iloc[[0]] :: mengambil baris pertama, bentuknya tetap tabel
--simpulan
Angka untuk petal (mahkota bunga) jauh lebih besar dari sepal (kelopak). Jadi yang paling menentukan jenis bunganya adalah ukuran mahkotanya.
:::

## Model 3: Decision Tree
:::gampang
Pernah main **tebak hewan**? "Kakinya empat? Bisa terbang? Suaranya mengeong?" Dengan beberapa pertanyaan ya/tidak, ketemu jawabannya.

**Decision tree** persis begitu. Pintarnya, ia mencari sendiri **pertanyaan terbaik** untuk ditanyakan duluan.
:::
Pertanyaan yang bagus itu yang langsung **memisahkan**. "Apakah ia bernapas?" itu pertanyaan jelek, semua hewan bernapas. "Bisa terbang?" lebih bagus.

### Gini: seberapa campur aduk?

Bayangkan sekotak permen.

- Isinya **merah semua** → rapi. **Gini = 0**.
- Isinya **separuh merah, separuh biru** → campur aduk parah. **Gini = 0,5**.

**Gini** itu angka "seberapa campur aduk isi kotaknya". **Makin kecil makin bagus**, karena artinya makin rapi.

Dari mana angkanya? Ambil dua permen tanpa melihat (yang pertama dikembalikan dulu). Gini itu **peluang warnanya beda**. Kalau isinya merah semua, tidak mungkin beda, jadi 0.

Ada juga **entropy**. Gunanya sama: mengukur campur aduk. Cuma rumusnya lain. Paling rapi 0, paling kacau 1 (untuk dua warna).

:::rumus
Gini = 1 − Σ pᵢ²
Entropy = − Σ pᵢ · log₂(pᵢ)
--arti
Gini, Entropy :: angka seberapa campur aduk isi kotaknya. 0 berarti rapi
Σ :: sigma, artinya **jumlahkan semuanya**. Di sini: jumlahkan untuk semua warna
pᵢ :: bagian warna nomor i. 6 merah dari 9 permen berarti p merah = 6/9
² :: kuadrat, dikalikan dirinya sendiri. 0,5² = 0,5 × 0,5 = 0,25
1 − :: satu dikurangi. 1 itu "rapi sempurna", jadi sisanya adalah berantakannya
log₂ :: pertanyaan "2 pangkat berapa yang hasilnya segini?" log₂(8) = 3, karena 2 × 2 × 2 = 8
− Σ (minus di depan) :: log₂ dari angka di bawah 1 hasilnya minus. Tanda minus ini membuatnya plus lagi
· :: titik di tengah artinya dikali
--baca
Gini: kuadratkan bagian tiap warna, jumlahkan, lalu 1 dikurangi hasilnya. Entropy: bagian tiap warna dikali log₂-nya, jumlahkan, lalu buang minusnya.
:::

Contoh: kotak berisi 6 merah dan 3 biru: merah 6/9, biru 3/9. Gini = 1 − (6/9)² − (3/9)² = **0,44**. Lumayan campur aduk.

Decision tree mencoba semua pertanyaan, lalu memilih yang membuat kotak-kotaknya **paling rapi** setelah dipisah. Kalau yang dipakai entropy, turunnya kekacauan itu disebut **information gain**, artinya "dapat info sebanyak apa dari pertanyaan ini".

### Soal di slide: pertanyaan mana yang lebih bagus?

| Split | Cabang kiri | Cabang kanan |
|---|---|---|
| Feature 1 | 6 ya, 3 tidak | 3 ya, 8 tidak |
| Feature 2 | 1 ya, 10 tidak | 8 ya, 1 tidak |

Jawabannya **Feature 2**. Lihat kotak kirinya: 1 ya dan 10 tidak, hampir rapi. Kotak kanannya juga. Kalau Feature 1, dua-duanya masih campur.

Coba ubah sendiri isi kotaknya dan lihat Gini-nya:

:::widget gini
:::

:::contoh gini | Menghitung gini untuk kedua split di slide
--kode
def gini(ya, tidak):
    total = ya + tidak
    # Proporsi tiap kelas di dalam kelompok
    p1 = ya / total
    p2 = tidak / total
    # 0 = murni, 0.5 = campur rata
    return 1 - p1 ** 2 - p2 ** 2

def gini_split(kiri, kanan):
    n1 = sum(kiri)
    n2 = sum(kanan)
    # Rata-rata tertimbang: cabang yang lebih ramai lebih berpengaruh
    return (n1 * gini(*kiri) + n2 * gini(*kanan)) / (n1 + n2)

awal = gini(9, 11)
f1 = gini_split((6, 3), (3, 8))
f2 = gini_split((1, 10), (8, 1))

print(f"Sebelum split: {awal:.3f}")
print(f"Feature 1    : {f1:.3f}")
print(f"Feature 2    : {f2:.3f}")
print("Pemenang     :", "Feature 1" if f1 < f2 else "Feature 2")
--sintaks
def gini(ya, tidak): :: menghitung seberapa campur aduk satu kotak
gini(*kiri) :: bintang membuka bungkusnya: `gini(*(6, 3))` sama dengan `gini(6, 3)`
(6, 3) :: tuple berisi (jumlah ya, jumlah tidak)
"Feature 1" if f1 < f2 else "Feature 2" :: pilih yang gini-nya lebih **kecil**, karena lebih rapi
--simpulan
Sebelum dipisah, isinya sama: 9 ya dan 11 tidak. Setelah dipisah, Feature 2 jauh lebih rapi.
:::

### Tombol pengaturannya

| Parameter | Arti |
|---|---|
| `criterion` | Cara mengukur campur aduk: `"gini"` atau `"entropy"`. Hasilnya biasanya mirip |
| `max_depth` | Paling banyak berapa kali bertanya. Supaya tidak menghafal |
| `class_weight` | Untuk data yang jumlah kelasnya jomplang |
| `ccp_alpha` | Memotong cabang yang tidak berguna, seperti memangkas tanaman (*pruning*) |

Kalau tidak dibatasi, pohonnya bertanya terus sampai setiap orang punya kotak sendiri. Latihannya dapat 100%, tetapi itu **menghafal**.

:::contoh tree-iris | Pohon dari slide dan soal bunganya
Soal slide: ada bunga yang mahkotanya panjang 3 cm dan lebar 2 cm. Bunga apa itu? Seberapa yakin?
--kode
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text, plot_tree

iris = load_iris(as_frame=True)
kolom = ["petal length (cm)", "petal width (cm)"]
X = iris.data[kolom]
y = iris.target

# Kedalaman 2 berarti paling banyak dua pertanyaan
model = DecisionTreeClassifier(max_depth=2, random_state=2)
model.fit(X, y)

# Aturan pohon dalam bentuk teks
print(export_text(model, feature_names=kolom))

# Bunga dari soal di slide
bunga = pd.DataFrame([[3, 2]], columns=kolom)
kelas = iris.target_names[model.predict(bunga)[0]]
print("Kelas  :", kelas)
print("Peluang:", model.predict_proba(bunga).round(3))

# Gambar pohonnya
plt.figure(figsize=(8, 5))
plot_tree(model, feature_names=kolom, class_names=list(iris.target_names), filled=True)
plt.show()
--sintaks
load_iris(as_frame=True) :: dataset 150 bunga dengan 3 jenis. Isinya bisa diakses lewat `.data`, `.target`, dan `.target_names`
DecisionTreeClassifier(max_depth=2, random_state=2) :: pohon dengan kedalaman maksimal 2
export_text(model, feature_names=kolom) :: mencetak aturan pohon sebagai teks
pd.DataFrame([[3, 2]], columns=kolom) :: satu baris data baru, dengan nama kolom yang sama seperti saat dilatih
iris.target_names[ :: mengubah kode kelas (0, 1, 2) menjadi namanya
plot_tree( :: menggambar pohon. `filled=True` mewarnai sesuai kelas mayoritas
--simpulan
Ikuti pertanyaannya. Panjang 3 lebih dari 2,45? Ya, ke kanan. Lebar 2 lebih dari 1,75? Ya → **virginica**. Di kotak itu ada 46 bunga, 45 di antaranya virginica, jadi yakinnya sekitar 97,8%.

Tetapi hati-hati. Bunga pendek tapi lebar seperti ini tidak pernah ada di data latih. Modelnya terlalu percaya diri.
:::

## Hands-on: membandingkan tiga model
:::gampang
Sekarang tiga model **diadu** di data bunga yang sama: si penanya tetangga (kNN), si penghitung skor (logistic regression), dan si tebak-tebakan (decision tree).
:::
Di slide, datanya [Iris dari Kaggle](https://www.kaggle.com/datasets/arshid/iris-flower-dataset): 150 bunga, 3 jenis. Di scikit-learn sudah ada, jadi tidak perlu diunduh.

:::contoh banding-tiga | kNN, Logistic Regression, dan Decision Tree berdampingan
--kode
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=1, stratify=y)

# kNN dan logistic regression butuh scaling, decision tree tidak
daftar = {
    "kNN": make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)),
    "LogReg": make_pipeline(StandardScaler(), LogisticRegression()),
    "Tree": DecisionTreeClassifier(max_depth=3, random_state=0),
}

for nama, model in daftar.items():
    model.fit(X_train, y_train)
    latih = model.score(X_train, y_train)
    uji = model.score(X_test, y_test)
    # Selisih kecil = tidak overfit
    print(f"{nama:7} latih {latih:.2f} uji {uji:.2f} selisih {latih - uji:+.2f}")

# Laporan lengkap per kelas untuk salah satu model
print(classification_report(y_test, daftar["LogReg"].predict(X_test)))
--sintaks
KNeighborsClassifier(n_neighbors=5) :: kNN dengan k = 5
daftar.items() :: pasangan nama dan model
model.score(X_test, y_test) :: untuk model klasifikasi, `score` menghasilkan **akurasi**
classification_report( :: precision, recall, dan f1 untuk tiap kelas
--simpulan
Decision tree tidak perlu disamakan ukurannya. Ia cuma bertanya "lebih besar atau tidak?" untuk satu petunjuk, tidak pernah membandingkan gaji dengan umur.
:::

| | kNN | Logistic Regression | Decision Tree |
|---|---|---|---|
| Idenya | Tanya tetangga terdekat | Hitung skor, ubah jadi persen | Tebak-tebakan ya/tidak |
| Ukuran harus disamakan? | Ya | Ya, karena ada dendanya | Tidak |
| Cara menjelaskan | Lihat tetangganya | Lihat angkanya (koefisien) | Lihat gambar pohonnya |
| Supaya tidak menghafal | k dibesarkan | C dikecilkan | Kedalaman dibatasi |
| Kelemahannya | Lambat kalau datanya banyak | Cuma bisa memisah dengan garis lurus | Gampang menghafal, gampang berubah |

:::latihan jarak | Jarak Manhattan dan Euclidean | Mudah
Lengkapi `minkowski(a, b, p)` untuk dua titik dengan **berapa pun** jumlah fiturnya.
--mulai
def minkowski(a, b, p):
    total = 0
    # jumlahkan |selisih| pangkat p untuk tiap pasangan nilai
    return total

print(minkowski([0, 0], [3, 4], 1))
print(minkowski([0, 0], [3, 4], 2))
--solusi
def minkowski(a, b, p):
    total = 0
    for x, y in zip(a, b):
        # abs() membuang tanda minus sebelum dipangkatkan
        total += abs(x - y) ** p
    # Akar pangkat p
    return total ** (1 / p)

print(minkowski([0, 0], [3, 4], 1))
print(minkowski([0, 0], [3, 4], 2))
--cek
cek("p=1 (Manhattan) dari (0,0) ke (3,4) = 7", lambda: abs(minkowski([0, 0], [3, 4], 1) - 7) < 1e-9)
cek("p=2 (Euclidean) dari (0,0) ke (3,4) = 5", lambda: abs(minkowski([0, 0], [3, 4], 2) - 5) < 1e-9)
cek("Bekerja untuk 4 fitur", lambda: abs(minkowski([1, 1, 1, 1], [2, 2, 2, 2], 2) - 2) < 1e-9)
cek("Urutan titik tidak berpengaruh", lambda: abs(minkowski([5, 1], [2, 7], 1) - minkowski([2, 7], [5, 1], 1)) < 1e-9)
--petunjuk
`zip(a, b)` memasangkan nilai kedua titik. Akar pangkat p ditulis `total ** (1 / p)`.
:::

:::latihan knn-fungsi | Tulis fungsi kNN | Sedang
Lengkapi `knn(data, baru, k)`. `data` adalah list berisi `(x1, x2, kelas)`, `baru` adalah `(x1, x2)`. Kembalikan kelas terbanyak di antara k tetangga terdekat (jarak Euclidean).
--mulai
data = [(1, 1, "A"), (2, 1, "A"), (1, 2, "A"), (8, 8, "B"), (9, 8, "B"), (8, 9, "B")]

def knn(data, baru, k):
    # 1. hitung jarak ke semua titik
    # 2. urutkan
    # 3. hitung suara k terdekat
    return ""

print(knn(data, (2, 2), 3))
print(knn(data, (7, 7), 3))
--solusi
data = [(1, 1, "A"), (2, 1, "A"), (1, 2, "A"), (8, 8, "B"), (9, 8, "B"), (8, 9, "B")]

def knn(data, baru, k):
    jarak = []
    for x1, x2, kelas in data:
        d = ((x1 - baru[0]) ** 2 + (x2 - baru[1]) ** 2) ** 0.5
        jarak.append((d, kelas))
    # Terdekat di depan
    jarak.sort()
    suara = {}
    for d, kelas in jarak[:k]:
        suara[kelas] = suara.get(kelas, 0) + 1
    return max(suara, key=suara.get)

print(knn(data, (2, 2), 3))
print(knn(data, (7, 7), 3))
--cek
cek("(2, 2) dekat dengan A", lambda: knn(data, (2, 2), 3) == "A")
cek("(7, 7) dekat dengan B", lambda: knn(data, (7, 7), 3) == "B")
cek("k benar-benar dipakai", lambda: knn([(0, 0, "X"), (1, 0, "Y"), (0, 1, "Y")], (0, 0), 1) == "X" and knn([(0, 0, "X"), (1, 0, "Y"), (0, 1, "Y")], (0, 0), 3) == "Y")
--petunjuk
Simpan pasangan `(jarak, kelas)` supaya `sort()` mengurutkan berdasarkan jarak.
--petunjuk
`max(suara, key=suara.get)` mengambil kunci dengan nilai terbesar.
:::

:::latihan split-terbaik | Cari split terbaik | Sedang
Lengkapi `gini_split(kiri, kanan)`. Isinya rata-rata gini dari dua kotak, dan kotak yang isinya lebih banyak dihitung lebih berat. Lalu isi `terbaik` dengan **nama** pilihan di `kandidat` yang gini-nya paling kecil.
--mulai
def gini(ya, tidak):
    total = ya + tidak
    if total == 0:
        return 0
    return 1 - (ya / total) ** 2 - (tidak / total) ** 2

def gini_split(kiri, kanan):
    return 1

# nama: ((ya, tidak) kiri, (ya, tidak) kanan)
kandidat = {
    "usia": ((6, 3), (3, 8)),
    "gaji": ((1, 10), (8, 1)),
    "kota": ((5, 5), (4, 6)),
}

terbaik = ""
print(terbaik)
--solusi
def gini(ya, tidak):
    total = ya + tidak
    if total == 0:
        return 0
    return 1 - (ya / total) ** 2 - (tidak / total) ** 2

def gini_split(kiri, kanan):
    n1 = sum(kiri)
    n2 = sum(kanan)
    # Bobot tiap cabang sesuai jumlah isinya
    return (n1 * gini(*kiri) + n2 * gini(*kanan)) / (n1 + n2)

# nama: ((ya, tidak) kiri, (ya, tidak) kanan)
kandidat = {
    "usia": ((6, 3), (3, 8)),
    "gaji": ((1, 10), (8, 1)),
    "kota": ((5, 5), (4, 6)),
}

terbaik = ""
terkecil = 1
for nama, (kiri, kanan) in kandidat.items():
    nilai = gini_split(kiri, kanan)
    if nilai < terkecil:
        terkecil = nilai
        terbaik = nama
print(terbaik)
--cek
cek("Split murni menghasilkan 0", lambda: gini_split((5, 0), (0, 5)) == 0)
cek("Cabang dengan isi berbeda diberi bobot", lambda: abs(gini_split((1, 1), (6, 0)) - 0.125) < 1e-9)
cek("Split terbaik ditemukan", lambda: terbaik == "gaji")
--petunjuk
`gini(*kiri)` membongkar tuple menjadi dua argumen.
:::

:::latihan overfit-tree | Jinakkan decision tree | Sulit
Pohon tanpa batas menghafal data latih. Cari `max_depth` terbaik dari 1 sampai 10 memakai akurasi **validation**, simpan ke `kedalaman`. Kalau ada yang seri, pilih yang **paling dangkal**. Simpan juga akurasi latih pohon tanpa batas ke `akurasi_bebas`.
--mulai
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(n_samples=400, n_features=8, n_informative=3, flip_y=0.2, random_state=3)
X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.3, random_state=3)

# Selalu pakai random_state=0 pada DecisionTreeClassifier
akurasi_bebas = None
kedalaman = None
--solusi
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(n_samples=400, n_features=8, n_informative=3, flip_y=0.2, random_state=3)
X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.3, random_state=3)

# Pohon tanpa batas: menghafal, akurasi latih 1.0
akurasi_bebas = DecisionTreeClassifier(random_state=0).fit(X_train, y_train).score(X_train, y_train)

terbaik = 0
for d in range(1, 11):
    model = DecisionTreeClassifier(max_depth=d, random_state=0).fit(X_train, y_train)
    skor = model.score(X_val, y_val)
    print(d, round(model.score(X_train, y_train), 3), round(skor, 3))
    # Tanda > (bukan >=) membuat yang paling dangkal menang saat seri
    if skor > terbaik:
        terbaik = skor
        kedalaman = d
print(akurasi_bebas, kedalaman)
--cek
def _v(d):
    return DecisionTreeClassifier(max_depth=d, random_state=0).fit(X_train, y_train).score(X_val, y_val)
cek("Akurasi latih pohon tanpa batas = 1.0", lambda: akurasi_bebas == 1.0)
cek("max_depth dipilih dari data validation", lambda: kedalaman == max(range(1, 11), key=_v))
--petunjuk
Perulangan `for d in range(1, 11)`, lalu simpan `d` setiap kali skor validation lebih tinggi.
:::

:::kuis
? Pada kNN, k = 1 cenderung menyebabkan apa?
+ Overfit, karena mengikuti satu titik yang bisa saja noise
- Underfit
- Tidak ada efek
> k kecil membuat model sangat sensitif pada tiap titik data.
? Logit sebuah observasi adalah 0. Berapa peluangnya?
- 0
+ 0,5
- 1
> Sigmoid(0) = 1 / (1 + 1) = 0,5.
? `logit = 1,5·X3 − 0,9·X2 − 0,1·X1 + 0,8`. Kalau X2 berkurang, peluangnya?
+ Naik
- Turun
- Tetap
> Koefisien X2 negatif, jadi mengurangi X2 menaikkan logit.
? Sebuah daun pohon berisi 10 "ya" dan 0 "tidak". Gini-nya?
+ 0
- 0,5
- 1
> Kelompok murni: 1 − 1² − 0² = 0.
? Kolom "kota" (Bandung, Solo, Medan) sebaiknya diubah dengan apa?
- Ordinal encoding
+ One-hot encoding
- Standard scaler
> Kota adalah kategori nominal tanpa urutan. Angka 0, 1, 2 akan menyiratkan urutan yang tidak ada.
? Akurasi latih 0,99 dan akurasi testing 0,71. Apa yang bisa dilakukan pada decision tree?
+ Kurangi `max_depth`
- Tambah `max_depth`
- Hapus data testing
> Itu overfit. Pohon yang lebih dangkal lebih sederhana dan lebih mudah generalisasi.
:::

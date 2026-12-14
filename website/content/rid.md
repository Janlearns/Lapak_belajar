# Regularized Regression in Python
pendek: Ridge & Lasso
ringkas: Mengontrol kompleksitas model agar tetap akurat di data baru.

## Recap dan tujuan sebenarnya: generalisasi
:::gampang
Ada dua murid:

- **Murid A** menghafal semua soal latihan. Waktu ujian soalnya diganti sedikit, ia bengong.
- **Murid B** paham caranya. Soal apa pun bisa ia kerjakan.

Kita mau model seperti **Murid B**. Yang penting bukan jago di soal latihan, tetapi jago di **soal baru**. Kemampuan itu namanya **generalisasi**.
:::
Ingat regresi biasa (namanya **OLS**)? Ia mencari garis yang total melesetnya paling kecil:

:::rumus
ŷ = β₀ + β₁·x₁ + ... + βₚ·xₚ
OLS meminimalkan Σ(y − ŷ)²
--arti
ŷ :: "y topi", tebakan model
y :: jawaban aslinya
β₀ :: angka awal
β₁ … βₚ :: tarif tiap petunjuk
x₁ … xₚ :: petunjuknya, dari yang pertama sampai yang terakhir
· :: titik di tengah artinya dikali
y − ŷ :: aslinya dikurangi tebakan = **melesetnya**
( )² :: dikuadratkan, supaya minus hilang dan meleset jauh dihukum berat
Σ :: sigma, jumlahkan untuk semua data
--baca
OLS mencari β yang membuat total meleset (setelah dikuadratkan) **sekecil mungkin**.
:::

Makin banyak petunjuk (fitur), modelnya makin bebas meliuk. Kedengarannya bagus. Masalahnya, kalau terlalu bebas, ia malah **menghafal**.

Modul ini menjawab satu hal: **bagaimana caranya supaya model tidak kebablasan?**

### Soal latihan dan soal ujian

- **Data latih** = soal latihan. Model belajar dari sini.
- **Data uji** = soal ujian. Model belum pernah melihatnya.

Ada dua cara gagal:

- **Overfitting** = menghafal. Latihan dapat 100, ujian jeblok.
- **Underfitting** = tidak paham apa-apa. Latihan jelek, ujian juga jelek.

:::analogi
Baju juga begitu. *Overfitting* itu baju yang dijahit ketat mengikuti setiap lipatan badan hari ini. Besok kamu makan banyak, bajunya tidak muat. *Underfitting* itu karung: muat untuk siapa saja, tetapi tidak pas untuk siapa pun.
:::

## Bias, variance, dan kurva kompleksitas
:::gampang
Bayangkan main **panahan**:

- Semua panah menancap di tempat yang sama, tetapi **jauh dari tengah**. Namanya **bias** tinggi. Salahnya selalu ke arah yang sama.
- Panahnya **berantakan ke mana-mana**. Namanya **variance** tinggi. Hasilnya berubah-ubah terus.

Yang kita mau: panahnya kumpul **dan** di tengah.
:::
### Dari mana datangnya salah?

| Sumber salah | Artinya | Tandanya |
|---|---|---|
| **Bias** | Modelnya terlalu polos | Salahnya selalu ke arah yang sama |
| **Variance** | Modelnya terlalu gampang terpengaruh | Datanya diganti sedikit, hasilnya berubah jauh |
| **Noise** | Datanya memang ada gangguannya | Tidak bisa dihilangkan oleh siapa pun |

:::rumus
Total salah = Bias² + Variance + Noise
--arti
Bias :: melesetnya selalu ke arah yang sama, karena terlalu kaku
² :: kuadrat, dikalikan dirinya sendiri. Jadi bias minus pun tetap menambah salah
Variance :: tebakannya gampang berubah-ubah kalau data latihnya diganti
Noise :: gangguan acak yang tidak bisa dihilangkan siapa pun
--baca
Salahnya model datang dari tiga tempat: terlalu kaku, terlalu labil, dan memang nasib.
:::

:::analogi
Orang yang pikirannya **kaku** selalu salah dengan cara yang sama (bias). Orang yang **gampang ikut-ikutan** pendapatnya ganti terus (variance). Yang enak diajak kerja ada di tengah-tengah.
:::

Keduanya seperti **jungkat-jungkit**. Model dibuat lebih rumit: bias turun, variance naik. Model dibuat lebih sederhana: variance turun, bias naik. Ini namanya **trade-off**.

### Kapan harus berhenti?

Kalau modelnya dibuat makin rumit sedikit demi sedikit:

- Salah di **soal latihan** turun terus.
- Salah di **soal ujian** turun dulu, lalu **naik lagi**. Bentuknya seperti huruf U.
- Titik terbaiknya di **dasar huruf U**. Berhenti di situ.

Coba sendiri. Geser **derajat** supaya garisnya makin meliuk. Setelah itu geser **alpha** untuk menjinakkan garis yang terlalu liar.

:::widget polinomial
:::

### Cara tahu modelmu sakit apa

| Penyakitnya | Salah di latihan | Salah di ujian | Obatnya |
|---|---|---|---|
| **Underfit** | Besar | Besar | Tambah petunjuk, pakai model lebih pintar |
| **Good fit** (sehat) | Kecil | Kecil juga | Biarkan, sudah bagus |
| **Overfit** | Sangat kecil | Jauh lebih besar | Kasih rem (regularisasi), tambah data, kurangi petunjuk |

Yang dilihat itu **jaraknya**. Nilai latihan dan nilai ujian beda jauh? Itu tanda menghafal.

:::contoh kompleksitas | Melihat underfit, good fit, dan overfit lewat angka
--kode
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

rng = np.random.default_rng(3)

# Pola sebenarnya berbentuk gelombang sinus, ditambah noise
def buat_data(n):
    x = rng.uniform(0, 1, n).reshape(-1, 1)
    y = np.sin(2 * np.pi * x).ravel() + rng.normal(0, 0.25, n)
    return x, y

X_latih, y_latih = buat_data(20)
X_uji, y_uji = buat_data(200)

# Coba tiga tingkat kompleksitas
for derajat in [1, 4, 7]:
    # PolynomialFeatures menambah kolom x^2, x^3, dan seterusnya
    model = make_pipeline(PolynomialFeatures(derajat), StandardScaler(), LinearRegression())
    model.fit(X_latih, y_latih)
    # Akar dari MSE supaya satuannya sama dengan y
    rmse_latih = mean_squared_error(y_latih, model.predict(X_latih)) ** 0.5
    rmse_uji = mean_squared_error(y_uji, model.predict(X_uji)) ** 0.5
    print(f"derajat {derajat:2}: latih {rmse_latih:.2f} | uji {rmse_uji:.2f}")
--sintaks
def buat_data(n): :: fungsi pembuat data, dipanggil dua kali untuk data latih dan uji
np.sin(2 * np.pi * x) :: sinus untuk semua elemen sekaligus
.ravel() :: meratakan array 2 dimensi menjadi 1 dimensi
return x, y :: mengembalikan dua nilai sekaligus sebagai tuple
make_pipeline( :: menyambung beberapa langkah jadi satu, seperti ban berjalan di pabrik
PolynomialFeatures(derajat) :: membuat kolom tambahan x², x³, dan seterusnya, supaya garisnya bisa melengkung
** 0.5 :: pangkat setengah, sama dengan akar kuadrat
{derajat:2} :: lebar minimal 2 karakter supaya barisnya rata
--simpulan
Derajat 1: latihan jelek, ujian jelek (**underfit**). Derajat 4: dua-duanya bagus (**good fit**). Derajat 7: latihan paling bagus, tetapi ujiannya jeblok (**overfit**).
:::

## Train, validation, test, dan cross-validation
:::gampang
Di sekolah ada tiga macam soal:

- **Latihan di kelas** → *train*. Untuk belajar.
- **Kuis** → *validation*. Untuk mengecek, "cara belajarku sudah benar belum?"
- **Ujian akhir** → *test*. Cuma **sekali**, untuk nilai rapor.

Kalau soal ujian akhir bocor duluan, nilainya tidak ada artinya. Di data juga begitu.
:::
Biasanya datanya dibagi: **60% latihan, 20% kuis, 20% ujian**.

| Bagian | Untuk apa | Dipakai |
|---|---|---|
| **Train** | Model belajar di sini | Berkali-kali |
| **Validation** | Memilih pengaturan dan membandingkan model | Berkali-kali |
| **Test** | Nilai akhir | **Sekali saja** |

:::penting
Jangan memilih pengaturan (alpha) sambil mengintip data uji. Itu namanya **data leakage** atau **soal bocor**. Nilainya kelihatan bagus, padahal bohong.
:::

### Cross-validation: kuisnya bergantian

Kalau datanya sedikit, sayang kan kalau 20% cuma dipakai untuk kuis? Solusinya **bergantian**. Namanya *k-fold*:

1. Potong data latih jadi beberapa bagian, misalnya 5.
2. Bagian 1 jadi kuis, sisanya untuk belajar. Lalu bagian 2 jadi kuis, dan seterusnya.
3. Ada 5 nilai. Ambil **rata-ratanya**.

Tulisan `cv=5` artinya dipotong jadi 5. `RidgeCV` dan `LassoCV` melakukannya otomatis.

:::widget kfold
:::

:::contoh kfold | Membagi data menjadi 5 lipatan
--kode
# Anggap ini nomor baris pada data latih
data = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19]
k = 5

# Berapa banyak data di tiap lipatan
ukuran = len(data) // k

for i in range(k):
    # Batas awal dan akhir lipatan ke-i
    awal = i * ukuran
    akhir = awal + ukuran

    # Lipatan ke-i menjadi validation
    validasi = data[awal:akhir]

    # Sisanya, sebelum dan sesudah lipatan itu, menjadi train
    latih = data[:awal] + data[akhir:]

    print(f"Iterasi {i + 1}: val={validasi} train={latih}")
--sintaks
// k :: pembagian bulat ke bawah
range(k) :: menghasilkan 0, 1, 2, 3, 4
data[awal:akhir] :: *slicing*: ambil dari posisi `awal` sampai **sebelum** `akhir`
data[:awal] + data[akhir:] :: semua sebelum `awal` digabung dengan semua mulai dari `akhir`
--simpulan
Setiap angka jadi kuis (`val`) tepat satu kali. Di scikit-learn, namanya `KFold`. Mau tahu lebih banyak? Ada di modul [Cross-Validation](#/cv/materi/0).
:::

## Kenapa regresi biasa bermasalah, dan ide regularisasi
:::gampang
Regresi biasa itu seperti mobil **tanpa rem**. Demi mengejar nilai latihan, angkanya boleh jadi sebesar apa pun.

**Regularisasi** itu **remnya**. Caranya: setiap angka yang kebesaran **didenda**. Karena takut didenda, model jadi hemat dan tidak neko-neko.
:::
Regresi biasa mulai bermasalah kalau:

- **Petunjuknya kebanyakan** dibanding jumlah data. Model jadi menghafal.
- **Petunjuknya kembar**. Angkanya jadi ngawur.
- **Gangguan ikut dipelajari**. Yang asal-asalan dikira pola.

### Angka yang liar

Contoh nyata dari data Diabetes: `s1` dan `s2` hampir kembar. Regresi biasa memberi angka **−44** untuk s1 dan **+25** untuk s2. Yang satu menarik ke kiri, yang satu ke kanan, akhirnya saling menghapus. Aneh! Dengan rem (Ridge), dua-duanya jadi kecil dan masuk akal.

### Idenya: kasih denda

:::rumus
Nilai yang dikejar = Meleset + α × Denda
--arti
Meleset :: total melesetnya tebakan
α :: dibaca "alpha". Seberapa galak dendanya. Kamu yang menentukan
× :: dikali
Denda :: makin besar angka koefisiennya, makin besar dendanya
--baca
Model mencari hasil yang **paling kecil**: melesetnya kecil, dendanya juga kecil.
:::

Sekarang model harus memikirkan dua hal: tebakannya harus pas, **dan** angkanya jangan besar-besar. Angka cuma boleh besar kalau memang sangat membantu.

### Alpha (α): seberapa galak dendanya

| α = 0 | α sedang | α sangat besar |
|---|---|---|
| Tidak ada denda | Dendanya pas | Dendanya galak sekali |
| Angkanya bebas | Angkanya mengecil | Angkanya hampir nol semua |
| Bisa menghafal (overfit) | **Pas** | Tidak belajar apa-apa (underfit) |

Di buku lain, namanya sering ditulis lambda (λ). Sama saja.

### Dua macam denda

| | Ridge (L2) | Lasso (L1) |
|---|---|---|
| Dendanya dihitung dari | Kuadrat angkanya: α · Σβⱼ² | Besar angkanya: α · Σ dari abs(βⱼ) |
| Akibatnya | Semua angka **mengecil** | Mengecil, dan ada yang jadi **nol** |
| Membuang petunjuk? | Tidak | Ya |
| Nama di Python | `Ridge`, `RidgeCV` | `Lasso`, `LassoCV` |

**Kenapa Lasso bisa sampai nol, Ridge tidak?**

Bayangkan mendorong bola ke garis nol.

- **Ridge**: makin dekat ke nol, dorongannya makin **lemah**. Jadi bolanya mendekat terus, tetapi tidak pernah sampai.
- **Lasso**: dorongannya **sama kuat** terus. Jadi bolanya sampai ke nol dan berhenti di situ.

:::contoh susut | Perbedaan Ridge dan Lasso pada satu koefisien
Coba lihat satu angka yang dikenai dua macam denda. Rumusnya disederhanakan supaya kelihatan bedanya.
--kode
# Koefisien menurut OLS, sebelum diberi penalti
ols = 3.0

def ridge(b, alpha):
    # Dibagi: mengecil terus, tetapi tidak pernah tepat nol
    return b / (1 + alpha)

def lasso(b, alpha):
    # Dikurangi: begitu habis, nilainya berhenti di nol
    sisa = abs(b) - alpha
    if sisa <= 0:
        return 0.0
    # Kembalikan tanda aslinya
    return sisa if b > 0 else -sisa

for alpha in [0, 1, 2, 4]:
    r = ridge(ols, alpha)
    l = lasso(ols, alpha)
    print(f"alpha={alpha}: ridge={r:.2f} lasso={l:.2f}")
--sintaks
def ridge(b, alpha): :: fungsi dengan dua masukan
abs(b) - alpha :: besar koefisien dikurangi penalti
if sisa <= 0: :: penalti sudah melebihi besar koefisien
return sisa if b > 0 else -sisa :: koefisien positif tetap positif, yang negatif tetap negatif
{r:.2f} :: 2 desimal
--simpulan
Waktu alpha 4, Ridge masih 0,60. Lasso sudah pas 0. Petunjuk yang angkanya 0 artinya **tidak dipakai** lagi.
:::

## Wajib standardisasi fitur
:::gampang
Dendanya dihitung dari **besar angka**. Masalahnya, besar angka tergantung **satuannya**.

Tinggi badan 1,7 meter itu sama dengan 170 cm. Orangnya sama, angkanya beda jauh. Tidak adil kalau dendanya jadi beda, kan?

Makanya semua petunjuk disamakan dulu ukurannya. Namanya **standardisasi**.
:::
Contoh: luas dalam m² angkanya 0,015. Diganti ke hektare, angkanya jadi 150. Dendanya langsung melonjak, padahal rumahnya itu-itu saja.

Rumus menyamakannya:

:::rumus
z = (x − rata-rata) / standar deviasi
--arti
z :: hasilnya: berapa langkah dari rata-rata. 0 berarti pas rata-rata
x :: angka aslinya
x − rata-rata :: selisihnya dari rata-rata. Plus = di atas, minus = di bawah
standar deviasi :: ukuran satu "langkah", yaitu biasanya menyebar seberapa jauh
/ :: dibagi
--baca
Nilaimu 90, rata-rata kelas 70, satu langkah = 10. Jadi z = (90 − 70) / 10 = **2 langkah** di atas rata-rata.
:::

Artinya: "seberapa jauh dari rata-rata?" Tiga aturan mainnya:

- **Hitung rata-ratanya dari data latih saja**, lalu pakai angka yang sama untuk data uji. Kalau dihitung dari semua data, soal ujiannya bocor.
- **Angka awal (intercept) tidak ikut didenda**.
- **Pakai Pipeline**, supaya aturan ini dijalankan otomatis dan kamu tidak bisa lupa.

:::contoh pipeline | Pipeline: StandardScaler lalu Ridge
--kode
from sklearn.datasets import load_diabetes
from sklearn.linear_model import Ridge
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

# Dataset bawaan: 442 pasien, 10 fitur. scaled=False = satuan asli
X, y = load_diabetes(return_X_y=True, as_frame=True, scaled=False)

# Pisahkan dulu, sebelum pemrosesan apa pun
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Scaler dan model dirangkai menjadi satu
model = make_pipeline(StandardScaler(), Ridge(alpha=1.0))

# fit: rata-rata dan standar deviasi dihitung dari X_train saja
model.fit(X_train, y_train)

# predict dan score: X_test diskalakan dengan statistik dari data latih
print("R2 latih:", round(model.score(X_train, y_train), 3))
print("R2 uji  :", round(model.score(X_test, y_test), 3))

# Mengambil langkah tertentu dari dalam pipeline
scaler = model.named_steps["standardscaler"]
print("Rata-rata bmi data latih:", round(scaler.mean_[2], 2))
--sintaks
load_diabetes(return_X_y=True, as_frame=True, scaled=False) :: `return_X_y` memberi X dan y terpisah, `as_frame` menjadikannya tabel pandas
make_pipeline(StandardScaler(), Ridge(alpha=1.0)) :: pertama ukurannya disamakan, lalu masuk ke Ridge
Ridge(alpha=1.0) :: `alpha` = seberapa galak dendanya
model.score(X_test, y_test) :: R² pada data uji
model.named_steps["standardscaler"] :: langkah pipeline diberi nama otomatis dari nama kelasnya dalam huruf kecil
scaler.mean_[2] :: rata-rata kolom ke-3 (dihitung mulai dari 0), yaitu bmi
--simpulan
Tanpa pipeline, kamu harus ingat sendiri mana yang boleh dihitung ulang dan mana yang tidak. Dengan pipeline, tidak mungkin lupa.
:::

### Denda = tombol pengatur rumit

Di handson, modelnya sengaja dibuat rumit (polynomial derajat 3), lalu alpha digeser:

- **Alpha kecil**: menghafal. Latihan dan ujian beda jauh.
- **Alpha sedang**: ujiannya paling bagus.
- **Alpha besar**: terlalu takut denda, dua-duanya jelek.

Ini huruf U yang tadi juga, cuma arahnya dibalik. Alpha besar = model makin **sederhana**.

## Ridge regression (L2)
:::gampang
**Ridge** itu rem yang lembut. Semua petunjuk **tetap ikut**, tetapi suaranya dikecilkan.

Kalau ada dua petunjuk kembar, Ridge bilang: "kalian **bagi dua** saja ya, sama rata." Jadi tidak ada yang liar.
:::
:::rumus
min Σ(yᵢ − ŷᵢ)² + α Σβⱼ²
β = (XᵀX + αI)⁻¹ Xᵀy
--arti
min :: cari yang hasilnya **paling kecil**
Σ :: sigma, jumlahkan semuanya
yᵢ :: jawaban asli data nomor i
ŷᵢ :: tebakan untuk data nomor i
( )² :: kuadrat melesetnya
α :: "alpha", seberapa galak dendanya
βⱼ² :: koefisien petunjuk nomor j, dikuadratkan. Ini **dendanya**
X :: tabel semua petunjuk. Satu baris satu data
Xᵀ :: tabel X yang **direbahkan**: baris jadi kolom, kolom jadi baris. Huruf T dari *transpose*
I :: tabel yang isinya 1 di garis miring, sisanya 0. Seperti angka 1 dalam dunia tabel
αI :: tabel tadi dikali alpha, jadi garis miringnya berisi alpha
⁻¹ :: kebalikannya. Untuk angka, 5⁻¹ = 1/5. Untuk tabel, ini pengganti "dibagi"
--baca
Baris 1: kecilkan meleset **ditambah** denda. Baris 2: resep langsung untuk mendapat β-nya, biar komputer yang menghitung.
:::

Baris pertama artinya "melesetnya kecil, dendanya juga kecil". Baris kedua adalah cara menghitungnya langsung. Tidak harus hafal, cukup tahu intinya:

- **+ αI** itu bagian dendanya. Kalau petunjuknya kembar, hitungannya jadi goyang. Tambahan kecil ini membuatnya kokoh, seperti mengganjal meja yang goyang.
- **α = 0** artinya tanpa denda, kembali ke regresi biasa.
- Jawabannya ketemu **sekali hitung**, tidak perlu coba-coba.

:::contoh ridge-rumus | Ridge dengan rumus matriks, lalu dicocokkan dengan scikit-learn
Dua petunjuk sengaja dibuat hampir kembar, supaya kelihatan liarnya.
--kode
import numpy as np
from sklearn.linear_model import Ridge

rng = np.random.default_rng(0)
a = rng.normal(0, 1, 30)

# Kolom kedua nyaris sama dengan kolom pertama
X = np.column_stack([a, a + rng.normal(0, 0.05, 30)])

# Pengaruh sebenarnya: masing-masing 1
y = X[:, 0] + X[:, 1] + rng.normal(0, 0.5, 30)

# Kurangi rata-rata supaya intercept tidak perlu ikut dihitung
X = X - X.mean(axis=0)
y = y - y.mean()

# Matriks identitas: angka 1 di diagonal
I = np.eye(2)

for alpha in [0, 1]:
    # beta = (X'X + alpha I)^-1 X'y
    beta = np.linalg.solve(X.T @ X + alpha * I, X.T @ y)
    print(f"alpha={alpha}: beta={beta.round(2)}")

# Bandingkan dengan scikit-learn
print("sklearn :", Ridge(alpha=1).fit(X, y).coef_.round(2))
--sintaks
np.column_stack([ :: menggabungkan beberapa array menjadi kolom-kolom sebuah tabel
X[:, 0] :: semua baris (`:`) dari kolom pertama (`0`)
X.mean(axis=0) :: rata-rata tiap kolom
np.eye(2) :: tabel 2 × 2 yang isinya angka 1 di garis miring, sisanya 0 (namanya matriks identitas)
X.T :: tabelnya diputar: baris jadi kolom
X.T @ X :: tanda `@` artinya mengalikan dua tabel
np.linalg.solve( :: menyelesaikan soal persamaan secara langsung
--simpulan
Tanpa denda, angkanya melenceng jauh dari yang benar (1 dan 1). Dengan alpha 1, dua petunjuk kembar itu **berbagi** hampir sama rata, mendekati 1.
:::

### Enak dan tidaknya Ridge

| Enaknya | Tidak enaknya |
|---|---|
| Tahan petunjuk kembar | Tidak membuang petunjuk, semua tetap ada |
| Mengurangi kebiasaan menghafal | Susah dijelaskan kalau petunjuknya ratusan |
| Cepat dihitung | Ukuran harus disamakan, alpha harus dipilih |
| Aman untuk percobaan pertama | |

### Cara memilih alpha

1. **Siapkan beberapa pilihan** alpha, misalnya dari 0,001 sampai 1000.
2. **Latih** model dengan tiap alpha.
3. **Beri kuis** (validation), lihat melesetnya.
4. **Pilih** yang melesetnya paling kecil.
5. **Ujian akhir** sekali saja di data uji.

Pilihannya dibuat melompat kali 10: 0,1 → 1 → 10 → 100. Soalnya beda alpha 1 dan 2 hampir tidak terasa, sedangkan 1 dan 10 baru terasa.

:::catatan
**Bonus.** Kalau ada beberapa alpha yang nilainya hampir sama, pilih yang **paling besar**. Modelnya jadi lebih sederhana, nilainya tetap bagus. Namanya aturan 1-SE.
:::

:::contoh ridgecv | RidgeCV memilih alpha otomatis
--kode
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.linear_model import LinearRegression, RidgeCV
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X, y = load_diabetes(return_X_y=True, as_frame=True, scaled=False)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Standardisasi manual: fit di latih, transform saja di uji
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)

# 50 kandidat alpha dari 0.01 sampai 1000, berjarak sama di skala log
kandidat = np.logspace(-2, 3, 50)

# Tiap kandidat diuji dengan 5-fold cross-validation
ridge_cv = RidgeCV(alphas=kandidat, cv=5)
ridge_cv.fit(X_train_s, y_train)
print("alpha terbaik:", round(float(ridge_cv.alpha_), 2))

# Bandingkan koefisien s1 dan s2 dengan OLS
ols = LinearRegression().fit(X_train_s, y_train)
for nama in ["s1", "s2"]:
    i = list(X.columns).index(nama)
    print(f"{nama}: OLS {ols.coef_[i]:.1f} | Ridge {ridge_cv.coef_[i]:.1f}")

print("R2 uji OLS  :", round(ols.score(X_test_s, y_test), 3))
print("R2 uji Ridge:", round(ridge_cv.score(X_test_s, y_test), 3))
--sintaks
scaler.fit_transform(X_train) :: menghitung rata-rata dan sebarannya, lalu langsung menyamakan ukuran
scaler.transform(X_test) :: **cuma** menyamakan ukuran, memakai angka yang tadi. Tidak menghitung ulang
np.logspace(-2, 3, 50) :: 50 pilihan angka dari 0,01 sampai 1000, jaraknya melompat
RidgeCV(alphas=kandidat, cv=5) :: mencoba semua pilihan alpha, kuisnya bergantian 5 kali
ridge_cv.alpha_ :: alpha terpilih, tersedia setelah `fit`
list(X.columns).index(nama) :: mencari posisi kolom berdasarkan namanya
ridge_cv.coef_[i] :: koefisien fitur ke-i
--simpulan
s1 dan s2 berhenti tarik-tarikan. Nilai ujiannya cuma beda sedikit. Jadi di data ini, untungnya Ridge adalah angkanya jadi **masuk akal**.
:::

## Lasso regression (L1)
:::gampang
**Lasso** itu seperti **beres-beres lemari**. Baju yang tidak pernah dipakai, **buang**!

Ia mengecilkan semua angka seperti Ridge, tetapi yang tidak penting dijadikan **nol**. Yang tersisa cuma petunjuk yang benar-benar berguna.
:::
Lasso itu singkatan dari *Least Absolute Shrinkage and Selection Operator*. Ingat dua kata saja: *shrinkage* = mengecilkan, *selection* = memilih.

:::rumus
min Σ(yᵢ − ŷᵢ)² + α Σ|βⱼ|
--arti
min :: cari yang hasilnya paling kecil
Σ :: jumlahkan semuanya
yᵢ − ŷᵢ :: aslinya dikurangi tebakan, untuk data nomor i
² :: dikuadratkan
α :: "alpha", seberapa galak dendanya
βⱼ :: koefisien petunjuk nomor j
|βⱼ| :: buang tanda minusnya. |−3| = 3 dan |3| = 3
--baca
Sama seperti Ridge, cuma dendanya memakai | | , bukan kuadrat. Gara-gara itu, koefisien yang tidak penting bisa jadi **tepat nol**.
:::

Model yang banyak nolnya disebut *sparse* (jarang-jarang). Enaknya, gampang dijelaskan: "dari 100 petunjuk, yang penting cuma 8 ini".

:::catatan
Alpha di Lasso dan alpha di Ridge **tidak bisa dibandingkan**. Cara menghitungnya di scikit-learn berbeda. Alpha 10 di Lasso jauh lebih galak daripada alpha 10 di Ridge.
:::

:::contoh lasso-seleksi | Fitur berguguran saat alpha dinaikkan
--kode
import pandas as pd
from sklearn.datasets import load_diabetes
from sklearn.linear_model import Lasso
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X, y = load_diabetes(return_X_y=True, as_frame=True, scaled=False)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
X_train_s = StandardScaler().fit_transform(X_train)

# Kumpulkan koefisien untuk tiap alpha
hasil = {}
for alpha in [0.01, 1, 5, 15]:
    model = Lasso(alpha=alpha).fit(X_train_s, y_train)
    hasil[f"a={alpha}"] = model.coef_
    # Hitung berapa fitur yang masih dipakai
    dipakai = (model.coef_ != 0).sum()
    print(f"alpha={alpha}: {dipakai} fitur dipakai")

# Baris = fitur, kolom = alpha
tabel = pd.DataFrame(hasil, index=X.columns)
print(tabel.round(1))
--sintaks
hasil = {} :: dictionary kosong untuk menampung koefisien
Lasso(alpha=alpha) :: kiri nama parameter milik Lasso, kanan nama variabel kita
hasil[f"a={alpha}"] = :: menambah pasangan kunci dan nilai baru
(model.coef_ != 0).sum() :: `True` dihitung 1, jadi ini menghitung koefisien yang bukan nol
pd.DataFrame(hasil, index=X.columns) :: `index` memberi nama pada tiap baris
--simpulan
`bmi` dan `s5` bertahan paling lama. Artinya dua itulah yang paling penting. Lasso memilihkannya untuk kita secara otomatis.
:::

### Enak dan tidaknya Lasso

| Enaknya | Tidak enaknya |
|---|---|
| Otomatis membuang petunjuk yang tidak penting | Kalau ada petunjuk kembar, cuma satu yang dipilih, dan pilihannya bisa berubah-ubah |
| Hasilnya ringkas, gampang dijelaskan | Paling banyak memilih sebanyak jumlah data |
| Cocok kalau banyak petunjuk yang tidak berguna | Dihitung bertahap, dan ukuran tetap harus disamakan |

### Ada juga campurannya: ElasticNet

| | Ridge | Lasso | ElasticNet |
|---|---|---|---|
| Dendanya | Kuadrat (L2) | Besar angka (L1) | Campuran dua-duanya |
| Angkanya | Mengecil, tidak nol | Bisa pas nol | Mengecil, sebagian nol |
| Membuang petunjuk? | Tidak | Ya | Ya, lebih stabil |
| Kalau ada petunjuk kembar | Dibagi rata | Dipilih satu | Dipilih sekelompok |

### Jadi pilih yang mana?

| Keadaannya | Pilih |
|---|---|
| Semua petunjuk sepertinya penting, banyak yang kembar | **Ridge** |
| Banyak petunjuk yang tidak berguna, mau yang ringkas | **Lasso** |
| Ada yang kembar, tetapi tetap mau dibuang sebagian | **ElasticNet** |
| Bingung | Coba semua, lihat nilai **kuisnya** (validation) |

## Handson: membandingkan semua model
:::gampang
Sekarang tiga model **diadu** di data yang sama: regresi biasa, Ridge, dan Lasso.

Yang dilihat dua hal: melesetnya berapa, dan angkanya besar-besar atau tidak.
:::
Datanya tentang **diabetes**: 442 pasien dan 10 petunjuk. Yang ditebak: seberapa parah penyakitnya setahun kemudian.

| Fitur | Arti | Fitur | Arti |
|---|---|---|---|
| age | Usia | s2 | ldl |
| sex | Kode 1/2 | s3 | hdl |
| bmi | Indeks massa tubuh | s4 | tch (rasio) |
| bp | Tekanan darah | s5 | ltg (trigliserida) |
| s1 | tc (kolesterol total) | s6 | glu (gula darah) |

Urutannya: lihat data → rapikan → cek menghafal atau tidak → Ridge → Lasso → bandingkan.

:::contoh banding | Model evaluation: OLS, Ridge, Lasso
--kode
import numpy as np
import pandas as pd
from sklearn.datasets import load_diabetes
from sklearn.linear_model import LassoCV, LinearRegression, RidgeCV
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_diabetes(return_X_y=True, as_frame=True, scaled=False)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Semua model dikumpulkan supaya bisa diuji dengan cara yang sama
daftar = {
    "OLS": LinearRegression(),
    "Ridge": RidgeCV(alphas=np.logspace(-2, 3, 50), cv=5),
    "Lasso": LassoCV(cv=5, random_state=0),
}

baris = []
for nama, estimator in daftar.items():
    model = make_pipeline(StandardScaler(), estimator)
    model.fit(X_train, y_train)
    rmse = mean_squared_error(y_test, model.predict(X_test)) ** 0.5
    # [-1] mengambil langkah terakhir pipeline, yaitu modelnya
    koef = model[-1].coef_
    baris.append([nama, rmse, int((koef != 0).sum()), abs(koef).sum()])

tabel = pd.DataFrame(baris, columns=["model", "RMSE uji", "fitur dipakai", "total |koef|"])
print(tabel.round(2).to_string(index=False))
--sintaks
daftar.items() :: memberi pasangan (nama, model) untuk tiap isi dictionary
LassoCV(cv=5, random_state=0) :: menyusun sendiri grid alpha-nya lalu memilih lewat CV
model[-1] :: pipeline bisa diindeks seperti list
baris.append([ :: menambah satu baris hasil
abs(koef).sum() :: semua angka dijumlah tanpa melihat plus atau minusnya. Makin besar, makin "liar" modelnya
.to_string(index=False) :: cetak tabel tanpa nomor baris
--simpulan
Melesetnya hampir sama, karena datanya kecil dan sederhana. Yang beda jauh adalah **total angkanya**: yang pakai denda jauh lebih kecil. Regularisasi baru terasa sekali kalau petunjuknya banyak.
:::

### Tiga hal yang harus diingat

1. Regularisasi = rem supaya model tidak menghafal.
2. Ridge mengecilkan semua. Lasso mengecilkan sekaligus membuang.
3. Pilih alpha pakai **kuis** (validation), jangan pakai **ujian** (test).

:::latihan diagnosis | Diagnosis underfit dan overfit | Mudah
Lengkapi `diagnosis(rmse_latih, rmse_uji, batas)` dengan aturan ini:

- `"underfit"` kalau `rmse_latih` lebih besar dari `batas`
- `"overfit"` kalau `rmse_uji` lebih besar dari 1,5 × `rmse_latih`
- selain itu `"good fit"`

Periksa sesuai urutan di atas.
--mulai
def diagnosis(rmse_latih, rmse_uji, batas):
    return ""

print(diagnosis(60, 62, 50))
print(diagnosis(10, 45, 50))
print(diagnosis(30, 33, 50))
--solusi
def diagnosis(rmse_latih, rmse_uji, batas):
    # Data latih saja sudah buruk: model terlalu sederhana
    if rmse_latih > batas:
        return "underfit"
    # Bagus di latih, jeblok di uji: model menghafal
    if rmse_uji > 1.5 * rmse_latih:
        return "overfit"
    return "good fit"

print(diagnosis(60, 62, 50))
print(diagnosis(10, 45, 50))
print(diagnosis(30, 33, 50))
--cek
cek("(60, 62, 50) adalah underfit", lambda: diagnosis(60, 62, 50) == "underfit")
cek("(10, 45, 50) adalah overfit", lambda: diagnosis(10, 45, 50) == "overfit")
cek("(30, 33, 50) adalah good fit", lambda: diagnosis(30, 33, 50) == "good fit")
cek("(60, 200, 50) tetap underfit, karena diperiksa lebih dulu", lambda: diagnosis(60, 200, 50) == "underfit")
--petunjuk
`return` langsung keluar dari fungsi, jadi cukup dua `if` berurutan tanpa `else`.
:::

:::latihan leakage | Perbaiki data leakage | Sedang
Kode ini salah urutan: `scaler` belajar dari **semua** data sebelum dibagi. Jadi soal ujiannya bocor.

Betulkan supaya `scaler` cuma belajar dari data latih. Nama `scaler`, `X_train_s`, dan `X_test_s` jangan diubah.
--mulai
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(0)
X = rng.normal(50, 10, (100, 2))
y = X[:, 0] * 2 + rng.normal(0, 1, 100)

# SALAH: scaler melihat data uji
scaler = StandardScaler()
X_s = scaler.fit_transform(X)
X_train_s, X_test_s, y_train, y_test = train_test_split(X_s, y, test_size=0.2, random_state=0)
--solusi
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(0)
X = rng.normal(50, 10, (100, 2))
y = X[:, 0] * 2 + rng.normal(0, 1, 100)

# Bagi dulu, baru skalakan
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
scaler = StandardScaler()
# fit hanya di data latih
X_train_s = scaler.fit_transform(X_train)
# data uji cukup transform
X_test_s = scaler.transform(X_test)
--cek
def _latih():
    from sklearn.model_selection import train_test_split as T
    return T(X, y, test_size=0.2, random_state=0)
cek("Scaler dihitung dari 80 baris data latih", lambda: scaler.n_samples_seen_ == 80)
cek("Rata-rata scaler sama dengan rata-rata data latih", lambda: np.allclose(scaler.mean_, _latih()[0].mean(axis=0)))
cek("X_test_s memakai statistik data latih", lambda: np.allclose(X_test_s, scaler.transform(_latih()[1])))
--petunjuk
Urutan yang benar: bagi dulu → `fit_transform` untuk data latih → `transform` untuk data uji.
:::

:::latihan ridge-matriks | Implementasi Ridge dengan NumPy | Sulit
Lengkapi `ridge(X, y, alpha)` memakai rumus β = (XᵀX + αI)⁻¹Xᵀy. X dan y sudah dikurangi rata-ratanya, jadi angka awal (intercept) tidak perlu dihitung.
--mulai
import numpy as np

def ridge(X, y, alpha):
    # jumlah fitur = jumlah kolom X
    p = X.shape[1]
    return np.zeros(p)

rng = np.random.default_rng(1)
X = rng.normal(0, 1, (40, 3))
X = X - X.mean(axis=0)
y = X @ np.array([3.0, 0.0, -2.0]) + rng.normal(0, 0.3, 40)
y = y - y.mean()
print(ridge(X, y, 1.0))
--solusi
import numpy as np

def ridge(X, y, alpha):
    p = X.shape[1]
    # Tambahkan alpha pada diagonal X'X
    A = X.T @ X + alpha * np.eye(p)
    # Selesaikan A * beta = X'y
    return np.linalg.solve(A, X.T @ y)

rng = np.random.default_rng(1)
X = rng.normal(0, 1, (40, 3))
X = X - X.mean(axis=0)
y = X @ np.array([3.0, 0.0, -2.0]) + rng.normal(0, 0.3, 40)
y = y - y.mean()
print(ridge(X, y, 1.0))
--cek
from sklearn.linear_model import Ridge as _R, LinearRegression as _L
cek("Sama dengan scikit-learn untuk alpha=1", lambda: np.allclose(ridge(X, y, 1.0), _R(alpha=1.0).fit(X, y).coef_))
cek("Sama dengan scikit-learn untuk alpha=50", lambda: np.allclose(ridge(X, y, 50.0), _R(alpha=50.0).fit(X, y).coef_))
cek("alpha=0 sama dengan OLS", lambda: np.allclose(ridge(X, y, 0), _L().fit(X, y).coef_))
--petunjuk
Tanda `@` untuk perkalian matriks, `X.T` untuk transpose, `np.eye(p)` untuk matriks identitas.
--petunjuk
`np.linalg.solve(A, b)` mencari β dari persamaan A·β = b.
:::

:::latihan pilih-alpha | Pilih alpha lewat validation set | Sulit
Data sudah dibagi menjadi train, validation, dan test. Lakukan langkah berikut:

1. Untuk setiap `alpha` di `grid`, latih `make_pipeline(StandardScaler(), Ridge(alpha=alpha))` dengan data **train**.
2. Hitung RMSE di data **validation**.
3. Simpan alpha terbaik ke `alpha_terbaik`.
4. Hitung RMSE di data **test** dengan model alpha terbaik itu, simpan ke `rmse_test`.
--mulai
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_diabetes(return_X_y=True, scaled=False)
X_sisa, X_test, y_sisa, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
X_train, X_val, y_train, y_val = train_test_split(X_sisa, y_sisa, test_size=0.25, random_state=0)

grid = [0.01, 0.1, 1, 10, 100, 1000]

alpha_terbaik = None
rmse_test = None
--solusi
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_diabetes(return_X_y=True, scaled=False)
X_sisa, X_test, y_sisa, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
X_train, X_val, y_train, y_val = train_test_split(X_sisa, y_sisa, test_size=0.25, random_state=0)

grid = [0.01, 0.1, 1, 10, 100, 1000]

# Mulai dari angka yang sangat besar supaya kandidat pertama pasti lebih baik
rmse_terkecil = float("inf")
for alpha in grid:
    model = make_pipeline(StandardScaler(), Ridge(alpha=alpha)).fit(X_train, y_train)
    rmse = mean_squared_error(y_val, model.predict(X_val)) ** 0.5
    print(alpha, round(rmse, 3))
    # Simpan kalau lebih baik dari yang sebelumnya
    if rmse < rmse_terkecil:
        rmse_terkecil = rmse
        alpha_terbaik = alpha
        model_terbaik = model

# Data uji dipakai sekali saja, di akhir
rmse_test = mean_squared_error(y_test, model_terbaik.predict(X_test)) ** 0.5
print("terbaik:", alpha_terbaik, "RMSE uji:", rmse_test)
--cek
def _f(a, Xe, ye):
    m = make_pipeline(StandardScaler(), Ridge(alpha=a)).fit(X_train, y_train)
    return mean_squared_error(ye, m.predict(Xe)) ** 0.5
cek("alpha_terbaik dipilih dari RMSE validation", lambda: alpha_terbaik == min(grid, key=lambda a: _f(a, X_val, y_val)))
cek("rmse_test dihitung di data uji", lambda: abs(rmse_test - _f(alpha_terbaik, X_test, y_test)) < 1e-6)
--petunjuk
Simpan `rmse_terkecil = float("inf")` di awal, lalu bandingkan di setiap putaran.
--petunjuk
RMSE = `mean_squared_error(aktual, prediksi) ** 0.5`.
:::

:::kuis
? RMSE latih 5, RMSE uji 60. Diagnosisnya?
- Underfit
+ Overfit
- Good fit
> Gap yang lebar antara latih dan uji adalah sinyal utama overfitting.
? Apa yang terjadi saat alpha dinaikkan menjadi sangat besar?
+ Koefisien mendekati nol dan model underfit
- Koefisien membesar dan model overfit
- Tidak ada perubahan
> Penalti mendominasi, sehingga model memilih koefisien kecil walaupun error-nya naik.
? Kamu punya 200 fitur dan curiga hanya 10 yang relevan. Model yang paling cocok?
- OLS
- Ridge
+ Lasso
> Lasso bisa membuat koefisien tepat nol, jadi sekaligus menyeleksi fitur.
? Kenapa fitur harus distandardisasi sebelum Ridge atau Lasso?
- Supaya komputasinya lebih cepat saja
+ Supaya penalti berlaku adil untuk fitur dengan satuan berbeda
- Supaya target menjadi normal
> Besar koefisien bergantung pada satuan fitur, sedangkan penalti dihitung dari besar koefisien.
? Memilih alpha dengan melihat skor data uji disebut apa?
- Cross-validation
- Regularisasi
+ Data leakage
> Data uji seharusnya dipakai sekali di akhir. Pemilihan alpha memakai validation set atau CV.
:::

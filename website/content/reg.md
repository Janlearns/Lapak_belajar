# Simple & Multiple Regression Models
pendek: Regresi Linear
ringkas: Memprediksi angka dengan garis terbaik, membaca koefisiennya, dan mengecek apakah modelnya bisa dipercaya.

## Supervised learning dan regresi
:::gampang
Kamu punya catatan: rumah kecil harganya murah, rumah besar harganya mahal. Ada rumah baru. Kira-kira berapa harganya? Kamu pasti bisa menebak dari catatan tadi.

Itulah **regresi**: **menebak angka** dari contoh-contoh yang sudah ada jawabannya.
:::
**Supervised learning** artinya belajar **dengan kunci jawaban**. Setiap contoh punya petunjuk (**fitur**) dan jawaban yang benar (**target**). Setelah cukup belajar, komputer bisa menebak jawaban untuk data baru.

Urutannya berputar: lihat contoh → menebak → dicek benar atau salah → diperbaiki → menebak lagi.

### Dua jenisnya

| | Regression | Classification |
|---|---|---|
| Yang ditebak | **Angka** | **Pilihan** (kelas) |
| Bentuk jawabannya | Bisa berapa saja: 2, 2,5, 2,51 | Cuma dari daftar: ya atau tidak |
| Contoh | Harga rumah, jumlah penjualan | Spam atau tidak, penipuan atau tidak |
| Contoh paket di slide | *Berapa hari* paket sampai? → 2 hari | *Apakah* paket tepat waktu? → ya |

Kalau pilihannya cuma dua (ya/tidak), namanya **binary**. Kalau lebih dari dua (mawar/melati/anggrek), namanya **multiclass**.

:::diskusi Mana yang termasuk regresi? (1) Berapa harga rumah ini? (2) Apakah email ini spam? (3) Berapa penjualan bulan depan? (4) Apakah customer akan churn?
Nomor 1 dan 3, karena jawabannya angka. Cara cepat: pertanyaan "**berapa**" itu regresi. Pertanyaan "**apakah**" atau "**yang mana**" itu klasifikasi.
:::

## Predictor, target, dan jenis regresi
:::gampang
Mau menebak berat badan orang. Petunjuknya: tinggi badan.

- Petunjuk namanya **predictor**, ditulis **X**.
- Yang ditebak namanya **target**, ditulis **Y**.

Kalau petunjuknya cuma satu, namanya *simple*. Kalau petunjuknya banyak (tinggi, umur, porsi makan), namanya *multiple*.
:::
- **Predictor (X)** = petunjuk. Nama lainnya *feature* atau fitur. Contoh: luas tanah, jumlah kamar.
- **Target (Y)** = yang mau ditebak. Waktu belajar kita sudah tahu jawabannya. Di data baru, belum. Contoh: harga rumah.

### Simple dan multiple

| | Simple regression | Multiple regression |
|---|---|---|
| Jumlah petunjuk | 1 | 2 atau lebih |
| Contoh | Luas bangunan → harga | Luas tanah + luas bangunan + kamar → harga |
| Enaknya | Gampang digambar dan dijelaskan | Tebakannya lebih lengkap pertimbangannya |

Linear regression itu yang paling sederhana. Masih ada model regresi lain, tetapi tujuannya sama: menebak angka.

## Linear regression dan persamaannya
:::gampang
Titik-titik di kertas itu data rumah. Sekarang ambil **penggaris** dan tarik **satu garis lurus** yang paling pas lewat di tengah titik-titik itu.

Selesai! Itu linear regression. Kalau ada rumah baru, lihat saja garisnya: di luas segini, harganya segitu.
:::
**Linear regression** mencari garis lurus yang paling cocok dengan data. Cepat, sederhana, dan gampang dijelaskan.

Garis lurus punya rumus pendek. Jangan takut, isinya cuma tambah dan kali:

:::rumus
ŷ = β₀ + β₁X
--arti
ŷ :: dibaca "y topi". Topinya berarti ini cuma **tebakan**, misalnya harga rumah hasil tebakan. Kalau y tanpa topi, itu jawaban aslinya
β₀ :: dibaca "beta nol", namanya **intercept**. Angka awal, sebelum ditambah apa-apa
β₁ :: dibaca "beta satu", namanya **koefisien**. Setiap X naik 1, tebakannya berubah segini
X :: petunjuknya, misalnya luas bangunan
β₁X :: dua huruf menempel artinya **dikali**: β₁ × X
--baca
Tebakan = angka awal + (angka per satu petunjuk × petunjuknya).
:::

Seperti ongkos taksi: **buka pintu** Rp8.000 (β₀), lalu **tiap km** Rp5.000 (β₁). Total = 8.000 + 5.000 × jumlah km. Sama persis!

Kalau petunjuknya banyak, tinggal ditambah-tambahkan. Tiap petunjuk punya angkanya sendiri:

:::rumus
ŷ = β₀ + β₁X₁ + β₂X₂ + ... + βₚXₚ
Harga = β₀ + β₁(Luas Tanah) + β₂(Luas Bangunan) + β₃(Kamar Tidur)
--arti
X₁, X₂ :: petunjuk pertama, petunjuk kedua. Angka kecil di bawah itu cuma **nomor urut**, bukan dikali
β₁, β₂ :: tarif untuk tiap petunjuk. β₁ milik X₁, β₂ milik X₂
β₀ :: angka awal
... :: dan seterusnya, polanya sama
Xₚ, βₚ :: petunjuk **terakhir** dan tarifnya. p = jumlah petunjuk
ŷ :: tebakan
--baca
Seperti struk belanja: harga awal, ditambah tarif × jumlah untuk tiap barang, lalu ditotal.
:::

Kalau petunjuknya banyak, β₁ dibaca begini: "kalau luas tanah naik 1 m² **dan yang lain tidak berubah**, harganya naik segini". Bagian "yang lain tidak berubah" sering dilupakan.

### Lima syarat supaya hasilnya bisa dipercaya

| Syarat | Artinya | Cara mengecek |
|---|---|---|
| **Linearity** | Titik-titiknya memang kira-kira membentuk garis lurus | Gambar titiknya |
| **Independence** | Data yang satu tidak mengikuti data yang lain | Pikirkan cara datanya dikumpulkan |
| **Homoscedasticity** | Melesetnya kira-kira sama di mana-mana, tidak makin melebar | Gambar melesetnya, jangan sampai seperti corong |
| **Normality of residuals** | Kebanyakan meleset sedikit, jarang yang meleset parah | Q-Q plot, histogram |
| **No severe multicollinearity** | Petunjuknya tidak saling kembar | VIF |

Sekarang coba geser garisnya sendiri. Kotak merah menunjukkan **seberapa meleset** garismu. Tujuannya: buat kotaknya sekecil mungkin.

:::widget garis
:::

## Cara model mencari garis terbaik (OLS)
:::gampang
Bagaimana tahu garis mana yang paling pas? **Ukur melesetnya.**

Untuk tiap titik, lihat jarak dari titik ke garis. Garis yang total melesetnya **paling kecil** itulah pemenangnya.

Cara ini namanya **OLS**. Singkatannya panjang, artinya cuma "cari yang melesetnya paling sedikit".
:::
Ada empat rumah:

| Luas bangunan (m²) | Harga (miliar) |
|---|---|
| 100 | 2 |
| 200 | 4 |
| 300 | 6 |
| 400 | 8 |

Komputer mencari angka awal dan angka per-m² yang total melesetnya paling kecil. Namanya **Ordinary Least Squares (OLS)**.

**Residual** itu nama keren dari "**meleset berapa**". Rumusnya: jawaban benar dikurangi tebakan.

Misalnya modelnya `Harga = 0,8 + 0,015 × Luas`. Untuk rumah 200 m²:

:::rumus
Prediksi = 0,8 + (0,015 × 200) = 3,8 miliar
Residual = aktual − prediksi = 4 − 3,8 = 0,2
--arti
Prediksi :: tebakan model
0,8 :: angka awal (intercept)
0,015 :: tambahan harga untuk tiap 1 m² (koefisien)
200 :: luas rumah yang mau ditebak
Aktual :: harga yang sebenarnya
Residual :: melesetnya berapa
--baca
Tebakannya 3,8 miliar, aslinya 4 miliar. Jadi melesetnya 0,2 miliar.
:::

Meleset 0,2 miliar. Sebelum dijumlahkan, melesetnya **dikuadratkan** dulu. Kenapa?

1. Ada yang meleset +2, ada yang −2. Kalau langsung dijumlah jadi 0, seolah tidak meleset. Dikuadratkan, dua-duanya jadi 4.
2. Meleset jauh jadi **dihukum lebih berat**. Meleset 10 dihitung 100.

:::koreksi
Angka 0,8 dan 0,015 di slide cuma contoh untuk latihan menghitung. Kalau komputernya benar-benar disuruh mencari, hasilnya 0 dan 0,02, karena empat titiknya pas di satu garis. Buktinya ada di kode di bawah.
:::

:::contoh ols-manual | Menghitung garis terbaik tanpa library
Caranya dua langkah. Pertama, hitung seberapa kompak luas dan harga naik bersama, itu jadi koefisiennya. Kedua, garisnya harus lewat titik rata-rata, dari situ ketemu angka awalnya.
--kode
luas = [100, 200, 300, 400]
harga = [2, 4, 6, 8]
n = len(luas)

# Titik pusat data: garis OLS pasti melewati titik ini
rata_x = sum(luas) / n
rata_y = sum(harga) / n

# atas = seberapa kompak X dan Y bergerak, bawah = seberapa menyebar X
atas = 0
bawah = 0
for x, y in zip(luas, harga):
    # Simpangan X dikali simpangan Y
    atas += (x - rata_x) * (y - rata_y)
    # Simpangan X dikuadratkan
    bawah += (x - rata_x) ** 2

# Koefisien: kenaikan harga per 1 m2
koef = atas / bawah

# Intercept: geser garis supaya melewati titik pusat
intercept = rata_y - koef * rata_x

print("koefisien:", koef)
print("intercept:", intercept)
print("rumah 250 m2:", intercept + koef * 250)
--sintaks
len(luas) :: jumlah elemen di dalam list
sum(luas) / n :: rata-rata: jumlah dibagi banyaknya data
zip(luas, harga) :: memasangkan elemen dua list: (100, 2), lalu (200, 4), dan seterusnya
for x, y in :: tiap pasangan langsung dibongkar ke `x` dan `y`
** 2 :: pangkat dua
atas += :: menambahkan ke nilai yang sudah ada
--simpulan
Koefisien 0,02 artinya: tambah 1 m², harga naik 0,02 miliar atau **Rp20 juta**.
:::

:::contoh ols-sklearn | Hal yang sama dengan scikit-learn
--kode
import numpy as np
from sklearn.linear_model import LinearRegression

# reshape(-1, 1) mengubah deretan angka menjadi tabel satu kolom
X = np.array([100, 200, 300, 400]).reshape(-1, 1)
y = np.array([2.1, 3.8, 6.3, 7.9])

# fit menjalankan OLS di balik layar
model = LinearRegression().fit(X, y)

# Hasil belajar disimpan di atribut yang namanya berakhiran garis bawah
print("intercept:", model.intercept_.round(3))
print("koefisien:", model.coef_.round(4))

# Bandingkan prediksi dengan nilai aktual
prediksi = model.predict(X)
residual = y - prediksi
print("residual :", residual.round(2))
print("jumlah residual:", residual.sum().round(6))
--sintaks
.reshape(-1, 1) :: mengubah deretan angka menjadi tabel satu kolom. `-1` artinya "jumlah barisnya hitung sendiri"
LinearRegression().fit(X, y) :: membuat model dan langsung melatihnya. `fit` mengembalikan model itu sendiri
model.intercept_ :: angka awal (β₀). Nama yang berakhiran `_` baru ada setelah model belajar
model.coef_ :: koefisiennya, satu untuk tiap petunjuk
y - prediksi :: pengurangan per elemen
--simpulan
Kalau semua melesetnya dijumlah, hasilnya selalu nol, karena plus dan minusnya saling menghapus. Jadi jumlah meleset tidak bisa dipakai menilai model. Kita butuh cara lain: MAE dan MSE, ada di bab Evaluasi.
:::

## Membaca model: intercept, koefisien, p-value
:::gampang
Model sudah jadi. Sekarang kita **baca** apa katanya. Ada tiga angka:

- **Intercept**: angka awal.
- **Koefisien**: tiap petunjuk naik 1, jawabannya naik atau turun berapa.
- **P-value**: ini **beneran** atau cuma **kebetulan**? Makin kecil, makin yakin beneran.
:::
Contoh model: `Harga = 0,8 + 0,015 × Luas Bangunan`

- **Intercept 0,8**: kalau luasnya 0, harganya 0,8 miliar. Aneh ya? Memang tidak ada rumah seluas 0 m². Jadi angka ini cuma titik awal garis, jangan terlalu dipikirkan.
- **Koefisien 0,015**: tiap tambah 1 m², harga naik 0,015 miliar atau **Rp15 juta**.

Lihat juga tandanya:

- **Plus (+)**: petunjuknya naik, jawabannya **ikut naik**.
- **Minus (−)**: petunjuknya naik, jawabannya **turun**. Contoh: makin jauh dari kota, makin murah.

### P-value: beneran atau kebetulan?

Kamu melempar koin 3 kali dan semuanya gambar. Koinnya curang? Belum tentu, bisa saja kebetulan. Kalau 20 kali gambar semua? Nah, itu mencurigakan.

**P-value** itu menjawab: "kalau sebenarnya tidak ada hubungan apa-apa, seberapa mungkin hasil seperti ini muncul karena kebetulan?"

| P-value | Kesimpulan |
|---|---|
| Di bawah 0,05 | Kecil kemungkinan kebetulan. Disebut *statistically significant* (signifikan) |
| 0,05 ke atas | Belum cukup bukti, bisa jadi kebetulan |

Misalnya p-value luas bangunan 0,002. Artinya: kalau luas **tidak** ada hubungannya dengan harga, hasil seperti ini cuma muncul 2 kali dari 1.000. Kecil sekali! Jadi kita percaya hubungannya memang ada.

:::penting
- P-value besar **bukan** bukti "tidak ada hubungan". Mungkin datanya saja yang kurang banyak.
- Signifikan **bukan** berarti yang satu **menyebabkan** yang lain. Es krim laku dan orang tenggelam sama-sama naik di musim panas. Bukan es krimnya yang salah, cuacanya yang panas.
- Signifikan **bukan** berarti pengaruhnya besar. Besarnya dilihat dari koefisien.
:::

scikit-learn tidak menampilkan p-value. Kita pakai library lain bernama **statsmodels**.

:::contoh pvalue | Melihat p-value dengan statsmodels
Data ini buatan. Harganya sengaja dibuat mengikuti luas. Nomor rumahnya asal-asalan, tidak ada hubungannya dengan harga. Bisakah model membedakannya?
--kode
import numpy as np
import pandas as pd
import statsmodels.api as sm

# Pembangkit angka acak. 7 adalah seed supaya hasilnya selalu sama
rng = np.random.default_rng(7)

luas = rng.uniform(50, 300, 60)
nomor = rng.integers(1, 100, 60)

# Harga dibentuk dari luas saja, ditambah gangguan acak
harga = 0.8 + 0.015 * luas + rng.normal(0, 0.4, 60)

X = pd.DataFrame({"luas": luas, "nomor_rumah": nomor})

# statsmodels tidak otomatis memakai intercept, jadi tambahkan kolom berisi 1
X = sm.add_constant(X)

# Perhatikan urutannya: y dulu, baru X
hasil = sm.OLS(harga, X).fit()

# Rangkum koefisien dan p-value dalam satu tabel
tabel = pd.DataFrame({"koefisien": hasil.params, "p_value": hasil.pvalues})
print(tabel.round(4))
--sintaks
import statsmodels.api as sm :: library statistik yang memberi laporan lebih lengkap dari scikit-learn
np.random.default_rng(7) :: pembuat angka acak. Angka `7` membuat hasil acaknya selalu sama kalau diulang
rng.uniform(50, 300, 60) :: 60 angka acak antara 50 dan 300
rng.normal(0, 0.4, 60) :: 60 angka acak yang kebanyakan dekat 0. Ini meniru "gangguan" di dunia nyata
sm.add_constant(X) :: menambah kolom berisi angka 1, supaya model bisa menghitung angka awal (intercept)
sm.OLS(harga, X).fit() :: jawabannya dulu, baru petunjuknya. **Kebalikan** dari scikit-learn
hasil.params :: semua koefisien termasuk intercept
hasil.pvalues :: p-value tiap koefisien
--simpulan
P-value `luas` hampir 0, jadi beneran berpengaruh. P-value `nomor_rumah` jauh di atas 0,05, jadi tidak ada bukti ia berpengaruh. Modelnya bisa membedakan! Coba juga `print(hasil.summary())` untuk laporan lengkap.
:::

## Multicollinearity dan VIF
:::gampang
Dua teman mendorong mobil **bersama-sama**. Mobilnya jalan. Siapa yang lebih kuat? Tidak bisa tahu, karena mereka selalu mendorong berbarengan.

Begitu juga petunjuk yang **kembar**. Rumah luas pasti kamarnya banyak. Harganya mahal karena luasnya atau karena kamarnya? Modelnya bingung.

Petunjuk kembar ini namanya **multicollinearity**. Alat untuk mendeteksinya: **VIF**.
:::
**Multicollinearity** artinya beberapa petunjuk isinya hampir sama. Contoh: luas bangunan dan jumlah ruangan.

Akibatnya, koefisiennya jadi **ngawur**. Diganti sedikit datanya, angkanya berubah jauh, kadang plus jadi minus.

**Tebakannya** biasanya masih bagus. Yang rusak adalah **penjelasannya**: kamu tidak bisa percaya "tiap kamar menambah harga segini".

### VIF: alat pendeteksi kembar

Cara kerja **VIF**: tutup satu petunjuk, lalu coba tebak isinya dari petunjuk lain. Kalau gampang ditebak, berarti ia kembar dengan yang lain. Makin gampang, makin besar VIF-nya.

:::rumus
VIFⱼ = 1 / (1 − R²ⱼ)
--arti
VIFⱼ :: angka "seberapa kembar" untuk petunjuk nomor j
ⱼ (j kecil di bawah) :: nomor petunjuk yang sedang diperiksa. Tiap petunjuk diperiksa bergantian
R²ⱼ :: seberapa gampang petunjuk j ditebak dari petunjuk lain. 0 = tidak bisa ditebak, hampir 1 = kembar
1 − R²ⱼ :: bagian yang **unik**, cuma dimiliki petunjuk itu
1 / ( … ) :: satu dibagi bagian uniknya. Makin sedikit uniknya, hasilnya makin besar
--baca
Kalau R² = 0,9, bagian uniknya tinggal 0,1. VIF = 1 / 0,1 = **10**. Hampir kembar!
:::

| VIF | Artinya |
|---|---|
| Sekitar 1 | Aman, tidak kembar |
| 5 – 10 | Curiga, coba cek |
| Di atas 10 | Hampir pasti kembar |

### Kalau VIF-nya tinggi

1. **Cari** petunjuk mana yang kembar. Di slide: luas bangunan (8,2) dan jumlah ruangan (7,5).
2. **Buang salah satu**. Misalnya simpan luas bangunan, buang jumlah ruangan.
3. **Hitung VIF lagi**. Harusnya sudah turun.

Buang **satu per satu**. Begitu satu dibuang, kembarannya jadi normal lagi.

:::contoh vif | Menghitung VIF sebelum dan sesudah menghapus predictor
--kode
import numpy as np
import pandas as pd
from statsmodels.stats.outliers_influence import variance_inflation_factor
from statsmodels.tools import add_constant

rng = np.random.default_rng(1)
luas = rng.uniform(50, 300, 100)

# Jumlah ruangan dibuat mengikuti luas, jadi informasinya mirip
ruangan = luas / 30 + rng.normal(0, 0.9, 100)

# Jarak tidak ada kaitannya dengan luas
jarak = rng.uniform(1, 30, 100)

df = pd.DataFrame({"luas": luas, "ruangan": ruangan, "jarak": jarak})

def hitung_vif(tabel):
    # VIF baru benar kalau ada kolom konstanta
    t = add_constant(tabel)
    hasil = {}
    # Mulai dari 1 karena kolom ke-0 adalah konstanta
    for i in range(1, t.shape[1]):
        hasil[t.columns[i]] = round(float(variance_inflation_factor(t.values, i)), 2)
    return hasil

print("Sebelum:", hitung_vif(df))

# Hapus salah satu predictor yang mirip, lalu cek ulang
print("Sesudah:", hitung_vif(df.drop(columns="ruangan")))
--sintaks
from statsmodels.stats.outliers_influence import variance_inflation_factor :: fungsi VIF siap pakai dari statsmodels
add_constant(tabel) :: menambah kolom berisi 1. Tanpa ini nilai VIF akan menyesatkan
range(1, t.shape[1]) :: angka 1 sampai sebelum jumlah kolom
t.shape[1] :: `shape` berisi (jumlah baris, jumlah kolom), jadi `[1]` adalah jumlah kolom
t.columns[i] :: nama kolom ke-i
t.values :: isi tabel sebagai array NumPy
df.drop(columns="ruangan") :: tabel baru tanpa kolom itu. `df` aslinya tidak berubah
--simpulan
`luas` dan `ruangan` dua-duanya tinggi karena kembar. Setelah satu dibuang, yang tersisa turun mendekati 1.
:::

## Evaluasi dan diagnostik
:::gampang
Modelmu sudah menebak. Sekarang dinilai seperti ulangan.

- **MAE**: rata-rata melesetnya berapa? Paling gampang dipahami.
- **MSE**: sama, tetapi yang meleset jauh dihukum berat.
- **R²**: nilai rapornya. 1 = sempurna. 0 = sama saja dengan asal menebak rata-rata.
:::
### Empat nilai rapor

| Metrik | Rumus | Arti |
|---|---|---|
| **MAE** | rata-rata dari abs(y − ŷ) | Rata-rata melesetnya. "Biasanya meleset 20 juta" |
| **MSE** | rata-rata dari (y − ŷ)² | Meleset dikuadratkan, jadi meleset jauh dihukum berat |
| **R²** | 1 − SSE / SST | Seberapa lebih baik dari asal menebak rata-rata. 1 = sempurna, 0 = sama saja |
| **Adjusted R²** | 1 − [(1 − R²)(n − 1) / (n − p − 1)] | R² yang tidak bisa dibohongi dengan menambah petunjuk |

Arti hurufnya: n = jumlah data, p = jumlah petunjuk, SSE = total meleset (dikuadratkan) dari model, SST = total meleset kalau cuma menebak rata-rata.

Ada juga **RMSE**: MSE yang diakarkan, supaya satuannya kembali ke rupiah, bukan "rupiah kuadrat".

### Kenapa perlu adjusted R²?

Ada yang aneh dengan R²: kalau kamu menambah petunjuk **apa saja**, bahkan angka asal-asalan, R² di data latih tidak pernah turun. Seolah modelnya makin pintar, padahal tidak.

**Adjusted R²** memotong nilai untuk setiap petunjuk tambahan. Jadi nilainya cuma naik kalau petunjuk barunya memang membantu.

:::contoh metrik | Menghitung semua metrik dengan tangan
--kode
# Nilai asli dan hasil prediksi untuk 5 rumah (miliar)
aktual = [2, 4, 6, 8, 10]
prediksi = [2.5, 3.5, 6, 9, 9]
n = len(aktual)
# p = jumlah predictor yang dipakai model
p = 1

rata = sum(aktual) / n
jumlah_abs = 0
sse = 0
sst = 0

for y, yhat in zip(aktual, prediksi):
    # Residual: seberapa jauh tebakan meleset
    error = y - yhat
    # Untuk MAE: buang tanda minusnya
    jumlah_abs += abs(error)
    # Untuk MSE dan R2: kuadratkan
    sse += error ** 2
    # Pembanding: error kalau selalu menebak rata-rata
    sst += (y - rata) ** 2

mae = jumlah_abs / n
mse = sse / n
r2 = 1 - sse / sst
adj_r2 = 1 - (1 - r2) * (n - 1) / (n - p - 1)

print(f"MAE    = {mae}")
print(f"MSE    = {mse}")
print(f"R2     = {r2:.4f}")
print(f"Adj R2 = {adj_r2:.4f}")
--sintaks
abs(error) :: nilai mutlak, membuang tanda minus
error ** 2 :: kuadrat
f"MAE    = {mae}" :: *f-string*: isi kurung kurawal diganti nilai variabelnya
{r2:.4f} :: tampilkan 4 angka di belakang koma
(n - p - 1) :: jumlah data dikurangi jumlah petunjuk, dikurangi 1
--simpulan
Kalau pakai scikit-learn, sudah ada: `mean_absolute_error`, `mean_squared_error`, dan `r2_score`. Urutannya `(jawaban benar, tebakan)`. Adjusted R² harus dihitung sendiri.
:::

### Nilainya bagus belum tentu sehat

| | Evaluation | Diagnostics |
|---|---|---|
| Ibaratnya | Nilai ulangan | Cek kesehatan |
| Pertanyaannya | Seberapa tepat tebakannya? | Cara belajarnya benar tidak? |
| Alatnya | MAE, MSE, R² | Gambar residual, Q-Q plot, VIF |
| Contoh hasil | "Rata-rata meleset 20 juta" | "Melesetnya berpola, ada yang salah" |

R² tinggi belum tentu modelnya benar. Contoh ini R²-nya di atas 0,9, tetapi gambar melesetnya menunjukkan ada masalah.

:::contoh residual-plot | Residual plot mengungkap pola yang terlewat
--kode
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(0)
x = np.linspace(0, 10, 50)

# Hubungan sebenarnya melengkung (ada x kuadrat)
y = 2 + x + 0.3 * x ** 2 + rng.normal(0, 1, 50)

# Tetapi kita paksa memakai garis lurus
X = x.reshape(-1, 1)
model = LinearRegression().fit(X, y)
prediksi = model.predict(X)
print("R2:", round(model.score(X, y), 3))

# Dua grafik bersebelahan
fig, ax = plt.subplots(1, 2, figsize=(9, 3.4))

# Kiri: data dan garis model
ax[0].scatter(x, y, s=16)
ax[0].plot(x, prediksi, color="tab:red")
ax[0].set_title("Data dan garis")

# Kanan: residual. Yang sehat menyebar acak di sekitar nol
ax[1].scatter(prediksi, y - prediksi, s=16)
ax[1].axhline(0, color="tab:red")
ax[1].set_title("Residual plot")
plt.show()
--sintaks
np.linspace(0, 10, 50) :: 50 angka berjarak sama dari 0 sampai 10
model.score(X, y) :: untuk model regresi, `score` menghasilkan R²
plt.subplots(1, 2, figsize=(9, 3.4)) :: membuat 1 baris × 2 kolom grafik. `ax` berisi keduanya
.scatter(x, y, s=16) :: titik-titik. `s` mengatur ukuran titik
.axhline(0, color="tab:red") :: garis mendatar di nilai 0
plt.show() :: menampilkan gambar
--simpulan
Melesetnya membentuk **huruf U**: di ujung-ujung meleset ke atas, di tengah meleset ke bawah. Kalau modelnya benar, harusnya berantakan tanpa bentuk. Ini tandanya datanya melengkung, tetapi dipaksa pakai garis lurus.
:::

## Keterbatasan dan kapan dipakai
:::gampang
Garis lurus itu sederhana. Ada yang tidak bisa ia lakukan, misalnya mengikuti data yang melengkung.

Tetapi sederhana bukan berarti jelek. Seperti sepeda: tidak secepat mobil, tetapi gampang dipakai, murah, dan sering kali sudah cukup.
:::
### Kelemahannya

- Tidak cocok kalau datanya **melengkung**.
- Gampang tertarik **data nyeleneh** (*outlier*). Satu rumah seharga 1 triliun bisa menarik seluruh garis.
- Penjelasannya kacau kalau petunjuknya **kembar**.
- Tebakannya kurang bagus kalau ada **petunjuk penting yang lupa dimasukkan**.
- Kebanyakan petunjuk bisa membuatnya **menghafal** (*overfitting*). Solusinya ada di modul Ridge & Lasso.
- Kalau lima syarat tadi dilanggar, p-value-nya jangan terlalu dipercaya.

### Cocok dipakai kalau

- Yang ditebak berupa **angka** dan datanya kira-kira lurus.
- Kamu harus **menjelaskan alasannya** ke orang lain, misalnya ke bos.
- Kamu butuh **pembanding**. Kalau model rumit tidak bisa mengalahkan garis lurus, pakai garis lurus saja.
- Kamu ingin tahu petunjuk mana yang **menaikkan** dan mana yang **menurunkan**.

Kata slide: *"Simple does not mean useless."* Sederhana bukan berarti tidak berguna.

### Dari awal sampai akhir

:::contoh alur-regresi | Multiple regression dari data sampai evaluasi
--kode
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

# 1. Data rumah buatan dengan 200 baris
rng = np.random.default_rng(42)
n = 200
df = pd.DataFrame({
    "LT": rng.uniform(60, 500, n),
    "LB": rng.uniform(40, 350, n),
    "KT": rng.integers(1, 6, n),
})
df["harga"] = 0.5 + 0.01 * df["LT"] + 0.015 * df["LB"] + 0.1 * df["KT"] + rng.normal(0, 0.5, n)

# 2. Pisahkan fitur dan target
X = df[["LT", "LB", "KT"]]
y = df["harga"]

# 3. Sisihkan 20% untuk ujian. Model tidak boleh melihat bagian ini
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 4. Latih hanya dengan data latih
model = LinearRegression().fit(X_train, y_train)

# 5. Baca koefisiennya
for nama, b in zip(X.columns, model.coef_):
    print(f"{nama}: {b:+.4f}")

# 6. Evaluasi dengan data uji
prediksi = model.predict(X_test)
mae = mean_absolute_error(y_test, prediksi)
r2 = r2_score(y_test, prediksi)
print(f"MAE {mae:.3f} miliar, R2 {r2:.3f}")
--sintaks
df["harga"] = :: membuat kolom baru
train_test_split(X, y, test_size=0.2, random_state=42) :: mengacak lalu membagi data jadi dua: untuk belajar dan untuk ujian. Hasilnya **empat** bagian
test_size=0.2 :: 20% data disimpan untuk ujian
random_state=42 :: supaya acakannya selalu sama kalau diulang
zip(X.columns, model.coef_) :: memasangkan nama kolom dengan koefisiennya
{b:+.4f} :: 4 desimal, dan selalu tampilkan tanda plus atau minus
mean_absolute_error(y_test, prediksi) :: urutannya `(aktual, prediksi)`
--simpulan
Data ini dibuat dengan rahasia: luas tanah 0,01, luas bangunan 0,015, dan kamar 0,1. Coba bandingkan dengan tebakan model. Luas tanah dan bangunannya hampir tepat! Kamar agak meleset, karena jumlah kamarnya cuma itu-itu saja, jadi contohnya kurang beragam.
:::

### Ringkasan

- Regresi = menebak angka dari contoh yang ada jawabannya.
- Koefisien = naik atau turun berapa. P-value = beneran atau kebetulan. Beneran berhubungan belum tentu penyebabnya.
- VIF = pendeteksi petunjuk kembar.
- MAE, MSE, R² = nilai ulangan. Gambar residual = cek kesehatan.

:::latihan residual | Hitung prediksi dan residual | Mudah
Pakai model dari slide: `harga = 0.8 + 0.015 * luas`.

Lengkapi fungsi `prediksi(luas)`, lalu isi list `residual` berisi **aktual − prediksi** untuk setiap rumah.
--mulai
luas = [100, 200, 300, 400]
harga = [2, 4, 6, 8]

def prediksi(x):
    # kembalikan 0.8 + 0.015 * x
    return 0

residual = []
# isi residual dengan perulangan

print(residual)
--solusi
luas = [100, 200, 300, 400]
harga = [2, 4, 6, 8]

def prediksi(x):
    return 0.8 + 0.015 * x

residual = []
for x, y in zip(luas, harga):
    # aktual dikurangi prediksi, jangan terbalik
    residual.append(y - prediksi(x))

print(residual)
--cek
cek("prediksi(200) = 3,8", lambda: abs(prediksi(200) - 3.8) < 1e-9)
cek("Ada 4 residual", lambda: len(residual) == 4)
cek("Residual rumah 200 m2 = 0,2", lambda: abs(residual[1] - 0.2) < 1e-9)
cek("Residual rumah 100 m2 = -0,3 (tanda minus benar)", lambda: abs(residual[0] + 0.3) < 1e-9)
--petunjuk
`zip(luas, harga)` memberi pasangan luas dan harga sekaligus.
--petunjuk
`residual.append(...)` menambahkan satu nilai ke akhir list.
:::

:::latihan metrik-sendiri | Tulis fungsi MAE, MSE, dan R² | Sedang
Lengkapi tiga fungsi tanpa memakai scikit-learn. Masing-masing menerima dua list dengan panjang yang sama.
--mulai
def mae(aktual, prediksi):
    return 0

def mse(aktual, prediksi):
    return 0

def r2(aktual, prediksi):
    return 0

a = [3, 5, 7, 9]
p = [2.5, 5, 8, 9.5]
print(mae(a, p), mse(a, p), r2(a, p))
--solusi
def mae(aktual, prediksi):
    # Rata-rata selisih mutlak
    return sum(abs(y - t) for y, t in zip(aktual, prediksi)) / len(aktual)

def mse(aktual, prediksi):
    # Rata-rata selisih kuadrat
    return sum((y - t) ** 2 for y, t in zip(aktual, prediksi)) / len(aktual)

def r2(aktual, prediksi):
    rata = sum(aktual) / len(aktual)
    # SSE: error model. SST: error kalau selalu menebak rata-rata
    sse = sum((y - t) ** 2 for y, t in zip(aktual, prediksi))
    sst = sum((y - rata) ** 2 for y in aktual)
    return 1 - sse / sst

a = [3, 5, 7, 9]
p = [2.5, 5, 8, 9.5]
print(mae(a, p), mse(a, p), r2(a, p))
--cek
import sklearn.metrics as _m
cek("MAE sama dengan scikit-learn", lambda: abs(mae([3, 5, 7, 9], [2.5, 5, 8, 9.5]) - _m.mean_absolute_error([3, 5, 7, 9], [2.5, 5, 8, 9.5])) < 1e-9)
cek("MSE sama dengan scikit-learn", lambda: abs(mse([3, 5, 7, 9], [2.5, 5, 8, 9.5]) - _m.mean_squared_error([3, 5, 7, 9], [2.5, 5, 8, 9.5])) < 1e-9)
cek("R2 sama dengan scikit-learn", lambda: abs(r2([3, 5, 7, 9], [2.5, 5, 8, 9.5]) - _m.r2_score([3, 5, 7, 9], [2.5, 5, 8, 9.5])) < 1e-9)
cek("R2 = 0 kalau selalu menebak rata-rata", lambda: abs(r2([1, 2, 3], [2, 2, 2])) < 1e-9 and r2([1, 2, 3], [1, 2, 3]) == 1)
--petunjuk
Pola ringkas: `sum(abs(y - t) for y, t in zip(aktual, prediksi)) / len(aktual)`.
--petunjuk
R² = 1 − SSE/SST. SST memakai selisih terhadap rata-rata `aktual`, bukan terhadap prediksi.
:::

:::latihan multiple | Multiple regression dari awal sampai akhir | Sedang
DataFrame `df` sudah tersedia.

1. Bagi data dengan `train_test_split`, `test_size=0.25`, `random_state=0`.
2. Latih `LinearRegression` dengan fitur `LT`, `LB`, dan `jarak`.
3. Simpan R² data uji ke `skor`.
4. Simpan nama fitur yang koefisiennya **negatif** ke `negatif` (string).
--mulai
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(5)
df = pd.DataFrame({"LT": rng.uniform(60, 500, 160), "LB": rng.uniform(40, 350, 160), "jarak": rng.uniform(1, 40, 160)})
df["harga"] = 2 + 0.01 * df["LT"] + 0.015 * df["LB"] - 0.04 * df["jarak"] + rng.normal(0, 0.4, 160)

# tulis kodemu di sini

skor = None
negatif = None
--solusi
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(5)
df = pd.DataFrame({"LT": rng.uniform(60, 500, 160), "LB": rng.uniform(40, 350, 160), "jarak": rng.uniform(1, 40, 160)})
df["harga"] = 2 + 0.01 * df["LT"] + 0.015 * df["LB"] - 0.04 * df["jarak"] + rng.normal(0, 0.4, 160)

# Fitur dan target
X = df[["LT", "LB", "jarak"]]
y = df["harga"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)

# Latih di data latih, nilai di data uji
model = LinearRegression().fit(X_train, y_train)
skor = model.score(X_test, y_test)

# Cari fitur dengan koefisien di bawah nol
for nama, b in zip(X.columns, model.coef_):
    if b < 0:
        negatif = nama
print(skor, negatif)
--cek
def _benar():
    from sklearn.linear_model import LinearRegression as L
    from sklearn.model_selection import train_test_split as T
    a, b, c, d = T(df[["LT", "LB", "jarak"]], df["harga"], test_size=0.25, random_state=0)
    return L().fit(a, c).score(b, d)
cek("skor adalah R2 pada data uji", lambda: abs(float(skor) - _benar()) < 1e-6)
cek("Fitur dengan koefisien negatif benar", lambda: negatif == "jarak")
--petunjuk
Urutan hasil `train_test_split`: `X_train, X_test, y_train, y_test`.
--petunjuk
`model.score(X_test, y_test)` langsung menghasilkan R². Untuk koefisien, pasangkan `X.columns` dengan `model.coef_`.
:::

:::latihan ols-sendiri | Tulis OLS-mu sendiri | Sulit
Lengkapi `ols(x, y)` yang mengembalikan tuple `(intercept, koefisien)` untuk simple regression, **tanpa** library apa pun.
--mulai
def ols(x, y):
    # 1. hitung rata-rata x dan y
    # 2. koefisien = jumlah((x - rx)(y - ry)) / jumlah((x - rx)^2)
    # 3. intercept = ry - koefisien * rx
    return 0, 0

print(ols([1, 2, 3, 4], [3, 5, 7, 9]))
--solusi
def ols(x, y):
    n = len(x)
    rx = sum(x) / n
    ry = sum(y) / n
    atas = 0
    bawah = 0
    for a, b in zip(x, y):
        # Gerak bersama x dan y
        atas += (a - rx) * (b - ry)
        # Sebaran x
        bawah += (a - rx) ** 2
    koef = atas / bawah
    # Garis OLS selalu melewati titik (rx, ry)
    return ry - koef * rx, koef

print(ols([1, 2, 3, 4], [3, 5, 7, 9]))
--cek
cek("Garis y = 1 + 2x ditemukan", lambda: abs(ols([1, 2, 3, 4], [3, 5, 7, 9])[0] - 1) < 1e-9 and abs(ols([1, 2, 3, 4], [3, 5, 7, 9])[1] - 2) < 1e-9)
cek("Data slide: intercept 0, koefisien 0,02", lambda: abs(ols([100, 200, 300, 400], [2, 4, 6, 8])[0]) < 1e-9 and abs(ols([100, 200, 300, 400], [2, 4, 6, 8])[1] - 0.02) < 1e-9)
cek("Data yang tidak pas di garis", lambda: abs(ols([1, 2, 3], [1, 3, 2])[0] - 1) < 1e-9 and abs(ols([1, 2, 3], [1, 3, 2])[1] - 0.5) < 1e-9)
cek("Tidak memakai library", lambda: "import" not in KODE)
--petunjuk
Lihat contoh "Menghitung garis terbaik tanpa library" di bab *Cara model mencari garis terbaik*.
:::

:::kuis
? Model: `Harga = 2 + 0,01 × Luas − 0,05 × Jarak`. Apa arti −0,05?
- Harga turun 5% setiap km
+ Setiap jarak bertambah 1 km, prediksi harga turun 0,05 miliar dengan luas tetap
- Jarak tidak berpengaruh
> Koefisien dibaca dalam satuan target per satuan predictor, dengan predictor lain tetap.
? Sebuah predictor punya p-value 0,30. Kesimpulan yang tepat?
- Predictor itu pasti tidak berhubungan dengan target
+ Belum cukup bukti statistik adanya hubungan
- Predictor itu berpengaruh 30%
> P-value besar berarti buktinya belum cukup, bukan bukti ketiadaan hubungan.
? VIF luas bangunan 12 dan jumlah ruangan 11. Langkah pertama?
- Hapus keduanya sekaligus
+ Hapus salah satu, lalu hitung VIF lagi
- Biarkan, VIF tinggi itu bagus
> VIF saling bergantung. Setelah satu dihapus, yang lain biasanya turun.
? Kamu menambah 5 kolom angka acak dan R² data latih naik. Apa yang terjadi?
+ Wajar. R² data latih tidak pernah turun saat predictor ditambah
- Kolom acak itu ternyata berguna
- Ada kesalahan hitung
> Karena itu ada adjusted R² dan evaluasi pada data uji.
? Residual plot membentuk huruf U. Artinya?
- Model sudah sempurna
+ Ada pola non-linear yang belum tertangkap
- VIF terlalu tinggi
> Residual yang sehat menyebar acak di sekitar nol tanpa pola.
:::

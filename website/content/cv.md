# Cross-Validation dan Teknik Folding
pendek: Cross-Validation
ringkas: Cara menguji model berkali-kali supaya nilainya bukan karena beruntung.

## Kenapa satu kali split tidak cukup
:::gampang
Adik ujian **satu kali** dapat 100. Pintar? Belum tentu! Bisa saja soalnya kebetulan gampang.

Supaya yakin, beri adik ujian **5 kali** dengan soal berbeda, lalu ambil **rata-ratanya**. Nah, itulah **cross-validation**: menguji komputer berkali-kali supaya kita tahu ia benar-benar pintar atau cuma beruntung.
:::
:::catatan
Bab ini tambahan, tidak ada lengkapnya di slide. Slide cuma menyinggung sedikit.
:::

Cara paling gampang menguji model: bagi data **satu kali**. Misalnya 80% untuk belajar, 20% untuk ujian. Namanya **hold-out** (artinya "disisihkan").

Masalahnya, nilainya tergantung data mana yang kebetulan masuk ujian. Kalau dapat yang gampang, nilainya tinggi. Kalau dapat yang susah, nilainya jelek.

:::analogi
Rapormu ditentukan oleh **satu** ujian berisi 5 soal. Soalnya pas dari bab yang kamu kuasai? Dapat 100. Pas dari bab yang kamu lewatkan? Dapat 20. Padahal otakmu sama. Yang beda cuma untung-untungan.
:::

Lihat kode ini. Model dan datanya **sama persis**. Yang diganti cuma cara mengacaknya.

:::contoh holdout | Skor berubah hanya karena pembagiannya berbeda
--kode
from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_wine(return_X_y=True)
semua_skor = []

# Ulangi pembagian 8 kali, masing-masing dengan acakan berbeda
for acak in range(8):
    X_latih, X_uji, y_latih, y_uji = train_test_split(
        X, y, test_size=0.2, random_state=acak)
    # Modelnya selalu sama: kNN dengan 5 tetangga
    model = make_pipeline(StandardScaler(), KNeighborsClassifier(5))
    model.fit(X_latih, y_latih)
    skor = round(model.score(X_uji, y_uji), 3)
    semua_skor.append(skor)
    print(f"random_state={acak}: akurasi {skor}")

# Jarak antara pembagian paling beruntung dan paling sial
print("Terendah :", min(semua_skor))
print("Tertinggi:", max(semua_skor))
--sintaks
test_size=0.2 :: 20% baris disisihkan untuk ujian
random_state=acak :: nomor kocokan. Nomor yang sama selalu memberi hasil kocokan yang sama
make_pipeline(StandardScaler(), KNeighborsClassifier(5)) :: samakan ukuran angkanya dulu, baru masuk ke kNN. Dua langkah digabung jadi satu
model.score(X_uji, y_uji) :: nilai ujiannya: berapa bagian yang ditebak benar
min(semua_skor) :: angka paling kecil di dalam daftar
--simpulan
Kalau cuma menguji sekali, kamu tidak tahu nilainya karena pintar atau karena beruntung. Cross-validation memberi dua hal: **rata-ratanya** dan **seberapa naik turun** nilainya.
:::

### Data dibagi jadi tiga peran
Ini sering tertukar. Ingat saja seperti sekolah:

| Bagian | Seperti apa di sekolah? | Boleh dipakai berapa kali? |
|---|---|---|
| **Training** (latih) | Buku pelajaran, untuk belajar | Sesering apa pun |
| **Validation** (validasi) | Latihan ujian (*try out*), untuk memilih cara belajar terbaik | Berkali-kali, tetapi jangan kebanyakan |
| **Test** (uji) | Ujian akhir | **Satu kali saja**, paling terakhir |

Cross-validation itu bagian **try out**-nya. Data ujian akhir (test) tetap disimpan di laci dan tidak ikut dipakai.

```
Seluruh data
├── Test (20%)      disimpan, dibuka sekali di akhir
└── Training (80%)  dilipat menjadi k fold
      fold 1 | fold 2 | fold 3 | fold 4 | fold 5
```

## K-Fold: cara kerja dan cara memilih k
:::gampang
Bayangkan sebuah **pizza dipotong 5**.

- Hari 1: potongan ke-1 untuk ujian, 4 potongan lain untuk belajar.
- Hari 2: potongan ke-2 untuk ujian, sisanya untuk belajar.
- Begitu terus sampai **semua potongan pernah jadi ujian**.

Terakhir, kelima nilainya dirata-rata. Satu potongan itu namanya **fold**. Jumlah potongannya namanya **k**. Jadi "5-fold" artinya "dipotong 5".
:::
**K-fold** artinya "dilipat jadi k bagian". Datanya dibagi jadi k potongan yang hampir sama besar. Langkahnya:

1. Potong data jadi k bagian.
2. Ambil potongan ke-1 untuk ujian. Sisanya untuk belajar.
3. Buat model **baru**, suruh belajar, lalu uji dan catat nilainya.
4. Ulangi dengan potongan ke-2, ke-3, dan seterusnya sampai semua kebagian.
5. Hitung rata-rata semua nilainya.

:::rumus
CV = (skor₁ + skor₂ + … + skorₖ) / k
--arti
CV :: nilai akhir cross-validation
skor₁, skor₂ :: nilai ujian ke-1, nilai ujian ke-2
… :: dan seterusnya
skorₖ :: nilai ujian yang **terakhir**
k :: jumlah potongannya, sama dengan berapa kali ujian
/ k :: dibagi banyaknya ujian
--baca
Jumlahkan semua nilai ujian, lalu bagi dengan berapa kali ujian. Itu cuma **rata-rata** biasa!
:::

Jadi setiap baris data ikut ujian **tepat satu kali**, dan ikut belajar **k − 1 kali**. Dipotong 5 berarti 1 kali ujian, 4 kali belajar.

:::widget kfold
:::

:::penting
Cross-validation itu **bukan untuk membuat model jadi**, tetapi untuk **menilai resepnya**.

Seperti mencoba resep kue 5 kali. Kue percobaannya habis dimakan, tetapi sekarang kamu tahu resepnya enak. Setelah itu baru buat satu kue sungguhan dengan **semua** bahan, yaitu satu model baru dengan seluruh data training.
:::

Supaya kelihatan prosesnya, kita pakai model paling polos: ia **selalu menebak rata-rata**. Tekan langkah demi langkah dan lihat isi `latih` dan `val` berganti-ganti.

:::contoh kfold-nol | K-fold dari nol dengan model rata-rata
--kode
harga = [10, 12, 11, 20, 22, 21]
k = 3
ukuran = len(harga) // k
skor = []

for i in range(k):
    # Potongan ke-i menjadi validation
    awal = i * ukuran
    akhir = awal + ukuran
    val = harga[awal:akhir]
    # Sisanya, sebelum dan sesudah potongan itu, menjadi training
    latih = harga[:awal] + harga[akhir:]

    # "Melatih" model: cukup menghitung rata-rata training
    tebakan = sum(latih) / len(latih)

    # Error rata-rata di validation (MAE)
    mae = sum(abs(h - tebakan) for h in val) / len(val)
    skor.append(round(mae, 2))
    print(f"Fold {i + 1}: val={val} tebakan={tebakan:.2f} MAE={mae:.2f}")

print("Rata-rata MAE:", round(sum(skor) / k, 2))
--sintaks
len(harga) // k :: `//` adalah pembagian tanpa koma. 6 data dibagi 3 jadi 2 data per potongan
harga[awal:akhir] :: ambil isi dari nomor `awal` sampai **sebelum** `akhir`
harga[:awal] + harga[akhir:] :: semua yang ada sebelum potongan, disambung semua yang ada sesudahnya
sum(abs(h - tebakan) for h in val) :: hitung meleset berapa untuk tiap data (tanpa peduli kurang atau lebih), lalu jumlahkan
skor.append(round(mae, 2)) :: masukkan nilai potongan ini ke daftar, dibulatkan 2 angka di belakang koma
{tebakan:.2f} :: tampilkan dengan dua angka di belakang koma
--simpulan
Lihat, `tebakan` dihitung **ulang dari nol** di setiap putaran. Modelnya tidak pernah mengintip soal ujiannya.
:::

### Dipotong berapa bagusnya?

| Dipotong | Belajar pakai | Berapa kali belajar? | Cocok untuk |
|---|---|---|---|
| 2–3 | 50–67% data | Sedikit, cepat | Data sangat banyak, atau model yang lambat |
| **5** | 80% data | 5 kali | **Paling sering dipakai** |
| **10** | 90% data | 10 kali | Data sedang, mau lebih teliti |
| sebanyak jumlah data (LOO) | semua kecuali 1 | Sebanyak datanya | Data sangat sedikit |

Kenapa tidak dipotong sebanyak-banyaknya saja? Karena ada untung ruginya:

- **Potongan sedikit**: model kurang belajar, jadi nilainya cenderung **lebih jelek** dari kemampuan aslinya.
- **Potongan banyak**: model belajar hampir semuanya, tetapi **lama**. Soal ujian tiap putarannya juga sedikit, jadi nilainya loncat-loncat.

Kalau ragu, mulai dengan **k = 5**.

### Jebakan: datanya masih berurutan
`KFold` **tidak mengacak data** kalau tidak disuruh. Ini bahaya kalau datanya urut per jenis.

Contohnya data bunga Iris: baris 1–50 semuanya setosa, 51–100 versicolor, 101–150 virginica. Seperti kartu yang belum dikocok.

:::contoh kfold-urut | Akibat lupa mengacak data
--kode
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import KFold, cross_val_score

X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=1000)

# Tanpa acak: fold 1 = semua setosa, fold 2 = semua versicolor, dan seterusnya
urut = KFold(n_splits=3)
print("Tanpa shuffle :", cross_val_score(model, X, y, cv=urut))

# Dengan acak: setiap fold berisi campuran ketiga kelas
acak = KFold(n_splits=3, shuffle=True, random_state=0)
print("Dengan shuffle:", cross_val_score(model, X, y, cv=acak).round(2))
--sintaks
KFold(n_splits=3) :: potong jadi 3 bagian sesuai urutan, tanpa dikocok
shuffle=True, random_state=0 :: kocok dulu. Nomor kocokannya dikunci supaya hasilnya sama kalau diulang
cross_val_score(model, X, y, cv=urut) :: kerjakan seluruh proses k-fold, lalu beri satu nilai untuk tiap potongan
cv= :: diisi angka (misalnya `cv=5`) atau alat pemotong seperti `KFold`
--simpulan
Nilainya **nol**! Waktu setosa jadi soal ujian, model cuma belajar dua bunga lain. Ia belum pernah melihat setosa, jadi mustahil bisa menebaknya. Seperti ditanya "ini buah apa?" padahal belum pernah dikenalkan. Modelnya tidak bodoh, cara memotongnya yang salah.
:::

:::diskusi Apakah `shuffle=True` selalu benar?
Tidak. Ada dua keadaan yang tidak boleh asal dikocok:

- **Data waktu** (penjualan per bulan). Kalau dikocok, model jadi mengintip masa depan.
- **Data berkelompok** (beberapa foto dari orang yang sama). Kalau dikocok, orang yang sama muncul di bahan belajar dan di soal ujian.

Dua-duanya dijelaskan di bab "Group K-Fold dan data deret waktu".
:::

## Stratified K-Fold dan Repeated K-Fold
:::gampang
Kamu punya 16 permen biru dan 4 permen merah, mau dibagi ke 4 anak. Kalau asal ambil, bisa saja ada anak yang **tidak dapat merah**.

**Stratified** artinya dibagi **adil per warna**: setiap anak dapat 4 biru dan 1 merah.

**Repeated** artinya **diulang-ulang**: pembagiannya dikocok lagi dan diuji lagi, beberapa kali.
:::
Mengocok saja kadang belum cukup, apalagi kalau datanya **timpang** (satu jenis jauh lebih sedikit). Misalnya cuma 4 dari 20 pasien yang sakit. Bisa saja satu potongan tidak punya pasien sakit sama sekali. Lalu bagaimana menguji model bisa mengenali orang sakit?

**Stratified k-fold** menjaga supaya setiap potongan punya campuran yang sama seperti data aslinya.

:::contoh stratified | Menghitung kelas minoritas di tiap fold
--kode
import numpy as np
from sklearn.model_selection import KFold, StratifiedKFold

# 16 pasien sehat (0) dan 4 pasien sakit (1)
y = np.array([0] * 16 + [1] * 4)
X = np.zeros((20, 1))  # isi fitur tidak penting di sini

pembagi = {
    "KFold": KFold(4, shuffle=True, random_state=1),
    "StratifiedKFold": StratifiedKFold(4, shuffle=True, random_state=1),
}

for nama, cv in pembagi.items():
    jumlah_sakit = []
    # split mengembalikan nomor baris, bukan datanya
    for idx_latih, idx_val in cv.split(X, y):
        jumlah_sakit.append(int(y[idx_val].sum()))
    print(f"{nama:16} pasien sakit per fold: {jumlah_sakit}")
--sintaks
[0] * 16 + [1] * 4 :: daftar berisi 16 angka nol, disambung 4 angka satu
np.zeros((20, 1)) :: tabel 20 baris 1 kolom, isinya nol semua
pembagi.items() :: ambil isi kamus satu per satu, sepasang nama dan isinya
cv.split(X, y) :: memberi nomor baris untuk belajar dan nomor baris untuk ujian, di setiap putaran
y[idx_val].sum() :: ambil label potongan ujian lalu jumlahkan. Karena isinya cuma 0 dan 1, jumlahnya = banyaknya orang sakit
--simpulan
`StratifiedKFold` membagi adil: satu pasien sakit di setiap potongan. `KFold` biasa cuma mengandalkan keberuntungan.
:::

Yang perlu diingat:

- Mau menebak **kelas** (klasifikasi)? Pakai `StratifiedKFold`. Kalau kamu menulis `cv=5`, scikit-learn sudah otomatis memakainya, tetapi **tanpa dikocok**.
- Mau menebak **angka** (regresi)? `cv=5` memakai `KFold` biasa, karena tidak ada kelas yang perlu dibagi adil.
- Anggota kelas paling sedikit harus **minimal sebanyak potongannya**. Kalau cuma ada 3 pasien sakit, tidak mungkin dibagi ke 5 potongan.

### Repeated K-Fold: ulangi lagi, kocok lagi
Hasil k-fold masih sedikit tergantung kocokannya. Jadi, ulangi saja beberapa kali dengan kocokan berbeda, lalu rata-ratakan semuanya. Dipotong 5 dan diulang 10 kali berarti ada 5 × 10 = 50 nilai.

:::contoh repeated | Satu putaran k-fold lawan sepuluh putaran
--kode
from sklearn.datasets import load_wine
from sklearn.model_selection import RepeatedStratifiedKFold, StratifiedKFold, cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_wine(return_X_y=True)
model = make_pipeline(StandardScaler(), KNeighborsClassifier(5))

# K-fold biasa dengan tiga acakan berbeda
for acak in [0, 1, 2]:
    cv = StratifiedKFold(5, shuffle=True, random_state=acak)
    skor = cross_val_score(model, X, y, cv=cv)
    print(f"5-fold, acakan {acak}: {skor.mean():.4f}")

# 5 fold x 10 ulangan = 50 skor
cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=10, random_state=0)
skor = cross_val_score(model, X, y, cv=cv)
print("Jumlah skor:", len(skor))
print(f"Repeated 5x10    : {skor.mean():.4f}")
--sintaks
RepeatedStratifiedKFold(n_splits=5, n_repeats=10, random_state=0) :: potong 5 dengan adil, lalu ulangi 10 kali. Tiap ulangan dikocok lagi
skor.mean() :: rata-rata semua nilai
{skor.mean():.4f} :: empat angka di belakang koma, supaya beda kecil kelihatan
--simpulan
Makin sering diulang, rata-ratanya makin bisa dipercaya. Harganya **waktu**: model belajar 50 kali, bukan 5 kali. Cocok untuk data kecil.
:::

## Leave-One-Out, Leave-P-Out, dan Shuffle Split
:::gampang
Tiga cara lain membuat soal ujian:

- **Leave-One-Out**: sekelas 30 anak, **satu anak** keluar untuk diuji, yang lain jadi bahan belajar. Bergantian sampai semua kebagian.
- **Leave-P-Out**: sama, tetapi yang keluar **beberapa anak** sekaligus, dan semua pasangan dicoba.
- **Shuffle Split**: **undian**. Ambil beberapa nama secara acak, uji, kembalikan, lalu undi lagi.
:::
### Leave-One-Out (LOO): keluarkan satu
Setiap putaran cuma **satu** baris yang jadi soal ujian. Punya 100 baris? Berarti 100 kali putaran.

- **Enaknya**: bahan belajarnya hampir semua data. Hasilnya selalu sama karena tidak ada yang dikocok.
- **Tidak enaknya**: lama kalau datanya banyak. Nilai tiap putaran cuma "benar" atau "salah", karena soalnya cuma satu.

:::contoh loo | Leave-one-out pada 8 siswa
--kode
import numpy as np
from sklearn.model_selection import LeaveOneOut
from sklearn.neighbors import KNeighborsClassifier

# Jam belajar dan hasil ujian (1 = lulus)
jam = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])
lulus = np.array([0, 0, 0, 1, 0, 1, 1, 1])

benar = 0
for latih, val in LeaveOneOut().split(jam):
    # val selalu berisi satu nomor baris
    i = int(val[0])
    model = KNeighborsClassifier(1).fit(jam[latih], lulus[latih])
    tebakan = int(model.predict(jam[val])[0])
    tanda = "benar" if tebakan == lulus[i] else "salah"
    benar += tebakan == lulus[i]
    print(f"Siswa {jam[i][0]} jam: tebak {tebakan}, aktual {lulus[i]} ({tanda})")

print("Akurasi LOO:", benar / len(jam))
--sintaks
LeaveOneOut().split(jam) :: membuat putaran sebanyak jumlah data, tiap putaran mengeluarkan satu baris
val[0] :: isi pertama (dan satu-satunya) dari potongan ujian
KNeighborsClassifier(1).fit(jam[latih], lulus[latih]) :: kNN yang bertanya ke 1 tetangga terdekat, langsung disuruh belajar
"benar" if tebakan == lulus[i] else "salah" :: kalau tebakannya cocok tulis "benar", kalau tidak tulis "salah"
benar += tebakan == lulus[i] :: kalau cocok, tambah 1. Kalau tidak, tambah 0
--simpulan
Satu putaran saja tidak ada artinya. Yang dilihat adalah rata-rata dari **semua** putaran.
:::

### Leave-P-Out (LPO): keluarkan beberapa
Huruf **p** adalah jumlah yang dikeluarkan, dan **semua kemungkinan pasangan** dicoba. Jumlahnya cepat sekali membengkak:

| Jumlah data | Yang dikeluarkan | Berapa kali belajar? |
|---|---|---|
| 10 | 1 | 10 |
| 10 | 2 | 45 |
| 100 | 2 | 4.950 |
| 100 | 3 | 161.700 |

100 data dikeluarkan 3 saja sudah 161.700 kali belajar! Makanya cara ini jarang dipakai.

### Shuffle Split: undian berkali-kali
Kocok, ambil sebagian untuk ujian, nilai, lalu kocok lagi dari awal. Kamu bebas menentukan **berapa kali** dan **seberapa banyak** soalnya. Misalnya 20 kali undian, masing-masing 10% data.

Karena ini undian, ada baris yang terpilih berkali-kali dan ada yang tidak pernah terpilih. Nama lainnya **Monte Carlo CV**, diambil dari nama tempat kasino. Untuk klasifikasi, pakai versi adilnya: `StratifiedShuffleSplit`.

## Group K-Fold dan data deret waktu
:::gampang
**Group K-Fold**: kamu mau menguji anak mengenali **kucing**. Ia belajar dari foto si Mimi, lalu ujiannya foto Mimi juga. Ya pasti benar, ia hafal Mimi! Jadi semua foto Mimi harus di **satu tempat**: belajar semua, atau ujian semua.

**Time series split**: menebak **besok** memakai **kemarin**. Tidak boleh mengintip besok untuk menebak kemarin. Itu curang!
:::
K-fold biasa menganggap setiap baris **tidak ada hubungannya** dengan baris lain. Kenyataannya sering ada.

### Group K-Fold: yang satu keluarga jangan dipisah
Misalnya ada 5 foto rontgen untuk tiap pasien. Kalau foto Budi ada di bahan belajar **dan** di soal ujian, model cukup menghafal "oh, ini Budi". Ia tidak belajar mengenali penyakitnya. Nilainya bagus, tetapi begitu datang pasien baru, ia bingung.

`GroupKFold` menjaga satu kelompok selalu berada di **satu sisi**. Kelompok bisa berupa pasien, pembeli, toko, sekolah, atau alat.

:::contoh group | Model yang menghafal pasien
--kode
import numpy as np
from sklearn.model_selection import GroupKFold, KFold, cross_val_score
from sklearn.neighbors import KNeighborsClassifier

rng = np.random.default_rng(0)

# 40 pasien, masing-masing 5 rekaman
pasien = np.repeat(np.arange(40), 5)
# Ciri khas tiap pasien, misalnya bentuk tubuhnya
ciri = rng.normal(0, 1, (40, 6))
# Diagnosisnya ACAK: tidak ada hubungan dengan ciri
sakit = rng.integers(0, 2, 40)

# Tiap rekaman = ciri pasien ditambah sedikit noise
X = ciri[pasien] + rng.normal(0, 0.1, (200, 6))
y = sakit[pasien]

model = KNeighborsClassifier(3)
biasa = cross_val_score(model, X, y, cv=KFold(5, shuffle=True, random_state=0))
kelompok = cross_val_score(model, X, y, cv=GroupKFold(5), groups=pasien)

print(f"KFold biasa : {biasa.mean():.2f}")
print(f"GroupKFold  : {kelompok.mean():.2f}")
--sintaks
np.repeat(np.arange(40), 5) :: ulangi tiap nomor 5 kali: 0,0,0,0,0,1,1,1,1,1, dan seterusnya
rng.integers(0, 2, 40) :: 40 angka acak, isinya 0 atau 1 (angka 2 tidak ikut)
ciri[pasien] :: salin ciri tiap pasien untuk kelima rekamannya, jadi 40 baris berubah jadi 200
GroupKFold(5) :: yang dipotong 5 adalah kelompoknya, bukan barisnya
groups=pasien :: memberi tahu baris ini milik siapa
--simpulan
Sakit atau tidaknya dibuat **acak**, jadi seharusnya tebakan cuma benar sekitar 50%, seperti melempar koin. Tetapi `KFold` biasa bilang nilainya hampir sempurna, karena model menghafal **orangnya**. `GroupKFold` yang jujur.
:::

Ada juga saudaranya. `StratifiedGroupKFold` untuk data yang berkelompok **dan** timpang. `LeaveOneGroupOut` untuk menguji satu kelompok penuh secara bergantian.

### Time Series Split: jangan mengintip masa depan
**Time series** (deret waktu) artinya data yang punya urutan waktu, seperti penjualan per bulan. Kalau dikocok, model belajar dari Desember untuk menebak Juni. Curang! Waktu bulan Juni, Desember kan belum terjadi.

`TimeSeriesSplit` selalu menaruh ujian **setelah** bahan belajar:

```
Putaran 1:  [latih][val]
Putaran 2:  [latih      ][val]
Putaran 3:  [latih            ][val]
Putaran 4:  [latih                  ][val]
            -------- waktu ------------>
```

Bahan belajarnya makin lama makin panjang. Cara ini disebut *expanding window* (jendela yang melebar).

- Data lama sudah basi? Batasi dengan `max_train_size`. Namanya jadi *sliding window* (jendela yang bergeser).
- Mau ada jarak antara belajar dan ujian? Pakai `gap`.

:::contoh waktu | Mengacak data waktu membuat skor terlalu bagus
--kode
import numpy as np
from sklearn.model_selection import KFold, TimeSeriesSplit, cross_val_score
from sklearn.neighbors import KNeighborsRegressor

rng = np.random.default_rng(0)

# Penjualan 60 bulan yang terus naik, ditambah noise
bulan = np.arange(60).reshape(-1, 1)
penjualan = 100 + 5 * bulan.ravel() + rng.normal(0, 8, 60)

# Lihat dulu bulan mana yang masuk training dan validation
for latih, val in TimeSeriesSplit(n_splits=4).split(bulan):
    print(f"latih bulan {latih[0]}-{latih[-1]}, validasi {val[0]}-{val[-1]}")

model = KNeighborsRegressor(3)
# Tanda minus karena scikit-learn memakai aturan "makin besar makin baik"
acak = -cross_val_score(model, bulan, penjualan, scoring="neg_mean_absolute_error",
                        cv=KFold(4, shuffle=True, random_state=0))
waktu = -cross_val_score(model, bulan, penjualan, scoring="neg_mean_absolute_error",
                         cv=TimeSeriesSplit(n_splits=4))
print(f"MAE KFold acak     : {acak.mean():.1f}")
print(f"MAE TimeSeriesSplit: {waktu.mean():.1f}")
--sintaks
np.arange(60).reshape(-1, 1) :: angka 0 sampai 59, dijadikan tabel satu kolom
TimeSeriesSplit(n_splits=4) :: 4 putaran, ujiannya selalu setelah belajar
latih[-1] :: isi paling terakhir
scoring="neg_mean_absolute_error" :: nilai memakai MAE (rata-rata meleset), tetapi diberi tanda minus
-cross_val_score( :: minus di depan membuatnya jadi angka positif lagi
--simpulan
Waktu dikocok, kNN tinggal menyontek bulan sebelum dan sesudahnya. Waktu benar-benar disuruh menebak masa depan, melesetnya jauh lebih besar. Angka yang besar itulah yang **jujur**.
:::

### Coba bandingkan semuanya
Ada 12 baris data: 8 biru dan 4 oranye, masih berurutan. Tiap baris punya kelompok A, B, C, atau D. Ganti caranya, lalu lihat kotak mana yang jadi ujian.

:::widget skema
:::

| Datamu seperti apa? | Pakai yang ini |
|---|---|
| Menebak angka, barisnya tidak saling berhubungan | `KFold(shuffle=True)` |
| Menebak kelas | `StratifiedKFold(shuffle=True)` |
| Ada beberapa baris dari orang atau benda yang sama | `GroupKFold` |
| Berkelompok dan timpang | `StratifiedGroupKFold` |
| Punya urutan waktu | `TimeSeriesSplit` |
| Datanya sedikit sekali | `LeaveOneOut` atau `RepeatedKFold` |
| Datanya banyak, mau atur sendiri | `ShuffleSplit` |

## Kebocoran data di dalam cross-validation
:::gampang
**Kebocoran data** = **bocoran soal ujian**.

Kalau adik sudah melihat soalnya sebelum ujian, nilainya 100. Tetapi ia sebenarnya tidak bisa. Komputer juga begitu: kalau soal ujian ikut terintip waktu belajar, nilainya bagus tapi **bohong**.
:::
Nama resminya **data leakage** (*leak* = bocor). Paling sering terjadi **tanpa sengaja**, waktu merapikan data.

Aturannya cuma satu: **semua langkah yang "belajar" dari data harus dilakukan ulang di setiap putaran, dan hanya boleh melihat bahan belajar putaran itu.** Langkah apa saja?

- **scaling**: menyamakan ukuran angka (`StandardScaler`, `MinMaxScaler`)
- **mengisi yang kosong** dengan rata-rata (`SimpleImputer`)
- **memilih kolom** terbaik (`SelectKBest`)
- **PCA**: meringkas banyak kolom jadi sedikit
- **SMOTE**: membuat data tambahan untuk kelas yang sedikit
- **target encoding**: mengganti tulisan dengan rata-rata jawabannya

Separah apa akibatnya? Di contoh ini semua angkanya **acak**, jawabannya juga **acak**. Jadi tidak ada yang bisa dipelajari. Nilai jujurnya harus sekitar 0,5.

:::contoh bocor | Skor tinggi dari data yang seluruhnya acak
--kode
import numpy as np
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(0)
# 100 baris, 2000 fitur acak, label acak
X = rng.normal(size=(100, 2000))
y = np.array([0, 1] * 50)

# SALAH: memilih 20 fitur terbaik memakai SELURUH data, termasuk validation
X_pilihan = SelectKBest(k=20).fit_transform(X, y)
salah = cross_val_score(LogisticRegression(), X_pilihan, y, cv=5)
print(f"Seleksi di luar CV: {salah.mean():.2f}")

# BENAR: seleksi menjadi bagian dari model, jadi diulang di setiap fold
model = make_pipeline(SelectKBest(k=20), LogisticRegression())
benar = cross_val_score(model, X, y, cv=5)
print(f"Seleksi di dalam  : {benar.mean():.2f}")
--sintaks
rng.normal(size=(100, 2000)) :: tabel angka acak, 100 baris 2000 kolom
SelectKBest(k=20) :: simpan 20 kolom yang paling nyambung dengan jawabannya
.fit_transform(X, y) :: pilih kolomnya, lalu langsung ambil. **Di sinilah soal ujian ikut terintip**
make_pipeline(SelectKBest(k=20), LogisticRegression()) :: memilih kolom dan modelnya dibungkus jadi satu
cross_val_score(model, X, y, cv=5) :: di setiap putaran, semua isi bungkusan diulang dari nol memakai bahan belajar saja
--simpulan
Dari 2000 kolom acak, pasti ada beberapa yang **kebetulan** cocok dengan jawabannya. Kalau dipilih sambil mengintip semua data, kebetulan itu ikut terbawa ke ujian, jadi kelihatan pintar. Begitu dibungkus pipeline, nilainya jujur lagi.
:::

:::penting
Cara paling aman: masukkan **semua** langkah ke satu `Pipeline`, lalu pipeline itu yang diuji. Pipeline seperti ban berjalan di pabrik: urutannya tetap dan tidak ada yang terlewat.

Khusus SMOTE, pakai `Pipeline` dari library `imblearn`. Punya scikit-learn tidak bisa untuk langkah yang menambah baris.
:::

:::diskusi Apakah scaling di luar CV sama parahnya?
Biasanya tidak. Scaler cuma mengintip rata-rata, bukan jawabannya. Yang parah adalah langkah yang melihat **jawaban**, seperti memilih kolom dan target encoding. Tetapi supaya tidak perlu menebak-nebak, biasakan selalu pakai pipeline.
:::

## Membaca hasil: cross_validate dan prediksi out-of-fold
:::gampang
Setelah ujian 5 kali, kita **baca rapornya**:

- Waktu latihan 100, waktu ujian 60? Berarti cuma **menghafal**.
- Dua-duanya jelek? Berarti **belum paham**.
- Dua-duanya bagus? **Pintar!**
:::
`cross_val_score` cuma memberi satu macam nilai. `cross_validate` memberi **rapor lengkap**: beberapa macam nilai, nilai waktu latihan, dan lama belajarnya.

:::contoh validate | Beberapa metrik dan deteksi overfitting
--kode
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import StratifiedKFold, cross_validate
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
cv = StratifiedKFold(5, shuffle=True, random_state=0)

# None = pohon boleh tumbuh sedalam apa pun
for kedalaman in [1, 4, None]:
    model = DecisionTreeClassifier(max_depth=kedalaman, random_state=0)
    hasil = cross_validate(model, X, y, cv=cv,
                           scoring=["accuracy", "recall"], return_train_score=True)
    # Hasilnya dictionary: satu array berisi 5 angka untuk setiap metrik
    latih = hasil["train_accuracy"].mean()
    val = hasil["test_accuracy"].mean()
    simpangan = hasil["test_accuracy"].std()
    print(f"max_depth={kedalaman}: latih {latih:.3f} | val {val:.3f} +/- {simpangan:.3f}")

print("Isi hasil:", sorted(hasil))
--sintaks
max_depth=kedalaman :: pohonnya boleh bertanya paling banyak berapa kali berturut-turut
scoring=["accuracy", "recall"] :: hitung dua macam nilai sekaligus
return_train_score=True :: nilai waktu latihan ikut dihitung, supaya ketahuan kalau cuma menghafal
hasil["test_accuracy"] :: hati-hati, kata `test_` di sini artinya potongan **validation**, bukan ujian akhir
sorted(hasil) :: daftar nama isinya, diurutkan menurut abjad
--simpulan
Pohon tanpa batas dapat nilai sempurna waktu latihan, tetapi ujiannya tidak ikut naik. Itu tandanya **overfitting**, alias menghafal.
:::

### Cara membaca angkanya

| Yang kelihatan | Artinya | Harus apa? |
|---|---|---|
| Latihan bagus, ujian jauh lebih jelek | Menghafal (**overfit**) | Sederhanakan model atau tambah data |
| Dua-duanya jelek | Belum paham (**underfit**) | Pakai model yang lebih pintar atau petunjuk yang lebih bagus |
| Dua-duanya bagus dan mirip | Mantap | Lanjut ke ujian akhir |
| Nilai antarputaran loncat-loncat | Belum stabil | Tambah data atau ulangi lebih banyak |
| Satu putaran jauh lebih jelek | Ada yang aneh di potongan itu | Buka dan lihat isinya |

Tulis hasilnya sebagai **rata-rata ± simpangan**, misalnya 0,93 ± 0,02. Simpangan artinya "biasanya naik turun segini".

Model A dapat 0,931, model B dapat 0,934, naik turunnya 0,02. Apakah B lebih pintar? **Belum tentu.** Bedanya cuma 0,003, jauh lebih kecil dari naik turunnya. Anggap saja seri.

:::catatan
Angka simpangan ini petunjuk kasar saja. Bahan belajar tiap putaran banyak yang sama, jadi nilainya tidak benar-benar terpisah satu sama lain.
:::

### Prediksi out-of-fold
**Out-of-fold** artinya "ditebak waktu ia sedang di luar kelas". Setiap baris ditebak oleh model yang **belum pernah melihatnya**. `cross_val_predict` mengumpulkan semua tebakan itu, jadi setiap baris punya satu tebakan jujur. Cocok untuk membuat satu confusion matrix.

:::contoh oof | Confusion matrix dari prediksi out-of-fold
--kode
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
model = make_pipeline(StandardScaler(), LogisticRegression())
cv = StratifiedKFold(5, shuffle=True, random_state=0)

# Satu prediksi untuk setiap baris, dari model yang belum melihat baris itu
prediksi = cross_val_predict(model, X, y, cv=cv)
print("Jumlah baris   :", len(y))
print("Jumlah prediksi:", len(prediksi))

# Baris = aktual, kolom = tebakan (0 = ganas, 1 = jinak)
print(confusion_matrix(y, prediksi))
--sintaks
cross_val_predict(model, X, y, cv=cv) :: kumpulkan tebakan dari semua putaran jadi satu daftar sepanjang data
confusion_matrix(y, prediksi) :: tabel benar dan salah. Baris = jawaban asli, kolom = tebakan
--simpulan
Semua baris dapat tebakan, dan tidak ada yang ditebak oleh model yang sudah hafal. Untuk melaporkan nilai akhir, tetap pakai `cross_val_score`.
:::

## Tuning hyperparameter dan nested cross-validation
:::gampang
**Hyperparameter** itu **tombol pengatur** di kompor: api kecil, sedang, atau besar. Kamu sendiri yang memutarnya sebelum memasak. **Tuning** artinya mencoba-coba putaran tombol sampai masakannya paling enak.

**Nested cross-validation** (nested = bersarang, seperti boneka Rusia) punya dua juri: juri **dalam** memilih putaran tombol, juri **luar** menilai hasilnya. Orangnya harus beda, supaya tidak ada yang menilai pilihannya sendiri.
:::
Untuk setiap putaran tombol, jalankan cross-validation dan catat rata-ratanya. Lalu pilih yang paling tinggi. Ada tiga alat bantunya:

| Alat | Yang dilakukan | Cocok untuk |
|---|---|---|
| `validation_curve` | Memutar **satu** tombol, lalu mencatat nilainya | Melihat pengaruh satu tombol |
| `GridSearchCV` | Mencoba **semua** kombinasi | Kombinasinya sedikit |
| `RandomizedSearchCV` | Mencoba beberapa kombinasi **acak** | Tombolnya banyak |

Hitung dulu lamanya sebelum menekan jalankan. Tiga tombol dengan 5 pilihan, dipotong 5, berarti 5 × 5 × 5 × 5 = **625** kali belajar!

:::contoh kurva | Memilih k untuk kNN dengan validation curve
--kode
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import StratifiedKFold, validation_curve
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
model = make_pipeline(StandardScaler(), KNeighborsClassifier())
tetangga = [1, 3, 5, 9, 15, 25, 45, 75, 125]

# Untuk setiap nilai tetangga: 5 skor training dan 5 skor validation
latih, val = validation_curve(
    model, X, y, param_name="kneighborsclassifier__n_neighbors",
    param_range=tetangga, cv=StratifiedKFold(5, shuffle=True, random_state=0))
print("Bentuk hasil:", val.shape)

# axis=1: rata-rata ke samping, jadi satu angka per nilai tetangga
rata = val.mean(axis=1)
for n, skor in zip(tetangga, rata):
    print(f"k={n:3}: {skor:.3f}")
print("Terbaik: k =", tetangga[rata.argmax()])

plt.plot(tetangga, latih.mean(axis=1), marker="o", label="training")
plt.plot(tetangga, rata, marker="o", label="validation")
plt.xlabel("jumlah tetangga (k)")
plt.ylabel("akurasi")
plt.legend()
plt.show()
--sintaks
param_name="kneighborsclassifier__n_neighbors" :: tombol yang diputar. Tulis nama langkahnya, dua garis bawah, lalu nama tombolnya
param_range=tetangga :: daftar angka yang dicoba
val.mean(axis=1) :: rata-rata ke samping, jadi tiap putaran tombol punya satu nilai
rata.argmax() :: **nomor urut** nilai terbesar, bukan nilainya
marker="o" :: beri bulatan di tiap titik
--simpulan
Di kiri (tetangga sedikit), model menghafal: latihan sempurna, ujian tertinggal. Di kanan (tetangga terlalu banyak), model jadi asal ikut suara terbanyak: dua-duanya turun. Yang bagus ada di tengah.
:::

:::catatan
**Aturan satu standard error.** Kalau beberapa pilihan nilainya hampir sama, ambil yang **paling sederhana**. "Hampir sama" artinya bedanya tidak lebih dari satu standard error, yaitu simpangan ÷ √k.
:::

### Kenapa nilai terbaik itu terlalu manis
50 orang melempar koin 10 kali. Pasti ada yang dapat 8 kali gambar. Apakah ia **jago** melempar koin? Tidak, cuma **beruntung**.

`best_score_` dari grid search juga begitu. Angka itu yang **tertinggi** dari banyak percobaan, jadi ada keberuntungan yang ikut terhitung.

**Nested cross-validation** memisahkan dua tugas:

- **Loop dalam** (juri dalam): memilih tombol terbaik.
- **Loop luar** (juri luar): menilai hasilnya dengan data yang tidak dipakai waktu memilih.

:::widget nested
:::

:::contoh nested | best_score_ melawan nested CV
Datanya acak lagi, jadi nilai jujurnya sekitar 0,5. Dicoba pada lima data berbeda supaya bukan kebetulan satu kali.
--kode
import numpy as np
from sklearn.model_selection import GridSearchCV, StratifiedKFold, cross_val_score
from sklearn.svm import SVC

dalam = StratifiedKFold(5, shuffle=True, random_state=0)
luar = StratifiedKFold(5, shuffle=True, random_state=1)

# 5 x 6 = 30 kombinasi dicoba
pilihan = {"C": [0.1, 1, 10, 100, 1000], "gamma": [0.001, 0.01, 0.1, 1, 3, 10]}
grid = GridSearchCV(SVC(), pilihan, cv=dalam)

terbaik, jujur = [], []
for benih in range(5):
    # Dataset baru: fitur acak, label acak
    rng = np.random.default_rng(benih)
    X = rng.normal(size=(60, 3))
    y = np.array([0, 1] * 30)

    # Skor terbaik dari pencarian biasa
    grid.fit(X, y)
    terbaik.append(grid.best_score_)

    # Seluruh GridSearchCV dinilai lagi oleh loop luar
    jujur.append(cross_val_score(grid, X, y, cv=luar).mean())
    print(f"Dataset {benih}: best_score_ {terbaik[-1]:.2f} | nested {jujur[-1]:.2f}")

print(f"Rata-rata: best_score_ {np.mean(terbaik):.2f} | nested {np.mean(jujur):.2f}")
--sintaks
GridSearchCV(SVC(), pilihan, cv=dalam) :: coba semua kombinasi, dinilai oleh juri dalam
terbaik, jujur = [], [] :: buat dua daftar kosong sekaligus
grid.best_score_ :: nilai dari kombinasi paling tinggi
cross_val_score(grid, X, y, cv=luar) :: juri luar menguji seluruh proses memilihnya dari awal, di setiap putaran
terbaik[-1] :: isi terakhir, yaitu yang baru saja dimasukkan
--simpulan
Per data, hasilnya bisa naik turun. Tetapi kalau dirata-rata, `best_score_` **terlalu tinggi**, karena yang diambil selalu yang paling beruntung dari 30 kombinasi. Nested CV mendekati 0,5, nilai yang jujur.
:::

:::diskusi Apakah nested CV selalu diperlukan?
Tidak. Kalau kamu sudah menyimpan data test di laci dan baru dibuka di akhir, itu sudah cukup dan jauh lebih cepat.

Nested CV berguna kalau datanya terlalu sedikit untuk disisihkan. Harganya mahal: 5 × 5 × 30 = 750 kali belajar, ditambah 5 kali latih ulang.
:::

## Alur lengkap dan kesalahan umum
:::gampang
Sekarang semuanya digabung jadi **satu resep**:

1. **Simpan** soal ujian akhir di laci.
2. **Latihan** dan coba-coba pakai sisanya.
3. Pilih yang terbaik, lalu **buka laci satu kali** saja.
:::
Ini urutan kerja yang bisa kamu contek untuk project:

1. Sisihkan data test. Kunci di laci.
2. Pilih cara memotong yang cocok. Berkelompok? Ada waktunya? Timpang?
3. Bungkus semua langkah dan modelnya ke satu `Pipeline`.
4. Bandingkan beberapa model. Sertakan satu model yang asal tebak sebagai pembanding.
5. Putar-putar tombol model terbaik dengan `GridSearchCV`.
6. Latih ulang dengan seluruh data training. `GridSearchCV` melakukannya otomatis.
7. Buka data test **satu kali**, lalu laporkan.

:::contoh alur | Dari split sampai laporan akhir
--kode
from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import (
    GridSearchCV, StratifiedKFold, cross_val_score, train_test_split)
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)

# 1. Sisihkan data test
X_latih, X_test, y_latih, y_test = train_test_split(
    X, y, test_size=0.2, random_state=0, stratify=y)

# 2. Pembagi yang sama untuk semua model supaya perbandingannya adil
cv = StratifiedKFold(5, shuffle=True, random_state=0)

# 3. Semua langkah ada di dalam pipeline
kandidat = {
    "Tebak mayoritas": DummyClassifier(),
    "kNN": make_pipeline(StandardScaler(), KNeighborsClassifier()),
    "Logistic": make_pipeline(StandardScaler(), LogisticRegression()),
}

# 4. Bandingkan dengan cross-validation, hanya di data latih
for nama, model in kandidat.items():
    skor = cross_val_score(model, X_latih, y_latih, cv=cv)
    print(f"{nama:16} {skor.mean():.3f} +/- {skor.std():.3f}")

# 5 dan 6. Tuning, lalu otomatis dilatih ulang dengan seluruh data latih
grid = GridSearchCV(kandidat["Logistic"], {"logisticregression__C": [0.01, 0.1, 1, 10]}, cv=cv)
grid.fit(X_latih, y_latih)
print("Parameter terbaik:", grid.best_params_)

# 7. Data test dibuka satu kali
print("Akurasi test     :", round(grid.score(X_test, y_test), 3))
--sintaks
DummyClassifier() :: model asal tebak, selalu menjawab kelas yang paling banyak
stratify=y :: waktu menyisihkan data test, campuran kelasnya dijaga tetap sama
kandidat["Logistic"] :: ambil isi kamus yang namanya "Logistic"
{"logisticregression__C": [0.01, 0.1, 1, 10]} :: empat putaran tombol C yang dicoba
grid.score(X_test, y_test) :: nilai ujian akhir, memakai model terbaik yang sudah dilatih ulang
--simpulan
Kenapa perlu model asal tebak? Karena 63% terdengar lumayan, padahal angka itu bisa didapat **tanpa belajar apa-apa**, cukup selalu menjawab kelas terbanyak.
:::

### Kesalahan yang paling sering

| Kesalahan | Akibatnya | Yang benar |
|---|---|---|
| Merapikan seluruh data (`fit_transform`) sebelum CV | Soal ujian bocor, nilainya terlalu bagus | Pakai `Pipeline` |
| SMOTE sebelum CV | Tiruan soal ujian ikut dipelajari | `Pipeline` dari `imblearn` |
| `KFold` tanpa dikocok, padahal datanya urut | Nilainya jelek atau aneh | `shuffle=True` atau `StratifiedKFold` |
| Mengocok data waktu | Model mengintip masa depan | `TimeSeriesSplit` |
| Lupa ada kelompok | Model menghafal orangnya | `GroupKFold` |
| Tiap model dipotong dengan cara berbeda | Lombanya tidak adil | Buat satu `cv`, pakai untuk semua |
| Membuka data test berkali-kali | Ujian akhir berubah jadi latihan | Buka sekali saja di akhir |
| Melaporkan `best_score_` sebagai hasil akhir | Terlalu manis | Laporkan nilai test atau nested CV |

:::latihan ringkas | Ringkas skor antarfold | Mudah
Kamu punya daftar nilai. Hitung **rata-ratanya** dan **seberapa naik turun** nilainya (simpangan). Lengkapi `ringkas(skor)` supaya mengembalikan `(rata, simpangan)`.

Cara menghitung simpangan: cari jarak tiap nilai ke rata-rata, kuadratkan, rata-ratakan (dibagi n), lalu akarkan. Bulatkan keduanya 3 angka di belakang koma.
--mulai
def ringkas(skor):
    rata = 0
    simpangan = 0
    # hitung rata-rata, lalu akar dari rata-rata kuadrat selisihnya
    return rata, simpangan

print(ringkas([0.8, 0.9, 0.85, 0.95, 0.75]))
--solusi
def ringkas(skor):
    n = len(skor)
    rata = sum(skor) / n
    # Rata-rata dari kuadrat jarak setiap skor ke rata-ratanya
    varians = sum((s - rata) ** 2 for s in skor) / n
    simpangan = varians ** 0.5
    return round(rata, 3), round(simpangan, 3)

print(ringkas([0.8, 0.9, 0.85, 0.95, 0.75]))
--cek
cek("Rata-rata contoh = 0,85", lambda: abs(ringkas([0.8, 0.9, 0.85, 0.95, 0.75])[0] - 0.85) < 1e-3)
cek("Simpangan contoh = 0,071", lambda: abs(ringkas([0.8, 0.9, 0.85, 0.95, 0.75])[1] - 0.071) < 1e-3)
cek("Skor yang semuanya sama, simpangannya 0", lambda: tuple(ringkas([0.9, 0.9])) == (0.9, 0.0))
--petunjuk
Rata-rata: `sum(skor) / len(skor)`.
--petunjuk
Akar kuadrat bisa ditulis `nilai ** 0.5`.
:::

:::latihan fold-sisa | K-fold untuk data yang tidak habis dibagi | Sedang
10 baris dibagi 3 potongan tidak pas. Jadi ukurannya 4, 3, 3. Aturannya: **potongan paling depan dapat tambahan satu baris** sampai sisanya habis.

Lengkapi `kfold(n, k)`. Hasilnya daftar berisi k pasangan `(latih, val)`. Isinya nomor baris 0 sampai n − 1, berurutan, tanpa dikocok.
--mulai
def kfold(n, k):
    hasil = []
    awal = 0
    for i in range(k):
        # ukuran fold ini: n // k, ditambah 1 kalau i masih di bawah sisa
        ukuran = n // k
        val = list(range(awal, awal + ukuran))
        latih = []
        hasil.append((latih, val))
        awal += ukuran
    return hasil

for latih, val in kfold(10, 3):
    print("latih", latih, "| val", val)
--solusi
def kfold(n, k):
    hasil = []
    awal = 0
    for i in range(k):
        # n % k adalah sisa pembagian. Fold ke-0 sampai sisa-1 dapat satu ekstra
        ukuran = n // k + (1 if i < n % k else 0)
        val = list(range(awal, awal + ukuran))
        # Semua nomor yang tidak ada di val
        latih = [j for j in range(n) if j not in val]
        hasil.append((latih, val))
        awal += ukuran
    return hasil

for latih, val in kfold(10, 3):
    print("latih", latih, "| val", val)
--cek
cek("Ukuran fold 10 baris, k=3 adalah 4, 3, 3", lambda: [len(v) for _, v in kfold(10, 3)] == [4, 3, 3])
cek("Setiap baris menjadi validation tepat sekali", lambda: sorted(sum([list(v) for _, v in kfold(11, 4)], [])) == list(range(11)))
cek("Latih dan val saling melengkapi", lambda: all(sorted(list(a) + list(v)) == list(range(10)) for a, v in kfold(10, 3)))
cek("Sama dengan KFold scikit-learn", lambda: [list(v) for _, v in kfold(13, 5)] == [v.tolist() for _, v in __import__("sklearn.model_selection", fromlist=["KFold"]).KFold(5).split(range(13))])
--petunjuk
`%` memberi **sisa** pembagian. `10 % 3` hasilnya 1, jadi cuma satu potongan yang dapat tambahan.
--petunjuk
Untuk `latih`, kumpulkan setiap `j` di `range(n)` yang **tidak ada** di `val`.
:::

:::latihan stratified-nol | Buat stratified k-fold sendiri | Sulit
Lengkapi `stratified(y, k)`. Hasilnya k potongan, tiap potongan berisi nomor baris.

Caranya seperti **membagi kartu**: untuk **setiap kelas**, bagikan barisnya bergiliran ke potongan 0, 1, 2, …, lalu kembali lagi ke 0.
--mulai
def stratified(y, k):
    fold = [[] for _ in range(k)]
    # untuk setiap kelas, bagikan nomor barisnya bergiliran
    return fold

y = ["sehat"] * 6 + ["sakit"] * 3
for f in stratified(y, 3):
    print(f, [y[i] for i in f])
--solusi
def stratified(y, k):
    fold = [[] for _ in range(k)]
    # sorted(set(y)) = daftar kelas tanpa pengulangan
    for kelas in sorted(set(y)):
        anggota = [i for i in range(len(y)) if y[i] == kelas]
        for urutan, baris in enumerate(anggota):
            # urutan % k berputar: 0, 1, 2, 0, 1, 2, ...
            fold[urutan % k].append(baris)
    return fold

y = ["sehat"] * 6 + ["sakit"] * 3
for f in stratified(y, 3):
    print(f, [y[i] for i in f])
--cek
cek("Ada k fold", lambda: len(stratified([0] * 6 + [1] * 3, 3)) == 3)
cek("Semua baris terbagi tepat sekali", lambda: sorted(sum([list(f) for f in stratified([0] * 7 + [1] * 5, 3)], [])) == list(range(12)))
cek("Tiap fold punya 1 sakit dan 2 sehat", lambda: all(sum(i >= 6 for i in f) == 1 and len(f) == 3 for f in stratified([0] * 6 + [1] * 3, 3)))
cek("Tetap seimbang walau kelasnya berselang-seling", lambda: all(sum([0, 1, 0, 0, 1, 0, 0, 1, 0][i] for i in f) == 1 for f in stratified([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)))
--petunjuk
Kumpulkan dulu nomor baris satu kelas: `[i for i in range(len(y)) if y[i] == kelas]`.
--petunjuk
`enumerate(anggota)` memberi nomor urut 0, 1, 2, … untuk tiap baris. Nomor potongannya adalah `urutan % k`.
:::

:::latihan deret-waktu | Expanding window untuk data waktu | Sedang
Lengkapi `belah_waktu(n, awal, langkah)`:

- Putaran pertama belajar dari baris 0 sampai `awal − 1`.
- Ujiannya `langkah` baris **tepat sesudahnya**.
- Putaran berikutnya, bahan belajarnya bertambah `langkah` baris.
- Berhenti kalau baris untuk ujian sudah tidak cukup.

Contoh: `belah_waktu(10, 4, 2)` menghasilkan 3 putaran dengan validation `[4, 5]`, `[6, 7]`, dan `[8, 9]`.
--mulai
def belah_waktu(n, awal, langkah):
    hasil = []
    batas = awal
    # selama masih ada cukup baris untuk validation, buat satu putaran
    return hasil

for latih, val in belah_waktu(10, 4, 2):
    print("latih", latih, "| val", val)
--solusi
def belah_waktu(n, awal, langkah):
    hasil = []
    batas = awal
    # batas = baris pertama yang belum boleh dilihat model
    while batas + langkah <= n:
        latih = list(range(batas))
        val = list(range(batas, batas + langkah))
        hasil.append((latih, val))
        batas += langkah
    return hasil

for latih, val in belah_waktu(10, 4, 2):
    print("latih", latih, "| val", val)
--cek
cek("Ada 3 putaran", lambda: len(belah_waktu(10, 4, 2)) == 3)
cek("Putaran pertama benar", lambda: tuple(map(list, belah_waktu(10, 4, 2)[0])) == ([0, 1, 2, 3], [4, 5]))
cek("Training selalu sebelum validation", lambda: len(belah_waktu(20, 5, 3)) == 5 and all(max(a) < min(v) for a, v in belah_waktu(20, 5, 3)))
cek("Validation yang tidak utuh dibuang", lambda: [list(v) for _, v in belah_waktu(9, 4, 2)] == [[4, 5], [6, 7]])
--petunjuk
Pakai `while batas + langkah <= n:`.
--petunjuk
Jangan lupa `batas += langkah` di akhir. Kalau lupa, kodenya berputar terus tanpa henti. Kalau itu terjadi, tekan **Hentikan**.
:::

:::latihan tutup-bocor | Temukan dan tutup kebocorannya | Sedang
Temanmu pamer nilai tinggi dari data ini. Padahal datanya acak! Ternyata ia merapikan data dan memilih kolom **sebelum** cross-validation, jadi soal ujiannya bocor.

Tolong betulkan. Susun `model` sebagai pipeline berisi `StandardScaler`, `SelectKBest(k=10)`, lalu `LogisticRegression`. Hitung `skor` dengan `cross_val_score` memakai `X` asli dan `cv=5`.
--mulai
import numpy as np
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(7)
X = rng.normal(size=(120, 1500))
y = np.array([0, 1] * 60)

# Kode teman: preprocessing melihat seluruh data
X_siap = StandardScaler().fit_transform(X)
X_siap = SelectKBest(k=10).fit_transform(X_siap, y)
model = LogisticRegression()
skor = cross_val_score(model, X_siap, y, cv=5)

print("Akurasi:", skor.mean().round(2))
--solusi
import numpy as np
from sklearn.feature_selection import SelectKBest
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(7)
X = rng.normal(size=(120, 1500))
y = np.array([0, 1] * 60)

# Semua langkah di dalam pipeline, jadi diulang di setiap fold
model = make_pipeline(StandardScaler(), SelectKBest(k=10), LogisticRegression())
# Yang diberikan adalah X asli, belum diolah sama sekali
skor = cross_val_score(model, X, y, cv=5)

print("Akurasi:", skor.mean().round(2))
--cek
cek("model berupa pipeline dengan 3 langkah", lambda: len(model.steps) == 3)
cek("SelectKBest ada di dalam pipeline", lambda: any("selectkbest" in n for n, _ in model.steps))
cek("Ada 5 skor", lambda: len(skor) == 5)
cek("Skornya sekarang jujur (di bawah 0,65)", lambda: skor.mean() < 0.65)
--petunjuk
`make_pipeline(langkah1, langkah2, model)` menjalankan semuanya berurutan.
--petunjuk
Berikan `X`, bukan `X_siap`, ke `cross_val_score`.
:::

:::latihan pilih-tetangga | Pilih k terbaik dengan cross-validation | Sedang
kNN mau bertanya ke berapa tetangga? Cari jawabannya dengan cross-validation.

1. Untuk setiap angka di `kandidat`, hitung rata-rata nilai CV di **data latih**. Simpan di kamus `rata`, kuncinya jumlah tetangga.
2. Simpan jumlah tetangga terbaik di `k_terbaik`.
3. Latih model dengan `k_terbaik` memakai seluruh data latih, lalu simpan nilai ujian akhirnya di `skor_test`.

Pakai pipeline `StandardScaler` + `KNeighborsClassifier` dan pemotong `cv` yang sudah disediakan.
--mulai
from sklearn.datasets import load_wine
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_wine(return_X_y=True)
X_latih, X_test, y_latih, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
cv = StratifiedKFold(5, shuffle=True, random_state=0)
kandidat = [1, 5, 15, 35, 75]

rata = {}
k_terbaik = None
skor_test = None

print(rata, k_terbaik, skor_test)
--solusi
from sklearn.datasets import load_wine
from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_wine(return_X_y=True)
X_latih, X_test, y_latih, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
cv = StratifiedKFold(5, shuffle=True, random_state=0)
kandidat = [1, 5, 15, 35, 75]

rata = {}
for k in kandidat:
    model = make_pipeline(StandardScaler(), KNeighborsClassifier(k))
    # Hanya data latih yang dipakai untuk memilih
    rata[k] = cross_val_score(model, X_latih, y_latih, cv=cv).mean()

# key=rata.get: bandingkan berdasarkan nilai, kembalikan kuncinya
k_terbaik = max(rata, key=rata.get)

# Latih ulang dengan seluruh data latih, lalu buka data test sekali
model = make_pipeline(StandardScaler(), KNeighborsClassifier(k_terbaik))
model.fit(X_latih, y_latih)
skor_test = model.score(X_test, y_test)

print(rata, k_terbaik, skor_test)
--cek
cek("rata berisi semua kandidat", lambda: sorted(rata) == [1, 5, 15, 35, 75])
cek("Nilainya rata-rata CV di data latih", lambda: abs(rata[5] - cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier(5)), X_latih, y_latih, cv=cv).mean()) < 1e-9)
cek("k_terbaik punya skor tertinggi", lambda: rata[k_terbaik] == max(rata.values()))
cek("skor_test dari model terbaik", lambda: abs(skor_test - make_pipeline(StandardScaler(), KNeighborsClassifier(k_terbaik)).fit(X_latih, y_latih).score(X_test, y_test)) < 1e-9)
--petunjuk
Isi dictionary di dalam perulangan: `rata[k] = cross_val_score(...).mean()`.
--petunjuk
`max(rata, key=rata.get)` mengembalikan kunci yang nilainya terbesar.
:::

:::kuis
? Dengan 5-fold pada 100 baris, berapa kali satu baris menjadi data training?
- 1 kali
+ 4 kali
- 5 kali
> Tiap baris ikut ujian 1 kali, dan ikut belajar di 4 putaran lainnya.
? Setelah 5-fold selesai, model mana yang benar-benar dipakai?
- Model dari fold dengan skor tertinggi
- Rata-rata dari kelima model
+ Model baru yang dilatih ulang dengan seluruh data training
> CV cuma mencicipi resepnya. Setelah resepnya dipilih, buat satu model baru dengan semua data training.
? Data berisi 10 foto untuk setiap dari 200 pasien. Pembagi mana yang tepat?
- `KFold(shuffle=True)`
- `LeaveOneOut`
+ `GroupKFold` dengan pasien sebagai kelompok
> Foto dari pasien yang sama harus di satu sisi, supaya model tidak bisa menghafal orangnya.
? Kamu memprediksi penjualan bulan depan dari data tiga tahun terakhir. Pembagi mana yang tepat?
- `StratifiedKFold`
+ `TimeSeriesSplit`
- `KFold(shuffle=True)`
> Ujian harus selalu setelah belajar. Tidak boleh mengintip masa depan.
? `StandardScaler().fit_transform(X)` dijalankan sebelum `cross_val_score`. Apa masalahnya?
- Tidak ada masalah
- Scaling tidak boleh dipakai bersama CV
+ Scaler sudah melihat data validation
> Rata-ratanya dihitung dari seluruh data, jadi soal ujian sudah terintip. Masukkan scaler ke pipeline.
? Model A: 0,91 ± 0,03. Model B: 0,92 ± 0,03. Kesimpulan yang paling masuk akal?
+ Anggap seri. Pilih yang lebih sederhana atau lebih cepat
- B pasti lebih baik
- A pasti lebih baik
> Bedanya cuma 0,01, lebih kecil dari naik turunnya (0,03). Bisa saja cuma kebetulan.
? Apa peran loop dalam pada nested cross-validation?
- Menilai hasil akhirnya
+ Memilih hyperparameter
- Membersihkan data
> Juri dalam memilih, juri luar menilai. Karena orangnya beda, penilaiannya lebih jujur.
? Grid search dengan 4 × 3 kombinasi dan 5 fold. Berapa kali model dilatih, belum termasuk latih ulang di akhir?
- 12
- 17
+ 60
> 4 × 3 = 12 kombinasi, masing-masing belajar 5 kali: 12 × 5 = 60.
:::

# Advanced Classification Techniques
pendek: Klasifikasi Lanjutan
ringkas: Random forest, alur data yang benar, cross validation, data timpang, dan memilih metrik.

## Model 4: Random Forest
:::gampang
Di kuis TV ada bantuan **"tanya penonton"**. Satu penonton bisa salah. Tetapi kalau 100 penonton ditanya dan diambil suara terbanyak, biasanya benar.

**Random forest** (hutan acak) itu begitu: bukan satu pohon, tetapi **seratus pohon** yang masing-masing menebak, lalu diambil **suara terbanyak**.
:::
Satu decision tree itu labil. Datanya diganti sedikit, bentuk pohonnya bisa berubah total. Makanya kita tanya banyak pohon sekaligus.

Supaya jawabannya tidak seragam, tiap pohon sengaja dibuat **berbeda**. Caranya dengan dua macam acakan:

1. **Datanya diacak** (*bootstrap sampling*). Seperti mengambil bola dari kantong, **dicatat, lalu dikembalikan**, diulang sampai cukup. Jadi ada bola yang terambil dua kali, ada yang tidak terambil.
2. **Petunjuknya diacak**. Tiap pohon cuma boleh melihat sebagian petunjuk. Biasanya akar dari jumlahnya: ada 4 petunjuk, yang boleh dilihat √4 = 2.

### Contoh di slide

Datanya 6 baris dengan 4 petunjuk. Pohon pertama mendapat baris **1, 1, 3, 4, 5, 5**. Lihat, 1 dan 5 terambil dua kali, sedangkan 2 dan 6 tidak terambil. Petunjuk yang boleh dilihat cuma nomor 1 dan 2. Lalu diulang lagi untuk pohon kedua, ketiga, dan seterusnya.

:::catatan
Di slide, petunjuknya diacak sekali per pohon supaya gampang digambar. Di scikit-learn, petunjuknya diacak ulang **setiap kali pohon mau bertanya**.
:::

### Cara menebaknya

Data baru ditanyakan ke semua pohon. Kalau dari 100 pohon kebanyakan bilang "Ya", jawabannya "Ya".

Kenapa bisa lebih pintar? Karena salahnya **beda-beda**. Pohon A salah di sini, pohon B salah di sana. Kalau digabung, salahnya saling menutupi. Kalau pohonnya kembar semua, ya sama saja dengan satu pohon.

:::contoh bootstrap | Bootstrap sampling dan voting
--kode
import random

# seed membuat hasil acak selalu sama setiap dijalankan
random.seed(4)

id_data = [1, 2, 3, 4, 5, 6]
fitur = ["F1", "F2", "F3", "F4"]

for pohon in range(1, 4):
    # Ambil 6 baris acak, baris yang sama boleh terpilih lagi
    sampel = random.choices(id_data, k=6)
    # Ambil 2 fitur acak tanpa pengulangan
    dipakai = random.sample(fitur, k=2)
    # Baris yang tidak terpilih disebut out-of-bag
    sisa = set(id_data) - set(sampel)
    print(f"Pohon {pohon}: {sorted(sampel)} {dipakai} sisa={sisa}")

# Misalkan tiap pohon sudah memberi jawaban untuk satu data baru
jawaban = ["Ya", "Tidak", "Ya"]

# Voting mayoritas
hasil = max(set(jawaban), key=jawaban.count)
print("Hasil voting:", hasil)
--sintaks
random.seed(4) :: mengunci urutan angka acak
random.choices(id_data, k=6) :: mengambil lalu **dikembalikan**, jadi bisa dapat yang sama dua kali
random.sample(fitur, k=2) :: mengambil dan **tidak dikembalikan**, jadi pasti beda semua
set(id_data) - set(sampel) :: mencari yang ada di kiri tetapi tidak ada di kanan
sorted(sampel) :: list baru yang sudah diurutkan
max(set(jawaban), key=jawaban.count) :: nilai yang paling sering muncul
--simpulan
Baris yang tidak terambil namanya *out-of-bag* (di luar kantong). Karena pohon itu belum pernah melihatnya, baris ini bisa jadi **soal ujian gratis**. Nyalakan dengan `oob_score=True`.
:::

### Tombol pengaturannya

| Parameter | Arti |
|---|---|
| `n_estimators` | Jumlah pohon. Makin banyak makin mantap, tetapi makin lama |
| `criterion` | Cara mengukur campur aduk: `"gini"` atau `"entropy"` |
| `max_depth` | Batas berapa kali bertanya, supaya tidak menghafal |
| `class_weight` | Untuk data yang jumlah kelasnya jomplang |
| `ccp_alpha` | Memotong cabang yang tidak berguna |

:::diskusi Decision tree bisa dibaca dari gambar pohonnya. Bagaimana menyajikan interpretasi random forest?
Tidak mungkin membaca 100 pohon satu per satu. Jadi yang dilihat adalah **feature importance**: petunjuk mana yang paling sering membantu merapikan kotak, dirata-rata dari semua pohon. Anggap saja "**daftar pemain terbaik**". Ada cara yang lebih teliti, namanya permutation importance dan SHAP.
:::

:::contoh forest | Satu pohon melawan seratus pohon
--kode
import pandas as pd
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True, as_frame=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y)

# Satu pohon tanpa batas
pohon = DecisionTreeClassifier(random_state=0).fit(X_train, y_train)

# Seratus pohon dengan bootstrap dan fitur acak
hutan = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)

print("Pohon uji:", round(pohon.score(X_test, y_test), 3))
print("Hutan uji:", round(hutan.score(X_test, y_test), 3))

# Fitur mana yang paling berperan?
penting = pd.Series(hutan.feature_importances_, index=X.columns)
print(penting.sort_values(ascending=False).head(3).round(3))
--sintaks
RandomForestClassifier(n_estimators=100, random_state=0) :: `n_estimators` adalah jumlah pohon
hutan.feature_importances_ :: nilai jasa tiap petunjuk. Kalau dijumlah semua hasilnya 1
pd.Series( :: satu kolom data dengan label di tiap barisnya
.sort_values(ascending=False) :: urutkan dari besar ke kecil
.head(3) :: tiga teratas
:::

## Alur pemrosesan data dan CRISP-DM
:::gampang
Mengerjakan project data itu seperti **memasak untuk tamu**:

1. Tanya tamunya mau makan apa.
2. Cek isi kulkas.
3. Cuci dan potong bahannya. **Ini yang paling lama.**
4. Masak.
5. Cicipi.
6. Hidangkan.

Kalau rasanya kurang pas, balik lagi ke langkah sebelumnya. Urutan ini punya nama: **CRISP-DM**.
:::
**CRISP-DM** itu cuma nama resmi untuk urutan kerja tersebut. Bentuknya lingkaran, karena kita sering harus balik ke langkah sebelumnya.

| Langkah | Artinya |
|---|---|
| 1. Business understanding | Masalahnya apa? Mau apa? |
| 2. Data understanding | Datanya ada apa saja? Bagus tidak? |
| 3. Data preparation | Datanya dirapikan |
| 4. Modeling | Pilih dan latih model |
| 5. Evaluation | Sudah menjawab masalahnya belum? |
| 6. Deployment | Dipakai sungguhan |

### Urutan merapikan data

Kata slide, 80% waktu habis di sini. Urutannya jangan tertukar:

1. **Buang baris kembar** dulu. Kalau tidak, kembarannya bisa ada di soal latihan sekaligus di soal ujian.
2. **Pisahkan** data latih dan data uji.
3. **Rapikan data latih**. Misalnya hitung nilai tengahnya, lalu **catat** angkanya.
4. **Samakan ukuran data latih**. Misalnya cari angka terkecil dan terbesar, lalu **catat** juga.
5. **Pakai catatan itu** untuk data uji. **Jangan dihitung ulang!**

Akibatnya, angka di data uji bisa lebih dari 1 atau kurang dari 0. Tidak apa-apa, memang harusnya begitu.

:::contoh minmax | Min-max scaler tanpa kebocoran
--kode
latih = [20, 30, None, 50]
testing = [None, 60]

# Praproses: hitung median HANYA dari data latih yang tidak kosong
isi = sorted(v for v in latih if v is not None)
median = isi[len(isi) // 2]

# Isi yang kosong di kedua bagian dengan median data latih
latih = [median if v is None else v for v in latih]
testing = [median if v is None else v for v in testing]

# Transformasi: simpan minimum dan maksimum data latih
kecil = min(latih)
besar = max(latih)

def skala(daftar):
    # Rumus min-max memakai nilai yang sudah disimpan
    return [round((v - kecil) / (besar - kecil), 2) for v in daftar]

print("latih  :", skala(latih))
print("testing:", skala(testing))
--sintaks
if v is not None :: cara yang benar memeriksa nilai kosong di Python
len(isi) // 2 :: posisi tengah (pembagian bulat)
[median if v is None else v for v in latih] :: membuat daftar baru. Yang kosong diganti nilai tengah, yang lain dibiarkan
min(latih) :: nilai terkecil
(v - kecil) / (besar - kecil) :: rumus min-max: yang terkecil jadi 0, yang terbesar jadi 1
--simpulan
Angka 60 di data uji jadi 1,33, lebih dari 1. Jangan "dibetulkan"! Kalau dihitung ulang, berarti kamu mengintip soal ujian.
:::

## Cross validation
:::gampang
Kamu latihan soal setiap hari, lalu langsung ujian nasional. Deg-degan, kan? Harusnya ada **kuis** dulu di tengah-tengah, supaya tahu sudah siap atau belum.

**Cross-validation** itu kuisnya. Dan bukan cuma sekali, tetapi **lima kali** dengan soal yang berbeda-beda, lalu nilainya dirata-rata.
:::
Slide juga memakai perumpamaan sekolah:

| Data | Ibaratnya |
|---|---|
| Data latih | Latihan soal di kelas |
| Validation (fold) | Kuis |
| Data testing | Ujian nasional |

Tanpa kuis, kamu baru tahu modelmu jelek **setelah ujian nasional**. Terlambat! Dan ujian nasional tidak boleh diulang-ulang.

### Cara kerja 5-fold

1. Potong **data latih** jadi 5 bagian. Tiap potongan namanya **fold**.
2. Potongan 1 jadi kuis, sisanya untuk belajar. Catat nilainya.
3. Ulangi: potongan 2 jadi kuis, lalu 3, 4, 5.

Ada 5 nilai. **Rata-ratanya** = kira-kira nilai ujianmu nanti. **Naik turunnya** (standar deviasi) = kamu stabil atau labil. Data uji belum disentuh sama sekali.

Mau lebih lengkap? Ada modulnya sendiri: [Cross-Validation](#/cv/materi/0).

:::widget kfold
:::

:::contoh cv | cross_val_score dan GridSearchCV
--kode
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV, StratifiedKFold, cross_val_score, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=0, stratify=y)

# Scaler ada di dalam pipeline, jadi di-fit ulang di tiap fold tanpa bocor
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))

# Stratified: proporsi kelas di tiap fold dijaga sama
fold = StratifiedKFold(n_splits=5, shuffle=True, random_state=0)
skor = cross_val_score(model, X_train, y_train, cv=fold)
print("Skor tiap fold:", skor.round(3))
print(f"Rata-rata {skor.mean():.3f}, simpangan {skor.std():.3f}")

# Mencoba beberapa nilai C sekaligus, masing-masing dengan 5 fold
grid = GridSearchCV(model, {"logisticregression__C": [0.01, 0.1, 1, 10]}, cv=fold)
grid.fit(X_train, y_train)
print("Terbaik:", grid.best_params_)

# Data testing baru dipakai di sini, satu kali
print("Akurasi testing:", round(grid.score(X_test, y_test), 3))
--sintaks
StratifiedKFold(n_splits=5, shuffle=True, random_state=0) :: memotong jadi 5, diacak dulu, dan tiap potongan isinya seimbang
cross_val_score(model, X_train, y_train, cv=fold) :: menjalankan kuis 5 kali, hasilnya 5 nilai
skor.std() :: naik turunnya nilai. Kecil berarti stabil
{"logisticregression__C": [0.01, 0.1, 1, 10]} :: format `namalangkah__parameter` dengan **dua** garis bawah
grid.best_params_ :: kombinasi terbaik
grid.score( :: memakai model terbaik untuk ujian akhir
:::

:::diskusi Mengapa cross validation dianggap praktik baik?
Karena nilainya tidak tergantung nasib satu kali kuis. Semua data sempat dipakai untuk belajar dan untuk kuis. Kita juga tahu modelnya stabil atau tidak. Dan soal ujiannya tetap rahasia sampai akhir.
:::

## Menangani imbalanced data
:::gampang
Di kelas ada 99 anak memakai baju putih dan **1 anak memakai baju merah**. Kalau kamu malas dan selalu bilang "putih", kamu benar 99%! Tetapi si baju merah tidak pernah ketemu.

Padahal sering kali justru **yang merah itu yang dicari**: penipuan, penyakit, mesin rusak.

Data yang jumlahnya jomplang begini namanya **imbalanced data**.
:::
Contoh nyata: 990 transaksi normal dan 10 penipuan. Model yang selalu bilang "normal" nilainya 99%, tetapi tidak menangkap satu pun penipu. Ada tiga cara mengatasinya:

| Cara | Yang dilakukan | Catatan |
|---|---|---|
| **Undersampling** | **Membuang** sebagian yang banyak | Kurang disarankan, datanya jadi hilang |
| **Oversampling** | **Menambah** yang sedikit, dengan disalin atau dibuatkan (**SMOTE**) | Harus **setelah** data dibagi |
| **Class weight** | Yang sedikit dihitung **lebih berat** | Paling praktis: `class_weight="balanced"` |

:::penting
Jangan menambah data **sebelum** dibagi. Salinannya bisa masuk ke soal latihan **dan** soal ujian. Itu soal bocor (*data leakage*), nilainya jadi bohong.
:::

### SMOTE: membuat teman baru

**SMOTE** tidak menyalin. Ia membuat data **baru** yang mirip. Seperti mencampur dua warna cat yang mirip, jadi warna di tengah-tengahnya.

1. Ambil satu data dari kelompok yang sedikit. Sebut saja X.
2. Cari tetangga terdekatnya, **dari kelompok yang sama**.
3. Buat titik baru **di antara** keduanya.
4. Ulangi sampai jumlahnya imbang.

Kalau datanya ada yang berupa pilihan (misalnya kota), pakai saudaranya: SMOTE-NC atau SMOTE-N.

:::contoh smote | Satu langkah SMOTE dengan tangan
--kode
import random

random.seed(1)

# Titik kelas minoritas saja
minoritas = [(2, 3), (3, 4), (8, 9)]
x = minoritas[0]

def jarak(a, b):
    return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5

# Cari tetangga terdekat dari x, selain dirinya sendiri
tetangga = None
for titik in minoritas:
    if titik == x:
        continue
    if tetangga is None or jarak(x, titik) < jarak(x, tetangga):
        tetangga = titik

# Angka acak 0 sampai 1: 0 = persis di x, 1 = persis di tetangga
r = random.random()

# Titik baru ada di garis antara x dan tetangganya
baru = (round(x[0] + r * (tetangga[0] - x[0]), 2),
        round(x[1] + r * (tetangga[1] - x[1]), 2))

print("tetangga   :", tetangga)
print("titik baru :", baru)
--sintaks
minoritas[0] :: elemen pertama list
continue :: lewati yang ini, lanjut ke berikutnya
tetangga is None or :: kalau belum punya tetangga, langsung ambil yang ini
random.random() :: angka acak antara 0 dan 1
x[0] + r * (tetangga[0] - x[0]) :: mulai dari X, lalu melangkah sedikit ke arah tetangganya
--simpulan
Di dunia nyata tidak perlu menghitung sendiri. Pakai library imbalanced-learn: `SMOTE().fit_resample(X_train, y_train)`. Ingat, **cuma data latih**.
:::

:::contoh class-weight | Pengaruh class_weight
--kode
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, recall_score
from sklearn.model_selection import train_test_split

# 2000 data, hanya sekitar 5% yang positif
X, y = make_classification(n_samples=2000, weights=[0.95], class_sep=0.8, random_state=2)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y)

for bobot in [None, "balanced"]:
    model = LogisticRegression(class_weight=bobot).fit(X_train, y_train)
    tebakan = model.predict(X_test)
    akurasi = accuracy_score(y_test, tebakan)
    # Recall: dari semua yang benar-benar positif, berapa yang tertangkap
    recall = recall_score(y_test, tebakan)
    print(f"class_weight={bobot}: akurasi {akurasi:.2f}, recall {recall:.2f}")
--sintaks
make_classification( :: membuat data pura-pura untuk latihan
weights=[0.95] :: 95% data masuk kelas 0
class_weight=bobot :: `"balanced"` artinya kelas yang sedikit dihitung lebih berat
recall_score(y_test, tebakan) :: dari semua yang dicari, berapa bagian yang ketemu
--simpulan
Nilai totalnya (akurasi) turun, tetapi yang dicari **jauh lebih banyak ketemu** (recall naik). Kalau tugasnya menangkap penipu, model kedua jauh lebih berguna. Akurasi bukan nilai yang cocok untuk data jomplang.
:::

## Confusion matrix dan empat metrik
:::gampang
Bayangkan **alarm kebakaran**. Ada empat kejadian:

- Ada api, alarm **bunyi** → bagus! (**TP**)
- Tidak ada api, alarm **diam** → bagus! (**TN**)
- Tidak ada api, alarm **bunyi** → alarm palsu, menyebalkan. (**FP**)
- Ada api, alarm **diam** → bahaya besar! (**FN**)

**Confusion matrix** itu tabel yang menghitung empat kejadian ini.
:::
Setiap habis menguji klasifikasi, selalu lihat tabel ini:

| | Ditebak: Ya | Ditebak: Tidak |
|---|---|---|
| **Aslinya: Ya** | True Positive (TP) ketemu! | False Negative (FN) terlewat, *Type II error* |
| **Aslinya: Tidak** | False Positive (FP) alarm palsu, *Type I error* | True Negative (TN) aman |

Cara membaca namanya: kata **belakang** = model bilang apa. Kata **depan** = benar atau salah. Jadi *False Positive* = model bilang "ya", dan itu salah. Contoh di slide:

- **Alarm palsu (FP)**: dokter bilang "Anda hamil" kepada seorang pria.
- **Terlewat (FN)**: dokter bilang "Anda tidak hamil" kepada ibu yang perutnya sudah besar.

:::rumus
Accuracy = (TP + TN) / (TP + TN + FP + FN)
Recall = TP / (TP + FN)
Precision = TP / (TP + FP)
F1 = 2 × (Precision × Recall) / (Precision + Recall)
--arti
TP :: alarm bunyi, memang ada api. Tebakan "ya" yang **benar**
TN :: alarm diam, memang tidak ada api. Tebakan "tidak" yang **benar**
FP :: alarm bunyi, padahal tidak ada api. **Alarm palsu**
FN :: alarm diam, padahal ada api. **Terlewat**
/ :: dibagi. Yang di kiri dibagikan ke yang di kanan
( ) :: kerjakan yang di dalam kurung dulu
× :: dikali
2 × … :: supaya hasil F1 tetap di antara 0 dan 1
--baca
Accuracy: semua yang benar dibagi semua tebakan. Recall: yang ketemu dibagi yang **seharusnya** ketemu. Precision: yang benar dibagi semua yang **ditunjuk**. F1: gabungan recall dan precision.
:::

| Nilainya | Pertanyaannya | Dipakai kalau |
|---|---|---|
| **Accuracy** | Dari semua tebakan, berapa yang benar? | Jumlah tiap kelas seimbang |
| **Recall** | Dari semua yang **dicari**, berapa yang **ketemu**? | Terlewat itu bahaya: penyakit, penipuan |
| **Precision** | Dari semua yang **ditunjuk**, berapa yang **benar**? | Alarm palsu itu merugikan: email penting masuk spam |
| **F1** | Precision dan recall, dua-duanya bagus tidak? | Dua-duanya penting, atau datanya jomplang |

Ibaratnya **menangkap ikan dengan jaring**:

- **Recall** tinggi = hampir semua ikan di kolam tertangkap.
- **Precision** tinggi = isi jaringnya ikan semua, tidak ada sandal jepit.

**F1** itu gabungannya, dan ia **galak**. Kalau salah satunya 0, F1 ikut 0, walaupun yang satunya sempurna. Rata-rata biasa masih memberi 0,5.

:::diskusi Beri contoh ketika precision lebih diutamakan daripada recall.
Filter spam. Kalau email tawaran kerja masuk folder spam (alarm palsu), kamu rugi besar. Kalau ada satu spam yang lolos, cuma mengganggu. Jadi lebih penting **tidak salah tunjuk**, yaitu precision.
:::

Model sebenarnya memberi **persen**. Kita yang menentukan **batasnya** (namanya **ambang**): di atas berapa persen disebut "ya"? Geser di bawah ini. Lihat, kalau recall naik, precision biasanya turun.

:::widget ambang
:::

:::contoh confusion | Menghitung confusion matrix dan metriknya
--kode
# 1 = positif (yes), 0 = negatif (no)
aktual = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
prediksi = [1, 1, 1, 0, 1, 0, 0, 0, 0, 0]

tp = fp = fn = tn = 0
for y, t in zip(aktual, prediksi):
    if t == 1 and y == 1:
        # Ditebak positif dan memang positif
        tp += 1
    elif t == 1 and y == 0:
        # Ditebak positif, padahal negatif: alarm palsu
        fp += 1
    elif t == 0 and y == 1:
        # Ditebak negatif, padahal positif: terlewat
        fn += 1
    else:
        # Ditebak negatif dan memang negatif
        tn += 1

accuracy = (tp + tn) / len(aktual)
recall = tp / (tp + fn)
precision = tp / (tp + fp)
f1 = 2 * precision * recall / (precision + recall)

print("TP", tp, "FP", fp, "FN", fn, "TN", tn)
print("accuracy", accuracy, "recall", recall)
print("precision", precision, "f1", f1)
--sintaks
tp = fp = fn = tn = 0 :: empat penghitung, semuanya mulai dari 0
if t == 1 and y == 1: :: `==` membandingkan, `=` memberi nilai. `and` berarti keduanya harus benar
elif :: diperiksa hanya kalau kondisi sebelumnya salah
tp += 1 :: tambah satu
--simpulan
Di scikit-learn tinggal `confusion_matrix(jawaban, tebakan)`. Awas, susunannya kebalik dari tabel di atas: `[[TN, FP], [FN, TP]]`, karena yang "tidak" (0) ditaruh duluan.
:::

## Kurva ROC, kurva PR, dan hands-on
:::gampang
Alarm kebakaran punya tombol **kepekaan**. Terlalu peka: asap rokok pun bunyi. Kurang peka: rumah terbakar pun diam.

**Kurva ROC** mencoba **semua posisi tombol** lalu menggambarnya jadi satu garis. Alarm yang bagus garisnya menempel ke **pojok kiri atas**.

**AUC** itu nilai rapor dari garisnya. 1 = sempurna. 0,5 = sama saja dengan melempar koin.
:::
Batas (ambang) ya atau tidak itu bisa kita geser. Dua kurva ini menunjukkan hasilnya di **semua batas** sekaligus.

| | Kurva ROC | Kurva PR |
|---|---|---|
| Garis bawah (X) | Alarm palsu: FP / (FP + TN) | Recall |
| Garis samping (Y) | Recall | Precision |
| Model sempurna | Menempel pojok **kiri atas** | Menempel pojok **kanan atas** |
| Model asal tebak | Garis miring, AUC 0,5 | Garis datar di bawah |
| Cocok untuk | Data seimbang | Data **jomplang** |

**AUC** singkatan dari *area under the curve*, luas daerah di bawah garis. Cara membacanya: ambil satu orang sakit dan satu orang sehat secara acak. AUC 0,9 artinya 90% kemungkinan model memberi skor lebih tinggi ke yang sakit. Pintar, kan?

Hati-hati kalau datanya jomplang. Kurva ROC bisa kelihatan bagus padahal biasa saja. Soalnya yang sehat terlalu banyak, jadi alarm palsunya kelihatan kecil.

:::contoh roc | Menggambar kurva ROC dan PR
--kode
import matplotlib.pyplot as plt
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import average_precision_score, precision_recall_curve, roc_auc_score, roc_curve
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=1500, weights=[0.9], flip_y=0.05, random_state=5)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y)
model = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_train, y_train)

# Ambil peluang kelas 1 saja, yaitu kolom kedua
peluang = model.predict_proba(X_test)[:, 1]

# Tiap titik di kurva berasal dari satu nilai ambang
fpr, tpr, _ = roc_curve(y_test, peluang)
prec, rec, _ = precision_recall_curve(y_test, peluang)
print("AUC ROC:", round(roc_auc_score(y_test, peluang), 3))
print("AUC PR :", round(average_precision_score(y_test, peluang), 3))

fig, ax = plt.subplots(1, 2, figsize=(9, 3.6))
ax[0].plot(fpr, tpr)
# Garis model yang asal tebak
ax[0].plot([0, 1], [0, 1], "--", color="gray")
ax[0].set(title="ROC", xlabel="False positive rate", ylabel="True positive rate")
ax[1].plot(rec, prec)
ax[1].axhline(y_test.mean(), ls="--", color="gray")
ax[1].set(title="Precision-Recall", xlabel="Recall", ylabel="Precision")
plt.show()
--sintaks
model.predict_proba(X_test)[:, 1] :: mengambil persennya untuk kelas 1
fpr, tpr, _ = roc_curve(y_test, peluang) :: mengembalikan tiga array. `_` menandakan nilai ketiga (ambang) tidak dipakai
roc_auc_score(y_test, peluang) :: yang dimasukkan **persennya**, bukan jawaban ya/tidak
"--" :: garis putus-putus
y_test.mean() :: bagian yang isinya 1. Misalnya 0,1 artinya 10%
--simpulan
Modelnya sama, tetapi nilai PR lebih rendah dari nilai ROC. Untuk data jomplang, kurva PR lebih **jujur**.
:::

Latihan di slide memakai [Employee dataset](https://www.kaggle.com/datasets/tawfikelmetwally/employee-dataset) dari Kaggle: menebak karyawan mana yang akan keluar. Urutannya: bagi data → rapikan data latih → kuis (cross-validation) → atasi yang jomplang → nilai dengan confusion matrix, F1, dan kurva.

:::latihan metrik-klasifikasi | Tulis precision, recall, dan F1 | Mudah
Lengkapi `metrik(tp, fp, fn)` yang mengembalikan `(precision, recall, f1)`. Kalau pembaginya 0, kembalikan 0 saja supaya tidak error.
--mulai
def metrik(tp, fp, fn):
    precision = 0
    recall = 0
    f1 = 0
    return precision, recall, f1

print(metrik(8, 2, 8))
--solusi
def metrik(tp, fp, fn):
    # Kondisi di belakang mencegah pembagian dengan nol
    precision = tp / (tp + fp) if tp + fp > 0 else 0
    recall = tp / (tp + fn) if tp + fn > 0 else 0
    f1 = 2 * precision * recall / (precision + recall) if precision + recall > 0 else 0
    return precision, recall, f1

print(metrik(8, 2, 8))
--cek
cek("precision (8, 2, 8) = 0,8", lambda: abs(metrik(8, 2, 8)[0] - 0.8) < 1e-9)
cek("recall (8, 2, 8) = 0,5", lambda: abs(metrik(8, 2, 8)[1] - 0.5) < 1e-9)
cek("f1 (8, 2, 8) = 0,615", lambda: abs(metrik(8, 2, 8)[2] - 0.6153846) < 1e-6)
cek("Tidak error saat semuanya 0", lambda: tuple(metrik(0, 0, 0)) == (0, 0, 0))
--petunjuk
`a / b if b > 0 else 0` adalah cara ringkas menghindari pembagian dengan nol.
:::

:::latihan voting | Voting random forest | Mudah
Lengkapi `voting(prediksi)`. `prediksi` adalah list berisi jawaban tiap pohon, misalnya `["Ya", "Tidak", "Ya"]`. Kembalikan tuple `(jawaban terbanyak, proporsi suaranya)`.
--mulai
def voting(prediksi):
    return "", 0

print(voting(["Ya", "Tidak", "Ya", "Ya"]))
--solusi
def voting(prediksi):
    suara = {}
    for p in prediksi:
        suara[p] = suara.get(p, 0) + 1
    # Kunci dengan jumlah suara terbesar
    menang = max(suara, key=suara.get)
    return menang, suara[menang] / len(prediksi)

print(voting(["Ya", "Tidak", "Ya", "Ya"]))
--cek
cek("3 Ya dari 4 pohon", lambda: tuple(voting(["Ya", "Tidak", "Ya", "Ya"])) == ("Ya", 0.75))
cek("Tidak bisa menang", lambda: voting(["Tidak", "Tidak", "Ya"])[0] == "Tidak")
cek("Bekerja untuk lebih dari dua kelas", lambda: voting(["a", "b", "c", "c"]) == ("c", 0.5))
--petunjuk
Hitung suara dengan dictionary, seperti pada kNN.
:::

:::latihan kfold-manual | Buat k-fold sendiri | Sedang
Lengkapi `kfold(data, k)` yang mengembalikan list berisi k pasangan `(latih, validasi)`. Anggap panjang data habis dibagi k, dan fold diambil berurutan.
--mulai
def kfold(data, k):
    hasil = []
    return hasil

for latih, val in kfold([1, 2, 3, 4, 5, 6], 3):
    print("latih", latih, "val", val)
--solusi
def kfold(data, k):
    hasil = []
    ukuran = len(data) // k
    for i in range(k):
        awal = i * ukuran
        akhir = awal + ukuran
        # Potongan ke-i untuk validasi, sisanya untuk latih
        hasil.append((data[:awal] + data[akhir:], data[awal:akhir]))
    return hasil

for latih, val in kfold([1, 2, 3, 4, 5, 6], 3):
    print("latih", latih, "val", val)
--cek
cek("Ada 3 pasangan", lambda: len(kfold([1, 2, 3, 4, 5, 6], 3)) == 3)
cek("Fold pertama benar", lambda: tuple(kfold([1, 2, 3, 4, 5, 6], 3)[0]) == ([3, 4, 5, 6], [1, 2]))
cek("Tiap data menjadi validasi tepat sekali", lambda: sorted(sum([list(v) for _, v in kfold(list(range(10)), 5)], [])) == list(range(10)))
cek("Latih dan validasi tidak tumpang tindih", lambda: len(kfold(list(range(10)), 5)) == 5 and all(not set(a) & set(b) for a, b in kfold(list(range(10)), 5)))
--petunjuk
Potong list dengan `data[:awal] + data[akhir:]`.
:::

:::latihan imbalanced | Tangkap kelas minoritas | Sulit
Data ini hanya punya sekitar 6% kelas positif.

1. Latih `RandomForestClassifier` atau `LogisticRegression` dengan pengaturan pilihanmu, **hanya** pada data latih.
2. Simpan prediksi data testing ke `tebakan`.
3. Targetnya: **recall kelas positif minimal 0,65** dan **precision minimal 0,30**.
--mulai
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=2000, n_features=10, n_informative=4, weights=[0.95],
                           flip_y=0.01, class_sep=1.2, random_state=11)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

model = LogisticRegression().fit(X_train, y_train)
tebakan = model.predict(X_test)
print(classification_report(y_test, tebakan))
--solusi
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=2000, n_features=10, n_informative=4, weights=[0.95],
                           flip_y=0.01, class_sep=1.2, random_state=11)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

# Pohon dangkal + bobot seimbang supaya kelas minoritas tidak diabaikan
model = RandomForestClassifier(n_estimators=200, max_depth=6, class_weight="balanced", random_state=0)
model.fit(X_train, y_train)
# Cukup yakin 35% untuk menandai positif
tebakan = (model.predict_proba(X_test)[:, 1] >= 0.35).astype(int)
print(classification_report(y_test, tebakan))
--cek
from sklearn.metrics import precision_score as _p, recall_score as _r
cek("tebakan berisi satu jawaban untuk tiap data testing", lambda: len(tebakan) == len(y_test))
cek("Recall minimal 0,65", lambda: _r(y_test, tebakan) >= 0.65)
cek("Precision minimal 0,30", lambda: _p(y_test, tebakan) >= 0.30)
--petunjuk
Mulai dari `class_weight="balanced"`.
--petunjuk
Kalau recall masih kurang, turunkan ambang: `(model.predict_proba(X_test)[:, 1] >= 0.35).astype(int)`.
:::

:::kuis
? Apa arti "random" pada random forest?
- Hasilnya selalu berubah
+ Sampel data dan fitur tiap pohon dipilih acak
- Parameternya dipilih acak
> Bootstrap sampling dan pemilihan fitur acak membuat pohonnya berbeda-beda.
? Sampel bootstrap dari ID [1, 2, 3, 4, 5, 6]. Mana yang mungkin?
+ [1, 1, 3, 4, 5, 5]
- [1, 2, 3]
- [1, 2, 3, 4, 5, 7]
> Ukurannya sama dengan data asli, boleh berulang, dan hanya berisi data yang ada.
? Kapan oversampling (SMOTE) dilakukan?
- Sebelum train/test split
+ Setelah split, hanya pada data latih
- Pada data testing
> Kalau dilakukan sebelum split, informasi data testing bocor ke data latih.
? Model skrining kanker. Metrik yang paling diutamakan?
- Precision
+ Recall
- Accuracy
> Melewatkan pasien yang sakit (FN) jauh lebih berbahaya daripada pemeriksaan ulang (FP).
? Median untuk mengisi data kosong di data testing dihitung dari mana?
+ Data latih
- Data testing
- Gabungan keduanya
> Semua statistik berasal dari data latih, lalu diterapkan ke data testing.
? Data sangat timpang (1% positif). Kurva mana yang lebih informatif?
- ROC
+ Precision-Recall
- Keduanya sama
> Jumlah TN yang besar membuat ROC terlihat terlalu bagus.
:::

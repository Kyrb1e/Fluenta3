# Fluenta
## Product Blueprint & Development Roadmap

**Understand. Acquire. Master.**

Fluenta adalah platform pembelajaran bahasa yang menggabungkan pemahaman linguistik, pemerolehan bahasa, dan penguasaan kompetensi secara bertahap.

Fluenta dibangun dengan empat prinsip utama:

- **Grammar-first:** memahami struktur bahasa sebelum sekadar menghafalkan pola jawaban.
- **Mastery-based:** kemajuan ditentukan oleh penguasaan, bukan hanya penyelesaian pelajaran.
- **Offline-first:** fungsi pembelajaran inti berjalan tanpa koneksi internet.
- **Free forever:** tidak ada langganan atau paywall untuk fitur pembelajaran inti.

Dokumen ini menjadi acuan utama pengembangan Fluenta. Seluruh perubahan fitur, konten, dan arsitektur harus mengikuti arah produk yang ditetapkan di sini.

---

# 1. Visi dan Identitas Produk

## 1.1 Visi

Membantu pengguna membangun kemampuan bahasa yang nyata, mendalam, dan bertahan lama melalui pembelajaran terstruktur, latihan bermakna, serta evaluasi penguasaan yang transparan.

## 1.2 Misi

1. Mengajarkan bahasa sebagai sistem yang saling terhubung.
2. Menghubungkan pemahaman grammar dengan penggunaan bahasa.
3. Menyediakan pembelajaran adaptif berdasarkan kebutuhan pengguna.
4. Mengembangkan kemampuan reading, listening, writing, dan speaking secara seimbang.
5. Menyediakan aplikasi yang dapat digunakan tanpa server dan tanpa biaya langganan.
6. Menjaga kualitas materi melalui validasi otomatis dan peninjauan manusia.

## 1.3 Posisi Produk

Fluenta bukan aplikasi yang berlomba menyediakan bahasa sebanyak mungkin.

Fluenta memilih **kedalaman, konsistensi, dan kualitas sebelum ekspansi**.

Fluenta juga bukan sekadar aplikasi grammar. Pemahaman struktur bahasa merupakan fondasi, sedangkan tujuan akhirnya adalah kemampuan menggunakan bahasa dalam kehidupan nyata.

## 1.4 Pengguna Sasaran

- Pemula yang membutuhkan jalur belajar terstruktur.
- Pembelajar mandiri yang ingin memahami struktur bahasa.
- Pelajar tingkat menengah dan lanjut.
- Pengguna yang ingin belajar tanpa ketergantungan internet.
- Pengguna yang membutuhkan pelatih bahasa personal tanpa biaya berlangganan.

## 1.5 Bahasa yang Didukung

Bahasa aktif:

- English
- Deutsch
- العربية

Ketiga bahasa tersebut menjadi prioritas pengembangan. Bahasa baru tidak boleh ditambahkan sebelum memenuhi standar kualitas Fluenta.

**Catatan:** A0 merupakan label internal untuk pemula, bukan level resmi CEFR. Klaim A1–C2 harus didukung cakupan kompetensi dan asesmen yang sesuai, bukan hanya jumlah materi.

---

# 2. Prinsip Utama Pengembangan

## 2.1 Free Forever

- Tidak ada langganan Premium untuk membuka fungsi belajar inti.
- Tidak ada batasan harian buatan.
- Tidak ada materi inti yang dikunci paywall.
- Hindari fitur yang membutuhkan biaya server berulang.
- Pengguna tetap mendapatkan fungsi pembelajaran utama tanpa pembayaran.

## 2.2 Offline-First

Pengguna harus dapat:

- Membuka aplikasi tanpa internet.
- Mengakses materi yang telah terpasang.
- Mengerjakan latihan.
- Menyimpan progres.
- Mengulang materi.
- Melihat statistik belajar.
- Mengekspor dan memulihkan data.

Internet hanya diperlukan untuk aktivitas opsional seperti mengunduh pembaruan materi atau model lokal.

## 2.3 Quality Before Quantity

- Jangan menambah bahasa demi memperbesar katalog.
- Jangan menambah pelajaran hanya untuk meningkatkan angka.
- Jangan mengklaim fitur yang belum benar-benar berfungsi.
- Jangan menganggap konten hasil generasi AI otomatis benar.
- Utamakan kualitas penjelasan dan umpan balik.

## 2.4 Pedagogy Before Gamification

Gamifikasi harus mendukung pembelajaran, bukan menggantikannya.

Streak, poin, dan achievement bukan indikator utama kemampuan bahasa.

## 2.5 Transparency

Pengguna harus mengetahui perbedaan antara:

- Penilaian objektif.
- Penilaian berdasarkan rubrik.
- Penilaian mandiri.
- Estimasi kemampuan.
- Hasil yang benar-benar tervalidasi.

---

# 3. Posisi Kompetitif

Fluenta mempelajari keunggulan empat platform pembelajaran bahasa.

| Platform | Keunggulan | Pelajaran untuk Fluenta |
|---|---|---|
| Duolingo | Gamifikasi dan retensi pengguna | Motivasi dan pengalaman pengguna |
| Busuu | Kurikulum dan komunikasi praktis | Evaluasi kemampuan komunikasi |
| Babbel | Grammar dan dialog kontekstual | Kualitas penjelasan |
| LingQ | Immersion dan extensive reading | Pembelajaran dari materi autentik |

## Diferensiasi Fluenta

Fluenta membangun empat keunggulan:

1. **Linguistic Intelligence:** memahami bagaimana bahasa bekerja.
2. **Language Acquisition:** mengubah pengetahuan menjadi kemampuan praktis.
3. **Adaptive Mastery:** menyesuaikan pembelajaran dengan kemampuan pengguna.
4. **Open Learning:** gratis, offline-first, dan mandiri.

Fluenta tidak harus memiliki semua fitur kompetitor. Fluenta harus mempunyai alasan yang kuat untuk dipilih.

---

# 4. Prinsip Pedagogi

## 4.1 Grammar-First, Not Grammar-Only

Grammar menjadi fondasi pembelajaran.

Namun, setiap konsep harus dihubungkan dengan:

- Makna.
- Konteks.
- Kosakata.
- Dialog.
- Reading.
- Listening.
- Writing.
- Speaking.

## 4.2 Learning Progression

Setiap konsep idealnya mengikuti tahapan:

1. Notice — mengenali pola.
2. Understand — memahami fungsi.
3. Practice — latihan terbimbing.
4. Produce — menghasilkan kalimat.
5. Apply — menggunakan dalam konteks baru.
6. Retrieve — mengingat kembali setelah jeda.
7. Transfer — menerapkan tanpa petunjuk.

## 4.3 Contextual Learning

Satu konsep tidak cukup diajarkan melalui satu pola kalimat.

Pengguna perlu melihat variasi subjek, kosakata, konteks, bentuk kalimat, dan pengecualian.

## 4.4 Meaningful Repetition

Pengulangan harus menguji pemahaman melalui variasi konteks, bukan sekadar menampilkan soal identik.

## 4.5 Balanced Language Skills

Grammar, vocabulary, reading, listening, writing, dan speaking harus saling terhubung.

---

# 5. Pilar Pengembangan dan Modul Produk

## 5.1 Learning Core

Fondasi pembelajaran utama.

| Modul | Fungsi |
|---|---|
| Curriculum | Kurikulum bertingkat |
| Lesson | Materi dan penjelasan |
| Vocabulary | Pembelajaran kosakata |
| Sentence Builder | Penyusunan kalimat |
| Grammar | Pembelajaran tata bahasa |
| Grammar Prerequisite | Hubungan prasyarat |
| Arabic Lab | Nahwu, Shorof, Tasrif, dan I'rab |

## 5.2 Linguistic Intelligence

### A. Grammar Graph 2.0

Mengembangkan peta hubungan antar-konsep.

Kemampuan:

- Prerequisite mapping.
- Concept dependency.
- Concept clustering.
- Peta kelemahan pengguna.
- Visualisasi penguasaan.
- Hubungan antarkonsep lintas level.

Contoh: kelemahan pada Dativ dapat dihubungkan dengan artikel, preposisi, kata ganti, dan konstruksi kalimat yang relevan.

### B. Sentence Laboratory

Laboratorium untuk membongkar dan membangun kalimat.

Kemampuan:

- Sentence parsing.
- Identifikasi subjek dan predikat.
- Identifikasi objek dan pelengkap.
- Analisis klausa.
- Identifikasi tense.
- Analisis kasus.
- Transformasi aktif-pasif.
- Transformasi kalimat sederhana dan kompleks.

Setiap bahasa memiliki parser dan aturan linguistik yang sesuai.

### C. Error Intelligence

Mengidentifikasi pola kesalahan:

- Morfologi.
- Sintaksis.
- Urutan kata.
- Preposisi.
- Pemilihan kosakata.
- Ejaan.
- Makna.
- Konteks.

Kesalahan dihubungkan dengan materi yang relevan dan latihan perbaikan.

### D. Contrastive Learning

Membandingkan konstruksi bahasa.

Contoh:

English: I have lived here for five years.

German: Ich wohne seit fünf Jahren hier.

Tujuannya memahami perbedaan konstruksi, bukan hanya menerjemahkan kata.

### E. Morphology Explorer

Eksplorasi perubahan bentuk kata.

Prioritas khusus:

- German declension dan conjugation.
- Arabic Tasrif.
- Arabic derivational morphology.
- English inflection dan word formation.

---

## 5.3 Language Acquisition

### A. Fluenta Reader

Pembaca interaktif dengan tiga mode:

| Mode | Fungsi |
|---|---|
| Guided | Terjemahan dan penjelasan tersedia |
| Assisted | Terjemahan tersembunyi dan dapat dibuka |
| Immersion | Bahasa target tanpa bantuan |

Fitur:

- Terjemahan per kalimat.
- Arti kata saat diklik.
- Penjelasan grammar kontekstual.
- Audio.
- Penandaan kosakata.
- Pertanyaan pemahaman.
- Progress reading.

### B. Listening Laboratory

Fitur:

- Listen for gist.
- Listen for details.
- Dictation.
- Minimal pairs.
- Shadowing.
- Transcript comparison.
- Repeated listening.
- Accent exposure.

### C. Writing Studio

Latihan:

- Kalimat.
- Paragraf.
- Email.
- Esai.
- Ringkasan.
- Argumentasi.

Evaluasi harus membedakan kesalahan objektif dan kualitas tulisan yang memerlukan penilaian manusia.

### D. Speaking Studio

Fitur:

- Rekaman suara.
- Shadowing.
- Pronunciation drills.
- Minimal pairs.
- Perbandingan audio.
- Riwayat latihan.
- Rubrik penilaian.

Jangan mengklaim evaluasi fonetik otomatis apabila sistem hanya mencocokkan transkrip.

### E. Roleplay

Percakapan berbasis skenario:

- Perkenalan.
- Perjalanan.
- Pendidikan.
- Pekerjaan.
- Diskusi.
- Situasi formal.
- Situasi sehari-hari.

---

## 5.4 Adaptive Mastery

### A. Mastery Engine

Menjadi pusat pengambilan keputusan pembelajaran.

Penguasaan diukur melalui:

- Recognition.
- Comprehension.
- Controlled production.
- Independent production.
- Contextual application.
- Delayed retrieval.

Menjawab beberapa soal yang sama dengan benar tidak otomatis berarti menguasai konsep.

### B. Weakness Dashboard

Menampilkan:

- Konsep terlemah.
- Kesalahan berulang.
- Materi yang perlu ditinjau.
- Keterampilan yang tertinggal.
- Perkembangan penguasaan.

### C. Adaptive SRS

Mempertimbangkan:

- Riwayat jawaban.
- Tingkat kesulitan.
- Jeda pengulangan.
- Variasi konteks.
- Bantuan yang digunakan.
- Tingkat retensi.

### D. Smart Review

Membuat sesi pengulangan berdasarkan kelemahan pengguna.

### E. Placement Assessment

Mengukur kemampuan awal secara multidimensi, bukan hanya grammar.

### F. Milestone Assessment

Mengukur kemajuan setelah unit atau level tertentu.

### G. Progress Forecast

Memperkirakan kesiapan pengguna berdasarkan bukti belajar. Bukan menjanjikan bahwa pengguna sudah mencapai level tertentu.

---

# 6. Standar Penerimaan Bahasa Baru

## Fluenta Language Admission Standard (FLAS)

Bahasa baru tidak boleh menjadi bahasa resmi sebelum memenuhi standar internal.

| Komponen | Bobot |
|---|---:|
| Kurikulum dan pemetaan kompetensi | 20 |
| Akurasi linguistik | 20 |
| Vocabulary dan konteks | 15 |
| Reading dan listening | 15 |
| Writing dan speaking | 15 |
| Assessment | 10 |
| Offline readiness | 5 |
| **Total** | **100** |

Target kelulusan internal minimal 90/100.

Syarat tambahan:

- Tidak ada kesalahan linguistik kritis yang belum diperbaiki.
- Jawaban latihan dapat divalidasi.
- Materi memiliki sumber yang dapat ditelusuri.
- Peninjauan manusia yang kompeten telah dilakukan.
- Setiap level mempunyai cakupan kompetensi yang jelas.
- Fungsi offline telah diuji.
- Audio dan aset memiliki hak penggunaan yang jelas.

Jumlah pelajaran bukan pengganti kualitas.

---

# 7. Standar Konten

## 7.1 Struktur Pelajaran

Setiap pelajaran idealnya memiliki:

1. Judul dan level.
2. Tujuan pembelajaran.
3. Penjelasan konsep.
4. Contoh.
5. Terjemahan atau penjelasan makna.
6. Kosakata.
7. Dialog atau konteks.
8. Kesalahan umum.
9. Latihan bertahap.
10. Prasyarat.
11. Penjelasan jawaban.

## 7.2 Standar Pendalaman Internal

Ambang checker yang digunakan saat ini:

- Minimal 3 poin penjelasan tambahan.
- Minimal 18 kosakata.
- Minimal 8 contoh tambahan beserta terjemahan.
- Minimal 17 soal dengan alasan jawaban.

Ambang tersebut merupakan standar kelengkapan internal, bukan bukti otomatis bahwa materi benar atau sesuai CEFR.

## 7.3 Validasi Konten

Pemeriksaan otomatis (`node tools/cek_konten.js` untuk ID, field, opsi, dan soal ganda):

- ID unik.
- Field wajib.
- Kelengkapan materi.
- Jawaban valid.
- Konsistensi level.
- Referensi aset.
- Prasyarat.
- Daftar cache.

Pemeriksaan manusia:

- Akurasi linguistik.
- Kealamian bahasa.
- Terjemahan.
- Kualitas soal.
- Penjelasan.
- Kesesuaian level.

## 7.4 Stabilitas ID

- Jangan mengganti ID konten tanpa migrasi.
- Jangan menghapus data progres.
- Pertahankan kompatibilitas data lama.
- Setiap perubahan skema harus diuji.

---

# 8. Arsitektur Offline-First

## 8.1 Teknologi

| Komponen | Teknologi |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Database | IndexedDB |
| Offline | Service Worker |
| Cache | Cache Storage |
| Audio | Web Audio API |
| TTS | SpeechSynthesis API |
| Recording | MediaRecorder API |
| Grammar engine | JavaScript rules dan parser lokal |
| Backup | JSON |
| Visualisasi | SVG |
| AI lokal opsional | ONNX Runtime Web / Transformers.js |

## 8.2 Arsitektur

```text
Fluenta Application
│
├── Learning Engine
│   ├── Grammar
│   ├── Mastery
│   ├── Assessment
│   └── SRS
│
├── Content Engine
│   ├── Lessons
│   ├── Vocabulary
│   ├── Reading
│   └── Audio
│
├── Language Tools
│   ├── Parser
│   ├── TTS
│   ├── Recording
│   └── Writing
│
├── Personalization
│   ├── Weakness
│   ├── Progress
│   └── Recommendations
│
└── Local Data
    ├── IndexedDB
    ├── Cache Storage
    └── Local Assets
```

## 8.3 Database

Pengembangan berikutnya harus menyediakan:

- Versi database.
- Migrasi skema.
- Backup sebelum perubahan berisiko.
- Penanganan kuota.
- Recovery.
- Ekspor dan impor progres.

## 8.4 Service Worker

- Aset inti harus tersedia offline.
- Versi cache harus diperbarui setiap ada perubahan.
- Perbarui aplikasi tanpa menghapus progres.
- Uji instalasi dan pembaruan offline.
- Hindari penghapusan cache secara sembarangan.

## 8.5 AI Lokal

AI lokal bukan fondasi wajib.

Pendekatan bertingkat:

**Level 1 — Rule-based Intelligence**

Grammar parser, pemeriksaan jawaban, dan klasifikasi kesalahan.

**Level 2 — Statistical Intelligence**

Prediksi pengulangan, klasifikasi performa, dan rekomendasi.

**Level 3 — Optional Local AI**

Model kecil yang dapat diunduh secara terpisah.

Persyaratan:

- Tidak mengunduh otomatis.
- Pengguna mengetahui ukuran model.
- Model dapat dihapus.
- Fungsi utama tetap berjalan tanpa model.
- Tidak mengirim data pengguna ke server tanpa persetujuan.

## 8.6 Batasan Browser

- Speech Recognition tidak dijamin tersedia di semua browser.
- Speech Recognition dapat menggunakan layanan jaringan.
- Speech Synthesis bergantung pada suara sistem.
- Model Whisper dari CDN memerlukan unduhan awal.
- Rekaman suara membutuhkan izin mikrofon.

Jangan mengklaim seluruh fungsi media offline apabila masih memiliki ketergantungan eksternal.

---

# 9. Privasi dan Kepemilikan Data

- Data progres merupakan milik pengguna.
- Pengguna dapat mengekspor dan mengimpor data.
- Pengguna dapat menghapus data lokal.
- Tidak mengumpulkan informasi yang tidak diperlukan.
- Tidak mewajibkan akun.
- Tidak mewajibkan sinkronisasi cloud.
- Tidak menjadikan server sebagai prasyarat belajar.

Jika suatu saat sinkronisasi cloud tersedia, fitur tersebut harus opsional dan tidak menghilangkan fungsi offline.

---

# 10. Pengalaman Pengguna dan Aksesibilitas

- Responsif untuk desktop dan mobile.
- Navigasi konsisten.
- Dukungan keyboard.
- Fokus keyboard terlihat.
- Kontras memadai.
- Teks mudah dibaca.
- Dukungan RTL untuk bahasa Arab.
- Font dan diakritik ditampilkan dengan benar.
- Audio memiliki kontrol yang jelas.
- Animasi tidak menghambat penggunaan.

Gamifikasi boleh berupa milestone, visualisasi pertumbuhan, dan pencapaian penguasaan.

Jangan menghukum pengguna secara berlebihan karena melewatkan streak.

---

# 11. Roadmap Pengembangan

## v106 — Quality Foundation

**Tujuan:** memperbaiki fondasi konten dan teknis.

- Audit seluruh pelajaran.
- Perbaikan materi.
- Validasi konten.
- Database migration.
- Backup dan restore.
- Pengujian offline.
- Dokumentasi batasan fitur.

**Target:** aplikasi stabil dan materi dapat dipertanggungjawabkan.

## v107 — Intelligence Engine

**Tujuan:** menjadikan Fluenta mampu memahami perkembangan pengguna.

- Grammar Graph 2.0.
- Mastery Engine.
- Error Intelligence.
- Adaptive SRS 2.0.
- Weakness Dashboard.
- Placement Assessment multidimensi.

**Target:** rekomendasi belajar didasarkan pada bukti performa.

## v108 — Language Laboratory

**Tujuan:** menghubungkan teori dengan kemampuan praktis.

- Sentence Laboratory.
- Fluenta Reader.
- Listening Laboratory.
- Writing Studio.
- Speaking Studio.
- Latihan transfer.

**Target:** pengguna mampu menggunakan bahasa, bukan hanya menjawab soal.

## v109 — Personal Trainer

**Tujuan:** menyatukan pengalaman belajar.

- Personal Study Plan.
- Smart Review.
- Personalized Exercises.
- Milestone Assessment.
- Progress Forecast.
- Learning Recommendations.

**Target:** setiap pengguna memiliki jalur belajar yang relevan.

## v110 — Product Maturity

**Tujuan:** menjadikan Fluenta produk yang matang.

- UX refinement.
- Accessibility.
- Performance optimization.
- PWA installation.
- Content Package Manager.
- Storage Manager.
- Privacy Dashboard.
- Dokumentasi.
- Regression testing.

**Target:** aplikasi dapat dipasang, digunakan, diperbarui, dan dipulihkan dengan konsisten.

Nomor versi merupakan tahapan konseptual, bukan janji bahwa semua pekerjaan selesai dalam satu rilis.

---

# 12. Metrik Keberhasilan

## Learning Metrics

- Retensi konsep setelah jeda.
- Akurasi pada soal baru.
- Kemampuan transfer.
- Penurunan kesalahan berulang.
- Perkembangan empat keterampilan.
- Kemampuan menghasilkan bahasa tanpa petunjuk.

## Content Metrics

- Persentase materi lolos validasi.
- Persentase materi ditinjau manusia.
- Kesalahan kritis yang belum terselesaikan.
- Konsistensi level.
- Cakupan kompetensi.

## Technical Metrics

- Keberhasilan penggunaan offline.
- Keberhasilan backup dan restore.
- Kegagalan penyimpanan.
- Waktu membuka aplikasi.
- Ukuran aplikasi.
- Penggunaan penyimpanan.
- Aksesibilitas.

Jangan menjadikan jumlah klik, durasi aplikasi terbuka, dan streak sebagai indikator utama keberhasilan belajar.

---

# 13. Aturan Pengembangan

1. Jangan gunakan simbol segitiga atau tanda lebih-besar sebagai penanda tampilan, termasuk panah dropdown dan penanda buka-tutup. Gunakan SVG.
2. Jangan gunakan emoji atau simbol Unicode sebagai ikon antarmuka. Gunakan SVG.
3. Setiap perubahan tampilan disertai tangkapan layar PNG terpisah.
4. Materi Nahwu harus mencantumkan referensi Jurumiyah, Mutammimah, dan Alfiyah jika kitab membahas topiknya. Kutipan wajib diverifikasi, tidak boleh dikarang.
5. Ikuti struktur A0, A1, A2, B1, B2, C1, C2 sebagai jalur internal bergaya CEFR.
6. Jangan mengganti ID konten tanpa migrasi.
7. Jangan menambah bahasa tanpa melewati FLAS.
8. Hindari dependensi berat tanpa evaluasi.
9. Jangan mengklaim fitur yang belum berfungsi.
10. Jalankan checker setelah perubahan.

## Pemeriksaan Sebelum Rilis

```bash
node tools/cek_materi.js
node tools/cek_ujian.js
node tools/cek_rilis.js
```

Checker otomatis tidak menggantikan peninjauan linguistik manusia.

---

# 14. Struktur Proyek

```text
fluenta/
├── index.html
├── app.js
├── boot.js
├── style.css
├── sw.js
├── manifest.json
├── icon.png
├── README.md
├── BACA.txt
├── content/
│   ├── en.js
│   ├── de.js
│   ├── ar.js
│   ├── kurikulum.js
│   ├── roadmap.js
│   ├── sesi.js
│   ├── nilai.js
│   ├── mock.js
│   └── ujian_lanjut.js
├── fonts/
└── tools/
    ├── cek_materi.js
    ├── cek_ujian.js
    └── cek_rilis.js
```

## Menjalankan Aplikasi

```bash
python -m http.server 8000
```

Buka:

```text
http://localhost:8000
```

---

# 15. Status Implementasi v105

Berdasarkan pemeriksaan source code dan checker v105:

## Fitur yang ditemukan

- Bahasa Inggris, Jerman, dan Arab.
- Kurikulum internal A0–C2.
- Grammar dan vocabulary.
- Sentence Builder.
- Reading dan listening.
- Speaking berbasis fitur browser.
- Roleplay dan tutor berbasis aturan.
- Arabic Lab.
- IndexedDB.
- Service Worker.
- Ujian simulasi.
- Penyimpanan progres lokal.

## Batasan yang diketahui

- Database IndexedDB masih menggunakan skema awal dengan object store `kv`.
- Migrasi database perlu diperkuat.
- Speech Recognition bergantung pada dukungan browser dan dapat memerlukan jaringan.
- Pencocokan transkrip belum menjadi penilaian fonetik.
- Roleplay belum memiliki evaluasi semantik mendalam.
- Penilaian writing dan speaking memiliki komponen penilaian mandiri.
- Whisper-tiny melalui CDN membutuhkan internet saat unduhan awal.
- Materi bahasa masih memerlukan peninjauan ahli.

## Hasil Checker v105

| Pemeriksaan | Hasil |
|---|---|
| cek_materi.js | 8 dari 300 pelajaran memenuhi ambang pendalaman |
| cek_ujian.js | Tidak menemukan masalah struktur ujian |
| cek_rilis.js | Tidak menemukan masalah daftar aset |

Hasil 8/300 menunjukkan hanya delapan pelajaran yang memenuhi seluruh ambang checker saat ini. Ini tidak berarti 292 pelajaran tidak dapat digunakan, tetapi semuanya perlu diaudit.

Ambang checker bukan sertifikasi kualitas linguistik.

---

# 16. Ujian Simulasi

Fluenta menyediakan latihan bergaya:

- IELTS.
- TOEFL.
- Goethe-Zertifikat.
- TestDaF.
- ALPT.

Soal harus orisinal dan tidak menyalin soal resmi yang dilindungi hak cipta.

Penilaian:

- Soal objektif dihitung otomatis.
- Writing dan speaking dapat menggunakan rubrik mandiri.
- Skor Fluenta adalah skor latihan internal.
- Hasil tidak boleh disebut setara dengan skor resmi.
- Format ujian harus diverifikasi melalui penyelenggara resmi.

---

# 17. Referensi Akademik

Materi Arab perlu memiliki referensi yang dapat ditelusuri.

Referensi yang digunakan:

- Jurumiyah.
- Mutammimah.
- Alfiyah.

Kutipan harus diverifikasi dari naskah. Terjemahan makna harus dibedakan dari kutipan asli.

Jangan mengarang nomor halaman, bab, bait, atau atribusi.

Materi CEFR dan format ujian harus mengacu pada sumber yang relevan dan diperiksa tanggal pembaruannya.

---

# Penutup

Fluenta dikembangkan untuk membantu orang:

**Memahami bahasa, memperoleh kemampuan menggunakannya, dan mempertahankan penguasaan tersebut.**

Keberhasilan Fluenta tidak diukur dari banyaknya bahasa, banyaknya fitur, atau banyaknya sesi yang diselesaikan.

Keberhasilan diukur dari kualitas pembelajaran, akurasi materi, kemampuan pengguna menerapkan bahasa, keamanan data, dan kemandirian aplikasi.

**Quality before quantity.**

**Mastery before completion.**

**Open learning without server dependency.**

---

# Lampiran: Aturan teknis dan riwayat (tetap berlaku)

## Fluenta: Aturan Pengembangan

Tujuan: membantu pengguna belajar bahasa baru dari nol sampai mahir.

### Aturan wajib
1. Jangan gunakan simbol segitiga atau tanda lebih-besar sebagai penanda di tampilan maupun dokumen (termasuk panah dropdown, penanda buka-tutup, tombol putar bawaan).
2. Jangan gunakan emoji atau simbol Unicode sebagai ikon. Ikon dibuat dengan SVG.
3. Setiap perubahan tampilan disertai tangkapan layar PNG yang dikirim terpisah, agar bisa dilihat tanpa ekstrak file.
4. Materi Arab nahwu menyertakan dalil dari Jurumiyah, Mutammimah, dan Alfiyah. Kutipan disalin dari naskah, bukan dikarang. Bila kitab tidak membahas topiknya, tulis demikian.
5. Ikuti kurikulum A0, A1, A2, B1, B2, C1, C2. Setiap materi punya level, prasyarat, penjelasan, contoh, kesalahan umum, dan latihan.

### Teknis
- Materi: `content/`. Tambahkan id, kosakata, dan kalimat baru di akhir agar progres lama tidak bergeser.
- Setiap file baru didaftarkan di `sw.js`, lalu naikkan versi cache.
- Jalankan lewat `python -m http.server`.

### Sumber dalil
- Jurumiyah: naskah Shamela 11371 (OpenITI).
- Mutammimah: Shamela 4234 dan fatihsyuhud.org.
- Alfiyah: Shamela 8522. Bait nā’ib al-fā’il dan sebagian kutipan lama ditulis dari hafalan model, perlu dicocokkan.
- Balaghah, huruf hijaiyah, harakat, dan sukun bukan pokok bahasan ketiga kitab. Isim fa’il, isim maf’ul, isim maushul, serta muannats tidak punya bab khusus di Jurumiyah.

### Mock-up format ujian (bukan acuan resmi)
Fitur di `content/mock.js` (view `mock`, menu "Mock-up Format Ujian" di grup Kemajuan). Tujuannya hanya memberi rasa familiar dengan format dan jenis soal dari IELTS/TOEFL (Inggris), Goethe-Zertifikat/TestDaF (Jerman), dan Tes Kemahiran Bahasa Arab gaya ALPT (Arab). Soal membaca, menyimak, dan tata bahasa dibuat orisinal (oleh model, lalu ditinjau), bukan salinan soal resmi tahun-tahun sebelumnya (soal IELTS/TOEFL/Goethe-Zertifikat/TestDaF berhak cipta milik penyelenggaranya dan tidak boleh disalin). Menulis dan berbicara dinilai sendiri oleh pengguna memakai deskriptor, karena aplikasi ini berjalan sepenuhnya di sisi klien tanpa pemeriksa otomatis. Hasil ditampilkan sebagai persentase per bagian dan level latihan internal Fluenta (Perlu banyak latihan, Berkembang, Cukup, Baik, Sangat baik). Skala ini bukan skala resmi dan tidak setara dengan skor ujian mana pun. Tambahkan soal baru di akhir tiap larik `soal` agar riwayat lama tidak bergeser.
Struktur saat ini: Inggris memakai 3 bacaan (40 soal) dan 4 bagian menyimak (40 soal), 2 tugas menulis (Task 1 berupa tabel data dalam teks, Task 2 esai), dan 3 bagian berbicara. Tipe soal: pilihan ganda (`mc`), TRUE/FALSE/NOT GIVEN (`tfng`, field `a` berisi `T`, `F`, atau `NG`), dan isian melengkapi kalimat (`isi`, field `a` dan opsional `terima` untuk padanan; penilaian mengabaikan huruf besar, tanda baca di akhir, dan spasi berlebih). Mencocokkan informasi (`cocok`, field `o` berisi huruf paragraf, `a` huruf jawaban; paragraf bacaan diberi huruf A, B, C, ... otomatis). Mencocokkan judul dan pelabelan peta belum didukung. Isian juga menerima padanan dalam field `terima`. Inggris (IELTS): bacaan 40 soal (8 pilihan ganda, 4 mencocokkan judul, 9 mencocokkan informasi, 11 TFNG, 8 isian), menyimak 40 soal (25 pilihan ganda, 4 TFNG, 11 isian termasuk satu pelabelan peta teks). Jerman dan Arab masih 1 bacaan, 1 menyimak, 1 tugas menulis, dan 1 tugas berbicara (5 soal masing-masing). Penilaian menulis dan berbicara mandiri, per tugas. Waktu per bagian mengikuti IELTS Academic: menyimak 30 menit, membaca 60 menit, menulis 60 menit, berbicara tidak dibatasi. Tata bahasa (latihan tambahan) 10 menit. Saat waktu bagian habis, pengguna dipindahkan ke bagian berikutnya. Urutan: menyimak, membaca, tata bahasa, menulis, berbicara. Timer tampil di kanan atas, dan bilah statistik harian disembunyikan selama tes (lihat `.atas` di style.css). Ujian dibagi per halaman seperti latihan British Council: setiap bacaan, bagian menyimak, tata bahasa, tugas menulis, dan bagian berbicara tampil di halamannya sendiri, dengan tombol Sebelumnya, Berikutnya, dan indikator halaman. Inggris 13 halaman, Jerman dan Arab 5 halaman. Bagian `membaca` dan `menyimak` boleh berupa satu objek atau daftar bagian; kode menangani keduanya.

Pembaruan v94: IELTS membaca bagian 1 memakai 4 soal mencocokkan judul (`tipe: 'judul'`, opsi berupa daftar judul, jawaban berupa teks judul) menggantikan 4 pilihan ganda. Soal pelabelan peta dibuat dalam bentuk teks (`tipe: 'isi'`, denah ditulis di pernyataan), bukan gambar. TOEFL punya bacaan 3 bagian (2 akademik, 1 pengumuman dengan tugas Complete the Words sebagai isian) dan menyimak 3 bagian (percakapan, pengumuman, kuliah), semuanya pilihan ganda. Build a Sentence TOEFL dibuat sebagai isian ketik di bagian tata bahasa (empat kalimat, urutan kata diacak). Teks TOEFL sudah ditambah satu paragraf, tetapi masih lebih pendek dari format resmi. TestDaF punya bacaan 3 bagian (cocok, tfng dengan label Richtig/Falsch/Text gibt keine Auskunft, pilihan ganda), menyimak 2 bagian (isi), dan 7 tugas berbicara. Kriteria penilaian mandiri per merek ada di `kriteria` dan `deskripsiTulis`/`deskripsiBicara`. Kriteria ini disusun Fluenta, bukan kriteria resmi.
Pembaruan v103: ar14 mendapat contoh tambahan ketiga, sehingga semua 300 pelajaran memenuhi standar pendalaman. Pemeriksaan sebelum rilis sekarang ada di folder `tools/`: `node tools/cek_materi.js` (standar pendalaman dihitung dari contoh tambahan `KAL7`, bukan dari dialog bawaan), `node tools/cek_ujian.js` (jawaban ada di opsi, tidak ada lubang array, isian dan Richtig/Falsch valid), dan `node tools/cek_rilis.js` (daftar service worker sesuai dengan `index.html`). Ketiganya keluar dengan kode 1 bila ada masalah.
Pembaruan v102: service worker (`sw.js`) menghapus cache versi lama saat aktif, dan memakai strategi network-first untuk berkas aplikasi. Saat offline, aplikasi memakai salinan dari cache. Menu samping diberi tombol "Mulai dari sini" yang membuka jalur belajar, dan kelompok "Khusus Arab" hanya tampil untuk bahasa Arab atau setelah dibuka sekali. Untuk pemula yang belum pernah membuka kelompok itu, tampilannya tetap ringkas.
Pembaruan v101 (`content/ujian_lanjut.js`, dimuat setelah `mock.js`): TOEFL membaca 3 bagian: "Keystone Species" sekitar 705 kata (12 soal), "Urban Heat Islands" sekitar 590 kata (12 soal), dan pengumuman perpustakaan dengan 3 pilihan ganda dan 3 Complete the Words. TOEFL menyimak 3 bagian, dengan kuliah "Soil Erosion" sekitar 180 kata (6 soal). Durasi TOEFL: membaca 30 menit, menyimak 29 menit, menulis 23 menit, berbicara 8 menit, sesuai waktu dasar ETS untuk TOEFL iBT 2026. TestDaF membaca 3 bagian: Teil 1 cocok (tetap), "Mehrsprachige Studiengänge" sekitar 545 kata (12 soal, tfng), dan "Kommentar: Die Stadt der kurzen Wege" sekitar 530 kata (9 soal pilihan ganda). TestDaF menyimak 2 bagian, dengan vortrag "Lernen mit Podcasts" sekitar 415 kata (11 isian), kira-kira tiga menit berbicara. ALPT kini memakai larik beberapa bagian: membaca 2 (sekitar 195 dan 165 kata, 7 soal masing-masing), menyimak 2 (4 soal masing-masing), menulis 2 tugas, dan berbicara 2 tugas. Durasi ALPT membaca dan menyimak 40 menit, menulis 25 menit, berbicara 20 menit; ini perkiraan Fluenta, bukan angka resmi. Huruf paragraf (A, B, C) hanya ditampilkan pada bagian pencocokan dan judul. Batasan yang masih berlaku: TOEFL dan TestDaF tidak diadaptasi tingkat soalnya; durasi ALPT belum dapat dipastikan dari sumber resmi; dan belum ada peninjauan penutur asli untuk bahasa Jerman dan Arab.

Sumber format (v93): Goethe-Zertifikat B2 dari goethe.de: Lesen 65 menit, Hören sekitar 40 menit, Schreiben 75 menit (Forumbeitrag dan formelle Nachricht), Sprechen 15 menit sebagai Paarprüfung (kurzer Vortrag dan Diskussion). TestDaF dari goethe.de: Leseverstehen 60 menit, Hörverstehen sekitar 40 menit, Schriftlicher Ausdruck 60 menit, Mündlicher Ausdruck computergestützt (tiga dari tujuh tugas ditampilkan). TOEFL: tulis dan bicara memakai nama tugas resmi (Write an Email, Write for an Academic Discussion, Take an Interview) dari ets.org. Bacaan, menyimak, dan durasinya belum disesuaikan dengan TOEFL iBT 2026. ALPT: lima bagian sesuai arabacademy.com (menyimak, membaca, tata bahasa, menulis, berbicara). Tata bahasa berbentuk mencari bagian kalimat yang salah. ALPT disebut adaptif dan durasinya belum bisa dipastikan. Data per merek ada di `per` pada `UJIAN_MOCK`, dan dibaca lewat `dataUjian(bahasa, merek)`.

### Roadmap
Urutan unit ada di `content/roadmap.js`. Isi materi mengikuti urutan itu. Roadmap ini rancangan bergaya CEFR, bukan silabus resmi.

### Standar pelajaran (patokan: A0)
1. Penjelasan singkat dan satu contoh.
2. Tujuan yang bisa diukur.
3. Minimal 5 kata, masing-masing dengan arti dan suara.
4. Dialog minimal 2 baris dengan terjemahan.
5. Satu tips dan satu kesalahan umum.
6. Latihan bertahap: mengenali, menyimak, memilih, mengetik.
Data diisi lewat fungsi `D` di `content/dalam.js`.
- Dalil C1 (ar77 sampai ar85): disalin otomatis dari naskah OpenITI Jurumiyah Shamela 11371, Mutammimah Shamela 4234, dan Alfiyah Shamela 8522. Terjemahan maknanya ditulis model, perlu ditinjau.

### Standar pendalaman (berlaku untuk A0, A1, dan level berikutnya)
Setiap pelajaran wajib punya:
1. Minimal 3 poin penjelasan tambahan.
2. Minimal 18 kosakata berarti; kata baru dipakai dalam kalimat contoh atau dialog.
3. Minimal 8 kalimat contoh tambahan dengan terjemahan, selain dialog.
4. Minimal 17 soal dengan alasan jawaban.
5. Sesi bertahap: Kenalan, Menyimak, Mencocokkan, Susun kalimat, Bicara, Ulangan, disertai ulangan adaptif (`content/optimasi.js`).

Cara menambah: A0 lewat `DALAM_A0`, A1 dan A2 lewat `PA1` di `content/a1dalam.js` dan `content/a2dalam.js` (B1 di `content/b1dalam.js`, B2 di `content/b2dalam.js`). Tambahkan isi baru di akhir agar progres lama tidak bergeser. Level baru juga didaftarkan pada syarat sesi di `content/sesi.js`.

Status standar v105 dilihat dengan `node tools/cek_materi.js` (dicicil). Status standar lama: A0 memenuhi. A1 Inggris dan Jerman memenuhi. A1 Arab memenuhi (teks Arab ditulis model, perlu ditinjau penutur ahli). A2 memenuhi (ketiga bahasa). Teks Arab dan Jerman ditulis model, perlu ditinjau penutur ahli. B1 memenuhi (ketiga bahasa). B2 memenuhi (ketiga bahasa). Teks B2 Jerman dan Arab ditulis model, perlu ditinjau penutur ahli. C1 memenuhi (ketiga bahasa, content/c1dalam.js), teks Jerman dan Arab perlu ditinjau penutur ahli. C2 memenuhi (ketiga bahasa, content/c2dalam.js), teks Jerman dan Arab perlu ditinjau penutur ahli.

### Nilai latihan (menu "Nilai", `content/nilai.js`)
Tanpa LLM dan tanpa server. Tiga cara, ditambah satu opsional:
1. Terjemahan: dibandingkan dengan kalimat acuan dari `TEXT`. Toleran terhadap huruf besar, tanda baca, harakat (Arab), dan typo satu-dua huruf. Kata yang kurang, kata berlebih, dan urutan yang salah ditunjukkan.
2. Rubrik tulisan: empat kriteria, tiap kriteria empat tingkat. Skor dihitung dari pilihan pengguna dan bersifat perkiraan latihan.
3. Umpan balik: daftar `UMPAN` yang ditulis manual per bahasa, muncul bila kata kunci acuan terlewat. Daftar ini masih kecil dan perlu diperluas.
4. Bicara offline: transkripsi Whisper-tiny lewat @huggingface/transformers 3.0.0 dari CDN, dimuat hanya saat dipakai. Model diunduh sekali dan disimpan di browser. Memerlukan internet untuk unduhan pertama. Penilaian pelafalan (DTW) belum dibuat.
Nilai hanya dicatat sebagai `write` atau `speak` di Paspor, tidak mengubah status "Dikuasai".
Pembaruan v104 (`content/tambah.js`): kosakata 30 pelajaran A1 Inggris dan Jerman menjadi minimal 18 kata. Level lain dan bahasa Arab belum ditambah.

Pembaruan v106 tahap 1 (`content/aman.js`): gabung backup mencakup progres sesi, cadangan otomatis sebelum impor, dan tombol pulihkan. Sisa v106: audit materi dan versi skema database.

Pembaruan v106 tahap 2 (`content/a1en.js`): 15 pelajaran A1 Inggris memenuhi ambang pendalaman. Belum ditinjau ahli.

Pembaruan v106 tahap 3 (`content/a1de.js`): 15 pelajaran A1 Jerman memenuhi ambang pendalaman. Belum ditinjau ahli.

Pembaruan v106 tahap 4 (`content/a1ar.js`): ar7, ar8, ar20, dan ar35 sampai ar38 memenuhi ambang pendalaman. Perlu ditinjau ahli nahwu.

Pembaruan v106 tahap 5 (`content/a2lanjut.js`): en2, en8, en16, de3, de4, de8, ar2, ar9 memenuhi ambang pendalaman. A1 Arab ar39 sampai ar45 masih tertunda. Perlu ditinjau ahli.

Pembaruan v106 tahap 6 (`content/a1ar2.js`): ar39 sampai ar45 memenuhi ambang, sehingga 45 pelajaran A1 lengkap menurut checker. Perlu ditinjau ahli.

Pembaruan v118 (`content/c2en.js`, `c2de.js`, `c2ar.js`): 45 pelajaran C2 sampai ambang pendalaman (tiap pelajaran +6 kosakata, +4 contoh, +5 soal). Teks Jerman dan Arab ditulis model, perlu ditinjau penutur ahli.

Pembaruan v119 (`content/a0lengkap.js`): 27 pelajaran A0 sampai ambang pendalaman, sehingga 300 pelajaran memenuhi menurut checker. Teks Jerman dan Arab ditulis model, perlu ditinjau penutur ahli.

Pembaruan v120: versi skema data (`content/skema.js`, data lama disalin ke kunci `pra_migrasi`) dan validator `tools/cek_konten.js`. Belum diuji di browser. Validator menemukan 60 soal ganda yang belum diganti (indeks soal dipakai kartu review, jadi ganti di tempat, jangan dihapus).

Pembaruan v121 (`content/ganti.js`): 60 soal ganda diganti di posisi yang sama. Teks Jerman dan Arab perlu ditinjau penutur ahli.

Pembaruan v122 (`content/mesin.js`, roadmap v107 tahap 1): skor bukti per unit (akurasi, pilihan, ketik, jeda hari), jenis kesalahan ketik (urutan, preposisi, ejaan atau bentuk kata), dan halaman Kelemahan. Jawaban sebelum v122 tidak punya jenis soal, jadi hanya dihitung untuk akurasi dan jeda. Status "Dikuasai" belum diubah. Belum dikerjakan: Grammar Graph 2.0 (prasyarat masih mengikuti urutan roadmap), Adaptive SRS 2.0, Placement multidimensi.

Pembaruan v123 (`content/srs.js`, roadmap v107 tahap 2): jeda review memperhitungkan riwayat lupa, retensi per kartu, keterlambatan yang tetap berhasil diingat, dan pemakaian petunjuk. Kartu tata bahasa memakai variasi soal setelah dua kali benar. Kata yang salah di sesi masuk antrean review. Angka pengali adalah pilihan awal dan belum diuji pada data pengguna. Belum dikerjakan: Grammar Graph 2.0, Placement multidimensi.

Pembaruan v124 (`content/peta.js`, roadmap v107 tahap 3): peta konsep lintas level dan tes penempatan empat aspek (tata bahasa, kosakata, membaca, menyimak). Batasan: gugus dibentuk dari judul materi, sehingga tidak semua unit masuk; prasyarat antarkonsep belum dipetakan; soal penempatan diambil dari materi pelajaran; menulis dan bicara belum diukur. Peta dan tes perlu ditinjau ahli.

Pembaruan v125 (`content/lab.js`, roadmap v108 tahap 1): Laboratorium per unit: baca tiga mode, susun kalimat, dikte, menulis dengan kata sasaran, rekam dan bandingkan suara. Belum dikerjakan: analisis subjek, predikat, klausa, dan kasus; transformasi kalimat; minimal pairs; latihan menyimak inti dan rincian; penilaian tata bahasa tulisan dan pelafalan. Tulisan disimpan di browser dan belum ikut cadangan.

Pembaruan v126 (`content/pelatih.js`, roadmap v109 tahap 1): halaman Rencana belajar (waktu dan hari, tugas harian beralasan, perkiraan progres). Review memakai antrean SRS yang ada. Perkiraan waktu per tugas adalah nilai awal yang belum diuji. Belum dikerjakan: latihan soal yang dipersonalisasi dan Milestone Assessment.

Pembaruan v127 (`content/asesmen.js`, roadmap v109 tahap 2): latihan personal (sampai 10 soal dari unit terlemah) dan asesmen per level (satu soal per unit, maksimal 20, ambang latihan 80%). Soal berasal dari soal pelajaran yang sudah ada, belum ada soal baru, dan asesmen tidak membuka level. Ambang belum divalidasi.

Pembaruan v128 (`content/transfer.js`, sisa roadmap v108): 6 pasangan bunyi mirip, 4 transformasi kalimat, dan 1 teks menyimak inti dan rincian per bahasa. Jumlahnya masih contoh awal dan belum ditinjau penutur asli. Belum dikerjakan: analisis fungsi kalimat serta penilaian tata bahasa tulisan dan pelafalan.

Pembaruan v129 (`content/matang.js`, roadmap v110 tahap 1): tulisan Laboratorium ikut ekspor, impor, dan cadangan otomatis; fokus papan ketik dipertahankan; aria-current dan aria-expanded pada navigasi; Esc menutup menu; Enter mengirim jawaban di Asesmen dan Latihan transfer. Belum diuji dengan pembaca layar.

Pembaruan v130 (`tools/cek_regresi.py`, roadmap v110 tahap 2): tes browser membuka semua halaman di tiga bahasa dan memeriksa error, halaman kosong, teks rusak, simbol terlarang, lebar layar 360px, serta penyimpanan. Halaman Latihan tata bahasa tidak lagi error untuk bahasa Arab (soalnya memang belum ada). Tes ini belum mencoba semua tombol.

Pembaruan v131 (`content/privasi.js`, roadmap v110 tahap 3): halaman Penyimpanan dan privasi (ukuran data, kapan data keluar perangkat, ekspor, hapus model suara, hapus semua data). sw.js kini hanya menghapus cache lama milik Fluenta.

Pembaruan v132 (`sw.js`, roadmap v110 tahap 4): berkas inti disajikan dari cache lebih dulu agar buka ulang lebih cepat. Akibatnya, setiap perubahan berkas WAJIB menaikkan nomor versi C di sw.js; pembaruan terlihat pada pembukaan berikutnya.

Pembaruan v133 (`content/pasang.js`, roadmap v110 tahap 5): ikon 192px dan maskable, tombol pasang di halaman Data, BACA.txt diperbarui. Belum diuji pemasangannya di HP. Belum dikerjakan dari v110: Content Package Manager dan pemuatan materi per bahasa.

Pembaruan v134 (`content/paket.js`, roadmap v110 tahap 6): status paket offline, ringkasan materi per bahasa, dan hapus progres per bahasa dengan cadangan otomatis. Memasang atau mencopot materi per bahasa belum dibuat.

Pembaruan v135 (`content/isi.js`): latihan transfer menjadi 10 pasangan bunyi, 8 transformasi, dan 2 teks menyimak per bahasa; tab Fungsi kalimat (3 kalimat per bahasa); 5 soal baru untuk asesmen A1 dan A2 per bahasa. Level lain belum punya soal baru. Belum ditinjau ahli.

Pembaruan v136 (`content/periksa.js`): pemeriksaan tata bahasa daring di Laboratorium, tab Tulis, lewat API publik LanguageTool (atas permintaan pengguna, dengan tautan sumber). Belum diuji terhadap server asli.

Pembaruan v137 (`content/suara_alami.js`): suara natural opsional untuk Inggris (LJSpeech, domain publik) dan Jerman (Thorsten, CC0) lewat Piper di browser, dengan kredit di halaman Data. Arab belum, lisensi suaranya tidak jelas. Belum diuji dengan unduhan model asli.

---

# Deploy ke GitHub Pages (versi 0.1.139)

1. Unggah isi folder ini ke akar repositori (branch `main`), termasuk `.nojekyll`.
2. Buka Settings → Pages, pilih **Deploy from a branch**, `main`, `/ (root)`.
3. Buka alamat yang diberikan GitHub, lalu pasang lewat menu Data.

Setiap rilis: naikkan konstanta `C` di `sw.js`, lalu jalankan pemeriksa di `tools/`.
Progres pengguna tersimpan per alamat; dari versi lokal, pindahkan lewat Ekspor dan Impor JSON.

## Catatan C1/C2 (v146)

Masalah: soal C1/C2 terlalu mudah. Di bahasa Inggris sekitar 88% soal pilihan ganda (umumnya 3 pilihan),
banyak yang hanya menguji arti kata. 15 unit per level juga sedikit.
Rencana:
1. Ubah soal C1/C2: teks 250-400 kata + inferensi, parafrase, koreksi kesalahan, tulisan bebas berrubrik.
2. Sesudah itu tambah unit (target 30 per level).
Selesai (v146): 11 unit C1 Inggris (Inversi, Mixed conditional, Penanda wacana, Substitusi so, Pelesapan, Klausa partisip, Pembendaan, Kolokasi, Idiom, Presentasi, Menyimak kuliah) di content/c1lanjut.js.
Latihan lama masih ada di unit tersebut.
Selesai (v147): 4 unit sisa C1 Inggris (Negosiasi, Esai argumen, Menulis laporan, Membaca kritis). Kini 15 unit C1 Inggris punya latihan lanjut.
Selesai (v148): C2 Inggris en6 dan en23, C1 Jerman de6, C1 Arab ar6; posisi jawaban benar kini bervariasi. Teks Jerman dan Arab perlu ditinjau penutur ahli.
Selesai (v149): C2 Inggris en24, en100, en101, en102.
Belum: unit lainnya dari C2 Inggris, C1/C2 Jerman dan Arab, penambahan unit.

Selesai (v150): C2 Inggris en103, en104, en105, en106.
Belum: C2 Inggris en107 sampai en111, C1/C2 Jerman dan Arab, penambahan unit.

Selesai (v151): C2 Inggris en107 sampai en111. Semua 15 unit C2 Inggris kini punya latihan lanjut.
Belum: C1/C2 Jerman dan Arab (selain de6, ar6), penambahan unit, tinjauan ahli.

Selesai (v152): C1 Jerman de22, de23, de78, de79. Teks perlu ditinjau penutur ahli.
Belum: C1 Jerman de80 sampai de89, C1 Arab selain ar6, C2 Jerman/Arab (cek), penambahan unit.

Selesai (v153): C1 Jerman de80, de81, de82, de83. Teks perlu ditinjau penutur ahli.

Selesai (v154): C1 Jerman de84, de85, de86, de87, de88, de89. Teks perlu ditinjau penutur ahli.

Selesai (v155): C2 Jerman de12, de24, de25, de90, de91, de92 (latihan lanjut di content/c1lanjut.js). Teks perlu ditinjau penutur ahli.

Selesai (v156): C2 Jerman de93 sampai de101. Kini semua 15 unit C2 Jerman punya latihan lanjut. Teks perlu ditinjau penutur ahli.

Selesai (v157): C1 Arab ar24, ar25, ar77, ar78, ar79, ar80. Teks perlu ditinjau penutur ahli.
Selesai (v158): C1 Arab ar81, ar82, ar83, ar84, ar85, ar86, ar87, ar88. Teks perlu ditinjau penutur ahli.
Selesai (v159): teks bacaan C1 Arab (ar6, ar24, ar25, ar77 sampai ar88) diperpanjang hingga minimal 250 kata. Teks baru perlu ditinjau penutur ahli.
Belum: C2 Arab (ar12, ar26, ar27, ar89 sampai ar100), penambahan unit, tinjauan ahli.

Selesai (v160): C2 Arab ar12, ar26, ar27 (bacaan minimal 250 kata). Teks perlu ditinjau penutur ahli.
Belum: C2 Arab ar89 sampai ar100, penambahan unit, tinjauan ahli.

Selesai (v161): C2 Arab ar89, ar90, ar91. Teks perlu ditinjau penutur ahli.
Belum: C2 Arab ar92 sampai ar100, penambahan unit, tinjauan ahli.

Selesai (v162): C2 Arab ar92, ar93, ar94. Teks perlu ditinjau penutur ahli.
Belum: C2 Arab ar95 sampai ar100, penambahan unit, tinjauan ahli.

Selesai (v163): C2 Arab ar95, ar96, ar97. Teks perlu ditinjau penutur ahli.
Belum: C2 Arab ar98 sampai ar100, penambahan unit, tinjauan ahli.

Selesai (v164): C2 Arab ar98, ar99, ar100. Teks perlu ditinjau penutur ahli.
Belum: penambahan unit, tinjauan ahli.

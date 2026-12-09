# DESIGN.md: arah desain situs MV Nautilus

Pegangan setiap kali situs ini diubah. Isinya apa yang dipilih dan kenapa, supaya perubahan berikutnya tidak melenceng ke tampilan generik.

## Untuk siapa dan di mana

Pengunjung pameran Tugas Merancang Kapal: dosen, penguji, mahasiswa, dan tamu umum. Situs tampil di dua tempat: TV booth (mode Presentasi, dibaca dari 1 sampai 2 meter) dan HP pengunjung yang memindai QR.

Design Read: situs pameran satu halaman untuk satu desain kapal, bahasa visual "malam di laut" yang tenang dan elegan.
Dial: ENERGY 2 / RHYTHM 2 / MOTION 3

- ENERGY 2: kapal yang jadi pusat perhatian, bukan dekorasi. Tenang, tapi tidak steril.
- RHYTHM 2: sebagian besar bagian memakai kolom teks yang sama; ada beberapa jeda yang sengaja berbeda (perjalanan 3D yang menempel di layar, pembanding gambar, galeri geser, blok standar dengan latar lain).
- MOTION 3: perjalanan kapal 3D digerakkan oleh scroll, karena itu cara paling jelas untuk menunjukkan ramp, geladak, dan alat keselamatan berurutan. Gerak lain dibuat pelan dan semuanya berhenti bila perangkat meminta animasi dikurangi.

## Pilihan dan alasannya

| Pilihan | Alasan |
|---|---|
| Latar navy hampir hitam (#070D18) | Laut malam; render kapal yang terang menonjol, dan TV booth tidak menyilaukan di ruang pameran. |
| Emas champagne (#C9A96E) sebagai satu-satunya aksen | Mengingatkan pada kuningan dan lampu navigasi kapal. Dipakai hanya untuk penanda: garis, angka penting, status. |
| Cormorant Garamond untuk judul | Serif klasik memberi kesan dokumen rancangan dan tradisi maritim, berbeda dari situs teknologi pada umumnya. |
| Manrope untuk teks | Sans yang tetap terbaca di ukuran kecil dan di HP, pasangan netral untuk serif judul. |
| Huruf kapital berjarak lebar | Dipakai untuk label kecil seperti pada lembar gambar teknik (judul lembar, keterangan ukuran). Temuan audit 001 no. 8 masih terbuka soal mengurangi pemakaiannya. |
| Sudut tajam, tanpa bayangan besar | Selaras dengan garis gambar teknik. Bayangan hanya di sertifikat hak cipta, supaya terlihat sebagai dokumen fisik. |
| Garis tipis sebagai pemisah, bukan kartu | Data kapal dibaca seperti tabel spesifikasi, bukan katalog produk. |
| Tiga kolom Keunggulan (2 ramp, 390 tempat, GM 2,00 m) | Tiga angka itu menjawab tiga pertanyaan pertama pengunjung: bagaimana kendaraan naik, apakah aman, apakah stabil. Ukurannya sama karena bobot ketiganya setara. |
| 47 batang di blok Standar | Satu batang untuk satu butir aturan yang diperiksa; emas = memenuhi, arsir = tidak berlaku. |
| Motif titik tengah ( · ) | Pemisah yang dipakai di seluruh situs (judul, label bab, footer). Tidak memakai tanda pisah panjang. |
| Gelap tanpa tombol mode terang | Situs dibuat untuk TV booth di ruang pameran dan render malam hari; mode terang akan melemahkan render kapal. |

## Aturan isi

- Semua angka berasal dari data desain kelompok (rencana umum, perhitungan stabilitas, tabel pemenuhan IMO/BKI). Angka baru wajib ada sumbernya.
- Tidak ada testimoni, logo mitra, atau klaim yang tidak bisa ditunjukkan buktinya.
- Bahasa Indonesia baku dan langsung. Hindari kata promosi seperti "revolusioner" atau "canggih".

## Pemeriksaan

Audit dengan antislop (github.com/miqdadbadjuber/anti-slop): laporan pertama di `../anti-slop/audit-001-2026-12-09.md`.

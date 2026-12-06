# MV Nautilus

Ferry Ro-Ro Ketapang–Gilimanuk. Kelompok 7, Tugas Merancang Kapal 2026, Teknik Perkapalan Universitas Indonesia.

Situs: https://datsplaystation-glitch.github.io/mv-nautilus/

## Menyiapkan layar pameran

1. Buka alamat ini di Chrome atau Edge pada laptop yang tersambung ke TV:
   https://datsplaystation-glitch.github.io/mv-nautilus/?pameran
2. Biarkan terbuka beberapa menit dengan internet menyala. Pada kunjungan pertama, semua bahan
   (model 3D, gambar, film 1080p, sekitar 60 MB) disimpan di laptop. Setelah itu web tetap jalan
   walau internet di lokasi putus.
3. Tekan **F** untuk layar penuh (tekan F lagi untuk keluar).
4. Web berjalan sendiri: menyusuri semua bagian, memutar cuplikan film tanpa suara, lalu mengulang.
   Kalau pengunjung menyentuh layar atau menggerakkan tetikus, web berhenti dan bisa dijelajahi.
   Setelah 45 detik tanpa sentuhan, presentasi mulai lagi.
5. Di layar ada kode QR besar supaya pengunjung bisa membuka web di HP mereka.

Supaya layar tidak mati selama pameran:

- Matikan mode tidur/hemat daya laptop (Windows: Settings → System → Power; macOS: System Settings → Lock Screen / Energy).
- Sambungkan laptop ke listrik.
- Web juga meminta layar tetap menyala (fitur Screen Wake Lock), tapi pengaturan laptop tetap perlu dimatikan.

Di mode pameran, web memuat ulang dirinya kira-kira tiap 3 jam di akhir putaran, dan memuat ulang otomatis
kalau tampilan 3D macet. Tidak ada yang perlu ditekan.

Tombol **Presentasi** di pojok kanan atas (atau "Mode presentasi" di bagian bawah halaman) menjalankan tur yang sama
tanpa alamat `?pameran`, tapi tanpa unduhan offline dan tanpa mulai otomatis.

## Catatan teknis

- Satu halaman statis (`index.html`), tanpa proses build. Pustaka three.js r128 dimuat dari CDN.
- `sw.js` adalah service worker untuk mode offline. Kalau mengganti isi file video, beri nama file baru
  atau ubah `VERSI` di `sw.js`, karena video disimpan sekali dan tidak diunduh ulang.
- Gambar tersedia dalam dua ukuran (`nama.jpg` 1280 px dan `nama-1920.jpg` 1920 px); browser memilih sendiri sesuai layar.
- Film: `video/mv-nautilus-1080.mp4` (1080p, untuk laptop dan TV) dan `video/mv-nautilus.mp4` (720p, untuk HP).

# Legend of Rakshaka — Website pengenalan

Website satu halaman memakai HTML, CSS, dan JavaScript murni. Tidak memerlukan npm, framework, koneksi internet, atau database.

## Membuka website

Klik dua kali `index.html` untuk membuka langsung di browser.

Untuk preview melalui server lokal, jalankan dari folder `Website`:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Buka http://127.0.0.1:4173 di browser. Hentikan server dengan Ctrl+C.

## Mengedit

- `index.html`: teks pengenalan, navigasi, bagian dunia, kartu pusaka, dan informasi pengembangan.
- `styles.css`: warna, layout desktop/HP, font, dan animasi sprite.
- `script.js`: deskripsi karakter/pusaka, dialog galeri, menu HP, kontrol musik, dan kunang-kunang.
- `assets/`: salinan aset game yang dipakai website; semua URL relatif agar folder bisa dipindahkan.
- `ASSETS.md`: asal aset, ukuran sprite, dan lisensi font.

Musik awalnya mati dan hanya diputar setelah pengunjung menekan tombol. Musik berhenti ketika tab disembunyikan. Animasi menghormati pengaturan reduced motion. Dialog mendukung Escape dan mengembalikan fokus ke tombol pembukanya.

## Catatan konten

Visual lingkungan adalah komposisi aset game, bukan screenshot gameplay. Teks merupakan copy pengenalan berdasarkan aset; bagian cerita, deskripsi karakter, dan status pengembangan dapat disesuaikan dengan versi game final. Tidak ada tautan demo, trailer, media sosial, atau tanggal rilis rekaan. Tambahkan informasi resmi tersebut di bagian penutup setelah tersedia.

Untuk hosting statis kelak, unggah seluruh isi folder `Website`, termasuk `assets`. Website belum dipublikasikan. Sebelum publikasi, pastikan izin distribusi semua aset sesuai sumber aslinya; lisensi font tersedia di `assets/OFL.txt`.

Seluruh teks memakai Pixelify Sans. Lapisan kunang-kunang melekat pada keseluruhan dokumen dan ikut bergulir bersama halaman (280 tersebar dari atas hingga footer di desktop, 140 di HP), tidak menghalangi klik, berhenti saat tab tidak aktif, dan disembunyikan pada pengaturan reduced motion. Semua pusaka ditampilkan tanpa filter kategori.

Versi HP menggunakan `assets/hero-mobile-portrait.png` melalui elemen picture pada lebar <=700px. Hero memakai tinggi fleksibel, pilihan bestiarium dua kolom, kartu pusaka memiliki lebar minimum nol, serta target sentuh >=44px untuk kontrol utama. Pemeriksaan kode responsif dilakukan; preview visual browser belum terverifikasi karena akses file lokal diblokir kebijakan browser.

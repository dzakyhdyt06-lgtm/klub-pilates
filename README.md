# Website Klub for Pilates

Website booking kelas reformer dengan denah studio pixel yang ikut berubah sesuai booking.

| File | Isi |
|---|---|
| `index.html` | Website publik (layout ala Ruang Lentur): studio 3D clay bersalju, kartu kelas, jadwal 7 hari, pilih alat, kirim booking ke WhatsApp, FAQ, lokasi |
| `admin.html` | Dashboard admin: ringkasan, jadwal kelas, daftar booking, pengaturan |
| `config.js` | Nomor WA, jumlah reformer, dan web config Firebase (semua nilai publik) |
| `firestore.rules` | Aturan keamanan database (ditempel di Firebase Console) |

Selama `config.js` belum diisi, website dan dashboard jalan dalam **mode demo** (data contoh).

## Cara kerja booking

1. Pengunjung pilih kelas dan nomor reformer, isi nama + nomor WA, lalu tekan kirim.
2. Reformer langsung ditahan di database (`holds`) dan data booking disimpan (`bookings`, hanya admin yang bisa baca). Kalau dua orang menekan bersamaan, yang kedua ditolak.
3. Pengunjung diarahkan ke WhatsApp admin dengan pesan booking + kode booking.
4. Setelah transfer masuk, admin tekan **Lunas** di dashboard. Kalau tidak dibayar, admin bisa **Batalkan**, atau bersihkan hold kedaluwarsa di tab Pengaturan.

Pembayaran masih transfer manual. Pembayaran otomatis (Midtrans) bisa ditambah belakangan.

## Setup (sekali saja)

### 1. Firebase (gratis, tanpa kartu)
1. Buka https://console.firebase.google.com, **Add project**, beri nama misalnya `klub-pilates`.
2. **Build > Firestore Database > Create database**, lokasi `asia-southeast2 (Jakarta)`, mode production.
3. Tab **Rules**: hapus isinya, tempel isi `firestore.rules`, ganti `EMAIL_ADMIN@gmail.com` dengan email admin, lalu **Publish**.
4. **Build > Authentication > Get started > Email/Password > Enable**. Tab **Users > Add user**: email admin yang sama + password.
5. **Project settings (ikon gear) > Your apps > Web (`</>`)**, daftarkan app, salin objek `firebaseConfig`.
6. Tempel ke `config.js` di bagian `firebase:`. Isi juga `wa:` dengan nomor WA admin (contoh `6281234567890`).

### 2. GitHub Pages
1. Buat repo baru **Public** di GitHub (centang *Add a README*), misalnya `klub-pilates`.
2. Buka `https://github.com/<username>/klub-pilates/upload/main`, upload `index.html`, `admin.html`, `config.js`. Pastikan namanya persis `index.html` (bukan `index (1).html`).
3. **Settings > Pages > Deploy from a branch > main / (root) > Save**. Tunggu 1–2 menit.
4. Website: `https://<username>.github.io/klub-pilates/`, dashboard: `.../admin.html`.
5. Di Firebase: **Authentication > Settings > Authorized domains > Add domain** `<username>.github.io`.

### 3. Isi jadwal pertama
1. Buka `admin.html`, login.
2. Tab **Pengaturan**: isi harga per kelas dan lama tahan reformer.
3. Tab **Jadwal**: tambah kelas untuk hari ini, lalu **Salin jadwal hari ini ke 7 hari berikutnya**.

## Ruangan & kelas
Setiap kelas punya `room`: `reformer`, `tower`, `hotmat`, atau `yoga`. Jumlah alat per ruangan diatur di `config.js` (`beds`, `towers`, `hotMats`, `yogaMats`). Di admin, pilih ruangan saat menambah kelas. Suasana Natal diatur lewat `christmas` di `config.js`.

## Yang masih perlu dari studio
- Nomor WhatsApp admin, harga kelas, jam buka, nomor unit di Sakura Square
- Nama kelas dan jadwal asli
- Foto studio versi kecil (di bawah 2 MB) untuk bagian "Cara booking"
- Daftar ruangan asli kalau denah pixel mau dibuat mirip studio

## Virtual Studio (karakter customer)
- Di bagian Studio ada tombol "Mainkan karakter": customer memilih karakter (Female/Male, 3 baju, warna kulit, hijab), lalu menggerakkannya dengan joystick (HP) atau panah/WASD (laptop).
- Dekati alat lalu tekan Interact (atau E) untuk sesi 3 gerakan. Tombol T-pose dan Selesai tersedia.
- Pilihan karakter disimpan di browser customer dan ikut tersimpan di booking (field `av`), jadi alat yang sudah dibooking tampil memakai karakter pemiliknya.
- Jika memakai Firebase, pakai `firestore.rules` versi ini (sudah mengizinkan field `av`).

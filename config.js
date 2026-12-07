// Pengaturan publik website Klub for Pilates.
// Semua nilai di sini aman dilihat orang lain (bukan kunci rahasia).
window.KLUB_CONFIG = {
  // Nomor WhatsApp admin, format internasional tanpa + dan tanpa spasi. Contoh: "6281234567890"
  wa: "",

  // Jumlah alat per ruangan (dipakai di gambar 3D, booking, dan dashboard)
  beds: 6,       // reformer
  towers: 2,     // tower
  hotMats: 6,    // mat di Hot Mat Studio
  yogaMats: 8,   // mat di Yoga Room

  // Suasana Natal di gambar studio: true = selalu, false = mati, hapus baris = otomatis tiap Desember
  christmas: true,

  // Berapa menit reformer ditahan sebelum dibayar (bisa diubah juga di admin > Pengaturan)
  holdMinutes: 120,

  // Tempel "firebaseConfig" dari Firebase Console > Project settings > Your apps > Web app.
  // Selama masih null, website berjalan dalam mode demo.
  firebase: null
  // firebase: {
  //   apiKey: "...",
  //   authDomain: "....firebaseapp.com",
  //   projectId: "...",
  //   storageBucket: "....appspot.com",
  //   messagingSenderId: "...",
  //   appId: "..."
  // }
};

# N'Charm Store 🌸
Website E-Commerce Aksesoris (Keycharm, Strap Handphone, Resin Keycharm)

**Live Demo:** https://nailafauziahyulianti-arch.github.io/E--Commerce-sederhana-Naila-Fauziah-Yulianti/
**Repository:** (tambahkan link repo GitHub di sini)

Tugas Akhir — Mata Kuliah KAIT II, Program Studi Administrasi Bisnis, Semester Genap 2025/2026

---

## 1. Business Overview

### 1.1 Nama Bisnis & Deskripsi
**N'Charm Store** adalah toko online yang menjual aksesoris handmade dan curated berupa gantungan kunci (keycharm), tali strap handphone, dan keycharm resin handmade. Target produk ditujukan untuk pelajar dan mahasiswi yang ingin mempercantik tas, kunci, dan ponsel mereka dengan aksesoris bergaya kawaii/pastel yang terjangkau.

### 1.2 Value Proposition
- Produk unik dan handmade (khususnya lini resin) yang sulit ditemukan di toko aksesoris umum
- Harga terjangkau (Rp 15.000–Rp 55.000) sehingga ramah kantong pelajar/mahasiswa
- Desain dan branding yang konsisten, ceria, dan estetik (tema pink pastel)
- Pengalaman belanja online yang mudah: filter kategori, pencarian produk, dan checkout sederhana

### 1.3 Target Market & Segmentasi Pelanggan
| Segmentasi | Deskripsi |
|---|---|
| Demografis | Perempuan, usia 15–25 tahun, pelajar SMA & mahasiswa |
| Geografis | Awal fokus Bandung & Jawa Barat, dapat berkembang ke seluruh Indonesia via pengiriman online |
| Psikografis | Menyukai estetika kawaii/pastel, aktif di media sosial (Instagram/TikTok), suka koleksi aksesoris kecil |
| Perilaku | Pembeli impulsif untuk barang harga rendah, sensitif terhadap diskon dan konten visual produk |

### 1.4 Analisis Pasar & Kompetitor
Pasar aksesoris kecil (keycharm, strap HP) di Indonesia tumbuh seiring tren self-decoration dan budaya "personal styling" gadget, banyak dipicu oleh tren K-pop dan budaya Jepang/Korea. Kompetisi datang dari:

- **Toko sejenis di marketplace** (Shopee, TikTok Shop) dengan harga sangat kompetitif namun kualitas bervariasi
- **Brand lokal handmade** dengan diferensiasi pada keunikan desain resin

**Keunggulan kompetitif N'Charm Store:** kualitas konsisten, deskripsi produk detail, foto produk jelas, serta pengalaman website sendiri yang membangun kepercayaan dan branding jangka panjang dibanding hanya berjualan di marketplace.

### 1.5 Strategi Manajemen Produk & Katalog
Produk dikelompokkan ke dalam 3 kategori agar mudah dinavigasi:
1. **Keycharm** — gantungan kunci dengan berbagai motif (bunga, doggie, pompom, trinket)
2. **Strap Handphone** — tali gantungan ponsel dengan berbagai bahan dan motif
3. **Resin Keycharm** — produk resin handmade premium (harga lebih tinggi, daya tarik utama brand)

Setiap produk dilengkapi: foto, deskripsi menarik (storytelling singkat), rating & jumlah ulasan, label penanda (Baru/Diskon/Terlaris) untuk mendorong urgensi pembelian, serta harga coret untuk produk diskon.

### 1.6 Model Bisnis & Revenue Stream
- **Model:** B2C (Business to Consumer) — direct-to-consumer melalui website sendiri
- **Revenue stream utama:** penjualan langsung produk fisik
- **Potensi tambahan ke depan:** bundling produk (paket hemat 3 item), pre-order desain custom, dan kerja sama affiliate dengan micro-influencer

### 1.7 Strategi Harga, Promosi, dan Diskon
- **Strategi harga:** cost-plus pricing dengan margin disesuaikan kategori — produk resin handmade dipatok lebih tinggi karena waktu produksi dan bahan baku lebih mahal
- **Promosi:** label "Diskon" pada produk tertentu untuk meningkatkan konversi, label "Terlaris"/"Baru" untuk social proof, serta promosi melalui Instagram (@ncharm.store)
- **Diskon:** diterapkan langsung di kartu produk (harga coret vs harga akhir) agar transparan dan mendorong urgensi beli

### 1.8 Proses Checkout & Simulasi Payment Gateway
Alur checkout pada website:
1. Pelanggan menambahkan produk ke keranjang (cart) — tersimpan di `localStorage` browser
2. Pelanggan membuka drawer keranjang untuk meninjau, mengubah jumlah (qty), atau menghapus item
3. Klik **Checkout Sekarang** menuju halaman `checkout.html`
4. Mengisi data pengiriman (nama, email, telepon, alamat) dengan validasi form sederhana
5. Memilih metode pembayaran (simulasi): **QRIS via Midtrans**, **Transfer Bank (Virtual Account Midtrans)**, atau **COD**
6. Sistem men-generate nomor pesanan dummy dan menampilkan halaman sukses sebagai simulasi payment gateway

> **Catatan:** Payment gateway pada proyek ini adalah **simulasi (dummy)** untuk keperluan akademik. Pada implementasi nyata, gateway yang direkomendasikan adalah **Midtrans** karena mendukung banyak metode pembayaran lokal (QRIS, VA, e-wallet) dengan dokumentasi API yang baik untuk UMKM Indonesia. Tidak ada transaksi finansial nyata yang diproses.

### 1.9 Rencana SEO, Keamanan, dan Pemeliharaan
**SEO:**
- Penggunaan meta title & description yang relevan dengan kata kunci ("keycharm", "strap handphone", "aksesoris lucu")
- Struktur heading (H1–H3) yang semantik
- Alt text deskriptif pada setiap gambar produk
- URL bersih dan struktur navigasi sederhana

**Keamanan:**
- Pada implementasi produksi, seluruh transaksi pembayaran wajib menggunakan HTTPS dan diproses melalui payment gateway resmi (Midtrans) yang sudah PCI-DSS compliant, sehingga website tidak menyimpan data kartu pelanggan secara langsung
- Validasi input form di sisi client maupun server untuk mencegah data kotor/injeksi
- Data keranjang yang tersimpan di `localStorage` hanya bersifat sementara di perangkat pengguna, tidak berisi data sensitif

**Pemeliharaan:**
- Update katalog produk berkala melalui perubahan data di `js/script.js`
- Pengecekan tautan, gambar rusak, dan kompatibilitas browser secara rutin
- Backup kode melalui version control Git/GitHub

### 1.10 Rencana Penggunaan Data Analytics untuk Pengambilan Keputusan
Website telah dipasangi script **Google Analytics (GA4 dummy)** di `index.html` dan `checkout.html`, serta custom event tracking di `js/script.js` (fungsi `trackEvent`). Metrik yang akan dipantau:

| Metrik | Kegunaan untuk Bisnis |
|---|---|
| **Page Views & Bounce Rate** | Mengukur seberapa menarik halaman beranda; bounce rate tinggi menandakan perlu perbaikan hero section/UX |
| **Add to Cart Rate** | Mengetahui produk mana yang paling diminati untuk dijadikan prioritas stok/promosi |
| **Search Terms** | Memahami kata kunci yang dicari pelanggan untuk menyesuaikan katalog produk baru |
| **Category Filter Usage** | Mengetahui kategori favorit untuk fokus strategi marketing |
| **Begin Checkout vs Purchase (Conversion Rate)** | Mengukur efektivitas funnel checkout; jika banyak yang `begin_checkout` tapi tidak `purchase`, perlu evaluasi form/metode pembayaran |
| **Average Order Value (AOV)** | Dasar strategi bundling atau minimum free-shipping threshold |

Event yang sudah diimplementasikan: `page_view`, `view_item`, `add_to_cart`, `search`, `filter_category`, `begin_checkout`, `purchase`.

---

## 2. Technical Documentation

### 2.1 Struktur Folder
```
├── index.html          # Halaman utama (beranda, katalog, kategori)
├── checkout.html        # Halaman checkout & simulasi payment
├── css/
│   └── style.css        # Seluruh styling (responsive, drawer, modal, checkout)
├── js/
│   └── script.js        # Data produk, cart, filter/search, modal, analytics dummy
├── images/               # Seluruh foto produk & banner
└── README.md             # Dokumentasi ini
```

### 2.2 Fitur Teknis
- **Responsive design** menggunakan CSS Grid (`produk-grid`) dan Flexbox, dengan media query untuk mobile
- **Keranjang belanja** persisten menggunakan `localStorage` (tambah, ubah qty, hapus, total otomatis)
- **Filter & Search** produk berdasarkan kategori dan nama (real-time, tanpa reload halaman)
- **Modal detail produk** menampilkan deskripsi lengkap sebelum tambah ke keranjang
- **Validasi form checkout** sederhana (nama, email, telepon, alamat, metode pembayaran)
- **Simulasi payment gateway** dengan nomor pesanan dummy
- **Smooth scroll** antar section via anchor link
- **Dummy Google Analytics (GA4)** dengan custom event tracking

### 2.3 Teknologi yang Digunakan
HTML5, CSS3 (Flexbox & Grid), JavaScript (Vanilla ES6+) — tanpa framework/library eksternal, sesuai ketentuan tugas.

### 2.4 Cara Menjalankan Secara Lokal
1. Clone repository ini
2. Buka `index.html` langsung di browser, atau gunakan ekstensi "Live Server" di VS Code
3. Tidak memerlukan instalasi dependency apapun

### 2.5 Deployment
Website di-deploy menggunakan **GitHub Pages** dari branch utama repository.

---

## 3. Kontak
**Toko N'Charm**
Jl. Cibolerang No.105, Bandung, Jawa Barat
Email: hello@ncharm.id | Telp: 0819-1827-2127
Instagram: [@ncharm.store](https://instagram.com/ncharm.store)

---
Dibuat untuk memenuhi Tugas Akhir Mata Kuliah KAIT II — Program Studi Administrasi Bisnis.

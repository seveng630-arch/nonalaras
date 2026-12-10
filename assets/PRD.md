# Product Requirements Document (PRD)
**Nama Proyek:** Website Resmi & Katalog Digital Nona Laras (Indonesian Heritage Cuisine)  
**Lokasi Usaha:** Jl. Bali No. 55, Kartoharjo, Kec. Kartoharjo, Kota Madiun, Jawa Timur 63117  
**Jam Operasional:** Setiap Hari, 10.00 – 22.00 WIB  
**Bahasa Antarmuka:** 100% Bahasa Indonesia (dengan mempertahankan ejaan nama hidangan otentik dari buku menu)  
**Target Utama Pengguna:** Pengguna ponsel (pengunjung dari bio Instagram) dan pengguna desktop yang ingin melihat menu, suasana ruangan, serta melakukan reservasi meja maupun acara via WhatsApp.

---

## 1. Latar Belakang & Tujuan Produk
Saat ini Nona Laras mengandalkan halaman tautan sederhana (Linktree) untuk membagi akses promo, reservasi meja, reservasi acara, dan lokasi. Website ini dibangun sebagai **pengalaman editorial satu halaman (*Single-Page Editorial Experience*)** yang memvisualisasikan janji utama merek: *"Makan Mewah Harga Murah — Temukan Jamuan Nusantara di Rumah Nona Laras sejak 2006"*.

### Sasaran Utama
1. Menggantikan tampilan tautan generik dengan antarmuka bertema **Colonial Cream & Heritage Emerald** yang menyatu dengan arsitektur bangunan asli Nona Laras.
2. Menyajikan **94 item makanan dan minuman** dari buku menu resmi ke dalam katalog interaktif berkecepatan tinggi dengan pemilih varian harga dinamis dan fitur *pre-order*.
3. Menyediakan sistem reservasi dua jalur terpisah yang langsung terhubung ke WhatsApp resmi tanpa hambatan pengisian email atau pemilihan nomor meja manual:
   - **Jalur Reservasi Meja Harian:** `+62 823-3845-4845`
   - **Jalur Reservasi Acara:** `+62 813-3007-101`

---

## 2. Arsitektur Teknis & Struktur Direktori

Proyek dibangun menggunakan arsitektur web statis modular **tanpa Node.js atau build tool**, sehingga dapat langsung dijalankan di browser maupun server lokal mana pun.

```text
D:\calaude\nonalaras\
├── index.html          # Struktur semantik 7 seksi utama (100% Bahasa Indonesia)
├── css\
│   └── style.css       # Sistem desain, variabel warna, grid tajam 0-2px, Liquid Glass navbar
├── js\
│   ├── menu-data.js    # Database terstruktur 9 bab (94 item menu asli beserta varian & tag)
│   └── app.js          # Logika katalog, pre-order, kalender kustom, WA generator, GSAP/Lenis
└── assets\
    ├── PRD.md          # Dokumen spesifikasi produk ini
    ├── 1.jpg           # Fasad depan malam/senja (Seksi Lokasi & Identitas)
    ├── 2.jpg           # Sajian meja jamuan penuh (Panel Sticky Menu & Sorotan Menu Baru)
    ├── 3.jpg           # Ruang Utama Heritage indoor (Galeri Suasana 01)
    ├── 4.jpg           # Teras Semi-Outdoor rotan (Galeri Suasana 02 & Panel Kudapan/Minuman)
    └── 5.jpg           # Ruang Kaca Glasshouse (Hero Banner & Galeri Suasana 03)
```

### Library Eksternal (Via CDN)
- **GSAP 3 (`gsap.min.js`) & ScrollTrigger (`ScrollTrigger.min.js`):** Animasi *curtain reveal* gambar, transisi perpindahan bab menu, dan koreografi elemen saat halaman digulir.
- **Lenis (`lenis.min.js`):** *Smooth inertial scrolling* yang lembut di layar sentuh ponsel maupun desktop.
- **SplitType (`index.min.js`):** Pemecahan baris/kata *headline* serif pada bagian Hero.
- **Google Fonts:** *Cormorant Garamond* (judul klasik), *Plus Jakarta Sans* (teks baca & navigasi), dan *JetBrains Mono* (nominal harga & label mikro).

---

## 3. Sistem Desain & Aturan Anti-Generik

### Palet Warna Baku
| Peran Desain | Nama Warna | Nilai HEX / RGBA | Penggunaan |
| :--- | :--- | :--- | :--- |
| Latar Utama | Colonial Cream | `#F6F2EA` | Latar halaman utama, Hero, Buku Menu, Galeri Suasana |
| Latar Sekunder | Warm Tegel Sand | `#EBE3D3` | Bilah filter menu, kartu ulasan, kotak input formulir |
| Blok Kontras | Heritage Emerald | `#1E4D3B` | Pita keunggulan nilai jual, lencana *Andalan Nona*, tombol CTA |
| Struktur Gelap | Deep Charcoal Teak | `#1D1B18` | Teks utama, seksi Reservasi WhatsApp, dan Footer |
| Aksen Rempah | Terracotta Rempah | `#A84A28` | Lencana *Cita Rasa Pedas*, penanda *Menu Baru*, sorotan harga |
| Aksen Ornamen | Antique Brass | `#C29A52` | Garis pembatas tipis `1px`, bintang rating `4,6`, bingkai editorial |
| Kaca Navigasi (Normal) | Liquid Obsidian Glass | `rgba(22, 21, 19, 0.74)` | Kapsul navigasi melayang dengan `backdrop-filter: blur(22px) saturate(180%)` |
| Kaca Navigasi (Ditekan) | Liquid Frost Bloom | `rgba(255, 255, 255, 0.34)` | Efek pendaran putih susu saat disentuh/ditekan agak lama di ponsel |

### Pedoman Visual Keras (*Strict Anti-Patterns*)
1. **Sudut Tajam Editorial:** Seluruh kartu, kotak input, tombol filter, dan bingkai foto menggunakan sudut tajam (`border-radius: 0px` hingga `2px`) serta garis pembatas tipis `1px`—**kecuali** kapsul *Floating Liquid Glass Navbar* yang berbentuk pil (`border-radius: 9999px`).
2. **Tanpa Drop Shadow Berat & Gradien Neon:** Gunakan kontras bidang warna dan *hairline border* sebagai pemisah hierarki.
3. **Tanpa Floating Right Progress Rail:** Dilarang memasang navigasi vertikal melayang di tepi kanan layar agar layar ponsel bersih dan tidak menutupi harga menu.
4. **Penguncian Aset:** Dilarang menggunakan URL gambar eksternal atau placeholder. Hanya gunakan `assets/1.jpg` sampai `assets/5.jpg` serta ikon vektor SVG inline.

---

## 4. Spesifikasi Fungsional per Seksi

### 4.1 Navigasi Floating Liquid Glass (Mobile & Desktop)
- Berbentuk kapsul melayang horizontal di bagian atas layar yang ergonomis untuk ibu jari pengguna ponsel.
- Memuat identitas merek **Nona Laras**, tautan cepat (**Menu**, **Suasana**, **Lokasi**), ikon vektor **Instagram** menuju `https://www.instagram.com/nonalaras_madiun`, dan tombol pil kontras **Reservasi**.
- **Interaksi iOS Touch Bloom:** Saat pengguna menekan atau menahan agak lama (`pointerdown` / `touchstart`) pada area kapsul atau tombol di dalamnya, kaca bertransisi halus menjadi putih susu transparan (*frosted white*) dengan skala mikro `0.97` sebelum kembali transparan saat dilepas.

### 4.2 Seksi 1 — Hero Banner
- **Tata Letak:** Asimetris 2 kolom pada desktop (teks editorial di kiri, foto ruang kaca `assets/5.jpg` di kanan) dan bertumpuk rapi di mobile.
- **Copywriting Persuasif:**
  - *Eyebrow:* `WARISAN RESEP KELUARGA SEJAK 2006 • JL. BALI NO. 55, MADIUN`
  - *Headline:* **Kemewahan Jamuan Nusantara, Kehangatan Rumah Sendiri.**
  - *Sub-headline:* Racikan resep warisan tiga generasi dalam balutan arsitektur kolonial dan ruang kaca tropis. Berkelas untuk menjamu tamu kehormatan, tetap bersahabat untuk makan bersama keluarga setiap hari.
  - *Lencana Reputasi:* `4,6 ★ Google (660+ Ulasan Tamu)`
  - *CTA Utama:* **Reservasi Sekarang** & **Jelajahi 90+ Menu**.

### 4.3 Seksi 2 — Pita Keunggulan & Sorotan Menu Baru
- Blok kontras penuh berwarna *Heritage Emerald* (`#1E4D3B`) yang merangkum 3 nilai jual utama: **Resep Otentik Sejak 2006**, **Suasana Mewah Harga Bersahabat**, dan **Kapasitas Luas untuk Keluarga & Rombongan**.
- Menampilkan sorotan sajian terbaru (*Sego Sambel Lele Terbang*, *Ramesan Dapur Nona*, *Nasi Lodeh Ndalem*) berpadu dengan `assets/2.jpg`.

### 4.4 Seksi 3 — Buku Menu Interaktif (9 Bab / 94 Item)
- **Tata Letak Split 2-Kolom:**
  - **Kolom Kiri (*Sticky*):** Mengunci foto `assets/2.jpg` saat pengguna menjelajahi hidangan utama (Bab 1–6) dan bertransisi halus ke `assets/4.jpg` saat membuka kudapan & minuman (Bab 7–9), dilengkapi plakat judul bab aktif dan keterangan *"Harga dalam ribuan rupiah"*.
  - **Kolom Kanan (Daftar Menu):**
    - Navigasi tab gulir horizontal untuk 9 bab asli.
    - Kolom pencarian *real-time* + 3 filter cepat: **`★ Andalan Nona`**, **`● Cita Rasa Pedas`**, dan **`Hemat < Rp 30rb`**.
    - **Format Baris Menu:** Langsung menampilkan **Nama Hidangan** (tanpa nomor urut dan tanpa teks komposisi lauk yang memanjangkan daftar), lencana sifat hidangan, garis titik-titik penghubung (*dot-leader*), harga akurat, serta tombol **`+ Pilih`** untuk masuk ke keranjang *pre-order*.
    - **Logika Pemilih Varian Harga Dinamis (*Inline Segmented Pills*):**
      - *Ala Carte vs. + Nasi* (pada Buntut, Iga, Rawon, Ayam Betutu, Ayam Pedas Bali, Ayam Bakar Klaten, Ayam Tulang Lunak).
      - *Potongan Ayam* (pada Ayam Goreng Nona Laras: `Dada Rp 33.000`, `Paha Rp 33.000`, `Kepala Rp 15.000`).
      - *Suhu Minuman H / C* (pada Seduhan Racikan, Jeruk Djadoel, Koffie Van Java).

### 4.5 Seksi 4 — Galeri Suasana Tiga Ruang (Tampilan Visual Saja)
- Menampilkan 3 bingkai foto atmosfer ruangan Nona Laras:
  1. **Ruang Utama Heritage** (`assets/3.jpg`) — Area bersofa dengan ukiran gebyok kayu Jawa.
  2. **Teras Semi-Outdoor** (`assets/4.jpg`) — Area santai dengan kursi rotan dan lampu gantung.
  3. **Ruang Kaca Glasshouse** (`assets/5.jpg`) — Area modern berdinding kaca dengan tanaman tropis.
- **Catatan Penting:** Tidak menyediakan pemilihan/booking nomor meja di website; pengaturan meja ditangani langsung oleh admin WhatsApp Nona Laras.

### 4.6 Seksi 5 — Ulasan Tamu, Lokasi & Akses Instagram
- Menampilkan kutipan ulasan pelanggan mengenai kelezatan *Ayam Goreng Nona Laras*, kesegaran *Es Cincau Hijau*, dan kenyamanan tempat.
- Menampilkan foto fasad malam/senja `assets/1.jpg`, alamat **Jl. Bali No. 55, Kartoharjo, Kota Madiun, Jawa Timur 63117**, jam buka **10.00 – 22.00 WIB**, tombol **Buka di Google Maps**, serta tautan ikon **Instagram** menuju `https://www.instagram.com/nonalaras_madiun`.

### 4.7 Seksi 6 — Formulir Reservasi Dua Jalur & Pre-Order WhatsApp
Menggunakan tab pengalih mode bergaya editorial yang seragam dengan desain Buku Menu:
1. **Tab 1: Reservasi Meja (`+62 823-3845-4845`):**
   - Input: **Nama Pemesan**, **Tanggal Kedatangan** (*Custom Heritage Calendar* anti-tanggal lampau), **Jam Kedatangan** (*pilihan slot pill `10.00 – 21.30 WIB`*), **Jumlah Tamu** (*counter `- / +`*), dan **Catatan Tambahan**.
   - Terintegrasi dengan daftar **Pre-Order Menu** yang dipilih dari katalog beserta kalkulasi total harga otomatis.
   - Tombol kirim membuka `https://wa.me/6282338454845?text=...` dengan format pesan siap kirim.
2. **Tab 2: Reservasi Acara (`+62 813-3007-101`):**
   - Tampilan kolom berbingkai tajam `1px` dan *segmented pills* yang selaras dengan elemen Buku Menu.
   - Input: **Pilihan Jenis Acara** (*Arisan*, *Ulang Tahun*, *Rapat / Bisnis*, *Jamuan Keluarga*, *Acara Privat*), **Kolom Nama Acara**, **Nama Penanggung Jawab (PIC)**, **Tanggal Acara** (*Custom Heritage Calendar*), **Jam Mulai Acara** (*slot pill `10.00 – 21.30 WIB`*), **Estimasi Jumlah Tamu**, dan **Catatan Kebutuhan Acara** (plus daftar *pre-order* menu jika ada).
   - Tombol kirim membuka `https://wa.me/628133007101?text=...` dengan format pesan khusus reservasi acara.

---

## 5. Daftar Data Menu Baku (9 Bab / 94 Item)

Seluruh harga ditulis dalam satuan rupiah penuh sesuai daftar harga ribuan pada buku menu resmi:

### Bab 1 — Menu Baru & Paket (5 Item)
1. **Sego Sambel Lele Terbang** — Rp 22.000 *(Pedas)*
2. **Ayam Kaya Rasa Tulang Lunak** — Ala Carte: Rp 22.000 | + Nasi: Rp 26.000
3. **Nasi Lodeh Ndalem + Es Teh Racikan Nona** — Rp 29.000
4. **Paket Lunak (Box)** — Rp 26.000
5. **Ramesan Dapur Nona** — Rp 35.000 *(Andalan Nona)*

### Bab 2 — Warisan Nona Laras (7 Item)
1. **Ayam Goreng Nona Laras** — Dada: Rp 33.000 | Paha: Rp 33.000 | Kepala: Rp 15.000 *(Andalan Nona)*
2. **Ati Ampela** — Rp 15.000
3. **Ceker Goreng** — Rp 15.000
4. **Tahu Goreng** — Rp 15.000
5. **Tempe Goreng** — Rp 15.000
6. **Pete Goreng** — Rp 15.000
7. **Nasi Putih** — Rp 7.000

### Bab 3 — Lautan Rasa dari Pesisir (6 Item)
1. **Cumi Goreng Mandalika** — Rp 53.000
2. **Udang Goreng Bahari** — Rp 53.000
3. **Dorang Goreng Ketumbar** — Rp 81.000
4. **Wader Goreng Tepi Sawah** — Rp 21.000
5. **Gurame Bakar Jimbaran** — Rp 81.000 *(Andalan Nona)*
6. **Gurame Goreng Jimbaran** — Rp 81.000

### Bab 4 — Buntut & Iga Legenda (9 Item)
1. **Buntut Penyet** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000 *(Pedas)*
2. **Sop Buntut** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000 *(Andalan Nona)*
3. **Buntut Goreng** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000
4. **Buntut Goreng Tepung** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000
5. **Iga Goreng** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000
6. **Iga Goreng Tepung** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000
7. **Iga Bakar** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000 *(Andalan Nona)*
8. **Iga Penyet** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000 *(Pedas)*
9. **Sop Iga** — Ala Carte: Rp 53.000 | + Nasi: Rp 59.000

### Bab 5 — Jejak Rasa Bangsawan (16 Item)
1. **Rawon Nguling Pasuruan** — Ala Carte: Rp 43.000 | + Nasi: Rp 49.000 *(Andalan Nona)*
2. **Ayam Betutu Ubud** — Ala Carte: Rp 37.000 | + Nasi: Rp 43.000
3. **Ayam Pedas Bali Gilimanuk** — Ala Carte: Rp 37.000 | + Nasi: Rp 43.000 *(Pedas)*
4. **Ayam Bakar Klaten** — Ala Carte: Rp 37.000 | + Nasi: Rp 43.000
5. **Ayam Penyet** — Rp 35.000 *(Pedas)*
6. **Bakwan Penyet** — Rp 29.000 *(Pedas)*
7. **Empal Penyet** — Rp 39.000 *(Pedas)*
8. **Sate Ayam Madura** — Rp 41.000
9. **Gado-gado Menteng** — Rp 27.000
10. **Tahu Acar Sukoharjo** — Rp 19.000
11. **Bistik Daging ala Holland** — Rp 31.000 *(Andalan Nona)*
12. **Lontong Cap Go Meh** — Rp 35.000 *(Andalan Nona)*
13. **Nasi Goreng Kecombrang** — Rp 41.000 *(Andalan Nona)*
14. **Nasi Goreng Jawa** — Rp 41.000
15. **Mie Goreng Jawa** — Rp 23.000
16. **Mie Godhog** — Rp 23.000

### Bab 6 — Lelangan Warisan / Sayur (5 Item)
1. **Ca Kangkung Sambel Belacan** — Rp 19.000 *(Pedas)*
2. **Ca Taoge Teri Lasem** — Rp 19.000
3. **Sayur Asem Betawi** — Rp 21.000
4. **Sambal** — Rp 13.000 *(Pedas)*
5. **Lalapan** — Rp 13.000

### Bab 7 — Kudapan & Pasar Nona (9 Item)
1. **Heritage Platter** — Rp 29.000
2. **Bakwan Sayur Pasar Ngalam** — Rp 17.000
3. **Mendoan Banyumas** — Rp 15.000
4. **Dadar Jagung Kampung Nona** — Rp 19.000
5. **Tahu Petis Watudodol** — Rp 17.000
6. **Timus Karanganyar** — Rp 21.000
7. **Casava Van Java** — Rp 17.000
8. **Porffetjes Amsterdam** — Rp 23.000
9. **Bitterballen Den Haag** — Rp 25.000 *(Andalan Nona)*

### Bab 8 — Seduhan, Wedang & Koffie (16 Item)
1. **Teh Racikan Nona Laras Tawar** — Panas (H): Rp 5.000 | Dingin (C): Rp 9.000
2. **Teh Racikan Nona Laras Manis** — Panas (H): Rp 9.000 | Dingin (C): Rp 13.000
3. **Teh Tarik Malaka** — Panas (H): Rp 15.000 | Dingin (C): Rp 17.000
4. **Sitrun Djawi** — Panas (H): Rp 11.000 | Dingin (C): Rp 15.000
5. **Jeruk Manis Pontianak** — Panas (H): Rp 15.000 | Dingin (C): Rp 17.000
6. **Lime** — Panas (H): Rp 11.000 | Dingin (C): Rp 15.000
7. **Koffie Van Java** — Panas (H): Rp 13.000 | Dingin (C): Rp 15.000
8. **Koffie Susu** — Rp 15.000
9. **Koffie Jahe** — Rp 15.000
10. **Koffie Susu Jahe** — Rp 17.000
11. **Es Koffie Degan Tjampoer** — Rp 25.000 *(Andalan Nona)*
12. **Wedang Jahe Gepuk** — Rp 13.000
13. **Susu Jahe De Haven** — Rp 15.000
14. **Wedang Uwuh Djawi Wangi** — Rp 17.000
15. **Serai Rempah Majapahit** — Rp 17.000
16. **Air Mineral** — Rp 15.000

### Bab 9 — Es Segaran & Jus Djadoel (21 Item)
1. **Es Siroep Bandung** — Rp 15.000
2. **Es Kelapa Muda** — Rp 19.000
3. **Es Kelapa Muda Jeruk** — Rp 21.000
4. **Es Blewah Siroep** — Rp 19.000
5. **Es Cincau Hijau Nona Laras** — Rp 21.000 *(Andalan Nona)*
6. **Es Cincau Hitam Nona Laras** — Rp 19.000
7. **Es Cincau Susu Nona Laras** — Rp 21.000
8. **Es Cincau Degan Nona Laras** — Rp 21.000
9. **Es Dawet Pasar Gedhe Solo** — Rp 25.000
10. **Jenang Grendol Laweyan** — Rp 25.000
11. **Jus Semangka** — Rp 25.000
12. **Jus Melon** — Rp 25.000
13. **Jus Sirsak** — Rp 25.000
14. **Jus Jambu** — Rp 25.000
15. **Jus Nanas** — Rp 25.000
16. **Jus Buah Naga** — Rp 25.000
17. **Jus Belimbing** — Rp 25.000
18. **Jus Jeruk** — Rp 27.000
19. **Jus Strawberry** — Rp 29.000
20. **Jus Aalpukat** — Rp 29.000
21. **Jus Hijau Segar (Sawi-Nanas-Mint)** — Rp 27.000
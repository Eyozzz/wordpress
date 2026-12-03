# Website Toko Online (terhubung ke Shopee)

Website katalog e-commerce statis (HTML + CSS + JavaScript, tanpa build/server) yang
mengarahkan pembeli ke toko Shopee. Bisa langsung di-upload ke hosting apa pun
(cPanel `public_html`, Netlify, GitHub Pages, Vercel) atau ditaruh di subfolder WordPress.

## Fitur
- Banner toko dengan statistik (rating, pengikut, jumlah produk, respons chat)
- Katalog produk: pencarian, filter kategori, urutkan (terpopuler, terbaru, harga, rating)
- Label diskon otomatis (dari `oldPrice`) dan label "Terlaris" (terjual ≥ 1.000)
- Popup detail produk: varian, jumlah, tombol **Beli di Shopee**
- Keranjang (tersimpan di browser) dengan **Pesan via WhatsApp** — pesan otomatis berisi daftar produk, total, dan link Shopee tiap produk
- Responsif untuk HP

## Cara mengisi data toko
1. **Info toko** → edit `js/config.js` (nama, tagline, link Shopee, nomor WhatsApp, email, statistik).
2. **Produk** → edit `js/products.js`. Data yang ada sekarang hanya **contoh**, ganti dengan produk asli:
   - `shopeeUrl`: buka produk di aplikasi Shopee → **Bagikan** → **Salin Link**.
   - `image`: simpan foto di folder `images/` lalu isi `"images/nama-foto.jpg"`.
     Kosongkan (`""`) untuk memakai gambar placeholder.
   - `oldPrice`: harga coret; isi `0` bila tidak ada diskon.
3. Buka `index.html` di browser untuk melihat hasilnya.

## Struktur
```
shopee-store/
├── index.html
├── css/style.css
├── js/config.js     ← info toko
├── js/products.js   ← daftar produk
├── js/app.js        ← logika katalog & keranjang
└── images/          ← foto produk
```

## Catatan
Pembayaran dan pengiriman tetap diproses di Shopee. Website ini tidak memakai API Shopee,
jadi harga/stok perlu diperbarui manual di `js/products.js` bila berubah.

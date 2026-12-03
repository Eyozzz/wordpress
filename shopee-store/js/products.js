/*
 * DATA PRODUK
 * Ini adalah CONTOH. Ganti dengan produk asli dari toko Shopee Anda.
 *
 * Kolom:
 *  id          : kode unik (bebas, tidak boleh sama)
 *  name        : nama produk
 *  category    : kategori (dipakai untuk filter)
 *  price       : harga jual (angka, rupiah)
 *  oldPrice    : harga coret sebelum diskon (angka) — isi 0 bila tidak ada
 *  rating      : rating 0–5
 *  sold        : jumlah terjual (angka)
 *  image       : path/URL foto produk, mis. "images/produk-1.jpg" — kosongkan "" untuk gambar placeholder
 *  shopeeUrl   : link produk di Shopee (klik "Bagikan" > "Salin Link" di aplikasi Shopee)
 *  variants    : pilihan varian (opsional), mis. ["Hitam", "Putih"]
 *  description : deskripsi singkat
 */
window.PRODUCTS = [
  {
    id: "p1",
    name: "Contoh Produk Unggulan A",
    category: "Terlaris",
    price: 89000,
    oldPrice: 129000,
    rating: 4.9,
    sold: 1250,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: ["Hitam", "Putih", "Navy"],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  },
  {
    id: "p2",
    name: "Contoh Produk B Edisi Terbaru",
    category: "Terbaru",
    price: 149000,
    oldPrice: 0,
    rating: 4.8,
    sold: 320,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: ["S", "M", "L", "XL"],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  },
  {
    id: "p3",
    name: "Contoh Produk C Paket Hemat",
    category: "Promo",
    price: 59000,
    oldPrice: 99000,
    rating: 4.7,
    sold: 2100,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: [],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  },
  {
    id: "p4",
    name: "Contoh Produk D Premium",
    category: "Terlaris",
    price: 239000,
    oldPrice: 289000,
    rating: 5.0,
    sold: 870,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: ["Standar", "Premium"],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  },
  {
    id: "p5",
    name: "Contoh Produk E Ukuran Mini",
    category: "Terbaru",
    price: 35000,
    oldPrice: 0,
    rating: 4.6,
    sold: 140,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: [],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  },
  {
    id: "p6",
    name: "Contoh Produk F Bundling 3 pcs",
    category: "Promo",
    price: 119000,
    oldPrice: 175000,
    rating: 4.8,
    sold: 1530,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: ["Mix Warna", "Warna Sama"],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  },
  {
    id: "p7",
    name: "Contoh Produk G Original",
    category: "Terlaris",
    price: 75000,
    oldPrice: 0,
    rating: 4.9,
    sold: 3400,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: [],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  },
  {
    id: "p8",
    name: "Contoh Produk H Limited",
    category: "Terbaru",
    price: 199000,
    oldPrice: 249000,
    rating: 4.7,
    sold: 95,
    image: "",
    shopeeUrl: "https://s.shopee.co.id/30q2Sl9Uj1",
    variants: ["Biru", "Hijau"],
    description: "Deskripsi singkat produk. Jelaskan bahan, ukuran, dan keunggulan utama produk di sini."
  }
];

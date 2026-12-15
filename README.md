# RM. Putri Minang

Landing page statis satu halaman untuk rumah makan RM. Putri Minang. Dibuat dengan HTML, CSS, dan JavaScript murni, sehingga dapat langsung di-host di GitHub Pages tanpa proses build.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub.
2. Salin seluruh berkas proyek ini ke repository, lalu push ke branch `main`.
3. Buka **Settings > Pages** di repository.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu tekan **Save**.
6. Tunggu proses deploy selesai. Alamat website akan ditampilkan di halaman Pages.

## Mengisi konfigurasi

Buka `js/script.js`, lalu ubah objek `CONFIG` di bagian paling atas:

```js
const CONFIG = {
  grabfood: "https://app.grab.com/s/OiAj8x4j",
  whatsapp: "6285218118318",
  telepon: "085218118318",
  teleponTampil: "+62 852-1811-8318",
  instagram: "",
  showPrice: false
};
```

- `grabfood`: tautan GrabFood. Tombol “Pesan via GrabFood” di hero, bagian lokasi, dan tombol melayang akan membukanya di tab baru.
- `whatsapp`: isi nomor WhatsApp dengan kode negara tanpa tanda `+` atau spasi. Tombol “Pesan via WhatsApp” di hero, lokasi, dan tombol melayang hanya muncul jika nomor ini diisi.
- `telepon`: nomor untuk tautan tombol `tel:`. Tombol “Telepon” disembunyikan jika nilainya kosong.
- `teleponTampil`: format nomor yang ditampilkan pada bagian lokasi dan kontak. Teks nomor disembunyikan jika nilainya kosong.
- `instagram`: isi nama akun (dengan atau tanpa `@`) atau URL profil Instagram. Ikon Instagram hanya muncul jika nilainya diisi.
- `showPrice`: gunakan `true` untuk menampilkan harga yang telah diisi di properti `price` setiap menu; gunakan `false` untuk menyembunyikan seluruh harga. Properti `price` pada daftar menu sengaja dikosongkan sampai harga tersedia.

## Mengganti foto menu

Ilustrasi sementara menu dibedakan per kategori di `images/menu-paket.svg`, `images/menu-lauk.svg`, `images/menu-pelengkap.svg`, dan `images/menu-minuman.svg`. Ganti berkas yang sesuai dengan foto menu asli, atau tambahkan foto baru ke folder `images/`, lalu ubah properti `image` pada objek menu terkait di `js/script.js` ke path relatif, misalnya `images/rendang.jpg`. Ilustrasi `images/menu-placeholder.svg` digunakan sebagai visual utama di bagian hero.

Untuk mengubah nama menu, kategori, deskripsi, atau harga, edit array `MENU_ITEMS` di `js/script.js`.

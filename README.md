# Solani — Personal Portfolio

Website portfolio statis untuk Solani, dibuat menggunakan **HTML5, CSS3, dan Vanilla JavaScript**. Tidak memerlukan backend atau database dan dapat di-host secara gratis melalui GitHub Pages.

## 1. Menjalankan project

1. Ekstrak file ZIP.
2. Buka folder `solani-portfolio` melalui Visual Studio Code.
3. Pasang extension **Live Server** jika belum tersedia.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Website akan terbuka di browser.

Website juga dapat dibuka langsung dengan klik dua kali `index.html`, tetapi Live Server lebih nyaman untuk proses pengembangan.

## 2. Struktur folder

```text
solani-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── profile.jpg
    │   ├── projects/
    │   └── certificates/
    └── icons/
```

## 3. Mengganti foto profil

1. Siapkan foto milik sendiri, sebaiknya format JPG atau WebP.
2. Beri nama `profile.jpg`.
3. Letakkan di `assets/images/`.
4. Jika nama atau format file berbeda, ubah atribut `src` pada elemen foto di `index.html`.

Foto tidak disertakan agar tidak menggunakan foto pengganti atau foto orang lain.

## 4. Menambahkan gambar proyek

1. Simpan screenshot asli proyek di `assets/images/projects/`.
2. Buka `script.js`, cari `portfolioData.projects`.
3. Isi properti `image` pada proyek terkait, misalnya:

```javascript
image: "assets/images/projects/aplikasi-disposisi.png",
```

Jika belum ada gambar, biarkan `image: ""`. Website akan menampilkan placeholder, bukan gambar proyek rekaan.

## 5. Menambah atau mengubah proyek

Tambahkan objek baru ke dalam array `projects` di `script.js`:

```javascript
{
  id: "project-baru-unik",
  title: "Nama Proyek",
  client: "Konteks atau klien",
  category: "WEB DEVELOPMENT",
  description: "Deskripsi singkat proyek.",
  contribution: "Kontribusi yang benar-benar dilakukan.",
  technologies: ["HTML", "CSS", "JavaScript"],
  image: "",
  github: "",
  demo: "",
  details: [
    "Detail proyek pertama.",
    "Detail proyek kedua."
  ]
}
```

- Pastikan `id` unik dan tidak sama dengan item lain.
- Isi `github` atau `demo` hanya jika tautannya benar-benar tersedia.
- Hapus satu objek lengkap dari array untuk menghapus proyek.
- Edit nilai properti untuk memperbarui proyek.

## 6. Menambah atau mengubah pengalaman

Cari array `experiences` di `script.js`, lalu tambahkan objek:

```javascript
{
  id: "pengalaman-baru-unik",
  organization: "Nama Perusahaan / Organisasi",
  role: "Nama Posisi",
  category: "PROFESSIONAL EXPERIENCE",
  period: "Bulan Tahun – Bulan Tahun",
  summary: "Ringkasan pengalaman.",
  details: [
    "Tanggung jawab atau kontribusi pertama.",
    "Tanggung jawab atau kontribusi kedua."
  ],
  tools: ["Tool A", "Tool B"]
}
```

Jika periode belum diketahui, gunakan `period: ""` agar website menampilkan keterangan bahwa periode tidak dicantumkan. Untuk beberapa jabatan dalam satu organisasi, gunakan properti `positions: ["Staff", "Manager"]`.

## 7. Menambah Technical Skills

Tambahkan nama skill sebagai string di array `technicalSkills`:

```javascript
technicalSkills: [
  "Python",
  "PHP",
  "JavaScript",
  "Nama Skill Baru"
],
```

Seluruh item di array ini akan tampil di satu kategori utama **Technical Skills**.

## 8. Menambah Soft Skills

Tambahkan nama skill ke array `softSkills`:

```javascript
softSkills: [
  "Komunikasi",
  "Kerja Sama Tim",
  "Skill Baru"
],
```

## 9. Menambah sertifikat dan pencapaian

Tambahkan objek baru ke array `certificates`:

```javascript
{
  id: "sertifikat-baru-unik",
  title: "Nama Sertifikat / Pencapaian",
  issuer: "Penyelenggara",
  year: "2026",
  type: "CERTIFICATE",
  image: "assets/images/certificates/nama-sertifikat.jpg",
  url: "https://tautan-sertifikat"
}
```

- `image` boleh dikosongkan jika gambar belum tersedia.
- `url` boleh dikosongkan jika tidak ada tautan verifikasi atau sertifikat.
- Jenis item dapat berupa `CERTIFICATE`, `ACHIEVEMENT`, atau `ORGANIZATION`.
- Simpan gambar asli di `assets/images/certificates/`.
- Carousel menyesuaikan jumlah item dan ukuran layar.

## 10. Mengganti informasi kontak

Email dan tautan profil saat ini berada di `index.html` serta alamat email tujuan form di `script.js`. Jika informasi berubah, perbarui semua lokasi terkait agar tautannya konsisten.

Form kontak menggunakan `mailto`. Ketika tombol diklik, aplikasi email pengguna akan terbuka dengan isi pesan yang sudah disiapkan. Pengunjung tetap perlu menekan tombol **Kirim** di aplikasi email. Form ini tidak menyimpan atau mengirim data ke server.

## 11. Mengubah tampilan

- Warna utama berada di bagian `:root` pada `style.css`.
- Ukuran, jarak, layout, dan breakpoint responsif juga diatur di `style.css`.
- Konten dinamis dikelola dari `portfolioData` di `script.js`.

## 12. Deploy gratis dengan GitHub Pages

1. Login ke GitHub dan buat repository baru, misalnya `solani-portfolio`.
2. Upload seluruh isi folder project (bukan file ZIP) ke repository.
3. Pastikan `index.html`, `style.css`, `script.js`, `README.md`, dan folder `assets` berada di root repository.
4. Buka **Settings** pada repository.
5. Pilih menu **Pages**.
6. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
7. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
8. Tunggu proses deployment selesai. GitHub akan menampilkan URL website pada halaman Pages.
9. Setiap kali ingin memperbarui website, edit file terkait, commit, dan push/upload perubahan ke branch `main`. GitHub Pages akan membangun ulang website secara otomatis.

## Catatan

- Semua path aset menggunakan path relatif agar sesuai untuk GitHub Pages.
- Pastikan nama file dan huruf besar/kecil path sama persis.
- Konten yang ditampilkan berasal dari data yang diberikan. Tambahkan detail baru hanya jika informasinya sudah benar dan dapat diverifikasi.
- Jangan memasukkan password, token, atau informasi rahasia ke dalam repository publik.

## Animasi dan transisi
Website memiliki animasi intro pada hero, efek reveal yang diputar ulang setiap kali section atau kartu masuk kembali ke viewport (saat scroll ke bawah maupun ke atas), animasi bertahap pada elemen, serta hover transition pada kartu. Animasi menghormati pengaturan `prefers-reduced-motion` di perangkat pengunjung. Pengaturan animasi dapat disesuaikan pada bagian `reveal` dan `@keyframes` di `style.css`.


## Menambahkan tiga gambar untuk setiap proyek

1. Simpan screenshot atau dokumentasi proyek di folder `assets/images/projects/`.
2. Buka `script.js`, cari `projects` di dalam `portfolioData`.
3. Isi properti `images` pada proyek yang ingin diperbarui dengan maksimal tiga path gambar, misalnya:

```js
images: [
  "assets/images/projects/ecommerce-dashboard.png",
  "assets/images/projects/ecommerce-eda.png",
  "assets/images/projects/ecommerce-clustering.png"
],
```

4. Nama file dan huruf besar/kecil harus sama persis dengan file di folder. Jika belum ada gambar, tiga slot placeholder tetap ditampilkan sebagai panduan.
5. Klik tumpukan gambar pada kartu proyek untuk membuka galeri. Tombol **Detail Proyek** juga menampilkan tiga thumbnail galeri yang dapat dibuka satu per satu.

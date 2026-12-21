# Portofolio macOS Web — Antono

Portofolio interaktif Antono berbentuk desktop macOS yang berjalan di browser. Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework dan tanpa proses build. Konten mengikuti profil [antonocik.github.io/antonocik](https://antonocik.github.io/antonocik/).

## Menjalankan

Paling mudah: buka `index.html` langsung di browser.

Untuk pengalaman terbaik (clipboard, penyimpanan pengaturan), jalankan server lokal dari folder ini:

```bash
python3 -m http.server 12000
# lalu buka http://localhost:12000
```

## Yang bisa dicoba

- **Boot & lock screen** — klik layar boot untuk melewati, lalu tekan `Enter` di layar kunci (kata sandi apa pun diterima).
- **Dock** — klik ikon untuk membuka aplikasi, hover untuk efek pembesaran.
- **Jendela** — geser lewat titlebar, ubah ukuran dari pojok kanan bawah, klik dua kali titlebar untuk zoom.
- **Finder** — jelajahi Tentang Saya, Proyek, Keahlian, Pengalaman, Pendidikan, dan Kontak.
- **Terminal** — ketik `help`, `projects`, `open nusa`, `neofetch`, `theme dark`, `wallpaper`, `contact`, dan lainnya.
- **Mail** — tulis pesan, tombol Kirim akan membuka aplikasi email.
- **Catatan / Foto / CV** — catatan pribadi, tangkapan layar proyek, dan CV siap cetak (`Cetak / Simpan PDF`).
- **Pengaturan Sistem** — ubah tema terang/gelap/sistem, wallpaper, warna aksen, ukuran dock.
- **Spotlight** — `⌘/Ctrl + Space` atau ikon kaca pembesar di menu bar.
- **Menu Apple** — Tentang Mac Ini, Kunci Layar, Mulai Ulang, Matikan.
- **Klik kanan desktop** — menu cepat (wallpaper, terminal, tutup semua jendela).
- **Mobile** — di bawah 900px, tampil versi portofolio satu kolom yang responsif.

### Pintasan keyboard

| Pintasan | Aksi |
| --- | --- |
| `⌘/Ctrl + Space` atau `⌘/Ctrl + K` | Buka Spotlight |
| `⌘/Ctrl + W` | Tutup jendela aktif |
| `⌘/Ctrl + M` | Perkecil jendela aktif |
| `Esc` | Tutup Spotlight / menu / lightbox |

## Struktur proyek

```
index.html                 Markup desktop, layar boot/lock, overlay, dan sprite ikon SVG
assets/css/desktop.css     Wallpaper, menu bar, dock, jendela, Spotlight, control center
assets/css/apps.css        Tampilan tiap aplikasi (Finder, Terminal, Mail, dll.)
assets/css/mobile.css      Layout portofolio mobile
assets/js/data.js          SEMUA KONTEN PORTOFOLIO (ubah di sini)
assets/js/apps.js          Renderer aplikasi + perintah Terminal
assets/js/os.js            Window manager, dock, menu bar, Spotlight, pengaturan, boot/lock
assets/js/main.js          Bootstrap desktop vs mobile
assets/img/avatar.jpg      Foto profil (lock screen, Finder, CV, mobile)
```

## Mengganti konten

Semua teks, proyek, skill, pengalaman, catatan, dan tautan ada di `assets/js/data.js`. Bagian penting:

- `profile` — nama, inisial avatar, `avatar` (path foto profil), peran, tagline, bio, lokasi, email, telepon, website, status, media sosial, statistik.
- `projects` — daftar proyek. `theme.from` / `theme.to` mengatur warna kartu, `glyph` mengatur huruf besar di pojok.
- `skills`, `experience`, `education` — dipakai di Finder dan CV. `skills` berupa grup dengan daftar item; `education` boleh dikosongkan (bagian Pendidikan otomatis disembunyikan).
- `notes` — isi aplikasi Catatan.
- `profile.avatar` — path foto profil. Foto otomatis tampil di lock screen, halaman Tentang Saya, header CV, dan header mobile. Ganti `assets/img/avatar.jpg` dengan foto Anda (disarankan rasio 1:1, minimal 512×512).
- `photos` — pasangan `project` + `caption` untuk aplikasi Foto.

> Profil, proyek, skill, pengalaman, dan kontak mengikuti situs sumber. Tahun & peran tiap proyek disesuaikan dari deskripsi sumber; sesuaikan bila perlu. Tombol demo/kode proyek saat ini mengarah ke profil GitHub karena URL studi kasus tidak dicantumkan di sumber. Sumber tidak mencantumkan pendidikan, jadi bagian Pendidikan disembunyikan otomatis.

Judul tab, meta OG, dan pesan `noscript` ada di `index.html`. Nama pada lock screen, desktop, Finder, CV, dan halaman mobile otomatis mengikuti `profile.name` dan `profile.initials`.

## Kustomisasi tampilan

- **Wallpaper** ada di `assets/css/desktop.css` (kelas `.wp-aurora`, `.wp-sonoma`, `.wp-ventura`, `.wp-graphite`, `.wp-dawn`). Tambahkan varian baru lalu daftarkan di `WALLPAPERS` pada `assets/js/os.js` dan di panel Pengaturan.
- **Warna aksen** memakai variabel CSS `--accent`; pilihan cepat ada di Pengaturan.
- **Ukuran dock** memakai `--dock-size` dan dapat diubah lewat slider Pengaturan.
- **Aplikasi baru** dapat didaftarkan di objek `APPS` (`assets/js/apps.js`) dengan `name`, `icon`, `render`, dan opsional `init`.
- Pengaturan tema, wallpaper, ukuran dock, dan aksen disimpan di `localStorage` (kunci `antonoos.settings.v1`).

## Deploy

Karena ini situs statis tanpa build step, cukup unggah `index.html`, folder `assets/`, dan `README.md` ke hosting statis seperti GitHub Pages, Netlify, Vercel, atau Cloudflare Pages. Tidak perlu konfigurasi khusus.

## Catatan teknis

- Semua ikon adalah SVG inline; wallpaper dibuat dengan CSS gradient. Tidak ada gambar eksternal.
- Font Inter/JetBrains Mono dimuat dari Google Fonts dengan fallback ke font sistem.
- Efek kaca memakai `backdrop-filter`; browser modern (Chrome, Edge, Safari, Firefox terbaru) disarankan.
- Halaman tetap bisa dibuka lewat `file://`, tetapi menjalankan server lokal lebih disarankan agar penyimpanan pengaturan dan clipboard berjalan optimal.

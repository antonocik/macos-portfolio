# Portofolio macOS Web — Antono

Portofolio interaktif Antono berbentuk desktop macOS yang berjalan di browser. Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework dan tanpa proses build. Konten mengikuti [README profil antonocik/antonocik](https://github.com/antonocik/antonocik/blob/main/README.md).

**Live:** https://antonocik.github.io/macos-portfolio/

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
- **Finder** — jelajahi Tentang Saya, Proyek, Keahlian, Fokus, dan Kontak.
- **Filter proyek** — di bagian Proyek, saring kartu berdasarkan kategori (AI, Security, Web, dan lainnya).
- **Detail proyek** — buka kartu untuk membaca studi kasus, lalu gunakan **Sebelumnya / Berikutnya** atau tombol panah kiri/kanan. **Salin tautan** membuat URL langsung ke proyek tersebut (`#project=...`).
- **Terminal** — ketik `help`, `projects`, `open reselai`, `neofetch`, `theme dark`, `wallpaper`, `contact`, dan lainnya.
- **Mail** — tulis pesan, tombol Kirim akan membuka aplikasi email.
- **Catatan / Foto / CV** — catatan pribadi, tangkapan layar proyek, dan CV siap cetak (`Cetak / Simpan PDF`).
- **Pengaturan Sistem** — ubah tema terang/gelap/sistem, wallpaper, warna aksen, ukuran dock.
- **Spotlight** — `⌘/Ctrl + Space` atau ikon kaca pembesar di menu bar.
- **Menu Antono** — Tentang Mac Ini, Kunci Layar, Mulai Ulang, Matikan.
- **Klik kanan desktop** — menu cepat (wallpaper, terminal, tutup semua jendela).
- **Mobile** — di bawah 900px, tampil versi portofolio satu kolom yang responsif.

### Pintasan keyboard

| Pintasan | Aksi |
| --- | --- |
| `⌘/Ctrl + Space` atau `⌘/Ctrl + K` | Buka Spotlight |
| `⌘/Ctrl + W` | Tutup jendela aktif |
| `⌘/Ctrl + M` | Perkecil jendela aktif |
| `←` / `→` | Proyek sebelumnya / berikutnya saat detail proyek aktif |
| `?` | Tampilkan panel pintasan keyboard |
| `Esc` | Tutup Spotlight / menu / lightbox / panel pintasan |

## Struktur proyek

```
index.html                 Markup desktop, layar boot/lock, overlay, dan sprite ikon SVG
assets/css/desktop.css     Wallpaper, menu bar, dock, jendela, Spotlight, control center
assets/css/apps.css        Tampilan tiap aplikasi (Finder, Terminal, Mail, dll.)
assets/css/mobile.css      Layout portofolio mobile
assets/css/enhancements.css Filter proyek, navigasi detail, panel pintasan
assets/js/data.js          SEMUA KONTEN PORTOFOLIO (ubah di sini)
assets/js/apps.js          Renderer aplikasi + perintah Terminal
assets/js/os.js            Window manager, dock, menu bar, Spotlight, pengaturan, boot/lock
assets/js/main.js          Bootstrap desktop vs mobile
assets/js/enhancements.js  Filter kategori, navigasi proyek, deep link, pintasan keyboard
assets/img/                Foto profil + favicon (lock screen, Finder, CV, mobile)
```

## Mengganti konten

Semua teks, proyek, skill, fokus, catatan, dan tautan ada di `assets/js/data.js`. Bagian penting:

- `profile` — nama, inisial avatar, `avatar` (path foto profil), peran, tagline, bio, lokasi, email, website, status, tautan, statistik. `phone` opsional; kosongkan untuk menyembunyikan kartu telepon.
- `projects` — 14 proyek pilihan dari README. `theme.from` / `theme.to` mengatur warna kartu, `glyph` mengatur huruf besar di pojok. `links.demo` dan `links.repo` berisi URL asli; `links.demoLabel` opsional (mis. `Lihat di npm`). Tombol demo otomatis disembunyikan bila `links.demo` kosong.
- `skills`, `experience`, `education` — dipakai di Finder dan CV. `experience` ditampilkan sebagai **Fokus & karya** (area fokus, bukan riwayat kerja formal). `skills` berupa grup dengan daftar item; `education` boleh dikosongkan (bagian Pendidikan otomatis disembunyikan).
- `notes` — isi aplikasi Catatan.
- `profile.avatar` — path foto profil. Foto otomatis tampil di lock screen, halaman Tentang Saya, header CV, dan header mobile. Ganti `assets/img/avatar.jpg` dengan foto Anda (disarankan rasio 1:1, minimal 512×512).
- `photos` — pasangan `project` + `caption` untuk aplikasi Foto.

> Profil, proyek, stack, fokus, dan tautan mengikuti README `antonocik/antonocik`. README mencantumkan 14 proyek pilihan; setiap kartu memakai URL repository asli dan demo bila tersedia. README tidak mencantumkan riwayat kerja formal atau pendidikan, jadi bagian Pengalaman ditampilkan sebagai **Fokus & karya** dan Pendidikan disembunyikan otomatis. Nomor telepon juga tidak dicantumkan, sehingga kartu telepon tidak ditampilkan.

Judul tab, meta OG, dan pesan `noscript` ada di `index.html`. Nama pada lock screen, desktop, Finder, CV, dan halaman mobile otomatis mengikuti `profile.name` dan `profile.initials`.

## Kustomisasi tampilan

- **Logo A kaca** — dipakai di boot screen, menu bar, dan About Mac. Gradien kaca, kilau bergerak, dan float diatur oleh `.brand-a` di `assets/css/desktop.css` (animasi `brandSheen`, `brandFloat`, `brandHalo`).
- **Icon aplikasi kaca** — set squircle glass untuk Finder, Mail, Catatan, Foto, Terminal, CV, Pengaturan, Trash, Selamat Datang, Proyek, folder, dan About. Gradien `g*` dan overlay `glassSquircle` ada di sprite `index.html`. Icon UI kecil (menu bar, sidebar Finder) tetap line-icon agar tajam di ukuran 14–18px.
- **Wallpaper** ada di `assets/css/desktop.css` (kelas `.wp-aurora`, `.wp-sonoma`, `.wp-ventura`, `.wp-graphite`, `.wp-dawn`). Tambahkan varian baru lalu daftarkan di `WALLPAPERS` pada `assets/js/os.js` dan di panel Pengaturan.
- **Warna aksen** memakai variabel CSS `--accent`; pilihan cepat ada di Pengaturan.
- **Ukuran dock** memakai `--dock-size` dan dapat diubah lewat slider Pengaturan.
- **Aplikasi baru** dapat didaftarkan di objek `APPS` (`assets/js/apps.js`) dengan `name`, `icon`, `render`, dan opsional `init`.
- Pengaturan tema, wallpaper, ukuran dock, dan aksen disimpan di `localStorage` (kunci `antonoos.settings.v1`).

## Deploy

Karena ini situs statis tanpa build step, cukup unggah `index.html`, folder `assets/`, dan `README.md` ke hosting statis seperti GitHub Pages, Netlify, Vercel, atau Cloudflare Pages. Tidak perlu konfigurasi khusus.

## Catatan teknis

- Semua ikon adalah SVG inline; wallpaper dibuat dengan CSS gradient. Foto profil dan favicon disimpan lokal di `assets/img/`; tidak ada gambar eksternal.
- Font Inter/JetBrains Mono dimuat dari Google Fonts dengan fallback ke font sistem.
- Efek kaca memakai `backdrop-filter`; browser modern (Chrome, Edge, Safari, Firefox terbaru) disarankan.
- Halaman tetap bisa dibuka lewat `file://`, tetapi menjalankan server lokal lebih disarankan agar penyimpanan pengaturan dan clipboard berjalan optimal.

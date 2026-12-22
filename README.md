# Portofolio Ubuntu Web — Antono

Portofolio interaktif Antono berbentuk desktop Ubuntu 24.04 (Yaru) yang berjalan di browser. Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework dan tanpa proses build. Konten mengikuti [README profil antonocik/antonocik](https://github.com/antonocik/antonocik/blob/main/README.md).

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
- **Dock kiri** — klik ikon untuk membuka aplikasi, hover untuk tooltip; tombol grid membuka Activities.
- **Jendela** — geser lewat titlebar, ubah ukuran dari pojok kanan bawah, klik dua kali titlebar untuk zoom. Kontrol jendela Ubuntu ada di kanan: perkecil, perbesar, tutup.
- **Berkas** — jelajahi Tentang Saya, Proyek, Keahlian, Fokus, dan Kontak.
- **Terminal** — ketik `help`, `projects`, `open reselai`, `neofetch`, `theme dark`, `wallpaper`, `contact`, dan lainnya.
- **Mail** — tulis pesan, tombol Kirim akan membuka aplikasi email.
- **Catatan / Foto / CV** — catatan pribadi, tangkapan layar proyek, dan CV siap cetak (`Cetak / Simpan PDF`).
- **Pengaturan** — ubah tema terang/gelap/sistem, wallpaper, warna aksen, ukuran dock.
- **Activities** — klik Activities di kiri atas, ikon kaca pembesar, atau `Ctrl + Space`.
- **Menu sistem** — klik kanan Activities untuk Tentang Sistem, Kunci Layar, Mulai Ulang, dan Matikan. Quick Settings juga punya tombol Kunci, Mulai Ulang, dan Matikan.
- **Quick Settings** — Wi-Fi, Bluetooth, Night Light, Jangan Ganggu, slider kecerahan/volume, mode gelap, dan aksi daya.
- **Klik kanan desktop** — menu cepat (wallpaper, terminal, tutup semua jendela).
- **Mobile** — di bawah 900px, tampil versi portofolio satu kolom yang responsif.

### Pintasan keyboard

| Pintasan | Aksi |
| --- | --- |
| `Ctrl + Space` atau `Ctrl + K` | Buka Activities |
| `Ctrl + W` | Tutup jendela aktif |
| `Ctrl + M` | Perkecil jendela aktif |
| `Esc` | Tutup Activities / menu / lightbox |

## Struktur proyek

```
index.html                 Markup desktop, layar boot/lock, overlay, dan sprite ikon SVG
assets/css/desktop.css     Wallpaper, top bar, dock, jendela, Activities, Quick Settings
assets/css/ubuntu.css      Lapisan tema Ubuntu 24.04 / Yaru (warna, tipografi, wallpaper, shell)
assets/css/apps.css        Tampilan tiap aplikasi (Berkas, Terminal, Mail, dll.)
assets/css/mobile.css      Layout portofolio mobile
assets/js/data.js          SEMUA KONTEN PORTOFOLIO (ubah di sini)
assets/js/apps.js          Renderer aplikasi + perintah Terminal
assets/js/os.js            Window manager, dock, top bar, Activities, pengaturan, boot/lock
assets/js/main.js          Bootstrap desktop vs mobile
assets/img/                Foto profil + favicon (lock screen, Berkas, CV, mobile)
```

## Mengganti konten

Semua teks, proyek, skill, fokus, catatan, dan tautan ada di `assets/js/data.js`. Bagian penting:

- `profile` — nama, inisial avatar, `avatar` (path foto profil), peran, tagline, bio, lokasi, email, website, status, tautan, statistik. `phone` opsional; kosongkan untuk menyembunyikan kartu telepon.
- `projects` — 14 proyek pilihan dari README. `theme.from` / `theme.to` mengatur warna kartu, `glyph` mengatur huruf besar di pojok. `links.demo` dan `links.repo` berisi URL asli; `links.demoLabel` opsional (mis. `Lihat di npm`). Tombol demo otomatis disembunyikan bila `links.demo` kosong.
- `skills`, `experience`, `education` — dipakai di Berkas dan CV. `experience` ditampilkan sebagai **Fokus & karya** (area fokus, bukan riwayat kerja formal). `skills` berupa grup dengan daftar item; `education` boleh dikosongkan (bagian Pendidikan otomatis disembunyikan).
- `notes` — isi aplikasi Catatan.
- `profile.avatar` — path foto profil. Foto otomatis tampil di lock screen, halaman Tentang Saya, header CV, dan header mobile. Ganti `assets/img/avatar.jpg` dengan foto Anda (disarankan rasio 1:1, minimal 512×512).
- `photos` — pasangan `project` + `caption` untuk aplikasi Foto.

> Profil, proyek, stack, fokus, dan tautan mengikuti README `antonocik/antonocik`. README mencantumkan 14 proyek pilihan; setiap kartu memakai URL repository asli dan demo bila tersedia. README tidak mencantumkan riwayat kerja formal atau pendidikan, jadi bagian Pengalaman ditampilkan sebagai **Fokus & karya** dan Pendidikan disembunyikan otomatis. Nomor telepon juga tidak dicantumkan, sehingga kartu telepon tidak ditampilkan.

Judul tab, meta OG, dan pesan `noscript` ada di `index.html`. Nama pada lock screen, desktop, Berkas, CV, dan halaman mobile otomatis mengikuti `profile.name` dan `profile.initials`.

## Kustomisasi tampilan

- **Logo A kaca** — dipakai di boot screen, top bar (Activities), dan Tentang Sistem. Gradien kaca, kilau bergerak, dan float diatur oleh `.brand-a` di `assets/css/desktop.css`; lapisan tema Ubuntu menyesuaikan warnanya ke oranye/aubergine (animasi `brandSheen`, `brandFloat`, `brandHalo`).
- **Icon aplikasi kaca** — set squircle glass untuk Berkas, Mail, Catatan, Foto, Terminal, CV, Pengaturan, Trash, Selamat Datang, Proyek, folder, dan Tentang Sistem. Gradien `g*` dan overlay `glassSquircle` ada di sprite `index.html`; warnanya diselaraskan dengan palet Ubuntu. Icon UI kecil (top bar, sidebar Berkas) tetap line-icon agar tajam di ukuran 14–18px.
- **Wallpaper** ada di `assets/css/ubuntu.css` (kelas `.wp-noble`, `.wp-jammy`, `.wp-ubuntu`, `.wp-graphite`, `.wp-dawn`). Tambahkan varian baru lalu daftarkan di `WALLPAPERS` pada `assets/js/os.js` dan di panel Pengaturan.
- **Warna aksen** memakai variabel CSS `--accent`; pilihan cepat ada di Pengaturan.
- **Ukuran dock** memakai `--dock-size`; dock berada di kiri seperti Ubuntu Dock dan dapat diubah lewat slider Pengaturan.
- **Aplikasi baru** dapat didaftarkan di objek `APPS` (`assets/js/apps.js`) dengan `name`, `icon`, `render`, dan opsional `init`.
- Pengaturan tema, wallpaper, ukuran dock, dan aksen disimpan di `localStorage` (kunci `antonoos.settings.v2`).

## Deploy

Karena ini situs statis tanpa build step, cukup unggah `index.html`, folder `assets/`, dan `README.md` ke hosting statis seperti GitHub Pages, Netlify, Vercel, atau Cloudflare Pages. Tidak perlu konfigurasi khusus.

## Catatan teknis

- Semua ikon adalah SVG inline; wallpaper Ubuntu dibuat dengan CSS gradient. Foto profil dan favicon disimpan lokal di `assets/img/`; tidak ada gambar eksternal.
- Font Ubuntu/Ubuntu Mono dimuat dari Google Fonts dengan fallback ke font sistem; Inter tetap dipakai untuk wordmark A kaca.
- Efek kaca memakai `backdrop-filter`; browser modern (Chrome, Edge, Safari, Firefox terbaru) disarankan.
- Halaman tetap bisa dibuka lewat `file://`, tetapi menjalankan server lokal lebih disarankan agar penyimpanan pengaturan dan clipboard berjalan optimal.

/* ============================================================
   Data portofolio — edit di sini.
   Profil mengikuti README github.com/antonocik/antonocik
   ============================================================ */
window.PORTFOLIO = {
  profile: {
    name: "Antono",
    initials: "A",
    avatar: "assets/img/avatar.jpg",
    role: "Full-stack Developer · Computational Chemist",
    tagline: "Mengubah kerja manual yang lambat menjadi pipeline yang berjalan sendiri.",
    location: "Indonesia",
    email: "antonocik1@gmail.com",
    phone: "",
    website: "antonocik.github.io/antonocik",
    available: true,
    status: "Terbuka untuk freelance & full-time",
    bio: [
      "Saya Antono, full-stack developer dan computational chemist yang berbasis di Indonesia. Saya membangun pipeline konten AI, sistem internal, dan aplikasi web.",
      "Fokus saya adalah mengambil pekerjaan manual yang lambat dan mengubahnya menjadi pipeline yang berjalan sendiri — dari riset tren dan penulisan, sampai render video, publikasi, dan analitik. Saya juga mengerjakan tooling kimia komputasi dan alat developer kecil yang bisa dijalankan tanpa dependensi."
    ],
    socials: [
      { name: "GitHub", handle: "@antonocik", url: "https://github.com/antonocik", badge: "GH", color: "#24292f" },
      { name: "Website", handle: "antonocik.github.io/antonocik", url: "https://antonocik.github.io/antonocik/", badge: "Web", color: "#0a84ff" },
      { name: "Repositories", handle: "github.com/antonocik", url: "https://github.com/antonocik?tab=repositories", badge: "Rep", color: "#6e40c9" },
      { name: "Sumber Belajar", handle: "sumber-belajar-developer", url: "https://github.com/antonocik/sumber-belajar-developer", badge: "Lrn", color: "#10b981" },
      { name: "npm", handle: "localdiff-guard", url: "https://www.npmjs.com/package/localdiff-guard", badge: "npm", color: "#cb3837" }
    ],
    stats: [
      { value: "14", label: "Proyek pilihan" },
      { value: "45", label: "Repo lainnya" },
      { value: "8", label: "CLI tools" },
      { value: "6", label: "Bahasa" }
    ],
    recruiter: {
      headline: "Full-stack developer yang mengubah kerja manual menjadi pipeline yang berjalan sendiri.",
      summary: "Saya menggabungkan product engineering, otomasi AI, sistem internal, dan kimia komputasi. Fokus saya adalah membangun alur yang jelas: dari masalah operasional, desain solusi, sampai rilis yang bisa dipakai.",
      roles: ["Full-stack Developer", "AI Product Engineer", "Automation Engineer"],
      strengths: [
        "Product engineering end-to-end",
        "Otomasi AI dan pipeline konten",
        "Sistem internal dan integrasi data",
        "Developer tooling dan CLI",
        "Kimia komputasi dan analisis data"
      ],
      lookingFor: "Terbuka untuk peran full-stack, AI product, atau automation engineering — freelance maupun full-time.",
      updated: "Desember 2026"
    }
  },

  projects: [
    {
      id: "reselai",
      name: "ReselAI",
      tagline: "AI assistant untuk Shopee reseller",
      year: "AI · Commerce",
      role: "Full-stack Developer",
      description: [
        "Asisten AI untuk reseller Shopee: riset produk, generator listing, kalkulator profit, chat assistant, dan konten promo.",
        "Setiap modul bisa dipakai tanpa API key, sehingga alurnya tetap jalan meski tanpa model berbayar."
      ],
      highlights: [
        "Riset produk dan generator listing dalam satu alur.",
        "Kalkulator profit dan chat assistant untuk operasional harian.",
        "Konten promo siap pakai; semua modul bekerja tanpa API key."
      ],
      caseStudy: {
        problem: "Reseller Shopee harus berpindah-pindah antara riset produk, penulisan listing, hitung profit, dan balas chat. Pekerjaan berulang ini memakan waktu dan mudah terlewat.",
        constraints: "Harus tetap berguna tanpa API key berbayar, ringan untuk browser, dan cukup sederhana agar bisa dipakai tanpa pelatihan panjang.",
        approach: "Menyatukan riset, generator listing, kalkulator profit, chat assistant, dan konten promo dalam satu alur. Modul inti dibuat deterministik agar tetap jalan saat model AI tidak tersedia.",
        impact: "Alur operasional harian reseller menjadi satu tempat: dari riset produk sampai materi promosi siap pakai.",
        lessons: "Fitur AI paling berguna ketika ditempatkan di alur kerja nyata, bukan sebagai fitur terpisah.",
      },
      stack: ["JavaScript", "Python", "FastAPI"],
      theme: { from: "#f59e0b", to: "#ea580c", ink: "#fffbeb" },
      glyph: "R",
      links: { demo: "https://antonocik.github.io/reselai/", repo: "https://github.com/antonocik/reselai" }
    },
    {
      id: "anav",
      name: "ANAv",
      tagline: "Antivirus desktop modular untuk Windows",
      year: "Security",
      role: "Full-stack Developer",
      description: [
        "Antivirus desktop modular untuk Windows: perlindungan real-time, signature & ClamAV scanning, ransomware shield, network monitor, karantina terenkripsi, dan UI desktop.",
        "Dirancang sebagai aplikasi mandiri dengan lapisan keamanan yang bisa diaktifkan sesuai kebutuhan."
      ],
      highlights: [
        "Perlindungan real-time dengan signature dan ClamAV.",
        "Ransomware shield dan network monitor.",
        "Karantina terenkripsi plus antarmuka desktop."
      ],
      caseStudy: {
        problem: "Pengguna Windows butuh perlindungan dasar yang bisa dipahami dan dikonfigurasi, tanpa antarmuka keamanan yang rumit.",
        constraints: "Aplikasi desktop mandiri, harus ringan, dan beberapa modul bergantung pada signature/ClamAV yang tersedia lokal.",
        approach: "Membangun aplikasi modular: real-time protection, signature & ClamAV scan, ransomware shield, network monitor, karantina terenkripsi, dan UI desktop.",
        impact: "Lapisan keamanan bisa dinyalakan sesuai kebutuhan, dengan status dan karantina yang terlihat jelas.",
        lessons: "Keamanan yang baik harus terlihat, bisa dijelaskan, dan tidak menghalangi pekerjaan pengguna.",
      },
      stack: ["Python", "CustomTkinter", "SQLite"],
      theme: { from: "#10b981", to: "#0d9488", ink: "#ecfdf5" },
      glyph: "AV",
      links: { demo: "https://antonocik.github.io/ANAv/", repo: "https://github.com/antonocik/ANAv" }
    },
    {
      id: "nebula-ai",
      name: "NebulaAI",
      tagline: "Studio kreatif AI di browser",
      year: "AI · Browser",
      role: "Full-stack Developer",
      description: [
        "Studio kreatif di browser: streaming chat, image generation, klip video WebM, dan galeri dalam satu kanvas.",
        "Tanpa akun, tanpa build step — cukup buka dan mulai bereksperimen."
      ],
      highlights: [
        "Chat streaming, image generation, dan video clip.",
        "Galeri hasil generasi dalam satu kanvas.",
        "Tanpa akun dan tanpa build step."
      ],
      caseStudy: {
        problem: "Eksperimen AI sering tersebar di banyak tab dan tool, sehingga hasil chat, gambar, dan video sulit dikelola.",
        constraints: "Tanpa akun, tanpa build step, dan harus berjalan langsung di browser.",
        approach: "Membuat kanvas kreatif tunggal untuk streaming chat, image generation, klip video WebM, dan galeri hasil.",
        impact: "Pengguna bisa bereksperimen dan mengarsipkan hasil dalam satu ruang kerja browser.",
        lessons: "Mengurangi friksi masuk adalah fitur; tool kreatif harus bisa dicoba sebelum meminta komitmen.",
      },
      stack: ["JavaScript"],
      theme: { from: "#06b6d4", to: "#3b82f6", ink: "#eff6ff" },
      glyph: "N",
      links: { demo: "https://antonocik.github.io/NebulaAI/", repo: "https://github.com/antonocik/NebulaAI" }
    },
    {
      id: "ai-content-generator",
      name: "AI Content Generator",
      tagline: "API & UI konten untuk blog, caption, email, dan iklan",
      year: "AI · Content",
      role: "Full-stack Developer",
      description: [
        "Content API dan web UI untuk blog post, caption, email, dan ad copy.",
        "Provider-agnostic dan bisa bekerja offline tanpa API key."
      ],
      highlights: [
        "Satu API untuk blog, caption, email, dan iklan.",
        "Provider-agnostic: mudah diganti sesuai model.",
        "Bisa berjalan offline tanpa API key."
      ],
      caseStudy: {
        problem: "Tim konten butuh format berbeda—blog, caption, email, iklan—tetapi sering harus memakai tool dan prompt yang berbeda.",
        constraints: "Provider model harus mudah diganti, dan alur harus tetap berfungsi tanpa API key.",
        approach: "Menyediakan satu API dan UI konten yang provider-agnostic, dengan fallback offline.",
        impact: "Satu antarmuka untuk beberapa format konten, dengan risiko ketergantungan provider yang lebih rendah.",
        lessons: "Abstraksi provider yang baik membuat produk AI lebih tahan terhadap perubahan model dan biaya.",
      },
      stack: ["Python", "FastAPI"],
      theme: { from: "#8b5cf6", to: "#d946ef", ink: "#faf5ff" },
      glyph: "AI",
      links: { demo: "https://antonocik.github.io/ai-content-generator/", repo: "https://github.com/antonocik/ai-content-generator" }
    },
    {
      id: "storyreel-studio",
      name: "StoryReel Studio",
      tagline: "Dari ide cerita menjadi video jadi",
      year: "AI · Video",
      role: "Full-stack Developer",
      description: [
        "Mengubah ide cerita menjadi video: skrip dari LLM, AI art, narasi, subtitle, dan perakitan dengan ffmpeg.",
        "Pipeline dirancang agar satu ide bisa diproses sampai siap tayang."
      ],
      highlights: [
        "Skrip LLM, AI art, dan narasi otomatis.",
        "Subtitle dan perakitan video dengan ffmpeg.",
        "Satu alur dari ide sampai video jadi."
      ],
      caseStudy: {
        problem: "Membuat video dari ide cerita biasanya melibatkan banyak langkah manual: skrip, visual, narasi, subtitle, dan rendering.",
        constraints: "Pipeline harus bisa merangkai tool yang berbeda dan tetap menghasilkan output yang konsisten.",
        approach: "Mengotomasi alur ide → skrip LLM → AI art → narasi → subtitle → perakitan ffmpeg.",
        impact: "Satu ide bisa diproses sampai video siap tayang tanpa berpindah aplikasi.",
        lessons: "Nilai otomasi video ada di orkestrasi, bukan hanya di satu model generatif.",
      },
      stack: ["Python", "FastAPI", "ffmpeg"],
      theme: { from: "#ec4899", to: "#f43f5e", ink: "#fff1f2" },
      glyph: "S",
      links: { demo: "https://antonocik.github.io/storyreel-studio/", repo: "https://github.com/antonocik/storyreel-studio" }
    },
    {
      id: "lumora-studio",
      name: "Lumora Studio",
      tagline: "Studio film di browser",
      year: "AI · Video",
      role: "Full-stack Developer",
      description: [
        "Studio film di browser: satu brief menjadi storyboard enam scene, caption, arsip visual, dan ekspor WebM.",
        "Tanpa login dan tanpa API key; semua alur kreatif ada di browser."
      ],
      highlights: [
        "Brief menjadi storyboard enam scene.",
        "Caption dan arsip visual otomatis.",
        "Ekspor WebM tanpa login atau API key."
      ],
      caseStudy: {
        problem: "Membuat storyboard dan aset visual biasanya butuh beberapa aplikasi dan proses ekspor manual.",
        constraints: "Harus berjalan di browser, tanpa login, dan tanpa API key.",
        approach: "Mengubah satu brief menjadi storyboard enam scene, caption, arsip visual, dan ekspor WebM.",
        impact: "Alur kreatif dari brief ke video pendek bisa diselesaikan dalam satu studio browser.",
        lessons: "Batasan 'tanpa login' mendorong desain alur yang lebih sederhana dan langsung.",
      },
      stack: ["TypeScript", "Vite"],
      theme: { from: "#6366f1", to: "#8b5cf6", ink: "#eef2ff" },
      glyph: "L",
      links: { demo: "https://antonocik.github.io/lumora-studio/", repo: "https://github.com/antonocik/lumora-studio" }
    },
    {
      id: "autotube",
      name: "AutoTube",
      tagline: "Orkestrator produksi YouTube",
      year: "AI · YouTube",
      role: "Full-stack Developer",
      description: [
        "CLI dan web orchestrator untuk produksi YouTube: riset tren, strategi, copywriting, humanisasi skrip, rendering video, lalu penjadwalan publikasi.",
        "Dirancang untuk merangkai beberapa tahap produksi dalam satu alur."
      ],
      highlights: [
        "Riset tren dan strategi konten.",
        "Skrip, humanisasi, dan rendering video.",
        "Penjadwalan publikasi otomatis."
      ],
      caseStudy: {
        problem: "Produksi YouTube melibatkan riset tren, strategi, skrip, humanisasi, rendering, dan penjadwalan yang terpisah-pisah.",
        constraints: "Setiap tahap punya tool dan format data sendiri; pipeline harus bisa dijalankan dari CLI maupun web.",
        approach: "Membuat orchestrator yang merangkai riset, strategi, copywriting, humanisasi, rendering, dan penjadwalan.",
        impact: "Produksi konten menjadi satu pipeline yang bisa diulang, bukan rangkaian tugas manual.",
        lessons: "Orkestrasi yang jelas lebih penting daripada menambah model baru di setiap tahap.",
      },
      stack: ["Python", "FastAPI"],
      theme: { from: "#ef4444", to: "#f97316", ink: "#fef2f2" },
      glyph: "T",
      links: { demo: "https://antonocik.github.io/autotube/", repo: "https://github.com/antonocik/autotube" }
    },
    {
      id: "simrs",
      name: "SIMRS",
      tagline: "Sistem manajemen rumah sakit",
      year: "Internal",
      role: "Full-stack Developer",
      description: [
        "Sistem manajemen rumah sakit: registrasi, rekam medis, farmasi, billing, dan queue display.",
        "Dilengkapi permission per modul dan audit log untuk kebutuhan operasional."
      ],
      highlights: [
        "Registrasi, rekam medis, farmasi, dan billing.",
        "Queue display untuk alur pasien.",
        "Permission per modul dan audit log."
      ],
      caseStudy: {
        problem: "Operasional rumah sakit membutuhkan alur registrasi, rekam medis, farmasi, billing, dan antrean yang saling terhubung.",
        constraints: "Data sensitif, hak akses berbeda per peran, dan setiap perubahan harus bisa diaudit.",
        approach: "Membangun modul registrasi, rekam medis, farmasi, billing, queue display, permission per modul, dan audit log.",
        impact: "Alur pasien dan administrasi berada dalam satu sistem dengan kontrol akses yang jelas.",
        lessons: "Sistem internal yang baik harus mendahulukan auditabilitas dan kejelasan peran.",
      },
      stack: ["PHP", "MySQL", "AdminLTE"],
      theme: { from: "#14b8a6", to: "#0ea5e9", ink: "#ecfeff" },
      glyph: "SI",
      links: { repo: "https://github.com/antonocik/SIMRS" }
    },
    {
      id: "db-erp-sap",
      name: "db_erp_sap",
      tagline: "ERP inventori & penjualan",
      year: "Internal",
      role: "Full-stack Developer",
      description: [
        "ERP inventori: produk, supplier, purchase & sales order, stok, pembayaran, dan laporan keuangan.",
        "Perubahan stok dan kas berjalan di dalam transaksi database."
      ],
      highlights: [
        "Produk, supplier, purchase/sales order.",
        "Stok, pembayaran, dan laporan keuangan.",
        "Perubahan stok & kas dalam transaksi database."
      ],
      caseStudy: {
        problem: "Pencatatan stok, pembelian, penjualan, pembayaran, dan laporan keuangan sering tersebar dan rawan selisih.",
        constraints: "Perubahan stok dan kas harus konsisten, sehingga transaksi database menjadi syarat utama.",
        approach: "Membangun ERP inventori dengan produk, supplier, purchase/sales order, stok, pembayaran, laporan, dan transaksi database.",
        impact: "Data operasional dan keuangan mengalir dalam satu sistem, dengan risiko selisih yang lebih kecil.",
        lessons: "Integritas data lebih penting daripada jumlah fitur di dashboard.",
      },
      stack: ["PHP", "MySQL", "Bootstrap 5"],
      theme: { from: "#3b82f6", to: "#1d4ed8", ink: "#eff6ff" },
      glyph: "ER",
      links: { repo: "https://github.com/antonocik/db_erp_sap" }
    },
    {
      id: "macfolio",
      name: "MacFolio",
      tagline: "Dashboard portofolio trading",
      year: "Finance",
      role: "Full-stack Developer",
      description: [
        "Dashboard portofolio trading: posisi, live P&L, breakdown alokasi, dan trade ticket yang menghitung harga rata-rata.",
        "Dibangun dengan Vue 3 dan Vite untuk antarmuka yang ringan."
      ],
      highlights: [
        "Posisi dan live P&L.",
        "Breakdown alokasi portofolio.",
        "Trade ticket dengan perhitungan harga rata-rata."
      ],
      caseStudy: {
        problem: "Trader butuh melihat posisi, P&L, alokasi, dan simulasi trade tanpa membuka banyak spreadsheet.",
        constraints: "Antarmuka harus ringan, responsif, dan perhitungan harga rata-rata harus akurat.",
        approach: "Membangun dashboard Vue 3 + Vite dengan posisi, live P&L, breakdown alokasi, dan trade ticket.",
        impact: "Keputusan trading bisa diambil dari satu dashboard yang menampilkan konteks portofolio.",
        lessons: "Di produk finansial, kejelasan angka dan state lebih penting daripada animasi.",
      },
      stack: ["Vue 3", "Vite"],
      theme: { from: "#22c55e", to: "#10b981", ink: "#f0fdf4" },
      glyph: "M",
      links: { repo: "https://github.com/antonocik/MacFolio" }
    },
    {
      id: "3d-neon-lightbulb",
      name: "3D Neon Lightbulb",
      tagline: "Lampu neon 3D interaktif",
      year: "WebGL",
      role: "Creative Developer",
      description: [
        "Lampu neon interaktif dengan kaca refraktif, filamen spiral, dan bloom post-processing nyata.",
        "Eksperimen visual Three.js untuk mengeksplorasi material dan cahaya."
      ],
      highlights: [
        "Kaca refraktif dan filamen spiral.",
        "Bloom post-processing real-time.",
        "Interaktif langsung di browser."
      ],
      caseStudy: {
        problem: "Eksperimen material dan cahaya di web sering terasa statis atau tidak meyakinkan.",
        constraints: "Harus real-time di browser dengan WebGL dan tetap interaktif.",
        approach: "Membuat lampu neon 3D dengan kaca refraktif, filamen spiral, dan bloom post-processing.",
        impact: "Eksperimen visual yang bisa dijelajahi langsung, bukan hanya gambar diam.",
        lessons: "Detail material dan pencahayaan menentukan apakah sebuah 3D scene terasa nyata.",
      },
      stack: ["Three.js", "WebGL"],
      theme: { from: "#a855f7", to: "#6366f1", ink: "#faf5ff" },
      glyph: "3D",
      links: { repo: "https://github.com/antonocik/3D-Neon-Lightbulb" }
    },
    {
      id: "chemscreen",
      name: "ChemScreen",
      tagline: "Console screening senyawa",
      year: "Science",
      role: "Computational Chemist",
      description: [
        "Console screening senyawa: ADMET dan descriptor triage untuk 1.346 senyawa, riwayat eksperimen tersimpan, dan export yang reproducible.",
        "Menghubungkan pipeline kimia komputasi dengan antarmuka web."
      ],
      highlights: [
        "ADMET & descriptor triage untuk 1.346 senyawa.",
        "Riwayat eksperimen tersimpan.",
        "Export reproducible untuk analisis lanjutan."
      ],
      caseStudy: {
        problem: "Screening senyawa dalam jumlah besar butuh triage ADMET dan descriptor yang cepat serta reproducible.",
        constraints: "Dataset besar, riwayat eksperimen harus tersimpan, dan hasil harus bisa diekspor untuk analisis lanjutan.",
        approach: "Membangun console screening dengan ADMET/descriptor triage, riwayat eksperimen, dan export reproducible; menghubungkan pipeline kimia komputasi ke web.",
        impact: "Screening 1.346 senyawa dapat dilakukan dalam alur yang tercatat dan bisa diulang.",
        lessons: "Tool sains komputasi harus mengutamakan reproducibility, bukan hanya kecepatan.",
      },
      stack: ["Python", "FastAPI", "React", "RDKit"],
      theme: { from: "#0ea5e9", to: "#06b6d4", ink: "#ecfeff" },
      glyph: "C",
      links: { demo: "https://antonocik.github.io/chemscreen/", repo: "https://github.com/antonocik/chemscreen" }
    },
    {
      id: "sorai",
      name: "Sorai",
      tagline: "Ekosistem sosial self-hosted",
      year: "Social",
      role: "Full-stack Developer",
      description: [
        "Ekosistem sosial self-hosted: microblog, galeri visual, video panjang & pendek, live streaming, monetisasi kreator, dan DM real-time dalam satu monorepo.",
        "Dibangun dengan Next.js, Expo, Fastify, dan Prisma."
      ],
      highlights: [
        "Microblog, galeri, video, dan live streaming.",
        "Monetisasi kreator dan DM real-time.",
        "Satu monorepo untuk web dan mobile."
      ],
      caseStudy: {
        problem: "Kreator membutuhkan rumah untuk microblog, galeri, video, live streaming, dan interaksi audiens tanpa berpindah platform.",
        constraints: "Harus self-hosted, mendukung web dan mobile, serta menangani real-time dan monetisasi.",
        approach: "Membangun monorepo Next.js, Expo, Fastify, dan Prisma untuk microblog, galeri, video, live, monetisasi, dan DM real-time.",
        impact: "Ekosistem sosial yang bisa dimiliki sendiri, dengan pengalaman web dan mobile yang terhubung.",
        lessons: "Produk sosial menuntut konsistensi data dan real-time di banyak permukaan sekaligus.",
      },
      stack: ["Next.js", "Expo", "Fastify", "Prisma"],
      theme: { from: "#f43f5e", to: "#ec4899", ink: "#fff1f2" },
      glyph: "S",
      links: { demo: "https://antonocik.github.io/sorai/", repo: "https://github.com/antonocik/sorai" }
    },
    {
      id: "localdiff-guard",
      name: "localdiff-guard",
      tagline: "Security scan lokal untuk git diff",
      year: "DevTools",
      role: "Builder",
      description: [
        "Security scan lokal untuk git diff: mendeteksi secret yang bocor, pola berisiko, dan dependency rentan sebelum push.",
        "Dipaketkan sebagai tool TypeScript yang bisa dijalankan lewat npm."
      ],
      highlights: [
        "Deteksi secret dan pola berisiko.",
        "Cek dependency rentan sebelum push.",
        "Berjalan lokal, tanpa mengirim kode ke server."
      ],
      caseStudy: {
        problem: "Secret dan pola berisiko sering baru diketahui setelah kode ter-push, saat sudah terlambat.",
        constraints: "Harus berjalan lokal, cepat, dan tidak mengirim kode ke server pihak ketiga.",
        approach: "Membuat tool TypeScript/npm yang memindai git diff untuk secret, pola berisiko, dan dependency rentan sebelum push.",
        impact: "Pemeriksaan keamanan menjadi bagian dari alur lokal sebelum perubahan meninggalkan mesin developer.",
        lessons: "Developer tool yang baik masuk ke alur yang sudah ada, bukan menambah langkah baru yang mudah dilewati.",
      },
      stack: ["TypeScript", "npm"],
      theme: { from: "#f59e0b", to: "#d97706", ink: "#fffbeb" },
      glyph: "LD",
      links: { demo: "https://www.npmjs.com/package/localdiff-guard", demoLabel: "Lihat di npm", repo: "https://github.com/antonocik/localdiff-guard" }
    }
  ],

  skills: [
    { group: "Bahasa", icon: "code", color: "#38bdf8", items: ["Python", "TypeScript", "JavaScript", "PHP", "Go", "Rust"] },
    { group: "Framework & Runtime", icon: "terminal", color: "#f59e0b", items: ["FastAPI", "React", "Vue", "Next.js", "Node.js", "NestJS", "Vite", "Tailwind CSS"] },
    { group: "Database", icon: "grid", color: "#10b981", items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"] },
    { group: "Cloud & DevOps", icon: "gear", color: "#a78bfa", items: ["Docker", "GitHub Actions", "AWS", "Linux"] },
    { group: "AI, Media & Tools", icon: "sparkle", color: "#fb7185", items: ["AI pipelines", "Image & video", "ffmpeg", "Three.js", "AdminLTE"] }
  ],

  experience: [
    {
      company: "AI content pipelines",
      role: "Full-stack Developer",
      period: "Fokus aktif",
      place: "Open source & freelance",
      summary: "Mengubah pekerjaan konten manual menjadi pipeline yang berjalan sendiri.",
      points: [
        "reselai — riset produk, listing, kalkulator profit, chat assistant, dan konten promo untuk Shopee reseller.",
        "autotube, storyreel-studio, lumora-studio — riset tren, skrip, narasi, subtitle, render video, dan publikasi.",
        "ai-content-generator — API dan UI konten untuk blog, caption, email, dan iklan."
      ]
    },
    {
      company: "Internal systems",
      role: "Full-stack Developer",
      period: "Fokus aktif",
      place: "PHP · MySQL · AdminLTE",
      summary: "Sistem operasional untuk institusi, bisnis, dan tim internal.",
      points: [
        "SIMRS — registrasi, rekam medis, farmasi, billing, queue display, permission per modul, dan audit log.",
        "db_erp_sap — produk, supplier, purchase/sales order, stok, pembayaran, dan laporan keuangan.",
        "companyportal, FacePresence, toko — portal internal, absensi face recognition, dan POS inventori."
      ]
    },
    {
      company: "Science & simulation",
      role: "Computational Chemist",
      period: "Fokus aktif",
      place: "Python · RDKit · FastAPI",
      summary: "Tooling kimia komputasi, screening senyawa, dan telemetry HPC.",
      points: [
        "chemscreen — ADMET dan descriptor triage untuk 1.346 senyawa, riwayat eksperimen, dan export reproducible.",
        "molrunner — upload SMILES/SDF, validasi RDKit, conformer search, energi force-field, dan struktur 3D.",
        "hpcmon — job queue, CPU/memory/GPU telemetry, dan parser log solver untuk cluster HPC."
      ]
    },
    {
      company: "Developer tools & experiments",
      role: "Builder",
      period: "Fokus aktif",
      place: "TypeScript · Rust · Go",
      summary: "Alat kecil tanpa dependensi dan eksperimen web yang bisa dicoba langsung.",
      points: [
        "8 CLI tools: binpeek, filetype, hexview, loovx, pcap-peek, portscan, pemkit, repoaudit.",
        "localdiff-guard — security scan git diff untuk secret, pola berisiko, dan dependency rentan.",
        "sorai, NebulaAI, 3D-Neon-Lightbulb — social ecosystem, studio AI, dan visual Three.js."
      ]
    }
  ],

  education: [],

  notes: [
    {
      id: "tentang",
      title: "Tentang saya",
      date: "Diperbarui hari ini",
      body: [
        { type: "p", text: "Saya Antono, full-stack developer dan computational chemist yang berbasis di Indonesia. Saya membangun pipeline konten AI, sistem internal, dan aplikasi web." },
        { type: "p", text: "Saya suka mengambil pekerjaan manual yang lambat dan mengubahnya menjadi pipeline yang berjalan sendiri — dari riset tren dan penulisan sampai render video, publikasi, dan analitik." },
        { type: "h", text: "Yang sedang saya pelajari" },
        { type: "check", text: "AI content pipelines dan otomasi konten" },
        { type: "check", text: "Kimia komputasi dan visualisasi data" },
        { type: "check", text: "Sistem internal, ERP, dan alat developer" }
      ]
    },
    {
      id: "bekerja",
      title: "Cara saya bekerja",
      date: "Diperbarui 2 hari lalu",
      body: [
        { type: "check", text: "Pahami alur manual sebelum mengotomatiskan." },
        { type: "check", text: "Buat pipeline yang bisa dijalankan sendiri, tanpa API key bila memungkinkan." },
        { type: "check", text: "Uji alat kecil dan dokumentasikan batasannya." },
        { type: "check", text: "Simpan hasil eksperimen agar reproducible." },
        { type: "p", text: "Sebagian besar proyek di README berawal dari pekerjaan yang berulang: riset produk, menulis konten, memotong video, atau menyusun laporan. Pipeline yang baik membuat pekerjaan itu bisa diulang tanpa banyak intervensi manual." }
      ]
    },
    {
      id: "prinsip",
      title: "Prinsip",
      date: "Diperbarui minggu lalu",
      body: [
        { type: "p", text: "Tiga prinsip yang saya bawa ke setiap proyek:" },
        { type: "h", text: "1. Berguna dulu" },
        { type: "p", text: "Pipeline yang berjalan lebih berharga daripada demo yang mengesankan. Saya mulai dari alur yang benar-benar dipakai." },
        { type: "h", text: "2. Bisa dijalankan sendiri" },
        { type: "p", text: "Banyak proyek bekerja tanpa API key, provider-agnostic, dan offline-friendly bila memungkinkan." },
        { type: "h", text: "3. Dokumentasikan batasannya" },
        { type: "p", text: "CLI tools punya tests dan README yang menjelaskan limitasi, supaya orang lain tahu apa yang bisa dan tidak bisa diharapkan." }
      ]
    },
    {
      id: "fokus",
      title: "Fokus saat ini",
      date: "Diperbarui bulan ini",
      body: [
        { type: "h", text: "2026" },
        { type: "p", text: "Memperdalam pipeline konten AI, sistem internal, aplikasi web, dan tooling kimia komputasi." },
        { type: "h", text: "Yang saya kerjakan" },
        { type: "check", text: "reselai, autotube, storyreel-studio, lumora-studio." },
        { type: "check", text: "chemscreen, molrunner, hpcmon." },
        { type: "check", text: "localdiff-guard dan 8 CLI tools." },
        { type: "p", text: "Materi belajar: github.com/antonocik/sumber-belajar-developer." }
      ]
    }
  ],

  photos: [
    { project: "reselai", caption: "ReselAI — asisten AI untuk Shopee reseller" },
    { project: "anav", caption: "ANAv — antivirus desktop modular" },
    { project: "nebula-ai", caption: "NebulaAI — studio kreatif AI di browser" },
    { project: "storyreel-studio", caption: "StoryReel Studio — dari ide menjadi video" },
    { project: "lumora-studio", caption: "Lumora Studio — studio film di browser" },
    { project: "autotube", caption: "AutoTube — orkestrator produksi YouTube" },
    { project: "chemscreen", caption: "ChemScreen — screening senyawa & ADMET" },
    { project: "sorai", caption: "Sorai — ekosistem sosial self-hosted" }
  ]
};

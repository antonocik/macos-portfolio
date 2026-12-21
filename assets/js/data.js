/* ============================================================
   Data portofolio — edit di sini.
   Profil mengikuti antonocik.github.io/antonocik
   ============================================================ */
window.PORTFOLIO = {
  profile: {
    name: "Antono",
    initials: "A",
    avatar: "assets/img/avatar.jpg",
    role: "Principal Fullstack Developer",
    tagline: "Membangun solusi digital yang cepat, andal, dan siap skala enterprise.",
    location: "Indonesia",
    email: "hello@antono.dev",
    phone: "+62 812 3456 789",
    website: "antonocik.github.io/antonocik",
    available: true,
    status: "Tersedia untuk proyek & kolaborasi",
    bio: [
      "Saya Antono, Principal Fullstack Developer dengan pengalaman 15+ tahun merancang dan mengembangkan sistem fullstack berperforma tinggi untuk skala enterprise.",
      "Fokus saya adalah arsitektur yang tahan tumbuh: microservices, observability, dan otomasi deployment. Saya menikmati pekerjaan di persimpangan arsitektur, performa, dan pengalaman pengguna — memastikan sistem tetap cepat dan andal saat volume terus naik."
    ],
    socials: [
      { name: "GitHub", handle: "@antonocik", url: "https://github.com/antonocik", badge: "GH", color: "#24292f" },
      { name: "LinkedIn", handle: "in/antonocik", url: "https://linkedin.com/in/antonocik", badge: "in", color: "#0a66c2" },
      { name: "X", handle: "@antonocik", url: "https://x.com/antonocik", badge: "X", color: "#111111" },
      { name: "Instagram", handle: "@antonocik", url: "https://instagram.com/antonocik", badge: "Ig", color: "#c13584" },
      { name: "YouTube", handle: "@antonocik", url: "https://youtube.com/@antonocik", badge: "Yt", color: "#ff0033" },
      { name: "WhatsApp", handle: "+62 812 3456 789", url: "https://wa.me/628123456789", badge: "WA", color: "#25d366" }
    ],
    stats: [
      { value: "15+", label: "Tahun pengalaman" },
      { value: "50+", label: "Proyek selesai" },
      { value: "30+", label: "Teknologi" },
      { value: "10M+", label: "Request harian" }
    ]
  },

  projects: [
    {
      id: "fintech-dashboard",
      name: "FinTech Dashboard",
      tagline: "Monitoring real-time platform fintech",
      year: 2025,
      role: "Principal Fullstack Developer",
      description: [
        "Sistem monitoring real-time untuk platform fintech, lengkap dengan analytics tingkat lanjut dan prediksi machine learning.",
        "Dashboard dirancang agar tim operasional dan analis bisa membaca kondisi sistem, tren transaksi, dan potensi anomali dalam satu layar."
      ],
      highlights: [
        "Monitoring real-time dengan analytics tingkat lanjut.",
        "Prediksi machine learning untuk membaca pola dan anomali.",
        "Pipeline data yang siap menangani volume transaksi tinggi."
      ],
      stack: ["React", "Node.js", "PostgreSQL", "Machine Learning"],
      theme: { from: "#f59e0b", to: "#ea580c", ink: "#fffbeb" },
      glyph: "F",
      links: { demo: "https://github.com/antonocik", repo: "https://github.com/antonocik" }
    },
    {
      id: "ecommerce-platform",
      name: "E-Commerce Platform",
      tagline: "Marketplace enterprise dengan microservices",
      year: 2024,
      role: "Principal Fullstack Developer",
      description: [
        "Marketplace skala enterprise dengan arsitektur microservices yang menangani 1M+ transaksi harian.",
        "Next.js di sisi frontend, Go untuk layanan inti, Redis untuk caching, dan Kubernetes untuk skalabilitas."
      ],
      highlights: [
        "Arsitektur microservices untuk beban transaksi tinggi.",
        "Menangani 1M+ transaksi harian.",
        "Caching Redis dan orkestrasi Kubernetes untuk latensi rendah."
      ],
      stack: ["Next.js", "Go", "Redis", "Kubernetes"],
      theme: { from: "#3b82f6", to: "#06b6d4", ink: "#eff6ff" },
      glyph: "E",
      links: { demo: "https://github.com/antonocik", repo: "https://github.com/antonocik" }
    },
    {
      id: "ai-content-platform",
      name: "AI Content Platform",
      tagline: "Content generation multi-bahasa dengan AI",
      year: 2024,
      role: "Fullstack & AI Engineer",
      description: [
        "Platform content generation berbasis AI dengan dukungan multi-bahasa dan custom fine-tuning model.",
        "API FastAPI terintegrasi LangChain, dengan antarmuka Vue untuk tim konten."
      ],
      highlights: [
        "Generasi konten multi-bahasa dengan model AI.",
        "Custom fine-tuning sesuai kebutuhan brand.",
        "Integrasi LangChain dan FastAPI untuk alur konten."
      ],
      stack: ["Python", "FastAPI", "LangChain", "Vue"],
      theme: { from: "#8b5cf6", to: "#d946ef", ink: "#faf5ff" },
      glyph: "A",
      links: { demo: "https://github.com/antonocik", repo: "https://github.com/antonocik" }
    },
    {
      id: "healthcare-app",
      name: "Healthcare App",
      tagline: "Telemedicine dengan AI symptom checker",
      year: 2023,
      role: "Mobile & Fullstack Developer",
      description: [
        "Aplikasi telemedicine dengan video call, appointment scheduling, dan AI-powered symptom checker.",
        "Dibangun dengan React Native, Firebase, dan Twilio untuk pengalaman konsultasi yang mulus."
      ],
      highlights: [
        "Konsultasi video dan penjadwalan janji temu.",
        "AI-powered symptom checker untuk triase awal.",
        "Fondasi React Native dan Firebase untuk rilis lintas platform."
      ],
      stack: ["React Native", "Firebase", "Twilio", "AI"],
      theme: { from: "#10b981", to: "#14b8a6", ink: "#ecfdf5" },
      glyph: "H",
      links: { demo: "https://github.com/antonocik", repo: "https://github.com/antonocik" }
    }
  ],

  skills: [
    { group: "Frontend Development", icon: "code", color: "#38bdf8", items: ["React.js", "Vue.js", "Next.js", "TypeScript", "Tailwind CSS"] },
    { group: "Backend & APIs", icon: "terminal", color: "#f59e0b", items: ["Node.js", "Python", "Go", "GraphQL", "REST API"] },
    { group: "Database & Storage", icon: "grid", color: "#10b981", items: ["PostgreSQL", "MongoDB", "Redis", "Firebase", "Supabase"] },
    { group: "Cloud & DevOps", icon: "gear", color: "#a78bfa", items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"] },
    { group: "Mobile Development", icon: "phone", color: "#818cf8", items: ["React Native", "Flutter", "iOS", "Android"] },
    { group: "AI & Machine Learning", icon: "sparkle", color: "#fb7185", items: ["TensorFlow", "PyTorch", "OpenAI", "LangChain", "Hugging Face"] }
  ],

  experience: [
    {
      company: "Tech Innovators Indonesia",
      role: "Principal Fullstack Developer",
      period: "2022 — Sekarang",
      place: "Indonesia",
      summary: "Memimpin arsitektur sistem high-traffic dan tim engineering.",
      points: [
        "Memimpin arsitektur untuk sistem yang memproses 10M+ request harian.",
        "Mengelola tim 15 engineer dan menetapkan standar engineering.",
        "Menyusun arah teknis untuk platform enterprise yang terus tumbuh."
      ]
    },
    {
      company: "Digital Solutions Corp",
      role: "Senior Backend Engineer",
      period: "2019 — 2022",
      place: "Indonesia",
      summary: "Merancang arsitektur microservices untuk platform berskala besar.",
      points: [
        "Membangun microservices yang melayani 5M+ pengguna.",
        "Menurunkan latensi sistem hingga 60%.",
        "Berkolaborasi dengan tim produk untuk skalabilitas dan keandalan."
      ]
    },
    {
      company: "Startup Hub",
      role: "Full Stack Developer",
      period: "2016 — 2019",
      place: "Indonesia",
      summary: "Membangun aplikasi web dan REST API untuk klien enterprise.",
      points: [
        "Mengirim 20+ produk digital untuk berbagai klien.",
        "Membangun RESTful API dan aplikasi web yang skalabel.",
        "Bekerja langsung dengan stakeholder untuk menerjemahkan kebutuhan bisnis."
      ]
    },
    {
      company: "Web Agency",
      role: "Junior Developer",
      period: "2014 — 2016",
      place: "Indonesia",
      summary: "Memulai karier membangun aplikasi web responsif.",
      points: [
        "Membangun aplikasi web responsif untuk berbagai proyek klien.",
        "Mempelajari praktik terbaik industri dan dasar-dasar rekayasa perangkat lunak.",
        "Berkontribusi pada pengiriman proyek tepat waktu."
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
        { type: "p", text: "Saya Antono, Principal Fullstack Developer dengan pengalaman 15+ tahun membangun sistem fullstack berperforma tinggi untuk skala enterprise." },
        { type: "p", text: "Sehari-hari saya bekerja di persimpangan arsitektur, performa, dan pengalaman pengguna. Fokus saya adalah sistem yang tidak hanya cepat, tapi juga mudah dioperasikan dan dirawat." },
        { type: "h", text: "Yang sedang saya pelajari" },
        { type: "check", text: "AI engineering untuk produk enterprise" },
        { type: "check", text: "Platform engineering dan developer experience" },
        { type: "check", text: "Observability untuk sistem terdistribusi" }
      ]
    },
    {
      id: "prinsip",
      title: "Prinsip engineering",
      date: "Diperbarui 2 hari lalu",
      body: [
        { type: "p", text: "Tiga prinsip yang saya bawa ke setiap sistem yang saya bangun:" },
        { type: "h", text: "1. Reliability dulu" },
        { type: "p", text: "Fitur cepat tidak berarti apa-apa kalau sistem sering tumbang. Saya mulai dari reliability, observability, dan jalur deployment yang jelas." },
        { type: "h", text: "2. Sederhana itu mahal" },
        { type: "p", text: "Arsitektur terbaik adalah yang bisa dipahami seluruh tim. Saya menghindari kompleksitas yang belum dibutuhkan." },
        { type: "h", text: "3. Ukur, jangan menebak" },
        { type: "p", text: "Keputusan teknis harus punya metrik: latency, error rate, biaya, dan dampaknya ke pengguna." }
      ]
    },
    {
      id: "bekerja",
      title: "Cara saya bekerja",
      date: "Diperbarui minggu lalu",
      body: [
        { type: "check", text: "Pahami masalah dan batasannya sebelum memilih teknologi." },
        { type: "check", text: "Rancang arsitektur yang bisa dioperasikan, bukan hanya bisa demo." },
        { type: "check", text: "Bangun feedback loop lewat observability, testing, dan review." },
        { type: "check", text: "Dokumentasikan keputusan, bukan hanya kode." },
        { type: "p", text: "Kalau sedang memikirkan desain sistem, saya biasanya mulai dari diagram sederhana dan daftar risiko. Dari situ keputusan teknis jadi lebih mudah dijelaskan." }
      ]
    },
    {
      id: "fokus",
      title: "Fokus saat ini",
      date: "Diperbarui bulan ini",
      body: [
        { type: "h", text: "2026" },
        { type: "p", text: "Memperdalam integrasi AI dan LLM untuk produk enterprise, sambil merapikan platform engineering di tim." },
        { type: "h", text: "Yang saya kejar" },
        { type: "check", text: "Sistem yang tetap sederhana saat skala bertambah." },
        { type: "check", text: "Developer experience yang membuat tim bergerak cepat." },
        { type: "check", text: "Mentoring engineer untuk berpikir jangka panjang." }
      ]
    }
  ],

  photos: [
    { project: "fintech-dashboard", caption: "FinTech Dashboard — monitoring real-time" },
    { project: "ecommerce-platform", caption: "E-Commerce Platform — arsitektur microservices" },
    { project: "ai-content-platform", caption: "AI Content Platform — generasi multi-bahasa" },
    { project: "healthcare-app", caption: "Healthcare App — telemedicine" }
  ]
};

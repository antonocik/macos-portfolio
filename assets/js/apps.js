/* ============================================================
   Aplikasi portofolio: Finder, Proyek, Terminal, Mail, Catatan,
   Foto, CV, Pengaturan, Selamat Datang, Tentang Mac.
   ============================================================ */
(function () {
  const P = window.PORTFOLIO;

  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const icon = (name, cls) =>
    '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';

  const appIcon = (name, cls) =>
    '<svg class="' + (cls || "") + '" viewBox="0 0 64 64" aria-hidden="true"><use href="#app-' + String(name).replace(/^app-/, "") + '"></use></svg>';

  const project = (id) => P.projects.find((p) => p.id === id);
  const gradient = (p) => "--c1:" + p.theme.from + ";--c2:" + p.theme.to + ";";

  const mockUI = () =>
    '<div class="mock">' +
      '<div class="mock-bar"><i></i><i></i><i></i></div>' +
      '<div class="mock-block w60"></div>' +
      '<div class="mock-block w40"></div>' +
      '<div class="mock-cols"><div class="mock-col tall"></div><div class="mock-col"></div></div>' +
    '</div>';

  const projectCard = (p) =>
    '<button class="proj-card" data-project="' + p.id + '" aria-label="Buka ' + esc(p.name) + '">' +
      '<div class="proj-thumb" style="' + gradient(p) + '">' +
        mockUI() +
        '<span class="proj-year">' + p.year + '</span>' +
        '<span class="proj-glyph">' + esc(p.glyph) + '</span>' +
      '</div>' +
      '<div class="proj-name">' + esc(p.name) + '</div>' +
      '<div class="proj-sub">' + esc(p.tagline) + '</div>' +
    '</button>';

  const socialRow = () =>
    '<div class="social-row">' + P.profile.socials.map((s) =>
      '<button class="social-btn" data-url="' + esc(s.url) + '" data-url-name="' + esc(s.name) + '">' +
        '<span class="social-badge" style="background:' + s.color + '">' + esc(s.badge) + '</span>' +
        esc(s.name) +
      '</button>'
    ).join('') + '</div>';

  /* ------------------------------------------------------------
     Finder
     ------------------------------------------------------------ */
  const SECTIONS = [
    { id: "about", label: "Tentang Saya", icon: "user" },
    { id: "projects", label: "Proyek", icon: "folder", count: P.projects.length },
    { id: "skills", label: "Keahlian", icon: "star" },
    { id: "experience", label: "Fokus", icon: "briefcase" },
    { id: "education", label: "Pendidikan", icon: "cap" },
    { id: "contact", label: "Kontak", icon: "mail" }
  ].filter((s) => s.id !== "education" || P.education.length > 0);

  const sectionTitle = (id) => (SECTIONS.find((s) => s.id === id) || SECTIONS[0]).label;

  const sidebarItem = (s, extraClass) =>
    '<button class="sb-item ' + (extraClass || "") + '" data-section="' + s.id + '">' +
      icon(s.icon) + '<span>' + s.label + '</span>' +
      (s.count ? '<span class="sb-count">' + s.count + '</span>' : "") +
    '</button>';

  function aboutHTML() {
    const p = P.profile;
    const avatar = p.avatar
      ? '<div class="avatar-md has-photo" style="background-image:url(' + esc(p.avatar) + ')" role="img" aria-label="Foto profil ' + esc(p.name) + '"></div>'
      : '<div class="avatar-md">' + esc(p.initials) + '</div>';
    return '' +
      '<div class="about-hero">' +
        avatar +
        '<div>' +
          '<div class="about-name">' + esc(p.name) + '</div>' +
          '<div class="about-role">' + esc(p.role) + '</div>' +
          '<div class="about-loc">' + icon("location") + esc(p.location) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="bio">' + p.bio.map((t) => '<p>' + esc(t) + '</p>').join("") + '</div>' +
      '<div class="stats-grid">' + p.stats.map((s) =>
        '<div class="stat"><b>' + esc(s.value) + '</b><span>' + esc(s.label) + '</span></div>'
      ).join("") + '</div>' +
      '<div class="section-title">Tautan</div>' +
      socialRow() +
      '<div class="btn-row">' +
        '<button class="btn primary" data-open-app="resume">' + icon("doc") + 'Lihat CV</button>' +
        '<button class="btn" data-open-app="mail">' + icon("mail") + 'Hubungi saya</button>' +
        '<button class="btn" data-goto="projects">' + icon("folder") + 'Semua proyek</button>' +
      '</div>';
  }

  function projectsHTML(query) {
    const q = (query || "").toLowerCase();
    const list = P.projects.filter((p) =>
      !q || (p.name + " " + p.tagline + " " + p.stack.join(" ")).toLowerCase().includes(q)
    );
    return '' +
      '<div class="finder-head">' +
        '<div><h2>Proyek Pilihan</h2><p>' + list.length + ' proyek · klik untuk melihat detail</p></div>' +
      '</div>' +
      (list.length
        ? '<div class="proj-grid">' + list.map(projectCard).join("") + '</div>'
        : '<p style="font-size:12.5px;color:var(--text-3)">Tidak ada proyek yang cocok dengan "' + esc(query) + '".</p>');
  }

  function skillsHTML() {
    return '' +
      '<div class="finder-head"><div><h2>Keahlian</h2><p>Alat dan kemampuan yang saya pakai sehari-hari</p></div></div>' +
      '<div class="skill-grid">' + P.skills.map((g) =>
        '<div class="skill-card">' +
          '<h3><span class="skill-ico" style="color:' + (g.color || "var(--accent)") + '">' + icon(g.icon) + '</span>' + esc(g.group) + '</h3>' +
          '<div class="chips">' + g.items.map((s) =>
            typeof s === "string"
              ? '<span class="chip">' + esc(s) + '</span>'
              : '<span class="chip">' + esc(s.name) + '</span>'
          ).join("") + '</div>' +
        '</div>'
      ).join("") + '</div>';
  }

  function experienceHTML() {
    return '' +
      '<div class="finder-head"><div><h2>Fokus &amp; karya</h2><p>AI, sistem internal, sains komputasi, dan developer tools</p></div></div>' +
      '<div class="timeline">' + P.experience.map((e) =>
        '<div class="tl-item">' +
          '<div class="tl-period">' + esc(e.period) + '</div>' +
          '<div class="tl-role">' + esc(e.role) + '</div>' +
          '<div class="tl-company">' + esc(e.company) + ' <span>· ' + esc(e.place) + '</span></div>' +
          '<p class="tl-summary">' + esc(e.summary) + '</p>' +
          '<ul class="tl-list">' + e.points.map((t) => '<li>' + esc(t) + '</li>').join("") + '</ul>' +
        '</div>'
      ).join("") + '</div>';
  }

  function educationHTML() {
    return '' +
      '<div class="finder-head"><div><h2>Pendidikan</h2><p>Formal dan kursus yang relevan</p></div></div>' +
      P.education.map((e) =>
        '<div class="edu-item">' +
          '<span class="edu-ico">' + icon("cap") + '</span>' +
          '<div><b>' + esc(e.degree) + '</b><span>' + esc(e.school) + ' · ' + esc(e.period) + '</span><p>' + esc(e.detail) + '</p></div>' +
        '</div>'
      ).join("");
  }

  function contactHTML() {
    const p = P.profile;
    return '' +
      '<div class="finder-head"><div><h2>Kontak</h2><p>Freelance, full-time, atau proyek kolaboratif</p></div></div>' +
      '<div class="contact-grid">' +
        '<button class="contact-card" data-copy="' + esc(p.email) + '" data-copy-label="Email">' +
          icon("mail") + '<div><b>Email</b><span>' + esc(p.email) + '</span></div><span class="cc-copy">' + icon("copy") + '</span>' +
        '</button>' +
        '<a class="contact-card" href="https://' + esc(p.website) + '" target="_blank" rel="noopener" aria-label="Buka website">' +
          icon("arrow-up-right") + '<div><b>Website</b><span>' + esc(p.website) + '</span></div>' +
        '</a>' +
        '<div class="contact-card">' +
          icon("location") + '<div><b>Lokasi</b><span>' + esc(p.location) + '</span></div>' +
        '</div>' +
        '<div class="contact-card">' +
          icon("sparkle") + '<div><b>Status</b><span>' + esc(p.status) + '</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="section-title">Tautan</div>' +
      socialRow() +
      '<div class="btn-row">' +
        '<button class="btn primary" data-open-app="mail">' + icon("mail") + 'Kirim pesan</button>' +
        '<button class="btn" data-copy="' + esc(p.email) + '" data-copy-label="Email">' + icon("copy") + 'Salin email</button>' +
      '</div>';
  }

  function finderSectionHTML(section, query) {
    switch (section) {
      case "projects": return projectsHTML(query);
      case "skills": return skillsHTML();
      case "experience": return experienceHTML();
      case "education": return educationHTML();
      case "contact": return contactHTML();
      default: return aboutHTML();
    }
  }

  function renderFinder(payload) {
    return '' +
      '<div class="finder">' +
        '<aside class="finder-sidebar">' +
          '<div class="sb-group">' +
            '<div class="sb-title">Favorit</div>' +
            SECTIONS.map((s, i) => sidebarItem(s, ["", "", "c-orange", "c-purple", "c-green", "c-red"][i])).join("") +
          '</div>' +
          '<div class="sb-group">' +
            '<div class="sb-title">Lainnya</div>' +
            '<button class="sb-item" data-open-app="resume">' + icon("doc") + '<span>CV ' + esc(P.profile.name.split(" ")[0]) + '.pdf</span></button>' +
            '<button class="sb-item" data-open-app="notes">' + icon("doc") + '<span>Catatan</span></button>' +
            '<button class="sb-item" data-open-app="photos">' + icon("grid") + '<span>Foto</span></button>' +
          '</div>' +
        '</aside>' +
        '<div class="finder-main">' +
          '<div class="toolbar">' +
            '<button class="tb-btn" disabled aria-label="Kembali">' + icon("chev-left") + '</button>' +
            '<button class="tb-btn" disabled aria-label="Maju">' + icon("chev-right") + '</button>' +
            '<span class="tb-title" data-finder-title>Tentang Saya</span>' +
            '<label class="tb-search">' + icon("search") +
              '<input type="text" data-finder-search placeholder="Cari proyek" aria-label="Cari proyek">' +
            '</label>' +
          '</div>' +
          '<div class="finder-content" data-finder-content></div>' +
        '</div>' +
      '</div>';
  }

  function initFinder(body, payload, win) {
    const content = body.querySelector("[data-finder-content]");
    const title = body.querySelector("[data-finder-title]");
    const search = body.querySelector("[data-finder-search]");
    const sidebar = body.querySelector(".finder-sidebar");
    let current = (payload && payload.section) || "about";

    function setSection(section, query) {
      if (!SECTIONS.some((s) => s.id === section)) section = "about";
      current = section;
      content.innerHTML = finderSectionHTML(section, query);
      title.textContent = sectionTitle(section);
      sidebar.querySelectorAll("[data-section]").forEach((b) =>
        b.classList.toggle("active", b.dataset.section === section)
      );
      content.scrollTop = 0;
      win.title = "Finder — " + sectionTitle(section);
      if (window.OS) window.OS.setWindowTitle(win.id, win.title);
    }

    sidebar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-section]");
      if (!btn) return;
      setSection(btn.dataset.section, search.value);
    });

    search.addEventListener("input", () => {
      if (current !== "projects") setSection("projects", search.value);
      else content.innerHTML = projectsHTML(search.value);
    });

    win.api.setSection = setSection;
    setSection(current);
  }

  /* ------------------------------------------------------------
     Project detail
     ------------------------------------------------------------ */
  function caseStudyHTML(p) {
    const cs = p.caseStudy;
    if (!cs) return "";
    return '' +
      '<div class="pd-case">' +
        '<div class="pd-case-head">' +
          '<span class="pd-case-kicker">Studi kasus</span>' +
          '<h3>Dari masalah ke dampak</h3>' +
        '</div>' +
        '<div class="pd-case-grid">' +
          '<div class="pd-case-item"><small>Masalah</small><p>' + esc(cs.problem) + '</p></div>' +
          '<div class="pd-case-item"><small>Batasan</small><p>' + esc(cs.constraints) + '</p></div>' +
          '<div class="pd-case-item"><small>Pendekatan</small><p>' + esc(cs.approach) + '</p></div>' +
          '<div class="pd-case-item"><small>Dampak</small><p>' + esc(cs.impact) + '</p></div>' +
        '</div>' +
        '<div class="pd-case-lesson"><b>Pelajaran</b><p>' + esc(cs.lessons) + '</p></div>' +
      '</div>';
  }

  function renderProject(payload) {
    const p = project(payload && payload.id) || P.projects[0];
    return '' +
      '<div class="project-detail" data-project-id="' + p.id + '">' +
        '<div class="pd-scroll">' +
          '<div class="pd-hero" style="' + gradient(p) + '">' +
            '<div class="pd-hero-inner">' +
              '<div class="pd-kicker">' + esc(p.role) + ' · ' + p.year + '</div>' +
              '<h1 class="pd-title">' + esc(p.name) + '</h1>' +
              '<div class="pd-tagline">' + esc(p.tagline) + '</div>' +
            '</div>' +
            '<div class="pd-glyph">' + esc(p.glyph) + '</div>' +
          '</div>' +
          '<div class="pd-body">' +
            '<div class="pd-meta">' +
              '<div><small>Kategori</small><b>' + p.year + '</b></div>' +
              '<div><small>Peran</small><b>' + esc(p.role) + '</b></div>' +
              '<div><small>Teknologi</small><b>' + p.stack.length + ' alat</b></div>' +
            '</div>' +
            '<div><h3>Tentang proyek</h3>' + p.description.map((t) => '<p>' + esc(t) + '</p>').join("") + '</div>' +
            '<div><h3>Yang saya kerjakan</h3><ul class="pd-highlights">' +
              p.highlights.map((t) => '<li>' + icon("check") + '<span>' + esc(t) + '</span></li>').join("") +
            '</ul></div>' +
            caseStudyHTML(p) +
            '<div><h3>Teknologi</h3><div class="chips">' +
              p.stack.map((t) => '<span class="chip accent">' + esc(t) + '</span>').join("") +
            '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="pd-footer">' +
          (p.links.demo ? '<a class="btn primary" href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">' + icon("arrow-up-right") + esc(p.links.demoLabel || "Lihat demo") + '</a>' : '') +
          '<a class="btn" href="' + esc(p.links.repo) + '" target="_blank" rel="noopener">' + icon("code") + 'Kode sumber</a>' +
          '<button class="btn" data-open-app="mail">' + icon("mail") + 'Diskusikan proyek</button>' +
        '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------
     Terminal
     ------------------------------------------------------------ */
  function termRow(cmd, desc) {
    return '<div class="term-line"><span class="term-cyan" style="display:inline-block;width:112px">' + cmd + '</span><span class="term-dim">' + desc + '</span></div>';
  }

  const ASCII_LOGO = [
    "        ,--.        ",
    "       / o o \\      ",
    "      |   ^   |     ",
    "       \\  -  /      ",
    "        '--'        "
  ];

  function initTerminal(body, payload, win) {
    const scroll = body.querySelector("[data-term-scroll]");
    const out = body.querySelector("[data-term-out]");
    const input = body.querySelector("[data-term-input]");
    const history = [];
    let hIndex = 0;

    const scrollBottom = () => { scroll.scrollTop = scroll.scrollHeight; };

    function print(html, cls) {
      const line = document.createElement("div");
      line.className = "term-line " + (cls || "");
      line.innerHTML = html;
      out.appendChild(line);
      scrollBottom();
    }

    function printLines(lines) {
      lines.forEach((l) => print(l));
    }

    function boot() {
      const now = new Date();
      print('<span class="term-dim">Last login: ' + esc(now.toLocaleString("id-ID")) + ' on ttys001</span>');
      print('<span class="term-green">Antono OS 1.0</span> <span class="term-dim">(Web Edition) · portofolio interaktif</span>');
      print('Ketik <span class="term-cyan">help</span> untuk daftar perintah, atau <span class="term-cyan">open projects</span>.');
      print("&nbsp;");
    }

    function neofetch() {
      const info = [
        '<span class="term-green">antono@portfolio</span>',
        '<span class="term-dim">----------------</span>',
        '<span class="term-cyan">OS</span>: Antono OS 1.0 (Web Edition)',
        '<span class="term-cyan">Host</span>: Abook Pro (14-inch)',
        '<span class="term-cyan">Kernel</span>: HTML/CSS/JS',
        '<span class="term-cyan">Shell</span>: zsh 5.9',
        '<span class="term-cyan">DE</span>: Aqua',
        '<span class="term-cyan">Terminal</span>: Portfolio Terminal',
        '<span class="term-cyan">CPU</span>: Portfolio M3 Pro',
        '<span class="term-cyan">Memory</span>: 16 GB'
      ];
      const lines = Math.max(ASCII_LOGO.length, info.length);
      for (let i = 0; i < lines; i++) {
        const art = (ASCII_LOGO[i] || " ".repeat(20));
        print('<span class="term-magenta">' + art + '</span>  ' + (info[i] || ""));
      }
    }

    function run(raw) {
      const cmd = raw.trim();
      print('<span class="term-green">antono@portfolio</span> <span class="term-blue">~</span> % <span class="term-bold">' + esc(cmd) + '</span>');
      if (!cmd) return;
      history.push(cmd);
      hIndex = history.length;
      const parts = cmd.split(/\s+/);
      const name = parts[0].toLowerCase();
      const arg = parts.slice(1).join(" ");

      switch (name) {
        case "help":
          print('<span class="term-yellow">Perintah yang tersedia:</span>');
          printLines([
            termRow("help", "Daftar perintah"),
            termRow("about", "Tentang saya"),
            termRow("whoami", "Identitas singkat"),
            termRow("projects", "Daftar proyek"),
            termRow("skills", "Keahlian"),
            termRow("experience", "Fokus &amp; karya"),
            termRow("contact", "Info kontak"),
            termRow("social", "Tautan"),
            termRow("open &lt;x&gt;", "Buka aplikasi atau proyek"),
            termRow("recruiter", "Buka mode rekruter"),
            termRow("cv", "Buka CV siap cetak"),
            termRow("search &lt;q&gt;", "Cari proyek, skill, atau aksi"),
            termRow("ls", "Isi direktori"),
            termRow("neofetch", "Info sistem"),
            termRow("theme &lt;x&gt;", "light / dark / system"),
            termRow("wallpaper", "Ganti wallpaper"),
            termRow("date", "Tanggal & waktu"),
            termRow("clear", "Bersihkan layar"),
            termRow("exit", "Tutup terminal")
          ]);
          break;
        case "about":
          print(esc(P.profile.bio[0]));
          print(esc(P.profile.bio[1]));
          break;
        case "whoami":
          print('<span class="term-green">' + esc(P.profile.name) + '</span> — ' + esc(P.profile.role));
          print('<span class="term-dim">' + esc(P.profile.location) + ' · ' + esc(P.profile.email) + '</span>');
          break;
        case "skills":
          P.skills.forEach((g) => {
            print('<span class="term-yellow">' + esc(g.group) + '</span>');
            print('<span class="term-dim">  ' + esc(g.items.map((s) => typeof s === "string" ? s : s.name).join(" · ")) + '</span>');
          });
          break;
        case "projects": {
          const q = arg.toLowerCase().replace(/^--filter=/, "");
          const list = P.projects.filter((p) => !q || (p.name + " " + p.tagline + " " + p.year + " " + p.stack.join(" ")).toLowerCase().includes(q));
          print('<span class="term-yellow">Proyek' + (q ? ' · filter "' + esc(q) + '"' : "") + ':</span>');
          list.forEach((p, i) => {
            print('  <span class="term-cyan">' + (i + 1) + ". " + esc(p.id) + '</span>  ' + esc(p.name) + ' <span class="term-dim">— ' + esc(p.tagline) + '</span>');
          });
          if (!list.length) print('<span class="term-dim">Tidak ada yang cocok.</span>');
          print('<span class="term-dim">Buka dengan: open &lt;id&gt; (contoh: open reselai)</span>');
          break;
        }
        case "recruiter":
          print('Membuka mode rekruter…');
          if (window.PortfolioCore) window.PortfolioCore.openRecruiter();
          else print('<span class="term-red">Mode rekruter belum siap.</span>');
          break;
        case "cv":
          print('Membuka CV…');
          if (window.OS) window.OS.openApp("resume");
          else window.location.href = "cv.html";
          break;
        case "search":
          if (!arg) { print('<span class="term-red">Pakai: search &lt;kata kunci&gt;</span>'); break; }
          print('Mencari <span class="term-cyan">' + esc(arg) + '</span>…');
          if (window.OS && window.OS.openSpotlight) window.OS.openSpotlight(arg);
          break;
        case "experience":
          P.experience.forEach((e) => {
            print('<span class="term-green">' + esc(e.role) + '</span> <span class="term-dim">@ ' + esc(e.company) + ' · ' + esc(e.period) + '</span>');
          });
          break;
        case "contact":
          print('Email    : <span class="term-cyan">' + esc(P.profile.email) + '</span>');
          print('Website  : <span class="term-cyan">' + esc(P.profile.website) + '</span>');
          print('Lokasi   : ' + esc(P.profile.location));
          print('Status   : <span class="term-green">' + esc(P.profile.status) + '</span>');
          break;
        case "social":
          P.profile.socials.forEach((s) => print('<span class="term-cyan">' + esc(s.name) + '</span>  <span class="term-dim">' + esc(s.url) + '</span>'));
          break;
        case "open": {
          if (!arg) { print('<span class="term-red">Pakai: open &lt;nama&gt;</span>'); break; }
          const key = arg.toLowerCase();
          const proj = P.projects.find((p) => p.id === key || p.name.toLowerCase() === key);
          if (proj) {
            print('Membuka proyek <span class="term-cyan">' + esc(proj.name) + '</span>…');
            window.OS && window.OS.openApp("project", { id: proj.id });
            break;
          }
          if (window.APPS && window.APPS[key] && key !== "project") {
            print('Membuka <span class="term-cyan">' + esc(window.APPS[key].name) + '</span>…');
            window.OS && window.OS.openApp(key, key === "finder" ? { section: "projects" } : {});
            break;
          }
          print('<span class="term-red">Tidak ditemukan: ' + esc(arg) + '</span>. Coba "projects".');
          break;
        }
        case "ls":
          print('<span class="term-blue">Applications</span>  <span class="term-blue">Desktop</span>  <span class="term-blue">Documents</span>  <span class="term-blue">Projects</span>');
          break;
        case "neofetch":
          neofetch();
          break;
        case "date":
          print(esc(new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" })));
          break;
        case "theme":
          if (["light", "dark", "system"].includes(arg.toLowerCase())) {
            window.OS && window.OS.setTheme(arg.toLowerCase());
            print('Tema diubah ke <span class="term-cyan">' + esc(arg.toLowerCase()) + '</span>.');
          } else {
            print('<span class="term-dim">Pakai: theme light | dark | system</span>');
          }
          break;
        case "wallpaper":
          if (window.OS && window.OS.WALLPAPERS.some((w) => w.id === arg.toLowerCase())) {
            window.OS.setWallpaper(arg.toLowerCase());
            print('Wallpaper diubah ke <span class="term-cyan">' + esc(arg.toLowerCase()) + '</span>.');
          } else {
            print('<span class="term-dim">Pilihan: ' + window.OS.WALLPAPERS.map((w) => w.id).join(", ") + '</span>');
          }
          break;
        case "clear":
          out.innerHTML = "";
          break;
        case "exit":
          print('<span class="term-dim">logout</span>');
          window.OS && window.OS.closeWindow(win.id);
          break;
        case "sudo":
          print('<span class="term-red">Kamu tidak ada di daftar sudoers. Percobaan ini akan dilaporkan ke kucing.</span>');
          break;
        case "rm":
          print('<span class="term-yellow">Nice try. Tidak ada yang dihapus di sini.</span>');
          break;
        case "cat":
          print('<span class="term-yellow">Meong.</span>');
          break;
        default:
          print('<span class="term-red">zsh: command not found: ' + esc(name) + '</span> <span class="term-dim">— coba "help"</span>');
      }
    }

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const value = input.value;
        input.value = "";
        run(value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (hIndex > 0) { hIndex--; input.value = history[hIndex] || ""; }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (hIndex < history.length - 1) { hIndex++; input.value = history[hIndex] || ""; }
        else { hIndex = history.length; input.value = ""; }
      } else if (e.key === "l" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        out.innerHTML = "";
      }
    });

    body.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      if (window.getSelection && String(window.getSelection()).length > 0) return;
      input.focus();
    });

    boot();
    setTimeout(() => input.focus(), 260);
  }

  /* ------------------------------------------------------------
     Mail
     ------------------------------------------------------------ */
  function renderMail() {
    const p = P.profile;
    return '' +
      '<div class="mail">' +
        '<div class="mail-toolbar">' +
          '<button class="mail-send" data-mail-send>' + icon("mail") + 'Kirim</button>' +
          '<span class="tb-title">Pesan Baru</span>' +
          '<span style="width:58px"></span>' +
        '</div>' +
        '<div class="mail-fields">' +
          '<div class="mail-field"><label>Kepada</label><input type="text" value="' + esc(p.email) + '" readonly></div>' +
          '<div class="mail-field"><label>Subjek</label><input type="text" data-mail-subject placeholder="Halo Antono, saya ingin berdiskusi…"></div>' +
        '</div>' +
        '<textarea class="mail-body" data-mail-body placeholder="Tulis pesanmu di sini…&#10;&#10;Ceritakan sedikit tentang proyek, timeline, dan apa yang ingin kamu capai."></textarea>' +
        '<div class="mail-foot"><span>Dari: pengunjung@portofolio</span><span>Pesan dibuka di aplikasi email kamu</span></div>' +
      '</div>';
  }

  function initMail(body) {
    const send = body.querySelector("[data-mail-send]");
    const subject = body.querySelector("[data-mail-subject]");
    const message = body.querySelector("[data-mail-body]");

    send.addEventListener("click", () => {
      if (!message.value.trim()) {
        message.focus();
        window.OS && window.OS.toast("Tulis pesan dulu sebelum dikirim.", "mail");
        return;
      }
      const subj = subject.value.trim() || "Halo dari portofolio";
      const href = "mailto:" + P.profile.email +
        "?subject=" + encodeURIComponent(subj) +
        "&body=" + encodeURIComponent(message.value);
      window.location.href = href;
      window.OS && window.OS.toast("Membuka aplikasi email…", "mail");
    });
  }

  /* ------------------------------------------------------------
     Notes
     ------------------------------------------------------------ */
  function renderNotes() {
    return '' +
      '<div class="notes">' +
        '<aside class="notes-side">' +
          '<div class="notes-search"><label class="tb-search" style="width:100%;flex:1 1 auto">' +
            icon("search") + '<input type="text" data-notes-search placeholder="Cari catatan" aria-label="Cari catatan">' +
          '</label></div>' +
          '<div class="notes-list" data-notes-list></div>' +
        '</aside>' +
        '<div class="notes-main">' +
          '<div class="notes-toolbar"><span data-notes-count></span><span>Disimpan lokal di browser</span></div>' +
          '<div class="notes-doc" data-note-doc></div>' +
        '</div>' +
      '</div>';
  }

  function noteBodyHTML(note) {
    return '' +
      '<h1>' + esc(note.title) + '</h1>' +
      '<div class="note-date">' + esc(note.date) + '</div>' +
      note.body.map((b) => {
        if (b.type === "h") return '<h2>' + esc(b.text) + '</h2>';
        if (b.type === "check") return '<div class="note-check done"><span class="box">' + icon("check") + '</span><span>' + esc(b.text) + '</span></div>';
        return '<p>' + esc(b.text) + '</p>';
      }).join("");
  }

  function initNotes(body, payload, win) {
    const listEl = body.querySelector("[data-notes-list]");
    const docEl = body.querySelector("[data-note-doc]");
    const searchEl = body.querySelector("[data-notes-search]");
    const countEl = body.querySelector("[data-notes-count]");
    let activeId = (payload && payload.noteId) || P.notes[0].id;

    function show(id) {
      const note = P.notes.find((n) => n.id === id) || P.notes[0];
      activeId = note.id;
      docEl.innerHTML = noteBodyHTML(note);
      docEl.scrollTop = 0;
      listEl.querySelectorAll(".note-item").forEach((b) => b.classList.toggle("active", b.dataset.note === note.id));
    }

    function renderList(query) {
      const q = (query || "").toLowerCase();
      const notes = P.notes.filter((n) => !q || n.title.toLowerCase().includes(q));
      listEl.innerHTML = notes.map((n) =>
        '<button class="note-item" data-note="' + n.id + '"><b>' + esc(n.title) + '</b><span>' + esc(n.date) + '</span></button>'
      ).join("") || '<p style="padding:10px;font-size:11.5px;color:var(--text-3)">Tidak ditemukan.</p>';
      countEl.textContent = notes.length + " catatan";
      show(activeId);
    }

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-note]");
      if (btn) show(btn.dataset.note);
    });
    searchEl.addEventListener("input", () => renderList(searchEl.value));

    win.api.openNote = (id) => { searchEl.value = ""; renderList(""); show(id); };
    renderList("");
  }

  /* ------------------------------------------------------------
     Photos
     ------------------------------------------------------------ */
  function renderPhotos() {
    return '' +
      '<div class="photos">' +
        '<div class="photos-toolbar">' +
          '<span class="photos-title">Foto — Proyek Pilihan</span>' +
          '<span class="chip">' + P.photos.length + ' item</span>' +
        '</div>' +
        '<div class="photos-grid">' + P.photos.map((ph) => {
          const p = project(ph.project);
          return '<button class="photo" data-photo="' + ph.project + '" style="' + gradient(p) + '" aria-label="' + esc(ph.caption) + '">' +
            '<span class="ph-art">' + mockUI() + '<span class="ph-glyph">' + esc(p.glyph) + '</span></span>' +
            '<span class="ph-caption"><b>' + esc(p.name) + '</b><span>' + p.year + '</span></span>' +
          '</button>';
        }).join("") + '</div>' +
      '</div>';
  }

  function initPhotos(body) {
    body.addEventListener("click", (e) => {
      if (e.target.closest(".lb-close")) {
        const lb = body.querySelector(".lightbox");
        if (lb) lb.remove();
        return;
      }
      const tile = e.target.closest("[data-photo]");
      if (!tile) return;
      const p = project(tile.dataset.photo);
      const existing = body.querySelector(".lightbox");
      if (existing) existing.remove();
      const lb = document.createElement("div");
      lb.className = "lightbox";
      lb.setAttribute("data-lightbox", "");
      lb.innerHTML =
        '<button class="lb-close" aria-label="Tutup">' + icon("x") + '</button>' +
        '<div class="lb-art" style="' + gradient(p) + '">' + mockUI() + '<span class="ph-glyph">' + esc(p.glyph) + '</span></div>' +
        '<p>' + esc(p.name) + ' — ' + esc(p.tagline) + ' (' + p.year + ')</p>' +
        '<button class="btn sm" data-project="' + p.id + '">Lihat detail proyek</button>';
      body.querySelector(".photos").appendChild(lb);
    });
  }

  /* ------------------------------------------------------------
     Resume / Preview
     ------------------------------------------------------------ */
  function renderResume() {
    const p = P.profile;
    const skills = P.skills.map((g) => g.items.map((s) => typeof s === "string" ? s : s.name).join(", ")).join(" · ");
    return '' +
      '<div class="preview">' +
        '<div class="preview-bar">' +
          '<span class="chip">CV_' + esc(P.profile.name.replace(/\s+/g, "_")) + '.pdf</span>' +
          '<button class="btn sm" data-print>' + icon("print") + 'Cetak / Simpan PDF</button>' +
        '</div>' +
        '<div class="preview-scroll">' +
          '<article class="paper">' +
            '<div class="paper-head">' +
              '<div>' +
                '<h1>' + esc(p.name) + '</h1>' +
                '<div class="paper-role">' + esc(p.role) + '</div>' +
              '</div>' +
              (p.avatar ? '<img class="paper-photo" src="' + esc(p.avatar) + '" alt="Foto profil ' + esc(p.name) + '">' : '') +
            '</div>' +
            '<div class="paper-contact">' +
              '<span>' + esc(p.email) + '</span>' +
              (p.phone ? '<span>' + esc(p.phone) + '</span>' : '') +
              '<span>' + esc(p.location) + '</span><span>' + esc(p.website) + '</span>' +
            '</div>' +
            '<h2>Ringkasan</h2>' +
            '<p class="p-summary">' + esc(p.bio[0]) + '</p>' +
            '<h2>Fokus &amp; karya</h2>' +
            P.experience.map((e) =>
              '<div class="p-item">' +
                '<div class="p-head"><b>' + esc(e.role) + ' — ' + esc(e.company) + '</b><span>' + esc(e.period) + '</span></div>' +
                '<div class="p-sub">' + esc(e.place) + '</div>' +
                '<ul>' + e.points.map((t) => '<li>' + esc(t) + '</li>').join("") + '</ul>' +
              '</div>'
            ).join("") +
            (P.education.length
              ? '<h2>Pendidikan</h2>' + P.education.map((e) =>
                  '<div class="p-item">' +
                    '<div class="p-head"><b>' + esc(e.degree) + ' — ' + esc(e.school) + '</b><span>' + esc(e.period) + '</span></div>' +
                    '<div class="p-sub">' + esc(e.detail) + '</div>' +
                  '</div>'
                ).join("")
              : "") +
            '<h2>Keahlian</h2>' +
            '<p class="p-skills">' + esc(skills) + '</p>' +
          '</article>' +
        '</div>' +
      '</div>';
  }

  function initResume(body) {
    const btn = body.querySelector("[data-print]");
    if (btn) btn.addEventListener("click", () => {
      window.OS && window.OS.toast("Menyiapkan dialog cetak…", "resume");
      setTimeout(() => window.print(), 260);
    });
  }

  /* ------------------------------------------------------------
     Settings
     ------------------------------------------------------------ */
  const ACCENTS = [
    { color: "#0a84ff", name: "Biru" },
    { color: "#bf5af2", name: "Ungu" },
    { color: "#ff375f", name: "Merah" },
    { color: "#ff9f0a", name: "Jingga" },
    { color: "#30d158", name: "Hijau" },
    { color: "#64d2ff", name: "Langit" }
  ];

  const settingsSide = () =>
    '<div class="sb-title">Pengaturan</div>' +
    '<button class="sb-item active" data-set-tab="appearance">' + icon("palette") + '<span>Tampilan</span></button>' +
    '<button class="sb-item" data-set-tab="wallpaper">' + icon("image") + '<span>Wallpaper</span></button>' +
    '<button class="sb-item" data-set-tab="dock">' + icon("grid") + '<span>Dock</span></button>' +
    '<button class="sb-item" data-set-tab="about">' + icon("gear") + '<span>Tentang</span></button>';

  function renderSettings() {
    return '' +
      '<div class="settings">' +
        '<aside class="settings-side">' + settingsSide() + '</aside>' +
        '<div class="settings-main" data-set-main></div>' +
      '</div>';
  }

  function appearancePanel() {
    const pref = window.OS.getThemePref();
    const accents = ACCENTS.map((a) =>
      '<button class="swatch ' + (window.OS.getAccent() === a.color ? "on" : "") + '" data-accent="' + a.color + '" title="' + a.name + '" style="background:' + a.color + '" aria-label="Aksen ' + a.name + '"></button>'
    ).join("");
    return '' +
      '<h2>Tampilan</h2><p class="sub">Sesuaikan tema dan warna aksen antarmuka.</p>' +
      '<div class="set-group"><h3>Tema</h3>' +
        '<div class="seg">' +
          '<button data-theme-opt="light" class="' + (pref === "light" ? "on" : "") + '">' + icon("sun") + 'Terang</button>' +
          '<button data-theme-opt="dark" class="' + (pref === "dark" ? "on" : "") + '">' + icon("moon") + 'Gelap</button>' +
          '<button data-theme-opt="system" class="' + (pref === "system" ? "on" : "") + '">' + icon("gear") + 'Sistem</button>' +
        '</div>' +
      '</div>' +
      '<div class="set-group"><h3>Warna aksen</h3><div class="swatches">' + accents + '</div></div>' +
      '<div class="set-group"><h3>Ringkasan</h3>' +
        '<div class="set-row"><span>Tema aktif</span><span class="hint">' + (window.OS.resolvedTheme() === "dark" ? "Gelap" : "Terang") + '</span></div>' +
        '<div class="set-row"><span>Wallpaper</span><span class="hint">' + window.OS.getWallpaperName() + '</span></div>' +
      '</div>';
  }

  function wallpaperPanel() {
    const current = window.OS.getWallpaper();
    return '' +
      '<h2>Wallpaper</h2><p class="sub">Pilih latar desktop. Perubahan langsung terlihat.</p>' +
      '<div class="set-group"><div class="wp-grid">' +
        window.OS.WALLPAPERS.map((w) =>
          '<button class="wp-swatch ' + (current === w.id ? "on" : "") + '" data-wallpaper="' + w.id + '" aria-label="Wallpaper ' + w.name + '">' +
            '<span class="wallpaper ' + w.id + '" style="position:absolute;inset:0"></span>' +
            '<span class="wp-name">' + w.name + '</span>' +
          '</button>'
        ).join("") +
      '</div></div>' +
      '<p class="set-note">Semua wallpaper dibuat dengan CSS gradient — tidak ada gambar eksternal yang dimuat.</p>';
  }

  function dockPanel() {
    return '' +
      '<h2>Dock</h2><p class="sub">Atur ukuran ikon dan efek pembesaran.</p>' +
      '<div class="set-group"><h3>Ukuran ikon</h3>' +
        '<div class="dock-range">' +
          '<input type="range" min="40" max="68" step="2" value="' + window.OS.getDockSize() + '" data-dock-range aria-label="Ukuran ikon dock">' +
          '<span data-dock-value>' + window.OS.getDockSize() + 'px</span>' +
        '</div>' +
      '</div>' +
      '<div class="set-group"><h3>Efek</h3>' +
        '<div class="set-row"><span>Pembesaran ikon saat hover</span>' +
          '<button class="switch ' + (window.OS.getMagnify() ? "on" : "") + '" data-magnify aria-label="Pembesaran ikon"></button>' +
        '</div>' +
      '</div>';
  }

  function aboutSettingsPanel() {
    return '' +
      '<h2>Tentang</h2><p class="sub">Portofolio macOS Web Edition.</p>' +
      '<div class="set-group">' +
        '<div class="set-row"><span>Versi</span><span class="hint">1.0.0</span></div>' +
        '<div class="set-row"><span>Dibangun dengan</span><span class="hint">HTML · CSS · JavaScript</span></div>' +
        '<div class="set-row"><span>Konten</span><span class="hint">assets/js/data.js</span></div>' +
        '<div class="set-row"><span>Pemilik</span><span class="hint">' + esc(P.profile.name) + '</span></div>' +
      '</div>' +
      '<div class="set-group"><h3>Reset</h3>' +
        '<button class="btn" data-reset-settings>' + icon("restart") + 'Kembalikan pengaturan awal</button>' +
        '<p class="set-note">Tema, wallpaper, ukuran dock, dan warna aksen akan kembali ke bawaan.</p>' +
      '</div>';
  }

  function initSettings(body) {
    const main = body.querySelector("[data-set-main]");
    const side = body.querySelector(".settings-side");
    let tab = "appearance";

    function render() {
      main.innerHTML = tab === "wallpaper" ? wallpaperPanel() : tab === "dock" ? dockPanel() : tab === "about" ? aboutSettingsPanel() : appearancePanel();
      side.querySelectorAll("[data-set-tab]").forEach((b) => b.classList.toggle("active", b.dataset.setTab === tab));
    }

    side.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-set-tab]");
      if (!btn) return;
      tab = btn.dataset.setTab;
      render();
    });

    main.addEventListener("click", (e) => {
      const themeBtn = e.target.closest("[data-theme-opt]");
      if (themeBtn) {
        window.OS.setTheme(themeBtn.dataset.themeOpt);
        render();
        return;
      }
      const wp = e.target.closest("[data-wallpaper]");
      if (wp) {
        window.OS.setWallpaper(wp.dataset.wallpaper);
        render();
        return;
      }
      const accent = e.target.closest("[data-accent]");
      if (accent) {
        window.OS.setAccent(accent.dataset.accent);
        render();
        return;
      }
      if (e.target.closest("[data-magnify]")) {
        window.OS.setMagnify(!window.OS.getMagnify());
        render();
        return;
      }
      if (e.target.closest("[data-reset-settings]")) {
        window.OS.resetSettings();
        render();
        return;
      }
    });

    main.addEventListener("input", (e) => {
      const range = e.target.closest("[data-dock-range]");
      if (!range) return;
      window.OS.setDockSize(Number(range.value));
      const label = main.querySelector("[data-dock-value]");
      if (label) label.textContent = range.value + "px";
    });

    render();
  }

  /* ------------------------------------------------------------
     Welcome & About this Mac
     ------------------------------------------------------------ */
  function renderWelcome() {
    const p = P.profile;
    return '' +
      '<div class="welcome">' +
        '<div class="welcome-hero">' +
          '<span class="welcome-badge">' + icon("sparkle") + 'Portofolio interaktif</span>' +
          '<h1>Selamat datang, saya ' + esc(p.name.split(" ")[0]) + '.</h1>' +
          '<p>' + esc(p.tagline) + ' Jelajahi desktop ini seperti Mac sungguhan — buka Finder, jalankan Terminal, atau baca catatan saya.</p>' +
        '</div>' +
        '<div class="welcome-body">' +
          '<button class="welcome-link" data-open-app="finder" data-section="projects">' +
            '<span class="w-ic">' + appIcon("project") + '</span>' +
            '<span><b>Lihat proyek</b><span>' + P.projects.length + ' proyek pilihan di Finder</span></span>' + icon("chev-right") +
          '</button>' +
          '<button class="welcome-link" data-open-app="terminal">' +
            '<span class="w-ic">' + appIcon("terminal") + '</span>' +
            '<span><b>Buka Terminal</b><span>Ketik "help" untuk perintah rahasia</span></span>' + icon("chev-right") +
          '</button>' +
          '<button class="welcome-link" data-open-app="mail">' +
            '<span class="w-ic">' + appIcon("mail") + '</span>' +
            '<span><b>Hubungi saya</b><span>' + esc(p.email) + '</span></span>' + icon("chev-right") +
          '</button>' +
          '<button class="welcome-link" data-open-app="resume">' +
            '<span class="w-ic">' + appIcon("preview") + '</span>' +
            '<span><b>Baca CV</b><span>Ringkasan fokus & keahlian</span></span>' + icon("chev-right") +
          '</button>' +
          '<button class="welcome-link" data-recruiter-open>' +
            '<span class="w-ic">' + appIcon("about") + '</span>' +
            '<span><b>Mode Rekruter</b><span>Ringkasan cepat untuk HR &amp; hiring manager</span></span>' + icon("chev-right") +
          '</button>' +
        '</div>' +
        '<div class="welcome-foot">Tips: tekan ⌘/Ctrl + Space untuk Spotlight, atau klik kanan desktop untuk opsi cepat.</div>' +
      '</div>';
  }

  function renderAboutMac() {
    return '' +
      '<div class="aboutmac">' +
        '<span class="brand-a am-logo" aria-hidden="true">A</span>' +
        '<h1>Abook Pro</h1>' +
        '<div class="am-sub">14 inci, 2026</div>' +
        '<div class="am-specs">' +
          '<div><span>Chip</span><b>Portfolio M3 Pro</b></div>' +
          '<div><span>Memori</span><b>16 GB</b></div>' +
          '<div><span>Penyimpanan</span><b>512 GB SSD</b></div>' +
          '<div><span>Layar</span><b>Liquid Retina XDR</b></div>' +
          '<div><span>Nomor seri</span><b>ANTONO-2026-WEB</b></div>' +
        '</div>' +
        '<p class="am-note">Portofolio ini dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework, tanpa gambar eksternal.</p>' +
      '</div>';
  }

  /* ------------------------------------------------------------
     Registry
     ------------------------------------------------------------ */
  const APPS = {
    finder: {
      name: "Finder", icon: "app-finder", width: 930, height: 590, singleton: true,
      subtitle: "Jelajahi profil, proyek, dan pengalaman",
      render: renderFinder, init: initFinder
    },
    project: {
      name: "Proyek", icon: "app-project", width: 750, height: 690, singleton: false,
      titleFor: (payload) => {
        const p = project(payload && payload.id);
        return p ? p.name : "Proyek";
      },
      render: renderProject
    },
    terminal: {
      name: "Terminal", icon: "app-terminal", width: 660, height: 430, singleton: true,
      subtitle: "Perintah interaktif",
      render: () => '' +
        '<div class="term">' +
          '<div class="term-scroll" data-term-scroll>' +
            '<div data-term-out></div>' +
            '<div class="term-inputline">' +
              '<span class="term-prompt"><span class="term-green">antono</span>@<span class="term-green">portfolio</span> <span class="path">~</span> %</span>' +
              '<input class="term-input" data-term-input spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Perintah terminal">' +
            '</div>' +
          '</div>' +
        '</div>',
      init: initTerminal
    },
    mail: {
      name: "Mail", icon: "app-mail", width: 700, height: 510, singleton: true,
      subtitle: "Kirim pesan langsung",
      render: renderMail, init: initMail
    },
    notes: {
      name: "Catatan", icon: "app-notes", width: 840, height: 560, singleton: true,
      subtitle: "Catatan pribadi & prinsip kerja",
      render: renderNotes, init: initNotes
    },
    photos: {
      name: "Foto", icon: "app-photos", width: 840, height: 570, singleton: true,
      subtitle: "Tangkapan layar proyek",
      render: renderPhotos, init: initPhotos
    },
    resume: {
      name: "Pratinjau", icon: "app-preview", width: 780, height: 620, singleton: true,
      title: "CV — " + P.profile.name + ".pdf",
      subtitle: "CV siap cetak",
      render: renderResume, init: initResume
    },
    settings: {
      name: "Pengaturan Sistem", icon: "app-settings", width: 800, height: 550, singleton: true,
      subtitle: "Tema, wallpaper, dan dock",
      render: renderSettings, init: initSettings
    },
    welcome: {
      name: "Selamat Datang", icon: "app-welcome", width: 620, height: 560, singleton: true,
      subtitle: "Mulai dari sini",
      render: renderWelcome
    },
    aboutmac: {
      name: "Tentang Mac Ini", icon: "app-about", width: 460, height: 470, singleton: true,
      resizable: false,
      render: renderAboutMac
    }
  };

  window.APPS = APPS;
  window.UI = { esc, icon, appIcon, mockUI, projectCard, gradient, project, socialRow, SECTIONS, ACCENTS };
})();

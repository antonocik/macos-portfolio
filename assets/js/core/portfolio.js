/* ============================================================
   Shared portfolio core: project filters, case-study navigation,
   recruiter mode, command search, PWA and accessibility helpers.
   Shell-specific labels come from assets/js/themes/*.js.
   ============================================================ */
(function () {
  const P = window.PORTFOLIO;
  if (!P) return;

  const THEME = window.PORTFOLIO_THEME || {
    id: "macos",
    name: "macOS",
    labels: { finder: "Finder", projects: "Proyek", search: "Spotlight", activities: "Spotlight", desktop: "desktop", about: "Tentang", settings: "Pengaturan", contact: "Kontak", cv: "CV" },
    modifierKeys: ["Ctrl", "⌘"]
  };
  const OS = window.OS;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const icon = (name) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  const isMobile = () => document.body.classList.contains("is-mobile") || !!(document.getElementById("mobile") && !document.getElementById("mobile").hidden);
  const isDesktop = () => !!(document.getElementById("desktop") && !document.getElementById("desktop").hidden);

  const projects = P.projects || [];
  const byId = new Map(projects.map((p) => [p.id, p]));
  const categoryOf = (p) => String((p && p.year) || "").split("·")[0].trim() || "Lainnya";
  const categories = ["Semua"].concat(Array.from(new Set(projects.map(categoryOf))));
  const categoryCounts = new Map(categories.map((category) => [
    category,
    category === "Semua" ? projects.length : projects.filter((p) => categoryOf(p) === category).length
  ]));

  let activeCategory = "Semua";
  let lastFocus = null;
  let shortcutsEl = null;
  let recruiterEl = null;
  let recruiterLastFocus = null;
  let recruiterLastHash = "";
  let installPrompt = null;

  function projectFromHash() {
    const match = location.hash.match(/^#project=([A-Za-z0-9_-]+)$/);
    return match && byId.has(match[1]) ? match[1] : null;
  }

  function setProjectHash(id) {
    const hash = "#project=" + encodeURIComponent(id);
    if (location.hash !== hash) history.replaceState(null, "", hash);
  }

  function clearProjectHash() {
    if (location.hash.indexOf("#project=") === 0) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  function openProject(id) {
    if (!byId.has(id) || !OS) return;
    const current = document.querySelector('.window[data-app="project"]:not(.inactive)') ||
      document.querySelector('.window[data-app="project"]');
    if (current) OS.closeWindow(current.dataset.windowId);
    OS.openApp("project", { id: id });
  }

  function shareProject(id) {
    const url = location.origin + location.pathname + location.search + "#project=" + encodeURIComponent(id);
    history.replaceState(null, "", "#project=" + encodeURIComponent(id));
    if (OS) OS.copy(url, "Tautan proyek");
    else copyText(url, "Tautan proyek");
  }

  function copyText(text, label) {
    const name = label || "Teks";
    if (OS) return OS.copy(text, name);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => toast(name + " disalin.")).catch(() => {});
    }
  }

  function toast(message, app) {
    if (OS) OS.toast(message, app);
  }

  /* ------------------------------------------------------------
     Project category filters
     ------------------------------------------------------------ */
  function chipHTML(category) {
    return '<button class="pf-chip" type="button" data-pf-category="' + esc(category) + '" aria-pressed="false">' +
      esc(category) + '<span class="pf-chip-count">' + (categoryCounts.get(category) || 0) + '</span>' +
    '</button>';
  }

  function syncChips(content) {
    content.querySelectorAll("[data-pf-category]").forEach((chip) => {
      const active = chip.dataset.pfCategory === activeCategory;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  function applyFilters(content) {
    const cards = Array.from(content.querySelectorAll(".proj-card[data-project]"));
    if (!cards.length) return;

    let visible = 0;
    cards.forEach((card) => {
      const project = byId.get(card.dataset.project);
      const show = activeCategory === "Semua" || categoryOf(project) === activeCategory;
      card.hidden = !show;
      if (show) visible += 1;
    });

    const summary = content.querySelector(".finder-head p");
    if (summary) {
      const text = visible === cards.length
        ? cards.length + " proyek · klik untuk melihat detail"
        : visible + " dari " + cards.length + " proyek · klik untuk melihat detail";
      if (summary.textContent !== text) summary.textContent = text;
    }

    let empty = content.querySelector(".project-empty");
    if (!visible) {
      if (!empty) {
        empty = document.createElement("p");
        empty.className = "project-empty";
        const grid = content.querySelector(".proj-grid");
        if (grid) grid.after(empty);
      }
      empty.textContent = "Tidak ada proyek dalam kategori " + activeCategory + ".";
      empty.hidden = false;
    } else if (empty) {
      empty.hidden = true;
    }
  }

  function ensureFilters() {
    const content = document.querySelector(".finder-content");
    if (!content) return;
    const grid = content.querySelector(".proj-grid");
    if (!grid) return;

    let bar = content.querySelector(".project-filters");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "project-filters";
      bar.setAttribute("role", "group");
      bar.setAttribute("aria-label", "Filter kategori proyek");
      bar.innerHTML = categories.map(chipHTML).join("");
      const head = content.querySelector(".finder-head");
      if (head) head.after(bar);
      else content.prepend(bar);
      bar.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-pf-category]");
        if (!chip) return;
        activeCategory = chip.dataset.pfCategory;
        syncChips(content);
        applyFilters(content);
      });
    }

    syncChips(content);
    applyFilters(content);
  }

  /* ------------------------------------------------------------
     Project detail navigation
     ------------------------------------------------------------ */
  function ensureProjectDetail() {
    document.querySelectorAll('.window[data-app="project"] .project-detail').forEach((detail) => {
      if (detail.querySelector(".pd-nav")) return;

      const title = detail.querySelector(".pd-title") ? detail.querySelector(".pd-title").textContent.trim() : "";
      const project = byId.get(detail.dataset.projectId) || projects.find((p) => p.name === title);
      if (!project) return;

      const index = projects.indexOf(project);
      const nav = document.createElement("div");
      nav.className = "pd-nav";
      nav.innerHTML =
        '<button class="pd-nav-btn" type="button" data-pd-prev aria-label="Proyek sebelumnya">← Sebelumnya</button>' +
        '<span class="pd-nav-count" aria-live="polite">' + (index + 1) + " / " + projects.length + '</span>' +
        '<button class="pd-nav-btn" type="button" data-pd-next aria-label="Proyek berikutnya">Berikutnya →</button>' +
        '<button class="pd-nav-btn pd-nav-share" type="button" data-pd-share aria-label="Salin tautan proyek">Salin tautan</button>';
      detail.appendChild(nav);

      nav.addEventListener("click", (event) => {
        const prev = event.target.closest("[data-pd-prev]");
        const next = event.target.closest("[data-pd-next]");
        const share = event.target.closest("[data-pd-share]");
        if (prev) openProject(projects[(index - 1 + projects.length) % projects.length].id);
        else if (next) openProject(projects[(index + 1) % projects.length].id);
        else if (share) shareProject(project.id);
      });

      setProjectHash(project.id);
    });
  }

  /* ------------------------------------------------------------
     Recruiter mode
     ------------------------------------------------------------ */
  function featuredProjects() {
    const recruiter = P.profile.recruiter || {};
    const ids = recruiter.featured || ["reselai", "anav", "simrs"];
    return ids.map((id) => byId.get(id)).filter(Boolean).slice(0, 3);
  }

  function recruiterProjectHTML(p) {
    const cs = p.caseStudy || {};
    return '<article class="recruiter-project" style="--c1:' + p.theme.from + ';--c2:' + p.theme.to + '">' +
      '<div class="recruiter-project-head">' +
        '<span class="recruiter-project-glyph" aria-hidden="true">' + esc(p.glyph) + '</span>' +
        '<div><h3>' + esc(p.name) + '</h3><p>' + esc(p.tagline) + '</p></div>' +
      '</div>' +
      (cs.problem ? '<p class="recruiter-project-problem">' + esc(cs.problem) + '</p>' : '') +
      (cs.impact ? '<p class="recruiter-project-impact"><b>Dampak:</b> ' + esc(cs.impact) + '</p>' : '') +
      '<div class="chips">' + p.stack.map((s) => '<span class="chip">' + esc(s) + '</span>').join("") + '</div>' +
      '<div class="recruiter-project-actions">' +
        '<button class="btn sm" type="button" data-recruiter-project="' + esc(p.id) + '">Buka studi kasus</button>' +
        (p.links.demo ? '<a class="btn sm" href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">Demo</a>' : '') +
      '</div>' +
    '</article>';
  }

  function recruiterHTML() {
    const p = P.profile;
    const r = p.recruiter || {};
    const avatar = p.avatar
      ? '<span class="recruiter-avatar has-photo" style="background-image:url(' + esc(p.avatar) + ')" role="img" aria-label="Foto profil ' + esc(p.name) + '"></span>'
      : '<span class="recruiter-avatar">' + esc(p.initials) + '</span>';
    const featured = featuredProjects();
    const strengths = (r.strengths || []).map((s) => '<li>' + icon("check") + '<span>' + esc(s) + '</span></li>').join("");
    const roles = (r.roles || []).map((role) => '<span class="chip accent">' + esc(role) + '</span>').join("");
    const socials = p.socials.map((s) =>
      '<a class="recruiter-social" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
        '<span class="social-badge" style="background:' + s.color + '">' + esc(s.badge) + '</span>' +
        '<span><b>' + esc(s.name) + '</b><small>' + esc(s.handle) + '</small></span>' +
      '</a>'
    ).join("");
    const experience = P.experience.slice(0, 3).map((e) =>
      '<div class="recruiter-exp">' +
        '<div class="recruiter-exp-top"><b>' + esc(e.role) + '</b><span>' + esc(e.period) + '</span></div>' +
        '<div class="recruiter-exp-sub">' + esc(e.company) + ' · ' + esc(e.place) + '</div>' +
        '<p>' + esc(e.summary) + '</p>' +
      '</div>'
    ).join("");
    const skills = P.skills.slice(0, 4).map((g) =>
      '<div class="recruiter-skill">' +
        '<h3>' + esc(g.group) + '</h3>' +
        '<p>' + esc(g.items.map((s) => typeof s === "string" ? s : s.name).join(" · ")) + '</p>' +
      '</div>'
    ).join("");
    const stats = p.stats.map((s) => '<div class="recruiter-stat"><b>' + esc(s.value) + '</b><span>' + esc(s.label) + '</span></div>').join("");

    return '' +
      '<div class="recruiter-shell">' +
        '<header class="recruiter-top">' +
          '<div class="recruiter-brand">' + avatar +
            '<div><span class="recruiter-kicker">Mode Rekruter · ' + esc(r.updated || "2026") + '</span>' +
              '<h1 id="recruiter-title">' + esc(p.name) + '</h1>' +
              '<p>' + esc(p.role) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="recruiter-actions">' +
            '<button class="recruiter-btn" type="button" data-recruiter-print>' + icon("print") + 'Cetak</button>' +
            '<button class="recruiter-btn recruiter-close" type="button" data-recruiter-close aria-label="Tutup mode rekruter">✕</button>' +
          '</div>' +
        '</header>' +
        '<main class="recruiter-main">' +
          '<section class="recruiter-hero">' +
            '<div class="recruiter-hero-copy">' +
              '<p class="recruiter-eyebrow">Ringkasan profil</p>' +
              '<h2>' + esc(r.headline || p.tagline) + '</h2>' +
              '<p class="recruiter-summary">' + esc(r.summary || p.bio[0]) + '</p>' +
              '<div class="recruiter-meta">' +
                '<span>' + icon("location") + esc(p.location) + '</span>' +
                '<span class="dot-live"></span><span>' + esc(p.status) + '</span>' +
              '</div>' +
              '<div class="recruiter-cta">' +
                '<a class="btn primary" href="mailto:' + esc(p.email) + '">' + icon("mail") + 'Email saya</a>' +
                '<button class="btn" type="button" data-recruiter-copy="' + esc(p.email) + '">' + icon("copy") + 'Salin email</button>' +
                '<button class="btn" type="button" data-recruiter-cv>' + icon("doc") + 'Lihat CV</button>' +
              '</div>' +
              '<div class="chips recruiter-roles">' + roles + '</div>' +
            '</div>' +
            '<aside class="recruiter-side">' +
              '<h3>Yang saya cari</h3>' +
              '<p>' + esc(r.lookingFor || p.status) + '</p>' +
              '<div class="recruiter-stats">' + stats + '</div>' +
            '</aside>' +
          '</section>' +
          '<section class="recruiter-section">' +
            '<div class="recruiter-section-head"><div><p class="recruiter-eyebrow">Bukti kerja</p><h2>Proyek unggulan</h2></div>' +
              '<button class="recruiter-text-btn" type="button" data-recruiter-projects>Lihat semua proyek →</button></div>' +
            '<div class="recruiter-projects">' + featured.map(recruiterProjectHTML).join("") + '</div>' +
          '</section>' +
          '<div class="recruiter-columns">' +
            '<section class="recruiter-section"><p class="recruiter-eyebrow">Kekuatan</p><h2>Apa yang saya bawa</h2><ul class="recruiter-strengths">' + strengths + '</ul></section>' +
            '<section class="recruiter-section"><p class="recruiter-eyebrow">Fokus</p><h2>Fokus &amp; karya</h2>' + experience + '</section>' +
            '<section class="recruiter-section"><p class="recruiter-eyebrow">Keahlian</p><h2>Toolbox</h2>' + skills + '</section>' +
          '</div>' +
          '<section class="recruiter-contact">' +
            '<div><p class="recruiter-eyebrow">Kontak</p><h2>Mari bicara.</h2><p>' + esc(p.email) + ' · ' + esc(p.website) + '</p></div>' +
            '<div class="recruiter-socials">' + socials + '</div>' +
          '</section>' +
        '</main>' +
        '<footer class="recruiter-foot">Mode rekruter · data per ' + esc(r.updated || "Desember 2026") + ' · <button type="button" data-recruiter-cv>Unduh / cetak CV</button></footer>' +
      '</div>';
  }

  function buildRecruiter() {
    const overlay = document.createElement("div");
    overlay.id = "recruiter-mode";
    overlay.className = "recruiter-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="recruiter-backdrop" data-recruiter-close></div>' +
      '<div class="recruiter-panel" role="dialog" aria-modal="true" aria-labelledby="recruiter-title" tabindex="-1">' +
        recruiterHTML() +
      '</div>';
    overlay.addEventListener("click", (event) => {
      if (event.target.closest("[data-recruiter-close]")) { closeRecruiter(); return; }
      const projectBtn = event.target.closest("[data-recruiter-project]");
      if (projectBtn) { closeRecruiter(); openProjectOrMobile(projectBtn.dataset.recruiterProject); return; }
      if (event.target.closest("[data-recruiter-projects]")) {
        closeRecruiter();
        if (OS && isDesktop()) OS.openApp("finder", { section: "projects" });
        else {
          const target = document.getElementById("proyek");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      if (event.target.closest("[data-recruiter-cv]")) {
        closeRecruiter();
        if (OS && isDesktop()) OS.openApp("resume");
        else location.href = "cv.html";
        return;
      }
      if (event.target.closest("[data-recruiter-print]")) { window.print(); return; }
      const copyBtn = event.target.closest("[data-recruiter-copy]");
      if (copyBtn) { copyText(copyBtn.dataset.recruiterCopy, "Email"); return; }
    });
    document.body.appendChild(overlay);
    return overlay;
  }

  function openRecruiter() {
    if (!recruiterEl) recruiterEl = buildRecruiter();
    recruiterLastFocus = document.activeElement;
    recruiterLastHash = location.hash === "#recruiter" ? "" : location.hash;
    recruiterEl.hidden = false;
    document.body.classList.add("recruiter-open");
    if (location.hash !== "#recruiter") history.replaceState(null, "", "#recruiter");
    const panel = recruiterEl.querySelector(".recruiter-panel");
    if (panel) panel.focus();
  }

  function closeRecruiter() {
    if (!recruiterEl || recruiterEl.hidden) return;
    recruiterEl.hidden = true;
    document.body.classList.remove("recruiter-open");
    if (location.hash === "#recruiter") {
      history.replaceState(null, "", location.pathname + location.search + recruiterLastHash);
    }
    recruiterLastHash = "";
    if (recruiterLastFocus && recruiterLastFocus.isConnected) recruiterLastFocus.focus();
  }

  function openProjectOrMobile(id) {
    if (!byId.has(id)) return;
    if (OS && isDesktop()) { OS.openApp("project", { id: id }); return; }
    const card = document.querySelector('.m-project[data-project="' + id + '"]');
    if (card) {
      card.open = true;
      card.scrollIntoView({ behavior: "smooth", block: "start" });
      card.focus();
    } else {
      location.hash = "#proyek";
    }
  }

  /* ------------------------------------------------------------
     Keyboard shortcuts overlay
     ------------------------------------------------------------ */
  const modifierKeys = THEME.modifierKeys || ["Ctrl"];
  const shortcutRows = [
    [THEME.id === "ubuntu" ? "Buka Activities" : "Buka Spotlight", modifierKeys.concat("Space")],
    ["Cari cepat / command palette", modifierKeys.concat("K")],
    ["Tutup jendela aktif", modifierKeys.concat("W")],
    ["Perkecil jendela aktif", modifierKeys.concat("M")],
    ["Proyek sebelumnya", ["←"]],
    ["Proyek berikutnya", ["→"]],
    ["Tampilkan pintasan ini", ["?"]],
    ["Tutup overlay / menu", ["Esc"]]
  ];

  function buildShortcuts() {
    const overlay = document.createElement("div");
    overlay.className = "shortcuts-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="shortcuts-backdrop" data-shortcuts-close></div>' +
      '<section class="shortcuts-panel" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title">' +
        '<header class="shortcuts-head">' +
          '<div><h2 id="shortcuts-title">Pintasan Keyboard</h2><p>Navigasi lebih cepat tanpa menyentuh mouse.</p></div>' +
          '<button class="shortcuts-close" type="button" data-shortcuts-close aria-label="Tutup pintasan">✕</button>' +
        '</header>' +
        '<div class="shortcuts-list">' + shortcutRows.map((row) =>
          '<div class="shortcut-row"><span>' + esc(row[0]) + '</span><span class="shortcut-keys">' +
            row[1].map((key) => key === "⌘" ? '<span>atau</span><kbd>' + key + '</kbd>' : '<kbd>' + key + '</kbd>').join("") +
          '</span></div>'
        ).join("") + '</div>' +
        '<footer class="shortcuts-foot">Tekan <kbd>?</kbd> kapan saja untuk membuka panel ini.</footer>' +
      '</section>';
    overlay.addEventListener("click", (event) => {
      if (event.target.closest("[data-shortcuts-close]")) closeShortcuts();
    });
    document.body.appendChild(overlay);
    return overlay;
  }

  function openShortcuts() {
    if (!shortcutsEl) shortcutsEl = buildShortcuts();
    lastFocus = document.activeElement;
    shortcutsEl.hidden = false;
    document.body.classList.add("shortcuts-open");
    const close = shortcutsEl.querySelector("[data-shortcuts-close]");
    if (close) close.focus();
  }

  function closeShortcuts() {
    if (!shortcutsEl || shortcutsEl.hidden) return;
    shortcutsEl.hidden = true;
    document.body.classList.remove("shortcuts-open");
    if (lastFocus && lastFocus.isConnected) lastFocus.focus();
  }

  function trapFocus(container, event) {
    const focusable = container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------
     Universal command search
     ------------------------------------------------------------ */
  function searchItems() {
    const items = [];
    const add = (item) => items.push(item);
    add({ kind: "Aksi", title: "Mode Rekruter", sub: "Ringkasan profil untuk recruiter", lineIcon: "user", searchText: "recruiter rekrut hiring cv profil", run: openRecruiter });
    add({ kind: "Aksi", title: "Buka CV", sub: "CV siap cetak", lineIcon: "doc", searchText: "cv resume curriculum vitae print", run: () => { if (OS && isDesktop()) OS.openApp("resume"); else location.href = "cv.html"; } });
    add({ kind: "Aksi", title: "Cetak CV", sub: "Buka halaman CV lalu cetak / simpan PDF", lineIcon: "print", searchText: "print pdf cv resume", run: () => { location.href = "cv.html?print=1"; } });
    add({ kind: "Aksi", title: "Salin email", sub: P.profile.email, lineIcon: "copy", searchText: "email kontak copy salin", run: () => copyText(P.profile.email, "Email") });
    add({ kind: "Aksi", title: "Ganti tema", sub: "Terang / gelap", lineIcon: "moon", searchText: "theme dark light tema gelap terang", run: () => { if (OS) OS.setTheme(OS.resolvedTheme() === "dark" ? "light" : "dark"); } });
    add({ kind: "Aksi", title: "Wallpaper berikutnya", sub: "Ganti latar desktop", lineIcon: "image", searchText: "wallpaper latar background", run: () => { if (OS) { const list = OS.WALLPAPERS; const i = list.findIndex((w) => w.id === OS.getWallpaper()); OS.setWallpaper(list[(i + 1) % list.length].id); } } });
    add({ kind: "Aksi", title: "Buka GitHub", sub: "github.com/antonocik", lineIcon: "arrow-up-right", searchText: "github code source repo", run: () => window.open("https://github.com/antonocik", "_blank", "noopener") });
    if (installPrompt) {
      add({ kind: "Aksi", title: "Install aplikasi", sub: "Pasang portofolio sebagai PWA", lineIcon: "download", searchText: "install pwa offline aplikasi", run: () => { installPrompt.prompt(); installPrompt.userChoice.then(() => { installPrompt = null; }); } });
    }
    P.skills.forEach((g) => {
      const names = g.items.map((s) => typeof s === "string" ? s : s.name);
      add({ kind: "Keahlian", title: g.group, sub: names.slice(0, 5).join(" · "), lineIcon: g.icon || "star", searchText: g.group + " " + names.join(" "), run: () => { if (OS) OS.openApp("finder", { section: "skills" }); } });
    });
    P.experience.forEach((e) => {
      add({ kind: "Fokus", title: e.role, sub: e.company + " · " + e.period, lineIcon: "briefcase", searchText: [e.role, e.company, e.place, e.summary, e.points.join(" ")].join(" "), run: () => { if (OS) OS.openApp("finder", { section: "experience" }); } });
    });
    return items;
  }

  /* ------------------------------------------------------------
     PWA and accessibility
     ------------------------------------------------------------ */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  function injectA11y() {
    if (!document.getElementById("skip-link")) {
      const skip = document.createElement("a");
      skip.id = "skip-link";
      skip.className = "skip-link";
      skip.href = isMobile() ? "#mobile" : "#window-layer";
      skip.textContent = "Lewati ke konten";
      document.body.prepend(skip);
    }
    const layer = document.getElementById("window-layer");
    if (layer && !layer.hasAttribute("tabindex")) layer.setAttribute("tabindex", "-1");
    const mobile = document.getElementById("mobile");
    if (mobile && !mobile.hasAttribute("tabindex")) mobile.setAttribute("tabindex", "-1");
    const results = document.getElementById("spotlight-results");
    if (results && !results.hasAttribute("aria-live")) results.setAttribute("aria-live", "polite");
    const field = document.getElementById("spotlight-field");
    if (field) field.setAttribute("placeholder", "Cari proyek, keahlian, aksi… (ketik > untuk aksi)");
  }

  function mountTriggers() {
    const right = document.querySelector("#menubar .mb-right");
    if (right && !isMobile() && !document.getElementById("mb-recruiter")) {
      const btn = document.createElement("button");
      btn.id = "mb-recruiter";
      btn.className = "mb-status mb-recruiter";
      btn.type = "button";
      btn.title = "Mode Rekruter";
      btn.setAttribute("aria-label", "Buka mode rekruter");
      btn.innerHTML = icon("user") + "<span>Rekruter</span>";
      btn.addEventListener("click", openRecruiter);
      right.insertBefore(btn, right.firstChild);
    }
    if (isMobile() && !document.getElementById("recruiter-fab")) {
      const fab = document.createElement("button");
      fab.id = "recruiter-fab";
      fab.className = "recruiter-fab";
      fab.type = "button";
      fab.innerHTML = icon("user") + "Mode Rekruter";
      fab.addEventListener("click", openRecruiter);
      document.body.appendChild(fab);
    }
  }

  function directRecruiterRequested() {
    const params = new URLSearchParams(location.search);
    return params.get("mode") === "recruiter" || location.hash === "#recruiter";
  }

  /* ------------------------------------------------------------
     Deep links and observers
     ------------------------------------------------------------ */
  function closeWelcome() {
    if (!OS) return;
    const welcome = document.querySelector('.window[data-app="welcome"]');
    if (welcome) OS.closeWindow(welcome.dataset.windowId);
  }

  function openFromHash() {
    const id = projectFromHash();
    if (!id || !OS) return;
    const desktop = document.getElementById("desktop");
    const lock = document.getElementById("lock");
    if (!desktop || desktop.hidden) return;
    if (lock && !lock.hidden) return;
    const existing = document.querySelector('.window[data-app="project"]');
    if (existing) {
      const detail = existing.querySelector(".project-detail");
      if (detail && detail.dataset.projectId === id) {
        closeWelcome();
        return;
      }
      OS.closeWindow(existing.dataset.windowId);
    }
    OS.openApp("project", { id: id });
    closeWelcome();
    setTimeout(closeWelcome, 700);
  }

  function ensureAll() {
    ensureFilters();
    ensureProjectDetail();
  }

  document.addEventListener("keydown", (event) => {
    if (recruiterEl && !recruiterEl.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeRecruiter();
        return;
      }
      if (event.key === "Tab") {
        trapFocus(recruiterEl, event);
        return;
      }
      if (event.ctrlKey || event.metaKey) event.stopImmediatePropagation();
      return;
    }
    if (shortcutsEl && !shortcutsEl.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeShortcuts();
        return;
      }
      if (event.key === "Tab") {
        trapFocus(shortcutsEl, event);
        return;
      }
      return;
    }

    const target = event.target;
    const typing = target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
    if (typing) return;

    if (event.key === "?" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      openShortcuts();
      return;
    }

    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const active = document.querySelector('.window[data-app="project"]:not(.inactive)');
    if (!active) return;
    const detail = active.querySelector(".project-detail");
    if (!detail) return;
    event.preventDefault();
    const button = detail.querySelector(event.key === "ArrowLeft" ? "[data-pd-prev]" : "[data-pd-next]");
    if (button) button.click();
  }, true);

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-recruiter-open]")) {
      event.preventDefault();
      openRecruiter();
    }
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    toast("Portofolio berhasil di-install.", "settings");
  });

  const layer = document.getElementById("window-layer");
  if (layer) {
    let timer = 0;
    new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        ensureAll();
        if (!document.querySelector('.window[data-app="project"]')) clearProjectHash();
      }, 30);
    }).observe(layer, { childList: true, subtree: true });
  }

  const desktop = document.getElementById("desktop");
  const lock = document.getElementById("lock");
  if (desktop) {
    if (!desktop.hidden) setTimeout(openFromHash, 700);
    new MutationObserver(() => {
      if (!desktop.hidden) setTimeout(openFromHash, 700);
    }).observe(desktop, { attributes: true, attributeFilter: ["hidden"] });
  }
  if (lock) {
    new MutationObserver(() => {
      if (lock.hidden) setTimeout(openFromHash, 700);
    }).observe(lock, { attributes: true, attributeFilter: ["hidden"] });
  }

  window.addEventListener("hashchange", () => {
    if (location.hash === "#recruiter") openRecruiter();
    else openFromHash();
  });

  injectA11y();
  mountTriggers();
  registerServiceWorker();
  if (directRecruiterRequested()) setTimeout(openRecruiter, 450);

  window.PortfolioCore = {
    openRecruiter,
    closeRecruiter,
    openShortcuts,
    closeShortcuts,
    searchItems,
    refresh: ensureAll,
    getInstallPrompt: () => installPrompt
  };
  window.PortfolioEnhancements = window.PortfolioCore;
})();

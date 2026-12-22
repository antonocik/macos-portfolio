/* ============================================================
   Bootstrap — pilih desktop atau tampilan mobile
   ============================================================ */
(function () {
  const P = window.PORTFOLIO;
  const esc = window.UI.esc;
  const icon = window.UI.icon;
  const mockUI = window.UI.mockUI;
  const gradient = window.UI.gradient;

  function mobileProject(p) {
    return '<details class="m-project" data-project="' + p.id + '" style="' + gradient(p) + '">' +
      '<summary aria-label="Detail ' + esc(p.name) + '">' +
        '<div class="m-thumb">' + mockUI() +
          '<span class="m-year">' + p.year + '</span>' +
          '<span class="proj-glyph">' + esc(p.glyph) + '</span>' +
        '</div>' +
        '<div class="m-p-head">' +
          '<div><h3>' + esc(p.name) + '</h3><span>' + esc(p.tagline) + '</span></div>' +
          '<span class="m-plus">+</span>' +
        '</div>' +
      '</summary>' +
      '<div class="m-p-body">' +
        '<div class="chips">' + p.stack.map((s) => '<span class="chip accent">' + esc(s) + '</span>').join("") + '</div>' +
        p.description.map((t) => '<p>' + esc(t) + '</p>').join("") +
        '<ul class="m-highlights">' + p.highlights.map((h) => '<li>' + icon("check") + '<span>' + esc(h) + '</span></li>').join("") + '</ul>' +
        '<div class="m-p-links">' +
          (p.links.demo ? '<a class="m-btn primary sm" href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">' + esc(p.links.demoLabel || "Lihat demo") + '</a>' : '') +
          '<a class="m-btn sm" href="' + esc(p.links.repo) + '" target="_blank" rel="noopener">Kode sumber</a>' +
        '</div>' +
      '</div>' +
    '</details>';
  }

  function mobileHTML() {
    const p = P.profile;
    const avatar = p.avatar
      ? '<span class="m-avatar has-photo" style="background-image:url(' + esc(p.avatar) + ')" role="img" aria-label="Foto profil ' + esc(p.name) + '"></span>'
      : '<span class="m-avatar">' + esc(p.initials) + '</span>';
    const skills = P.skills.map((g) =>
      '<div class="skill-card">' +
        '<h3><span class="skill-ico" style="color:' + (g.color || "#818cf8") + '">' + icon(g.icon) + '</span>' + esc(g.group) + '</h3>' +
        '<div class="chips">' + g.items.map((s) =>
          '<span class="chip">' + esc(typeof s === "string" ? s : s.name) + '</span>'
        ).join("") + '</div>' +
      '</div>'
    ).join("");

    const experience = P.experience.map((e) =>
      '<div class="tl-item">' +
        '<div class="tl-period">' + esc(e.period) + '</div>' +
        '<div class="tl-role">' + esc(e.role) + '</div>' +
        '<div class="tl-company">' + esc(e.company) + ' <span>· ' + esc(e.place) + '</span></div>' +
        '<p class="tl-summary">' + esc(e.summary) + '</p>' +
        '<ul class="tl-list">' + e.points.map((t) => '<li>' + esc(t) + '</li>').join("") + '</ul>' +
      '</div>'
    ).join("");

    const education = P.education.map((e) =>
      '<div class="edu-item">' +
        '<span class="edu-ico">' + icon("cap") + '</span>' +
        '<div><b>' + esc(e.degree) + '</b><span>' + esc(e.school) + ' · ' + esc(e.period) + '</span><p>' + esc(e.detail) + '</p></div>' +
      '</div>'
    ).join("");

    const socials = p.socials.map((s) =>
      '<a class="m-social" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
        '<span class="social-badge" style="background:' + s.color + '">' + esc(s.badge) + '</span>' +
        '<span><b>' + esc(s.name) + '</b><small>' + esc(s.handle) + '</small></span>' +
      '</a>'
    ).join("");

    return '' +
      '<header class="m-header">' +
        '<div class="m-brand">' +
          avatar +
          '<div><b>' + esc(p.name) + '</b><small>' + esc(p.role) + '</small></div>' +
        '</div>' +
        '<a class="m-header-btn" href="#kontak">Kontak</a>' +
      '</header>' +
      '<main>' +
        '<section class="m-hero">' +
          '<span class="m-pill"><i></i>' + esc(p.status) + '</span>' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<p class="m-role">' + esc(p.role) + '</p>' +
          '<p class="m-tagline">' + esc(p.tagline) + '</p>' +
          '<div class="m-cta">' +
            '<a class="m-btn primary" href="#proyek">Lihat proyek ' + icon("arrow-up-right") + '</a>' +
            '<a class="m-btn" href="mailto:' + esc(p.email) + '">' + icon("mail") + 'Email</a>' +
            '<a class="m-btn" href="cv.html">' + icon("doc") + 'CV</a>' +
          '</div>' +
          '<div class="m-stats">' + p.stats.map((s) =>
            '<div class="m-stat"><b>' + esc(s.value) + '</b><span>' + esc(s.label) + '</span></div>'
          ).join("") + '</div>' +
        '</section>' +

        '<section class="m-section" id="tentang">' +
          '<p class="m-eyebrow">Tentang</p>' +
          '<h2>Tentang saya</h2>' +
          '<div class="m-bio">' + p.bio.map((t) => '<p>' + esc(t) + '</p>').join("") + '</div>' +
          '<div class="m-loc">' + icon("location") + esc(p.location) + '</div>' +
        '</section>' +

        '<section class="m-section" id="proyek">' +
          '<p class="m-eyebrow">Portofolio</p>' +
          '<h2>Proyek pilihan</h2>' +
          '<div class="m-projects">' + P.projects.map(mobileProject).join("") + '</div>' +
        '</section>' +

        '<section class="m-section" id="keahlian">' +
          '<p class="m-eyebrow">Keahlian</p>' +
          '<h2>Yang saya kuasai</h2>' +
          '<div class="skill-grid">' + skills + '</div>' +
        '</section>' +

        '<section class="m-section" id="fokus">' +
          '<p class="m-eyebrow">Fokus</p>' +
          '<h2>Fokus &amp; karya</h2>' +
          '<div class="timeline">' + experience + '</div>' +
          (P.education.length ? '<h2 style="margin-top:26px">Pendidikan</h2>' + education : "") +
        '</section>' +

        '<section class="m-section" id="kontak">' +
          '<p class="m-eyebrow">Kontak</p>' +
          '<h2>Mari bekerja sama</h2>' +
          '<div class="m-contact-card">' +
            '<span class="m-pill"><i></i>' + esc(p.status) + '</span>' +
            '<h3>Punya ide yang ingin diwujudkan?</h3>' +
            '<p>Kirim email atau buka tautan di bawah. Saya biasanya membalas dalam 1–2 hari kerja.</p>' +
            '<a class="m-contact-mail" href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a>' +
            '<div class="m-socials">' + socials + '</div>' +
          '</div>' +
        '</section>' +

        '<footer class="m-footer">© 2026 ' + esc(p.name) + ' · Dibuat dengan HTML, CSS &amp; JavaScript.<br>Buka di layar lebar untuk menjelajahi versi ' + esc((window.PORTFOLIO_THEME && window.PORTFOLIO_THEME.labels && window.PORTFOLIO_THEME.labels.desktop) || "desktop") + ' interaktif.</footer>' +
      '</main>';
  }

  function startMobile() {
    const desktop = document.getElementById("desktop");
    const boot = document.getElementById("boot");
    const lock = document.getElementById("lock");
    const mobile = document.getElementById("mobile");
    if (desktop) desktop.hidden = true;
    if (boot) boot.hidden = true;
    if (lock) lock.hidden = true;
    mobile.innerHTML = mobileHTML();
    mobile.hidden = false;
    document.body.classList.add("is-mobile");
  }

  const mq = window.matchMedia("(max-width: 900px)");

  if (mq.matches) startMobile();
  else window.OS.init();

  if (mq.addEventListener) {
    mq.addEventListener("change", () => window.location.reload());
  }
})();

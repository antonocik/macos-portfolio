/* Standalone, print-ready CV rendered from the shared portfolio data. */
(function () {
  const P = window.PORTFOLIO;
  if (!P) return;
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const p = P.profile;
  const r = p.recruiter || {};
  const avatar = p.avatar ? '<img class="cv-photo" src="' + esc(p.avatar) + '" alt="Foto profil ' + esc(p.name) + '">' : '';
  const contact = [
    p.email,
    p.location,
    p.website
  ].filter(Boolean).map((v) => '<span>' + esc(v) + '</span>').join('<span class="cv-dot">·</span>');
  const socials = p.socials.map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>').join('<span class="cv-dot">·</span>');
  const skills = P.skills.map((g) =>
    '<div class="cv-skill"><b>' + esc(g.group) + '</b><span>' + esc(g.items.map((s) => typeof s === "string" ? s : s.name).join(" · ")) + '</span></div>'
  ).join("");
  const experience = P.experience.map((e) =>
    '<article class="cv-item">' +
      '<div class="cv-item-head"><b>' + esc(e.role) + ' — ' + esc(e.company) + '</b><span>' + esc(e.period) + '</span></div>' +
      '<div class="cv-item-sub">' + esc(e.place) + '</div>' +
      '<p>' + esc(e.summary) + '</p>' +
      '<ul>' + e.points.map((t) => '<li>' + esc(t) + '</li>').join("") + '</ul>' +
    '</article>'
  ).join("");
  const featured = (r.featured || ["reselai", "anav", "simrs"]).map((id) => P.projects.find((x) => x.id === id)).filter(Boolean);
  const projects = featured.map((x) =>
    '<article class="cv-project">' +
      '<div class="cv-item-head"><b>' + esc(x.name) + '</b><span>' + esc(x.year) + '</span></div>' +
      '<div class="cv-item-sub">' + esc(x.tagline) + ' · ' + esc(x.stack.join(", ")) + '</div>' +
      (x.caseStudy ? '<p>' + esc(x.caseStudy.impact) + '</p>' : '') +
    '</article>'
  ).join("");
  const education = P.education.map((e) =>
    '<article class="cv-item">' +
      '<div class="cv-item-head"><b>' + esc(e.degree) + ' — ' + esc(e.school) + '</b><span>' + esc(e.period) + '</span></div>' +
      '<div class="cv-item-sub">' + esc(e.detail) + '</div>' +
    '</article>'
  ).join("");

  document.getElementById("cv-app").innerHTML =
    '<header class="cv-head">' +
      '<div><p class="cv-kicker">Curriculum Vitae · ' + esc(r.updated || "2026") + '</p>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="cv-role">' + esc(p.role) + '</p>' +
        '<p class="cv-contact">' + contact + '</p>' +
        '<p class="cv-links">' + socials + '</p>' +
      '</div>' + avatar +
    '</header>' +
    '<main class="cv-main">' +
      '<section class="cv-section"><h2>Ringkasan</h2><p class="cv-summary">' + esc(r.summary || p.bio.join(" ")) + '</p>' +
        '<div class="cv-roles">' + (r.roles || []).map((x) => '<span>' + esc(x) + '</span>').join("") + '</div></section>' +
      '<section class="cv-section"><h2>Proyek unggulan</h2>' + projects + '</section>' +
      '<section class="cv-section"><h2>Fokus &amp; karya</h2>' + experience + '</section>' +
      '<section class="cv-section"><h2>Keahlian</h2><div class="cv-skills">' + skills + '</div></section>' +
      (education ? '<section class="cv-section"><h2>Pendidikan</h2>' + education + '</section>' : '') +
    '</main>' +
    '<footer class="cv-foot">' + esc(p.name) + ' · ' + esc(p.email) + ' · ' + esc(p.website) + '</footer>';

  const printBtn = document.getElementById("cv-print");
  if (printBtn) printBtn.addEventListener("click", () => window.print());
  if (new URLSearchParams(location.search).get("print") === "1") {
    setTimeout(() => window.print(), 500);
  }
})();

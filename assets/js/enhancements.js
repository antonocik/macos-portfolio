/* Shared portfolio upgrades: project filters, project navigation, shortcuts. */
(function () {
  if (window.matchMedia("(max-width: 900px)").matches) return;

  const P = window.PORTFOLIO;
  const OS = window.OS;
  if (!P || !OS) return;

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

  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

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
    if (!byId.has(id)) return;
    const current = document.querySelector('.window[data-app="project"]:not(.inactive)') ||
      document.querySelector('.window[data-app="project"]');
    if (current) OS.closeWindow(current.dataset.windowId);
    OS.openApp("project", { id: id });
  }

  function shareProject(id) {
    const url = location.origin + location.pathname + location.search + "#project=" + encodeURIComponent(id);
    history.replaceState(null, "", "#project=" + encodeURIComponent(id));
    OS.copy(url, "Tautan proyek");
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
        content.querySelector(".proj-grid").after(empty);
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
     Keyboard shortcuts overlay
     ------------------------------------------------------------ */
  const isUbuntu = !!document.querySelector(".mb-activities-label");
  const modifierKeys = isUbuntu ? ["Ctrl"] : ["Ctrl", "⌘"];
  const shortcutRows = [
    [isUbuntu ? "Buka Activities" : "Buka Spotlight", modifierKeys.concat("Space")],
    ["Cari cepat", modifierKeys.concat("K")],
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

  document.addEventListener("keydown", (event) => {
    if (shortcutsEl && !shortcutsEl.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeShortcuts();
        return;
      }
      if (event.key === "Tab") {
        const focusable = shortcutsEl.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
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

  /* ------------------------------------------------------------
     Deep links and observers
     ------------------------------------------------------------ */
  function closeWelcome() {
    const welcome = document.querySelector('.window[data-app="welcome"]');
    if (welcome) OS.closeWindow(welcome.dataset.windowId);
  }

  function openFromHash() {
    const id = projectFromHash();
    if (!id) return;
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

  window.addEventListener("hashchange", openFromHash);
  window.PortfolioEnhancements = { openShortcuts: openShortcuts, closeShortcuts: closeShortcuts, refresh: ensureAll };
})();

/* ============================================================
   Desktop OS — window manager, dock, menu bar, spotlight,
   control center, boot & lock screen, pengaturan.
   ============================================================ */
window.OS = (function () {
  const P = window.PORTFOLIO;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
  const appIcon = (name, cls) =>
    '<svg class="' + (cls || "") + '" viewBox="0 0 64 64" aria-hidden="true"><use href="#app-' + String(name).replace(/^app-/, "") + '"></use></svg>';

  const STORE_KEY = "antonoos.settings.v1";
  const DEFAULTS = { theme: "light", wallpaper: "wp-aurora", dockSize: 52, accent: "#0a84ff", magnify: true };
  const WALLPAPERS = [
    { id: "wp-aurora", name: "Aurora" },
    { id: "wp-sonoma", name: "Sonoma" },
    { id: "wp-ventura", name: "Ventura" },
    { id: "wp-graphite", name: "Grafit" },
    { id: "wp-dawn", name: "Fajar" }
  ];
  const DOCK_ITEMS = [
    { app: "finder", label: "Finder" },
    { app: "mail", label: "Mail" },
    { app: "notes", label: "Catatan" },
    { app: "photos", label: "Foto" },
    { app: "terminal", label: "Terminal" },
    { app: "resume", label: "CV" },
    { app: "settings", label: "Pengaturan Sistem" }
  ];
  const DESKTOP_ICONS = [
    { app: "finder", section: "projects", label: "Proyek", icon: "app-folder" },
    { app: "resume", label: "CV " + P.profile.name.split(" ")[0] + ".pdf", icon: "app-preview" },
    { app: "mail", label: "Kontak", icon: "app-mail" }
  ];

  const state = {
    windows: new Map(),
    z: 100,
    seq: 0,
    activeId: null,
    themePref: DEFAULTS.theme,
    wallpaper: DEFAULTS.wallpaper,
    dockSize: DEFAULTS.dockSize,
    accent: DEFAULTS.accent,
    magnify: DEFAULTS.magnify,
    openMenu: null,
    contextItems: [],
    spotResults: [],
    spotSel: 0,
    welcomed: false,
    bootTimer: null
  };

  /* ------------------------------------------------------------
     Settings
     ------------------------------------------------------------ */
  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      state.themePref = ["light", "dark", "system"].includes(saved.theme) ? saved.theme : DEFAULTS.theme;
      state.wallpaper = WALLPAPERS.some((w) => w.id === saved.wallpaper) ? saved.wallpaper : DEFAULTS.wallpaper;
      state.dockSize = Number(saved.dockSize) >= 40 && Number(saved.dockSize) <= 68 ? Number(saved.dockSize) : DEFAULTS.dockSize;
      state.accent = typeof saved.accent === "string" ? saved.accent : DEFAULTS.accent;
      state.magnify = saved.magnify !== false;
    } catch (err) {
      Object.assign(state, DEFAULTS);
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        theme: state.themePref,
        wallpaper: state.wallpaper,
        dockSize: state.dockSize,
        accent: state.accent,
        magnify: state.magnify
      }));
    } catch (err) { /* storage bisa diblokir */ }
  }

  function resolvedTheme() {
    if (state.themePref === "system") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return state.themePref;
  }

  function applyTheme() {
    document.documentElement.dataset.theme = resolvedTheme();
    const sw = $("#cc-theme-switch");
    if (sw) sw.classList.toggle("on", resolvedTheme() === "dark");
  }

  function applyWallpaper() {
    const wp = $("#wallpaper");
    if (wp) wp.className = "wallpaper " + state.wallpaper;
    $$(".lock-wallpaper").forEach((el) => { el.className = "lock-wallpaper wallpaper " + state.wallpaper; });
  }

  function applyDock() {
    document.documentElement.style.setProperty("--dock-size", state.dockSize + "px");
  }

  function applyAccent() {
    document.documentElement.style.setProperty("--accent", state.accent);
  }

  function applyAll() {
    applyTheme();
    applyWallpaper();
    applyDock();
    applyAccent();
  }

  function setTheme(pref) {
    if (!["light", "dark", "system"].includes(pref)) return;
    state.themePref = pref;
    applyTheme();
    saveSettings();
  }

  function setWallpaper(id) {
    if (!WALLPAPERS.some((w) => w.id === id)) return;
    state.wallpaper = id;
    applyWallpaper();
    saveSettings();
  }

  function setDockSize(size) {
    state.dockSize = clamp(Number(size) || DEFAULTS.dockSize, 40, 68);
    applyDock();
    saveSettings();
  }

  function setAccent(color) {
    state.accent = color;
    applyAccent();
    saveSettings();
  }

  function setMagnify(value) {
    state.magnify = !!value;
    if (!state.magnify) resetDockMagnify();
    saveSettings();
  }

  function resetSettings() {
    Object.assign(state, DEFAULTS);
    applyAll();
    saveSettings();
    toast("Pengaturan dikembalikan ke bawaan.", "settings");
  }

  /* ------------------------------------------------------------
     Dock
     ------------------------------------------------------------ */
  const dockKeyFor = (appId) => (appId === "project" ? "finder" : appId);

  function dockItemHTML(item) {
    const app = window.APPS[item.app];
    return '<button class="dock-item" data-app="' + item.app + '" aria-label="' + esc(item.label) + '">' +
      '<span class="dock-ico">' + appIcon(app.icon) + '</span>' +
      '<span class="dock-tip">' + esc(item.label) + '</span>' +
    '</button>';
  }

  function buildDock() {
    const dock = $("#dock");
    dock.innerHTML = DOCK_ITEMS.map(dockItemHTML).join("") +
      '<div class="dock-sep"></div>' +
      '<button class="dock-item" data-app="trash" aria-label="Sampah">' +
        '<span class="dock-ico">' + appIcon("trash") + '</span>' +
        '<span class="dock-tip">Sampah</span>' +
      '</button>';
  }

  function updateDock() {
    $$(".dock-item").forEach((item) => {
      const key = item.dataset.app;
      if (key === "trash") return;
      const wins = Array.from(state.windows.values()).filter((w) => dockKeyFor(w.appId) === key);
      item.classList.toggle("running", wins.length > 0);
      item.classList.toggle("active", wins.some((w) => w.id === state.activeId));
    });
  }

  function bounceDock(appId) {
    const item = $('.dock-item[data-app="' + dockKeyFor(appId) + '"]');
    if (!item) return;
    item.classList.remove("bounce");
    void item.offsetWidth;
    item.classList.add("bounce");
    setTimeout(() => item.classList.remove("bounce"), 780);
  }

  let dockCenters = null;

  function resetDockMagnify() {
    $$(".dock-item").forEach((item) => {
      item.style.setProperty("--s", "1");
      item.style.setProperty("--ty", "0px");
      item.style.setProperty("--inv", "1");
    });
  }

  function bindDock() {
    const dock = $("#dock");

    dock.addEventListener("pointerenter", () => {
      dockCenters = $$(".dock-item", dock).map((item) => {
        const r = item.getBoundingClientRect();
        return r.left + r.width / 2;
      });
    });

    dock.addEventListener("pointermove", (e) => {
      if (!state.magnify || !dockCenters) return;
      $$(".dock-item", dock).forEach((item, i) => {
        const d = Math.abs(e.clientX - dockCenters[i]);
        const f = Math.exp(-Math.pow(d / 74, 2));
        const scale = 1 + 0.58 * f;
        item.style.setProperty("--s", scale.toFixed(3));
        item.style.setProperty("--ty", (-12 * f).toFixed(1) + "px");
        item.style.setProperty("--inv", (1 / scale).toFixed(3));
      });
    });

    dock.addEventListener("pointerleave", () => { dockCenters = null; resetDockMagnify(); });

    dock.addEventListener("click", (e) => {
      const item = e.target.closest(".dock-item");
      if (!item) return;
      const key = item.dataset.app;
      if (key === "trash") {
        toast("Sampah kosong. Tidak ada yang perlu dihapus.", null);
        return;
      }
      const minimized = Array.from(state.windows.values()).filter((w) => dockKeyFor(w.appId) === key && w.minimized);
      if (minimized.length) {
        restoreWindow(minimized[minimized.length - 1].id);
        return;
      }
      const open = Array.from(state.windows.values()).find((w) => w.appId === key);
      if (open) focusWindow(open.id);
      else openApp(key, key === "finder" ? { section: "about" } : {});
    });
  }

  /* ------------------------------------------------------------
     Desktop icons & widgets
     ------------------------------------------------------------ */
  function buildDesktopIcons() {
    const wrap = $("#desktop-icons");
    wrap.innerHTML = DESKTOP_ICONS.map((d) =>
      '<button class="dt-icon" data-desk-app="' + d.app + '"' + (d.section ? ' data-section="' + d.section + '"' : "") + '>' +
        '<span class="dt-ico">' + appIcon(d.icon) + '</span>' +
        '<span class="dt-label">' + esc(d.label) + '</span>' +
      '</button>'
    ).join("");

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-desk-app]");
      if (!btn) return;
      openApp(btn.dataset.deskApp, btn.dataset.section ? { section: btn.dataset.section } : {});
    });
  }

  /* ------------------------------------------------------------
     Window manager
     ------------------------------------------------------------ */
  function computeBounds(app) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const w = Math.min(app.width || 760, vw - 48);
    const h = Math.min(app.height || 520, vh - 130);
    const n = state.windows.size % 5;
    const x = Math.round((vw - w) / 2 + (n - 2) * 26);
    const y = Math.round((vh - h) / 2 - 20 + (n - 1) * 20);
    return { x: Math.max(12, x), y: Math.max(38, y), w, h };
  }

  function openApp(appId, payload) {
    payload = payload || {};
    const app = window.APPS[appId];
    if (!app) return null;

    if (app.singleton) {
      const existing = Array.from(state.windows.values()).find((w) => w.appId === appId);
      if (existing) {
        if (existing.minimized) restoreWindow(existing.id);
        focusWindow(existing.id);
        if (payload.section && existing.api.setSection) existing.api.setSection(payload.section);
        if (payload.noteId && existing.api.openNote) existing.api.openNote(payload.noteId);
        return existing;
      }
    }
    return createWindow(appId, payload);
  }

  function createWindow(appId, payload) {
    const app = window.APPS[appId];
    const id = "win-" + (++state.seq);
    const b = computeBounds(app);
    const title = app.titleFor ? app.titleFor(payload) : (app.title || app.name);
    const el = document.createElement("section");
    el.className = "window opening";
    el.dataset.app = appId;
    el.dataset.windowId = id;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", title);
    el.style.left = b.x + "px";
    el.style.top = b.y + "px";
    el.style.width = b.w + "px";
    el.style.height = b.h + "px";
    el.style.zIndex = String(++state.z);
    el.innerHTML =
      '<div class="win-titlebar">' +
        '<div class="traffic">' +
          '<button class="tl tl-close" data-win="close" aria-label="Tutup"><span>✕</span></button>' +
          '<button class="tl tl-min" data-win="min" aria-label="Perkecil"><span>−</span></button>' +
          '<button class="tl tl-zoom" data-win="zoom" aria-label="Perbesar"><span>+</span></button>' +
        '</div>' +
        '<div class="win-title">' + esc(title) + '</div>' +
      '</div>' +
      '<div class="win-body"></div>' +
      (app.resizable === false ? "" : '<div class="win-resize" aria-hidden="true"></div>');

    const body = $(".win-body", el);
    body.innerHTML = app.render(payload);
    $("#window-layer").appendChild(el);

    const win = {
      id, appId, app, el, body, title,
      minimized: false, maximized: false, api: {}, payload
    };
    state.windows.set(id, win);

    $('[data-win="close"]', el).addEventListener("click", (e) => { e.stopPropagation(); closeWindow(id); });
    $('[data-win="min"]', el).addEventListener("click", (e) => { e.stopPropagation(); minimizeWindow(id); });
    $('[data-win="zoom"]', el).addEventListener("click", (e) => { e.stopPropagation(); toggleZoom(id); });

    makeDraggable(win);
    if (app.resizable !== false) makeResizable(win);

    el.addEventListener("pointerdown", () => focusWindow(id), true);
    focusWindow(id);

    if (app.init) {
      try { app.init(body, payload, win); }
      catch (err) { console.error("Gagal init aplikasi", appId, err); }
    }

    updateDock();
    bounceDock(appId);
    setTimeout(() => el.classList.remove("opening"), 300);
    return win;
  }

  function focusWindow(id) {
    const win = state.windows.get(id);
    if (!win) return;
    if (win.minimized) restoreWindow(id);
    state.activeId = id;
    win.el.style.zIndex = String(++state.z);
    state.windows.forEach((w) => w.el.classList.toggle("inactive", w.id !== id));
    updateMenubarApp(win.app.name);
    updateDock();
  }

  function closeWindow(id) {
    const win = state.windows.get(id);
    if (!win) return;
    win.el.classList.add("closing");
    win.el.classList.remove("inactive");
    const finish = () => {
      win.el.remove();
      state.windows.delete(id);
      if (state.activeId === id) {
        state.activeId = null;
        const next = topVisibleWindow();
        if (next) focusWindow(next.id);
        else { updateMenubarApp(null); updateDock(); }
      }
      updateDock();
    };
    setTimeout(finish, 170);
  }

  function closeAllWindows() {
    Array.from(state.windows.keys()).forEach((id) => closeWindow(id));
  }

  function topVisibleWindow() {
    return Array.from(state.windows.values())
      .filter((w) => !w.minimized)
      .sort((a, b) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex))[0] || null;
  }

  function minimizeWindow(id) {
    const win = state.windows.get(id);
    if (!win || win.minimized) return;
    const wr = win.el.getBoundingClientRect();
    const dockItem = $('.dock-item[data-app="' + dockKeyFor(win.appId) + '"]');
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight - 40;
    if (dockItem) {
      const dr = dockItem.getBoundingClientRect();
      cx = dr.left + dr.width / 2;
      cy = dr.top + dr.height / 2;
    }
    win.el.style.setProperty("--mx", (cx - (wr.left + wr.width / 2)) + "px");
    win.el.style.setProperty("--my", (cy - (wr.top + wr.height / 2)) + "px");
    win.minimized = true;
    win.el.classList.add("minimized");
    if (state.activeId === id) {
      state.activeId = null;
      const next = topVisibleWindow();
      if (next) focusWindow(next.id);
      else updateMenubarApp(null);
    }
    updateDock();
  }

  function restoreWindow(id) {
    const win = state.windows.get(id);
    if (!win || !win.minimized) return;
    win.minimized = false;
    win.el.classList.remove("minimized");
    focusWindow(id);
  }

  function toggleZoom(id) {
    const win = state.windows.get(id);
    if (!win) return;
    win.maximized = !win.maximized;
    win.el.classList.toggle("maximized", win.maximized);
  }

  function setWindowTitle(id, title) {
    const win = state.windows.get(id);
    if (!win) return;
    win.title = title;
    const el = $(".win-title", win.el);
    if (el) el.textContent = title;
    win.el.setAttribute("aria-label", title);
  }

  function makeDraggable(win) {
    const bar = $(".win-titlebar", win.el);
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest(".tl")) return;
      focusWindow(win.id);
      if (win.maximized) return;
      e.preventDefault();
      const sx = e.clientX;
      const sy = e.clientY;
      const ox = win.el.offsetLeft;
      const oy = win.el.offsetTop;
      const w = win.el.offsetWidth;
      const move = (ev) => {
        const nx = clamp(ox + ev.clientX - sx, -(w - 150), window.innerWidth - 150);
        const ny = clamp(oy + ev.clientY - sy, 30, window.innerHeight - 70);
        win.el.style.left = nx + "px";
        win.el.style.top = ny + "px";
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        document.body.style.cursor = "";
      };
      document.body.style.cursor = "grabbing";
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });

    bar.addEventListener("dblclick", (e) => {
      if (e.target.closest(".tl")) return;
      toggleZoom(win.id);
    });
  }

  function makeResizable(win) {
    const handle = $(".win-resize", win.el);
    handle.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      focusWindow(win.id);
      if (win.maximized) return;
      const sx = e.clientX;
      const sy = e.clientY;
      const ow = win.el.offsetWidth;
      const oh = win.el.offsetHeight;
      const left = win.el.offsetLeft;
      const top = win.el.offsetTop;
      const move = (ev) => {
        const w = clamp(ow + ev.clientX - sx, 340, window.innerWidth - left - 6);
        const h = clamp(oh + ev.clientY - sy, 220, window.innerHeight - top - 6);
        win.el.style.width = w + "px";
        win.el.style.height = h + "px";
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    });
  }

  function updateMenubarApp(name) {
    const el = $("#mb-appname");
    if (el) el.textContent = name || "Finder";
  }

  /* ------------------------------------------------------------
     Menu bar
     ------------------------------------------------------------ */
  function menuConfig() {
    const active = state.windows.get(state.activeId);
    const dark = resolvedTheme() === "dark";
    return {
      apple: [
        { label: "Tentang Mac Ini", action: "about-mac" },
        { sep: true },
        { label: "Pengaturan Sistem…", action: "settings" },
        { label: "Spotlight…", key: "⌘Space", action: "spotlight" },
        { label: "Mode Rekruter", action: "recruiter" },
        { sep: true },
        { label: "Kunci Layar", key: "⌃⌘Q", action: "lock" },
        { label: "Mulai Ulang…", action: "restart" },
        { label: "Matikan…", action: "shutdown" }
      ],
      app: [
        { label: "Tentang " + (active ? active.app.name : "Finder"), action: "open-about" },
        { sep: true },
        { label: "Tutup Jendela", key: "⌘W", action: "close", disabled: !active },
        { label: "Perkecil", key: "⌘M", action: "minimize", disabled: !active }
      ],
      file: [
        { label: "Jendela Baru", key: "⌘N", action: "new-window" },
        { label: "Buka CV", action: "open-cv" },
        { sep: true },
        { label: "Tutup", key: "⌘W", action: "close", disabled: !active }
      ],
      edit: [
        { label: "Salin Email", action: "copy-email" },
        { label: "Salin Website", action: "copy-website" },
        { sep: true },
        { label: "Pilih Semua", key: "⌘A", disabled: true }
      ],
      view: [
        { label: "Mode Gelap", action: "toggle-theme", check: dark },
        { label: "Perbesar Ikon Dock", action: "toggle-magnify", check: state.magnify },
        { sep: true },
        { label: "Wallpaper Berikutnya", action: "next-wallpaper" }
      ],
      go: [
        { label: "Tentang Saya", action: "open-about" },
        { label: "Proyek", action: "open-projects" },
        { label: "Keahlian", action: "open-skills" },
        { label: "Fokus", action: "open-experience" },
        { label: "Kontak", action: "open-contact" },
        { sep: true },
        { label: "CV", action: "open-cv" }
      ],
      window: [
        { label: "Perkecil", key: "⌘M", action: "minimize", disabled: !active },
        { label: "Zoom", action: "zoom", disabled: !active },
        { sep: true },
        { label: "Tutup Semua Jendela", action: "close-all" }
      ],
      help: [
        { label: "Mode Rekruter", action: "recruiter" },
        { label: "Pintasan Keyboard", key: "?", action: "shortcuts" },
        { sep: true },
        { label: "Tentang Antono", action: "open-about" },
        { label: "Hubungi Saya", action: "open-contact" },
        { label: "Buka Terminal", action: "open-terminal" }
      ]
    };
  }

  function openMenu(key, anchor) {
    if (state.openMenu && state.openMenu.anchor === anchor) { closeMenus(); return; }
    closeMenus();
    const items = menuConfig()[key] || [];
    const dd = document.createElement("div");
    dd.className = "dropdown";
    dd.innerHTML = items.map((it) => {
      if (it.sep) return '<div class="dd-sep"></div>';
      return '<button class="dd-item" data-action="' + it.action + '"' + (it.disabled ? " disabled" : "") + ">" +
        "<span>" + (it.check !== undefined ? '<span class="dd-check">' + (it.check ? "✓" : "") + "</span>" : "") + esc(it.label) + "</span>" +
        (it.key ? '<span class="dd-key">' + it.key + "</span>" : "") +
      "</button>";
    }).join("");
    document.body.appendChild(dd);

    const r = anchor.getBoundingClientRect();
    dd.style.left = Math.max(6, Math.min(r.left, window.innerWidth - dd.offsetWidth - 8)) + "px";
    dd.style.top = (r.bottom + 4) + "px";
    anchor.classList.add("open");
    state.openMenu = { el: dd, anchor };

    dd.addEventListener("click", (e) => {
      const item = e.target.closest(".dd-item");
      if (!item || item.disabled) return;
      const action = item.dataset.action;
      closeMenus();
      handleAction(action);
    });
  }

  function closeMenus() {
    if (!state.openMenu) return;
    state.openMenu.el.remove();
    state.openMenu.anchor.classList.remove("open");
    state.openMenu = null;
  }

  function bindMenubar() {
    $("#mb-apple").addEventListener("click", (e) => { e.stopPropagation(); openMenu("apple", e.currentTarget); });
    $("#mb-appname").addEventListener("click", (e) => { e.stopPropagation(); openMenu("app", e.currentTarget); });
    $$("#menubar [data-menu]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openMenu(btn.dataset.menu, btn); });
    });
    $("#mb-spotlight").addEventListener("click", (e) => { e.stopPropagation(); openSpotlight(); });
    $("#mb-battery").addEventListener("click", () => toast("Baterai 87% — cukup untuk beberapa jam lagi."));
    $("#mb-wifi").addEventListener("click", () => toast("Terhubung ke jaringan Portofolio 5G."));
    $("#mb-control").addEventListener("click", (e) => { e.stopPropagation(); toggleControl(); });
  }

  function handleAction(action) {
    const active = state.windows.get(state.activeId);
    switch (action) {
      case "about-mac": openApp("aboutmac"); break;
      case "settings": openApp("settings"); break;
      case "spotlight": openSpotlight(); break;
      case "lock": lockScreen(); break;
      case "restart": restart(); break;
      case "shutdown": shutdown(); break;
      case "close": if (active) closeWindow(active.id); break;
      case "minimize": if (active) minimizeWindow(active.id); break;
      case "zoom": if (active) toggleZoom(active.id); break;
      case "new-window": openApp(active ? active.appId : "finder"); break;
      case "close-all": closeAllWindows(); break;
      case "open-about": openApp("finder", { section: "about" }); break;
      case "open-projects": openApp("finder", { section: "projects" }); break;
      case "open-skills": openApp("finder", { section: "skills" }); break;
      case "open-experience": openApp("finder", { section: "experience" }); break;
      case "open-contact": openApp("finder", { section: "contact" }); break;
      case "open-cv": openApp("resume"); break;
      case "open-terminal": openApp("terminal"); break;
      case "shortcuts": if (window.PortfolioCore) window.PortfolioCore.openShortcuts(); break;
      case "recruiter": if (window.PortfolioCore) window.PortfolioCore.openRecruiter(); break;
      case "copy-email": copy(P.profile.email, "Email"); break;
      case "copy-website": copy(P.profile.website, "Website"); break;
      case "toggle-theme": setTheme(resolvedTheme() === "dark" ? "light" : "dark"); break;
      case "toggle-magnify": setMagnify(!state.magnify); break;
      case "next-wallpaper": {
        const i = WALLPAPERS.findIndex((w) => w.id === state.wallpaper);
        setWallpaper(WALLPAPERS[(i + 1) % WALLPAPERS.length].id);
        break;
      }
      default: break;
    }
  }

  /* ------------------------------------------------------------
     Clock
     ------------------------------------------------------------ */
  const pad = (n) => String(n).padStart(2, "0");
  function setText(sel, text) {
    const el = $(sel);
    if (el) el.textContent = text;
  }
  function startClock() {
    const tick = () => {
      const now = new Date();
      const time = pad(now.getHours()) + "." + pad(now.getMinutes());
      const shortDate = now.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" });
      const longDate = now.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
      setText("#clock-time", time);
      setText("#clock-date", shortDate);
      setText("#w-time", time);
      setText("#w-date", longDate);
      setText("#lock-time", time);
      setText("#lock-date", longDate);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------
     Spotlight
     ------------------------------------------------------------ */
  function spotlightItems() {
    const items = [];
    Object.keys(window.APPS).forEach((id) => {
      if (id === "project" || id === "aboutmac") return;
      const app = window.APPS[id];
      items.push({
        kind: "Aplikasi", title: app.name, sub: app.subtitle || "Aplikasi", icon: app.icon,
        run: () => openApp(id)
      });
    });
    items.push({ kind: "Aplikasi", title: "Tentang Mac Ini", sub: "Info sistem", icon: "app-about", run: () => openApp("aboutmac") });

    window.UI.SECTIONS.forEach((s) => items.push({
      kind: "Bagian", title: s.label, sub: "Finder", lineIcon: s.icon,
      run: () => openApp("finder", { section: s.id })
    }));
    P.projects.forEach((p) => {
      const caseText = p.caseStudy ? Object.keys(p.caseStudy).map((k) => p.caseStudy[k]).join(" ") : "";
      items.push({
        kind: "Proyek", title: p.name, sub: p.tagline, icon: "app-project",
        searchText: [p.name, p.tagline, p.year, p.stack.join(" "), caseText].join(" "),
        run: () => openApp("project", { id: p.id })
      });
    });
    P.notes.forEach((n) => items.push({
      kind: "Catatan", title: n.title, sub: "Catatan", icon: "app-notes",
      run: () => openApp("notes", { noteId: n.id })
    }));
    P.profile.socials.forEach((s) => items.push({
      kind: "Tautan", title: s.name, sub: s.handle, lineIcon: "arrow-up-right",
      run: () => window.open(s.url, "_blank", "noopener")
    }));
    items.push({
      kind: "Kontak", title: P.profile.email, sub: "Kirim email", lineIcon: "mail",
      run: () => { window.location.href = "mailto:" + P.profile.email; }
    });
    if (window.PortfolioCore && window.PortfolioCore.searchItems) {
      items.push.apply(items, window.PortfolioCore.searchItems());
    }
    return items;
  }

  function renderSpotlight(query) {
    const raw = query.trim().toLowerCase();
    const commandMode = raw.charAt(0) === ">";
    const q = commandMode ? raw.slice(1).trim() : raw;
    const all = spotlightItems();
    let list = q ? all.filter((i) => ((i.searchText || "") + " " + i.title + " " + i.sub + " " + i.kind).toLowerCase().includes(q)) : all;
    if (commandMode) list = list.filter((i) => i.kind === "Aksi");
    state.spotResults = list.slice(0, 14);
    state.spotSel = 0;
    const wrap = $("#spotlight-results");
    if (!state.spotResults.length) {
      wrap.innerHTML = '<div class="spot-empty">Tidak ada hasil untuk "' + esc(query) + '"</div>';
      return;
    }
    wrap.innerHTML = state.spotResults.map((r, i) =>
      '<button class="spot-row' + (i === 0 ? " sel" : "") + '" data-spot="' + i + '">' +
        (r.icon
          ? '<span class="spot-ico">' + appIcon(r.icon) + "</span>"
          : '<span class="spot-ico line">' + window.UI.icon(r.lineIcon) + "</span>") +
        '<span class="spot-txt"><strong>' + esc(r.title) + "</strong><small>" + esc(r.sub) + "</small></span>" +
        '<span class="spot-kind">' + esc(r.kind) + "</span>" +
      "</button>"
    ).join("");
    wrap.scrollTop = 0;
  }

  function selectSpot(index) {
    const rows = $$("#spotlight-results .spot-row");
    if (!rows.length) return;
    state.spotSel = (index + rows.length) % rows.length;
    rows.forEach((row, i) => row.classList.toggle("sel", i === state.spotSel));
    rows[state.spotSel].scrollIntoView({ block: "nearest" });
  }

  function runSpot(index) {
    const item = state.spotResults[index];
    if (!item) return;
    closeSpotlight();
    item.run();
  }

  function openSpotlight(query) {
    closeMenus();
    closeControl();
    const el = $("#spotlight");
    el.hidden = false;
    const field = $("#spotlight-field");
    field.value = typeof query === "string" ? query : "";
    renderSpotlight(field.value);
    setTimeout(() => field.focus(), 30);
  }

  function closeSpotlight() {
    const el = $("#spotlight");
    if (el && !el.hidden) el.hidden = true;
  }

  function toggleSpotlight() {
    const el = $("#spotlight");
    if (el.hidden) openSpotlight();
    else closeSpotlight();
  }

  function bindSpotlight() {
    const el = $("#spotlight");
    const field = $("#spotlight-field");
    const results = $("#spotlight-results");
    el.addEventListener("click", (e) => { if (e.target.closest("[data-close-spotlight]")) closeSpotlight(); });
    field.addEventListener("input", () => renderSpotlight(field.value));
    field.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); selectSpot(state.spotSel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); selectSpot(state.spotSel - 1); }
      else if (e.key === "Enter") { e.preventDefault(); runSpot(state.spotSel); }
      else if (e.key === "Escape") { e.preventDefault(); closeSpotlight(); }
    });
    results.addEventListener("mouseover", (e) => {
      const row = e.target.closest("[data-spot]");
      if (row) selectSpot(Number(row.dataset.spot));
    });
    results.addEventListener("click", (e) => {
      const row = e.target.closest("[data-spot]");
      if (row) runSpot(Number(row.dataset.spot));
    });
  }

  /* ------------------------------------------------------------
     Control center
     ------------------------------------------------------------ */
  function toggleControl(force) {
    const el = $("#control-center");
    const show = force === undefined ? el.hidden : force;
    el.hidden = !show;
    $("#mb-control").classList.toggle("open", show);
    if (show) closeMenus();
  }

  function closeControl() {
    const el = $("#control-center");
    if (el && !el.hidden) {
      el.hidden = true;
      $("#mb-control").classList.remove("open");
    }
  }

  function bindControlCenter() {
    const cc = $("#control-center");
    ["wifi", "bt", "airdrop"].forEach((key) => {
      const btn = $('[data-toggle="' + key + '"]', cc);
      if (btn) btn.classList.add("on");
    });
    cc.addEventListener("click", (e) => {
      const toggle = e.target.closest("[data-toggle]");
      if (toggle) {
        toggle.classList.toggle("on");
        return;
      }
      if (e.target.closest("#cc-theme")) {
        setTheme(resolvedTheme() === "dark" ? "light" : "dark");
        return;
      }
      if (e.target.closest("#cc-settings")) {
        closeControl();
        openApp("settings");
      }
    });
    $$(".cc-slider input", cc).forEach((input) => {
      input.addEventListener("input", () => {
        const label = input.parentElement.querySelector("span");
        if (label) label.textContent = input.value + "%";
      });
    });
  }

  /* ------------------------------------------------------------
     Context menu
     ------------------------------------------------------------ */
  function showContextMenu(x, y, items) {
    closeContext();
    const el = $("#context-menu");
    state.contextItems = items;
    el.innerHTML = items.map((it, i) => it.sep
      ? '<div class="dd-sep"></div>'
      : '<button class="dd-item" data-ctx="' + i + '">' + esc(it.label) + "</button>"
    ).join("");
    el.hidden = false;
    el.style.left = "0px";
    el.style.top = "0px";
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    el.style.left = Math.min(x, window.innerWidth - w - 8) + "px";
    el.style.top = Math.min(y, window.innerHeight - h - 8) + "px";
  }

  function closeContext() {
    const el = $("#context-menu");
    if (el && !el.hidden) el.hidden = true;
  }

  function bindContextMenu() {
    const el = $("#context-menu");
    el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ctx]");
      if (!btn) return;
      const item = state.contextItems[Number(btn.dataset.ctx)];
      closeContext();
      if (item && item.action) item.action();
    });
    document.addEventListener("contextmenu", (e) => {
      if (e.target.closest(".window") || e.target.closest("#menubar") || e.target.closest("#dock") ||
          e.target.closest("#lock") || e.target.closest("#spotlight") || e.target.closest("#control-center") ||
          e.target.closest("#boot") || e.target.closest(".power-screen")) return;
      e.preventDefault();
      showContextMenu(e.clientX, e.clientY, [
        { label: "Ubah Wallpaper…", action: () => openApp("settings") },
        { label: "Buka Terminal", action: () => openApp("terminal") },
        { label: "Tentang Portofolio", action: () => openApp("welcome") },
        { sep: true },
        { label: "Tutup Semua Jendela", action: closeAllWindows }
      ]);
    });
  }

  /* ------------------------------------------------------------
     Boot, lock, restart, shutdown
     ------------------------------------------------------------ */
  function showDesktop() {
    $("#desktop").hidden = false;
  }

  function hydrateProfile() {
    const p = P.profile;
    const nameEl = $("#lock-name");
    const avatarEl = $("#lock-avatar");
    if (nameEl) nameEl.textContent = p.name;
    if (avatarEl) {
      if (p.avatar) {
        avatarEl.textContent = "";
        avatarEl.style.backgroundImage = "url('" + p.avatar + "')";
        avatarEl.classList.add("has-photo");
        avatarEl.setAttribute("role", "img");
        avatarEl.setAttribute("aria-label", "Foto profil " + p.name);
      } else {
        avatarEl.textContent = p.initials;
        avatarEl.style.backgroundImage = "";
        avatarEl.classList.remove("has-photo");
      }
    }
    const wLoc = $(".w-clock-place");
    if (wLoc && wLoc.lastChild) wLoc.lastChild.textContent = " " + p.location.split(",")[0];
    const wRow = $(".w-status-row");
    if (wRow && wRow.lastChild) wRow.lastChild.textContent = " " + (p.available ? "Tersedia untuk proyek" : "Sedang sibuk");
    const wText = $(".w-status-text");
    if (wText) wText.textContent = p.status;
    document.title = p.name + " — " + p.role;
  }

  function showLock() {
    const lock = $("#lock");
    lock.hidden = false;
    lock.classList.remove("unlocking");
    const pass = $("#lock-pass");
    if (pass) { pass.value = ""; setTimeout(() => pass.focus(), 220); }
  }

  function startBoot() {
    const boot = $("#boot");
    boot.hidden = false;
    boot.classList.remove("hide");
    const bar = $(".boot-bar span", boot);
    if (bar) {
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    }
    clearTimeout(state.bootTimer);
    state.bootTimer = setTimeout(finishBoot, 1850);
  }

  function finishBoot() {
    clearTimeout(state.bootTimer);
    const boot = $("#boot");
    if (!boot || boot.hidden) return;
    boot.classList.add("hide");
    setTimeout(() => { boot.hidden = true; showLock(); }, 460);
  }

  function unlock() {
    const lock = $("#lock");
    if (!lock || lock.hidden) return;
    lock.classList.add("unlocking");
    setTimeout(() => {
      lock.hidden = true;
      lock.classList.remove("unlocking");
      if (!state.welcomed) {
        state.welcomed = true;
        setTimeout(() => openApp("welcome"), 420);
      }
    }, 520);
  }

  function lockScreen() {
    closeMenus();
    closeControl();
    closeSpotlight();
    showLock();
  }

  function restart() {
    closeAllWindows();
    const lock = $("#lock");
    if (lock) { lock.hidden = true; lock.classList.remove("unlocking"); }
    startBoot();
  }

  function shutdown() {
    closeAllWindows();
    closeMenus();
    closeControl();
    closeSpotlight();
    const screen = document.createElement("div");
    screen.className = "power-screen";
    screen.innerHTML =
      '<button data-power-on><span class="power-ring">' +
        '<svg class="ic" viewBox="0 0 24 24"><use href="#i-power"></use></svg>' +
      "</span><span>Nyalakan</span></button>";
    document.body.appendChild(screen);
    screen.addEventListener("click", (e) => {
      if (!e.target.closest("[data-power-on]")) return;
      screen.remove();
      showDesktop();
      startBoot();
    });
  }

  /* ------------------------------------------------------------
     Toast & clipboard
     ------------------------------------------------------------ */
  function toast(message, iconName) {
    const wrap = $("#toasts");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    const glyph = iconName
      ? '<span class="toast-ico">' + appIcon(iconName) + "</span>"
      : window.UI.icon("check");
    el.innerHTML = glyph + "<span>" + esc(message) + "</span>";
    wrap.appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      setTimeout(() => el.remove(), 220);
    }, 2900);
  }

  async function copy(text, label) {
    const name = label || "Teks";
    try {
      await navigator.clipboard.writeText(text);
      toast(name + " disalin ke clipboard.");
    } catch (err) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        toast(name + " disalin ke clipboard.");
      } catch (err2) {
        toast("Tidak bisa menyalin. Salin manual: " + text);
      }
    }
  }

  /* ------------------------------------------------------------
     Global bindings
     ------------------------------------------------------------ */
  function bindGlobal() {
    document.addEventListener("pointerdown", (e) => {
      if (state.openMenu && !e.target.closest(".dropdown") && !e.target.closest("#menubar")) closeMenus();
      if (!$("#control-center").hidden && !e.target.closest("#control-center") && !e.target.closest("#mb-control")) closeControl();
      if (!$("#context-menu").hidden && !e.target.closest("#context-menu")) closeContext();
    });

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-app]");
      if (openBtn) {
        openApp(openBtn.dataset.openApp, {
          section: openBtn.dataset.section || undefined,
          noteId: openBtn.dataset.noteId || undefined
        });
        return;
      }
      const goto = e.target.closest("[data-goto]");
      if (goto) { openApp("finder", { section: goto.dataset.goto }); return; }

      const proj = e.target.closest("[data-project]");
      if (proj) {
        const lb = e.target.closest(".lightbox");
        if (lb) lb.remove();
        openApp("project", { id: proj.dataset.project });
        return;
      }
      const copyEl = e.target.closest("[data-copy]");
      if (copyEl) { copy(copyEl.dataset.copy, copyEl.dataset.copyLabel); return; }

      const urlEl = e.target.closest("[data-url]");
      if (urlEl) {
        window.open(urlEl.dataset.url, "_blank", "noopener");
        toast("Membuka " + (urlEl.dataset.urlName || "tautan") + "…");
        return;
      }

      const dt = e.target.closest(".dt-icon");
      $$(".dt-icon").forEach((el) => el.classList.toggle("selected", el === dt));
      if (!dt) $$(".dt-icon").forEach((el) => el.classList.remove("selected"));
    });

    document.addEventListener("keydown", (e) => {
      const lockEl = $("#lock");
      const bootEl = $("#boot");
      if ((lockEl && !lockEl.hidden) || (bootEl && !bootEl.hidden) || $(".power-screen")) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && (e.code === "Space" || e.key.toLowerCase() === "k")) {
        e.preventDefault();
        toggleSpotlight();
        return;
      }
      if (mod && e.key.toLowerCase() === "w") {
        const win = state.windows.get(state.activeId);
        if (win) { e.preventDefault(); closeWindow(win.id); }
        return;
      }
      if (mod && e.key.toLowerCase() === "m") {
        const win = state.windows.get(state.activeId);
        if (win) { e.preventDefault(); minimizeWindow(win.id); }
        return;
      }
      if (e.key === "Escape") {
        closeSpotlight();
        closeMenus();
        closeControl();
        closeContext();
        $$(".lightbox").forEach((lb) => lb.remove());
      }
    });

    const lockForm = $("#lock-form");
    if (lockForm) lockForm.addEventListener("submit", (e) => { e.preventDefault(); unlock(); });
    $("#boot").addEventListener("click", finishBoot);

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => { if (state.themePref === "system") applyTheme(); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }

  /* ------------------------------------------------------------
     Init
     ------------------------------------------------------------ */
  function init() {
    loadSettings();
    hydrateProfile();
    applyAll();
    buildDock();
    buildDesktopIcons();
    bindDock();
    bindMenubar();
    bindSpotlight();
    bindControlCenter();
    bindContextMenu();
    bindGlobal();
    startClock();
    showDesktop();
    startBoot();
  }

  return {
    init,
    openApp,
    closeWindow,
    minimizeWindow,
    restoreWindow,
    toggleZoom,
    setWindowTitle,
    toast,
    copy,
    lockScreen,
    restart,
    shutdown,
    setTheme,
    getThemePref: () => state.themePref,
    resolvedTheme,
    setWallpaper,
    getWallpaper: () => state.wallpaper,
    getWallpaperName: () => (WALLPAPERS.find((w) => w.id === state.wallpaper) || WALLPAPERS[0]).name,
    setDockSize,
    getDockSize: () => state.dockSize,
    setAccent,
    getAccent: () => state.accent,
    setMagnify,
    getMagnify: () => state.magnify,
    resetSettings,
    openSpotlight,
    closeSpotlight,
    WALLPAPERS
  };
})();

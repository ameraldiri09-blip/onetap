/**
 * OneTap v4.0 — Ultra-Fast 60fps Application Controller
 * Key performance & UX engineering:
 *  1. Zero DOM rebuilds on Select Visible / Clear All / Presets / Card Click (O(N) class toggle only!)
 *  2. Bulletproof iOS/Android background scroll lock when Sidebar Drawer or Modals are open
 *  3. Auto-Show / Auto-Hide Bottom Action Dock (appears on selection, hides on clear)
 *  4. Full Windows (Winget) & macOS (Homebrew) support with separate saved selections
 *  5. 5 Languages (AR, EN, FR, TR, ES) + Default Light Mode + Dark Mode + Optional RGB
 */
(function () {
  const CATALOGS = window.ONETAP_CATALOGS || { windows: [], macos: [] };
  const PRESETS_BY_OS = window.ONETAP_PRESETS || { windows: [], macos: [] };
  const I18N = window.ONETAP_I18N || {};
  const GEN = window.OneTapScriptGenerator;

  const CATEGORIES = [
    "all",
    "browsers",
    "gaming",
    "dev",
    "media",
    "creative",
    "communication",
    "utilities",
    "productivity",
    "security",
    "runtimes"
  ];

  // Auto-detect OS on first visit only if not saved before
  function detectInitialOs() {
    const saved = localStorage.getItem("onetap_v4_os");
    if (saved === "windows" || saved === "macos") return saved;
    const ua = (navigator.platform || navigator.userAgent || "").toLowerCase();
    return ua.includes("mac") && !ua.includes("iphone") && !ua.includes("ipad") ? "macos" : "windows";
  }

  function loadSavedSet(key, catalog) {
    try {
      const arr = JSON.parse(localStorage.getItem(key) || "[]");
      const valid = new Set(catalog.map((a) => a.id));
      return new Set(arr.filter((id) => valid.has(id)));
    } catch {
      return new Set();
    }
  }

  const state = {
    os: detectInitialOs(), // "windows" | "macos"
    guideOs: "windows",
    lang: localStorage.getItem("onetap_v4_lang") || localStorage.getItem("onetap_v3_lang") || "ar",
    theme: localStorage.getItem("onetap_v4_theme") || "light", // Light mode default!
    rgb: localStorage.getItem("onetap_v4_rgb") === "true",
    category: "all",
    search: "",
    popularOnly: false,
    selectedByOs: {
      windows: loadSavedSet("onetap_v4_sel_win", CATALOGS.windows),
      macos: loadSavedSet("onetap_v4_sel_mac", CATALOGS.macos)
    },
    modalAction: "install",
    silentMode: true,
    autoBrew: false
  };

  if (!I18N[state.lang]) state.lang = "ar";
  if (state.theme !== "light" && state.theme !== "dark") state.theme = "light";
  state.guideOs = state.os;

  // Map of currently rendered card elements for O(1) instant selection updates (NO lag!)
  let renderedCardMap = new Map();
  let scrollLocked = false;
  let savedScrollY = 0;
  let searchTimer = null;

  // DOM References
  const dom = {
    html: document.documentElement,
    body: document.body,

    // OS Switchers (Hero + Mobile Drawer + Guide Modal)
    osBtnWindows: document.getElementById("osBtnWindows"),
    osBtnMacos: document.getElementById("osBtnMacos"),
    drawerOsWin: document.getElementById("drawerOsWin"),
    drawerOsMac: document.getElementById("drawerOsMac"),
    guideOsWin: document.getElementById("guideOsWin"),
    guideOsMac: document.getElementById("guideOsMac"),

    // Hero dynamic copy
    heroBadgeText: document.getElementById("heroBadgeText"),
    heroTitle: document.getElementById("heroTitle"),
    heroSubtitle: document.getElementById("heroSubtitle"),
    statTotalApps: document.getElementById("statTotalApps"),
    statSelectedApps: document.getElementById("statSelectedApps"),

    // Desktop Header Controls
    langSelect: document.getElementById("langSelect"),
    themeBtn: document.getElementById("themeBtn"),
    rgbBtn: document.getElementById("rgbBtn"),
    desktopGuideBtn: document.getElementById("desktopGuideBtn"),

    // Mobile Sidebar Drawer
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    mobileDrawer: document.getElementById("mobileDrawer"),
    drawerCloseBtn: document.getElementById("drawerCloseBtn"),
    drawerGuideBtn: document.getElementById("drawerGuideBtn"),
    drawerLangGrid: document.getElementById("drawerLangGrid"),
    drawerThemeToggle: document.getElementById("drawerThemeToggle"),
    drawerThemeState: document.getElementById("drawerThemeState"),
    drawerThemeSwitch: document.getElementById("drawerThemeSwitch"),
    drawerRgbToggle: document.getElementById("drawerRgbToggle"),
    drawerRgbState: document.getElementById("drawerRgbState"),
    drawerRgbSwitch: document.getElementById("drawerRgbSwitch"),

    // Toolbar & Grid
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    btnPopularOnly: document.getElementById("btnPopularOnly"),
    btnSelectVisible: document.getElementById("btnSelectVisible"),
    btnClearSelection: document.getElementById("btnClearSelection"),
    presetsContainer: document.getElementById("presetsContainer"),
    categoriesContainer: document.getElementById("categoriesContainer"),
    appsGrid: document.getElementById("appsGrid"),
    emptyState: document.getElementById("emptyState"),
    btnResetFilters: document.getElementById("btnResetFilters"),

    // Auto-Show / Auto-Hide Bottom Action Dock
    actionDockWrapper: document.getElementById("actionDockWrapper"),
    dockCountBadge: document.getElementById("dockCountBadge"),
    dockTitle: document.getElementById("dockTitle"),
    dockSub: document.getElementById("dockSub"),
    btnInstall: document.getElementById("btnInstall"),
    btnUpdate: document.getElementById("btnUpdate"),
    btnUninstall: document.getElementById("btnUninstall"),
    btnInstallLabel: document.getElementById("btnInstallLabel"),
    btnUpdateLabel: document.getElementById("btnUpdateLabel"),
    btnUninstallLabel: document.getElementById("btnUninstallLabel"),

    // Command Modal
    modalOverlay: document.getElementById("scriptModal"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalActionIcon: document.getElementById("modalActionIcon"),
    modalTitle: document.getElementById("modalTitle"),
    modalNote: document.getElementById("modalNote"),
    oneLineBadgeText: document.getElementById("oneLineBadgeText"),
    optToggleWrap: document.getElementById("optToggleWrap"),
    silentCheckbox: document.getElementById("silentCheckbox"),
    optCheckboxLabel: document.getElementById("optCheckboxLabel"),
    codeFilename: document.getElementById("codeFilename"),
    codeOutput: document.getElementById("codeOutput"),
    selectedChipsList: document.getElementById("selectedChipsList"),
    modalStep1: document.getElementById("modalStep1"),
    modalStep2: document.getElementById("modalStep2"),
    modalStep3: document.getElementById("modalStep3"),
    btnCopyScript: document.getElementById("btnCopyScript"),
    btnCopyLabel: document.getElementById("btnCopyLabel"),
    btnModalOpenGuide: document.getElementById("btnModalOpenGuide"),

    // Illustrated Guide Modal
    guideModal: document.getElementById("guideModal"),
    guideCloseBtn: document.getElementById("guideCloseBtn"),
    guideGotItBtn: document.getElementById("guideGotItBtn"),
    guideStep3Img: document.getElementById("guideStep3Img"),
    guideStep4Img: document.getElementById("guideStep4Img"),
    guideStep3Title: document.getElementById("guideStep3Title"),
    guideStep3Desc: document.getElementById("guideStep3Desc"),
    guideStep4Title: document.getElementById("guideStep4Title"),
    guideStep4Desc: document.getElementById("guideStep4Desc"),

    toastContainer: document.getElementById("toastContainer")
  };

  function currentApps() {
    return CATALOGS[state.os] || [];
  }

  function currentSelectedSet() {
    return state.selectedByOs[state.os];
  }

  function saveSelected() {
    const key = state.os === "macos" ? "onetap_v4_sel_mac" : "onetap_v4_sel_win";
    localStorage.setItem(key, JSON.stringify([...currentSelectedSet()]));
  }

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] || I18N.en[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, "g"), v);
    }
    return str;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // Rock-Solid Background Scroll Lock (Stops 100% of mobile scroll bleed!)
  // =========================================================================
  function lockBodyScroll() {
    if (scrollLocked) return;
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    scrollLocked = true;
    dom.html.classList.add("scroll-locked");
    dom.body.classList.add("scroll-locked");
    dom.body.style.top = `-${savedScrollY}px`;
  }

  function unlockBodyScroll() {
    if (!scrollLocked) return;
    const anyOpen =
      dom.mobileDrawer.classList.contains("open") ||
      dom.modalOverlay.classList.contains("open") ||
      dom.guideModal.classList.contains("open");
    if (anyOpen) return;

    scrollLocked = false;
    dom.html.classList.remove("scroll-locked");
    dom.body.classList.remove("scroll-locked");
    dom.body.style.top = "";
    window.scrollTo(0, savedScrollY);
  }

  let toastHideTimer = null;

  function showToast(message) {
    clearTimeout(toastHideTimer);
    dom.toastContainer.innerHTML = "";
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(el);
    toastHideTimer = setTimeout(() => {
      el.classList.add("toast-exit");
      setTimeout(() => {
        if (el.parentNode) el.remove();
      }, 190);
    }, 1700);
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || "#4F46E5").replace("#", "");
    const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
  }

  function getInitials(name) {
    const words = name.replace(/[^a-zA-Z0-9\s.+]/g, "").trim().split(/\s+/);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  }

  function getFilteredApps() {
    const apps = currentApps();
    const q = state.search.trim().toLowerCase();
    return apps.filter((app) => {
      if (state.category !== "all" && app.category !== state.category) return false;
      if (state.popularOnly && !app.popular) return false;
      if (!q) return true;
      const desc = (app.desc[state.lang] || app.desc.en || "").toLowerCase();
      return (
        app.name.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q) ||
        desc.includes(q) ||
        app.category.toLowerCase().includes(q)
      );
    });
  }

  function getSelectedApps() {
    const sel = currentSelectedSet();
    return currentApps().filter((app) => sel.has(app.id));
  }

  // Theme & RGB Sync
  function applyTheme() {
    dom.html.setAttribute("data-theme", state.theme);
    dom.body.classList.toggle("rgb-mode", state.rgb);
    localStorage.setItem("onetap_v4_theme", state.theme);
    localStorage.setItem("onetap_v4_rgb", String(state.rgb));

    const isDark = state.theme === "dark";
    dom.themeBtn.innerHTML = isDark
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

    dom.drawerThemeSwitch.classList.toggle("on", isDark);
    dom.drawerThemeState.textContent = isDark ? t("themeDark") : t("themeLight");
    dom.drawerRgbSwitch.classList.toggle("on", state.rgb);
    dom.drawerRgbState.textContent = state.rgb ? t("rgbOn") : t("rgbOff");
  }

  // OS Switcher Sync
  function updateOsUI() {
    const isWin = state.os === "windows";
    localStorage.setItem("onetap_v4_os", state.os);

    dom.osBtnWindows.classList.toggle("active", isWin);
    dom.osBtnMacos.classList.toggle("active", !isWin);
    dom.drawerOsWin.classList.toggle("active", isWin);
    dom.drawerOsMac.classList.toggle("active", !isWin);

    dom.heroBadgeText.textContent = t(isWin ? "heroBadgeWin" : "heroBadgeMac");
    dom.heroTitle.textContent = t(isWin ? "heroTitleWin" : "heroTitleMac");
    dom.heroSubtitle.textContent = t(isWin ? "heroSubtitleWin" : "heroSubtitleMac");
    dom.searchInput.placeholder = t(isWin ? "searchPlaceholderWin" : "searchPlaceholderMac");
    dom.statTotalApps.textContent = currentApps().length;
  }

  function switchOs(newOs) {
    if (newOs !== "windows" && newOs !== "macos") return;
    if (state.os === newOs) return;
    state.os = newOs;
    state.guideOs = newOs;
    state.category = "all";
    updateOsUI();
    renderPresets();
    renderCategories();
    renderApps();
    updateDock();
  }

  // Drawer & Modals
  function openDrawer() {
    dom.drawerBackdrop.classList.add("open");
    dom.mobileDrawer.classList.add("open");
    dom.mobileDrawer.setAttribute("aria-hidden", "false");
    lockBodyScroll();
  }

  function closeDrawer() {
    dom.drawerBackdrop.classList.remove("open");
    dom.mobileDrawer.classList.remove("open");
    dom.mobileDrawer.setAttribute("aria-hidden", "true");
    unlockBodyScroll();
  }

  function renderGuideContent() {
    const isWin = state.guideOs === "windows";
    dom.guideOsWin.classList.toggle("active", isWin);
    dom.guideOsMac.classList.toggle("active", !isWin);

    dom.guideStep3Img.src = isWin ? "assets/guide/step3-powershell.svg" : "assets/guide/mac-step3-terminal.svg";
    dom.guideStep4Img.src = isWin ? "assets/guide/step4-run.svg" : "assets/guide/mac-step4-run.svg";
    dom.guideStep3Title.textContent = t(isWin ? "guide3TitleWin" : "guide3TitleMac");
    dom.guideStep3Desc.textContent = t(isWin ? "guide3DescWin" : "guide3DescMac");
    dom.guideStep4Title.textContent = t(isWin ? "guide4TitleWin" : "guide4TitleMac");
    dom.guideStep4Desc.textContent = t(isWin ? "guide4DescWin" : "guide4DescMac");
  }

  function openGuideModal() {
    closeDrawer();
    state.guideOs = state.os;
    renderGuideContent();
    dom.guideModal.classList.add("open");
    lockBodyScroll();
  }

  function closeGuideModal() {
    dom.guideModal.classList.remove("open");
    unlockBodyScroll();
  }

  // Apply Language
  function applyLanguage() {
    const dict = I18N[state.lang] || I18N.en;
    dom.html.lang = state.lang;
    dom.html.dir = dict.dir;
    document.title = dict.pageTitle;
    dom.langSelect.value = state.lang;
    localStorage.setItem("onetap_v4_lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    dom.themeBtn.title = t("themeToggle");
    dom.rgbBtn.title = t("rgbToggle");

    dom.drawerLangGrid.querySelectorAll(".drawer-lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    updateOsUI();
    applyTheme();
    renderPresets();
    renderCategories();
    renderApps();
    updateDock();

    if (dom.modalOverlay.classList.contains("open")) renderModalContent();
    if (dom.guideModal.classList.contains("open")) renderGuideContent();
  }

  function presetIconSvg(name) {
    const icons = {
      sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10.7l-5.2 3.7 2 5.9L12 16.8l-4.8 3.5 2-5.9L4 10.7l6.1-1.9L12 3z"/></svg>`,
      gamepad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
      code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"/></svg>`
    };
    return icons[name] || icons.sparkles;
  }

  function renderPresets() {
    const presets = PRESETS_BY_OS[state.os] || [];
    dom.presetsContainer.innerHTML =
      `<span class="presets-label">${escapeHtml(t("presetsLabel"))}</span>` +
      presets
        .map(
          (preset) => `
          <button type="button" class="preset-chip" data-preset="${preset.id}">
            ${presetIconSvg(preset.icon)}
            <span>${escapeHtml(t("preset_" + preset.id))}</span>
          </button>`
        )
        .join("");
  }

  function renderCategories() {
    const apps = currentApps();
    const counts = { all: apps.length };
    apps.forEach((a) => {
      counts[a.category] = (counts[a.category] || 0) + 1;
    });

    dom.categoriesContainer.innerHTML = CATEGORIES.filter((cat) => (counts[cat] || 0) > 0)
      .map((cat) => {
        const isActive = state.category === cat ? "active" : "";
        return `
          <button type="button" class="cat-pill ${isActive}" data-cat="${cat}">
            <span>${escapeHtml(t("cat_" + cat))}</span>
            <span class="cat-count">${counts[cat] || 0}</span>
          </button>`;
      })
      .join("");
  }

  function buildIconHtml(app) {
    const hexClean = (app.color || "#4F46E5").replace("#", "");
    const softBg = hexToRgba(app.color, 0.12);
    const softBorder = hexToRgba(app.color, 0.25);
    const primaryUrl = app.icon ? `https://cdn.simpleicons.org/${app.icon}/${hexClean}` : "";
    const fallbackFavicon = app.domain
      ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(app.domain)}&sz=64`
      : "";
    const initials = escapeHtml(getInitials(app.name));

    return `
      <div class="app-icon-wrap" style="background:${softBg}; border-color:${softBorder};">
        <img
          class="app-icon-img"
          src="${primaryUrl || fallbackFavicon}"
          alt=""
          loading="lazy"
          decoding="async"
          data-fallback="${fallbackFavicon}"
          data-step="0"
        />
        <span class="app-icon-fallback" style="background: linear-gradient(135deg, ${app.color}, #334155);">${initials}</span>
      </div>`;
  }

  // Event-delegated image fallback (no per-image listener overhead!)
  dom.appsGrid.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!img || !img.classList || !img.classList.contains("app-icon-img")) return;
      const step = Number(img.dataset.step || "0");
      const fallback = img.dataset.fallback;
      if (step === 0 && fallback && img.src !== fallback) {
        img.dataset.step = "1";
        img.src = fallback;
      } else {
        img.style.display = "none";
        const badge = img.nextElementSibling;
        if (badge) badge.style.display = "flex";
      }
    },
    true
  );

  // Render Grid (ONLY called when OS, language, category, or search changes!)
  function renderApps() {
    const list = getFilteredApps();
    const sel = currentSelectedSet();
    renderedCardMap.clear();

    if (list.length === 0) {
      dom.appsGrid.innerHTML = "";
      dom.emptyState.classList.add("visible");
      return;
    }

    dom.emptyState.classList.remove("visible");

    const htmlParts = list.map((app) => {
      const isSelected = sel.has(app.id);
      const desc = app.desc[state.lang] || app.desc.en || "";
      const popBadge = app.popular
        ? `<span class="app-pop-tag">${escapeHtml(t("popularBadge"))}</span>`
        : "";
      const pkgLabel = state.os === "macos" ? `brew: ${app.id}` : app.id;

      return `
        <article class="app-card${isSelected ? " selected" : ""}" data-id="${escapeHtml(app.id)}" tabindex="0" role="checkbox" aria-checked="${isSelected}">
          ${buildIconHtml(app)}
          <div class="app-info">
            <div class="app-header-row">
              <h3 class="app-name" title="${escapeHtml(app.name)}">${escapeHtml(app.name)}</h3>
              ${popBadge}
            </div>
            <p class="app-desc">${escapeHtml(desc)}</p>
            <div class="app-meta-row">
              <span class="app-winget-id" title="${escapeHtml(pkgLabel)}">${escapeHtml(pkgLabel)}</span>
            </div>
          </div>
          <div class="app-check" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
        </article>`;
    });

    dom.appsGrid.innerHTML = htmlParts.join("");

    // Cache DOM nodes for instant zero-lag class updates
    const cards = dom.appsGrid.children;
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (card.dataset && card.dataset.id) {
        renderedCardMap.set(card.dataset.id, card);
      }
    }
  }

  // =========================================================================
  // ZERO-LAG SELECTION SYNC (No innerHTML rebuild! Instant <1ms on mobile!)
  // =========================================================================
  function syncSelectionClasses() {
    const sel = currentSelectedSet();
    renderedCardMap.forEach((card, id) => {
      const shouldBeSelected = sel.has(id);
      const currentlySelected = card.classList.contains("selected");
      if (shouldBeSelected !== currentlySelected) {
        card.classList.toggle("selected", shouldBeSelected);
        card.setAttribute("aria-checked", String(shouldBeSelected));
      }
    });
  }

  // Auto-Show / Auto-Hide Bottom Action Dock
  function updateDock() {
    const sel = currentSelectedSet();
    const count = sel.size;
    dom.statSelectedApps.textContent = count;

    if (count === 0) {
      dom.actionDockWrapper.classList.remove("visible");
      dom.body.classList.remove("has-selection");
      return;
    }

    dom.actionDockWrapper.classList.add("visible");
    dom.body.classList.add("has-selection");
    dom.dockCountBadge.textContent = count;

    if (count === 1) {
      const selectedApp = getSelectedApps()[0];
      dom.dockTitle.textContent = t("selectedSingle");
      dom.dockSub.textContent = selectedApp ? selectedApp.name : "";
      dom.btnInstallLabel.textContent = t("btnInstallSingle");
      dom.btnUpdateLabel.textContent = t("btnUpdateSingle");
      dom.btnUninstallLabel.textContent = t("btnUninstallSingle");
    } else {
      const selectedApps = getSelectedApps();
      const preview = selectedApps.slice(0, 3).map((a) => a.name).join(" • ");
      const extra = count > 3 ? ` +${count - 3}` : "";
      dom.dockTitle.textContent = t("selectedPlural", { n: count });
      dom.dockSub.textContent = preview + extra;
      dom.btnInstallLabel.textContent = t("btnInstallPlural", { n: count });
      dom.btnUpdateLabel.textContent = t("btnUpdatePlural", { n: count });
      dom.btnUninstallLabel.textContent = t("btnUninstallPlural", { n: count });
    }
  }

  function toggleAppSelection(id) {
    const sel = currentSelectedSet();
    const isNowSelected = !sel.has(id);
    if (isNowSelected) sel.add(id);
    else sel.delete(id);
    saveSelected();

    const card = renderedCardMap.get(id);
    if (card) {
      card.classList.toggle("selected", isNowSelected);
      card.setAttribute("aria-checked", String(isNowSelected));
    }
    updateDock();
  }

  // Command Modal
  function openScriptModal(action) {
    if (currentSelectedSet().size === 0) return;
    state.modalAction = action;
    renderModalContent();
    dom.modalOverlay.classList.add("open");
    lockBodyScroll();
  }

  function closeScriptModal() {
    dom.modalOverlay.classList.remove("open");
    unlockBodyScroll();
  }

  function getCurrentCommandText() {
    return GEN.generateOneLiner(getSelectedApps(), state.modalAction, {
      os: state.os,
      silent: state.silentMode,
      autoBrew: state.autoBrew
    });
  }

  function renderModalContent() {
    const apps = getSelectedApps();
    const count = apps.length;
    const isSingle = count === 1;
    const action = state.modalAction;
    const isWin = state.os === "windows";
    const osSuffix = isWin ? "Win" : "Mac";

    dom.modalActionIcon.className = `modal-action-icon ${action}`;
    const iconSvgs = {
      install: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
      update: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
      uninstall: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`
    };
    dom.modalActionIcon.innerHTML = iconSvgs[action];

    const capAction = action.charAt(0).toUpperCase() + action.slice(1);
    dom.modalTitle.textContent = t(`modalTitle${capAction}${isSingle ? "Single" : "Plural"}`, { n: count });

    dom.modalNote.className = `modal-note ${action}`;
    dom.modalNote.textContent = t(`modalNote${capAction}${osSuffix}`);

    dom.oneLineBadgeText.textContent = t(`oneLineBadge${osSuffix}`);
    dom.codeFilename.textContent = isWin ? "PowerShell (One-Line)" : "macOS Terminal (Homebrew)";

    // Checkbox: Silent flag for Windows, or Auto-Install Homebrew for macOS Install
    if (isWin) {
      dom.optToggleWrap.style.display = "inline-flex";
      dom.silentCheckbox.checked = state.silentMode;
      dom.optCheckboxLabel.textContent = t("optSilent");
    } else if (action === "install") {
      dom.optToggleWrap.style.display = "inline-flex";
      dom.silentCheckbox.checked = state.autoBrew;
      dom.optCheckboxLabel.textContent = t("optAutoBrew");
    } else {
      dom.optToggleWrap.style.display = "none";
    }

    dom.codeOutput.textContent = getCurrentCommandText();

    dom.modalStep1.textContent = t(`step1${osSuffix}`);
    dom.modalStep2.textContent = t(`step2${osSuffix}`);
    dom.modalStep3.textContent = t(`step3${osSuffix}`);

    dom.selectedChipsList.innerHTML = apps
      .map((a) => `<span class="mini-app-chip">${escapeHtml(a.name)}</span>`)
      .join("");

    dom.btnCopyLabel.textContent = t("btnCopy");
  }

  async function copyCommandToClipboard() {
    const text = getCurrentCommandText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    dom.btnCopyLabel.textContent = t("btnCopied");
    showToast(t("toastCopied"));
    setTimeout(() => {
      dom.btnCopyLabel.textContent = t("btnCopy");
    }, 1800);
  }

  // Bind Events
  function bindEvents() {
    // OS Switchers
    dom.osBtnWindows.addEventListener("click", () => switchOs("windows"));
    dom.osBtnMacos.addEventListener("click", () => switchOs("macos"));
    dom.drawerOsWin.addEventListener("click", () => {
      switchOs("windows");
      closeDrawer();
    });
    dom.drawerOsMac.addEventListener("click", () => {
      switchOs("macos");
      closeDrawer();
    });

    // Guide OS Switchers
    dom.guideOsWin.addEventListener("click", () => {
      state.guideOs = "windows";
      renderGuideContent();
    });
    dom.guideOsMac.addEventListener("click", () => {
      state.guideOs = "macos";
      renderGuideContent();
    });

    // Desktop Controls
    dom.langSelect.addEventListener("change", (e) => {
      state.lang = e.target.value;
      applyLanguage();
    });

    dom.themeBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });

    dom.rgbBtn.addEventListener("click", () => {
      state.rgb = !state.rgb;
      applyTheme();
    });

    dom.desktopGuideBtn.addEventListener("click", openGuideModal);

    // Mobile Drawer + Prevent Touch Scroll Bleed on Backdrop
    dom.mobileMenuBtn.addEventListener("click", openDrawer);
    dom.drawerCloseBtn.addEventListener("click", closeDrawer);
    dom.drawerBackdrop.addEventListener("click", closeDrawer);
    dom.drawerBackdrop.addEventListener(
      "touchmove",
      (e) => {
        e.preventDefault();
      },
      { passive: false }
    );

    dom.drawerGuideBtn.addEventListener("click", openGuideModal);

    dom.drawerLangGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".drawer-lang-btn");
      if (!btn) return;
      state.lang = btn.dataset.lang;
      applyLanguage();
    });

    dom.drawerThemeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });

    dom.drawerRgbToggle.addEventListener("click", () => {
      state.rgb = !state.rgb;
      applyTheme();
    });

    // Debounced Search (Smooth typing on mobile!)
    dom.searchInput.addEventListener("input", (e) => {
      const val = e.target.value;
      dom.searchClear.classList.toggle("visible", val.length > 0);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.search = val;
        renderApps();
      }, 95);
    });

    dom.searchClear.addEventListener("click", () => {
      clearTimeout(searchTimer);
      state.search = "";
      dom.searchInput.value = "";
      dom.searchClear.classList.remove("visible");
      renderApps();
      dom.searchInput.focus();
    });

    dom.btnPopularOnly.addEventListener("click", () => {
      state.popularOnly = !state.popularOnly;
      dom.btnPopularOnly.classList.toggle("active", state.popularOnly);
      renderApps();
    });

    // INSTANT Select Visible (ZERO DOM rebuilds!)
    dom.btnSelectVisible.addEventListener("click", () => {
      const sel = currentSelectedSet();
      const visible = getFilteredApps();
      for (let i = 0; i < visible.length; i++) {
        sel.add(visible[i].id);
      }
      saveSelected();
      syncSelectionClasses();
      updateDock();
      showToast(t("toastSelectedVisible", { n: visible.length }));
    });

    // INSTANT Clear All (ZERO DOM rebuilds!)
    dom.btnClearSelection.addEventListener("click", () => {
      const sel = currentSelectedSet();
      if (sel.size === 0) return;
      sel.clear();
      saveSelected();
      syncSelectionClasses();
      updateDock();
      showToast(t("toastCleared"));
    });

    dom.btnResetFilters.addEventListener("click", () => {
      state.search = "";
      state.category = "all";
      state.popularOnly = false;
      dom.searchInput.value = "";
      dom.searchClear.classList.remove("visible");
      dom.btnPopularOnly.classList.remove("active");
      renderCategories();
      renderApps();
    });

    // INSTANT Preset Selection (ZERO DOM rebuilds!)
    dom.presetsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-chip");
      if (!btn) return;
      const presets = PRESETS_BY_OS[state.os] || [];
      const preset = presets.find((p) => p.id === btn.dataset.preset);
      if (!preset) return;
      const validIds = new Set(currentApps().map((a) => a.id));
      const sel = currentSelectedSet();
      preset.apps.forEach((id) => {
        if (validIds.has(id)) sel.add(id);
      });
      saveSelected();
      syncSelectionClasses();
      updateDock();
      showToast(t("toastPresetApplied", { name: t("preset_" + preset.id), n: preset.apps.length }));
    });

    dom.categoriesContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-pill");
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderCategories();
      renderApps();
    });

    dom.appsGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".app-card");
      if (!card) return;
      toggleAppSelection(card.dataset.id);
    });

    dom.appsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".app-card");
        if (!card) return;
        e.preventDefault();
        toggleAppSelection(card.dataset.id);
      }
    });

    // Action Dock Buttons
    dom.btnInstall.addEventListener("click", () => openScriptModal("install"));
    dom.btnUpdate.addEventListener("click", () => openScriptModal("update"));
    dom.btnUninstall.addEventListener("click", () => openScriptModal("uninstall"));

    // Command Modal Events
    dom.modalCloseBtn.addEventListener("click", closeScriptModal);
    dom.modalOverlay.addEventListener("click", (e) => {
      if (e.target === dom.modalOverlay) closeScriptModal();
    });

    dom.silentCheckbox.addEventListener("change", (e) => {
      if (state.os === "windows") {
        state.silentMode = e.target.checked;
      } else {
        state.autoBrew = e.target.checked;
      }
      renderModalContent();
    });

    dom.btnCopyScript.addEventListener("click", copyCommandToClipboard);
    dom.btnModalOpenGuide.addEventListener("click", () => {
      closeScriptModal();
      openGuideModal();
    });

    // Guide Modal Events
    dom.guideCloseBtn.addEventListener("click", closeGuideModal);
    dom.guideGotItBtn.addEventListener("click", closeGuideModal);
    dom.guideModal.addEventListener("click", (e) => {
      if (e.target === dom.guideModal) closeGuideModal();
    });

    // Escape key closes overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (dom.guideModal.classList.contains("open")) closeGuideModal();
        else if (dom.modalOverlay.classList.contains("open")) closeScriptModal();
        else if (dom.mobileDrawer.classList.contains("open")) closeDrawer();
      }
    });
  }

  // Initialize
  applyTheme();
  applyLanguage();
  bindEvents();
})();

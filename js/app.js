/**
 * OneTap v3.0 — Main Application Controller
 * Default Light Mode, RTL/LTR Mobile Sidebar Drawer,
 * 5 Languages, 109 Curated Apps, Direct One-Line PowerShell Command,
 * and Visual Step-by-Step Download Guide.
 */
(function () {
  const APPS = window.ONETAP_APPS || [];
  const PRESETS = window.ONETAP_PRESETS || [];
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

  // Application State (Default theme = LIGHT as requested!)
  const state = {
    lang: localStorage.getItem("onetap_v3_lang") || "ar",
    theme: localStorage.getItem("onetap_v3_theme") || "light",
    rgb: localStorage.getItem("onetap_v3_rgb") === "true",
    category: "all",
    search: "",
    popularOnly: false,
    selectedIds: new Set(JSON.parse(localStorage.getItem("onetap_selected") || "[]")),
    modalAction: "install", // install | update | uninstall
    silentMode: true
  };

  // Validate saved values
  if (!I18N[state.lang]) state.lang = "ar";
  if (state.theme !== "light" && state.theme !== "dark") state.theme = "light";
  const validIds = new Set(APPS.map((a) => a.id));
  state.selectedIds = new Set([...state.selectedIds].filter((id) => validIds.has(id)));

  // DOM References
  const dom = {
    html: document.documentElement,
    body: document.body,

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

    // Hero & Filters
    statTotalApps: document.getElementById("statTotalApps"),
    statSelectedApps: document.getElementById("statSelectedApps"),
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

    // Action Dock
    dockCountBadge: document.getElementById("dockCountBadge"),
    dockTitle: document.getElementById("dockTitle"),
    dockSub: document.getElementById("dockSub"),
    btnInstall: document.getElementById("btnInstall"),
    btnUpdate: document.getElementById("btnUpdate"),
    btnUninstall: document.getElementById("btnUninstall"),
    btnInstallLabel: document.getElementById("btnInstallLabel"),
    btnUpdateLabel: document.getElementById("btnUpdateLabel"),
    btnUninstallLabel: document.getElementById("btnUninstallLabel"),

    // One-Line Command Modal
    modalOverlay: document.getElementById("scriptModal"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalActionIcon: document.getElementById("modalActionIcon"),
    modalTitle: document.getElementById("modalTitle"),
    modalNote: document.getElementById("modalNote"),
    silentCheckbox: document.getElementById("silentCheckbox"),
    codeOutput: document.getElementById("codeOutput"),
    selectedChipsList: document.getElementById("selectedChipsList"),
    btnCopyScript: document.getElementById("btnCopyScript"),
    btnCopyLabel: document.getElementById("btnCopyLabel"),
    btnModalOpenGuide: document.getElementById("btnModalOpenGuide"),

    // Visual Step-by-Step Guide Modal
    guideModal: document.getElementById("guideModal"),
    guideCloseBtn: document.getElementById("guideCloseBtn"),
    guideGotItBtn: document.getElementById("guideGotItBtn"),

    toastContainer: document.getElementById("toastContainer")
  };

  // Translation Helper
  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.en;
    let str = dict[key] || I18N.en[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, "g"), v);
    }
    return str;
  }

  function saveSelected() {
    localStorage.setItem("onetap_selected", JSON.stringify([...state.selectedIds]));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(-8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2500);
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || "#4F46E5").replace("#", "");
    const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function getInitials(name) {
    const words = name.replace(/[^a-zA-Z0-9\s.+]/g, "").trim().split(/\s+/);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  }

  function getFilteredApps() {
    const q = state.search.trim().toLowerCase();
    return APPS.filter((app) => {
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
    return APPS.filter((app) => state.selectedIds.has(app.id));
  }

  // Sync Theme & RGB (Desktop Header + Mobile Drawer)
  function applyTheme() {
    dom.html.setAttribute("data-theme", state.theme);
    dom.body.classList.toggle("rgb-mode", state.rgb);
    localStorage.setItem("onetap_v3_theme", state.theme);
    localStorage.setItem("onetap_v3_rgb", String(state.rgb));

    const isDark = state.theme === "dark";

    // Desktop theme icon
    dom.themeBtn.innerHTML = isDark
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

    // Mobile drawer switches & state text
    dom.drawerThemeSwitch.classList.toggle("on", isDark);
    dom.drawerThemeState.textContent = isDark ? t("themeDark") : t("themeLight");

    dom.drawerRgbSwitch.classList.toggle("on", state.rgb);
    dom.drawerRgbState.textContent = state.rgb ? t("rgbOn") : t("rgbOff");
  }

  // Mobile Sidebar Drawer Open / Close
  function openDrawer() {
    dom.drawerBackdrop.classList.add("open");
    dom.mobileDrawer.classList.add("open");
    dom.mobileDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    dom.drawerBackdrop.classList.remove("open");
    dom.mobileDrawer.classList.remove("open");
    dom.mobileDrawer.setAttribute("aria-hidden", "true");
    if (!dom.modalOverlay.classList.contains("open") && !dom.guideModal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  // Visual Guide Modal Open / Close
  function openGuideModal() {
    closeDrawer();
    dom.guideModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeGuideModal() {
    dom.guideModal.classList.remove("open");
    if (!dom.modalOverlay.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  // Apply Full Localization (5 Languages + RTL/LTR + Footer Credit + Mobile Drawer)
  function applyLanguage() {
    const dict = I18N[state.lang] || I18N.en;
    dom.html.lang = state.lang;
    dom.html.dir = dict.dir;
    document.title = dict.pageTitle;
    dom.langSelect.value = state.lang;
    localStorage.setItem("onetap_v3_lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    dom.searchInput.placeholder = t("searchPlaceholder");
    dom.themeBtn.title = t("themeToggle");
    dom.rgbBtn.title = t("rgbToggle");
    dom.statTotalApps.textContent = APPS.length;

    // Update active state on Drawer Language buttons
    dom.drawerLangGrid.querySelectorAll(".drawer-lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    applyTheme();
    renderPresets();
    renderCategories();
    renderApps();
    updateDock();

    if (dom.modalOverlay.classList.contains("open")) {
      renderModalContent();
    }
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
    dom.presetsContainer.innerHTML =
      `<span class="presets-label">${escapeHtml(t("presetsLabel"))}</span>` +
      PRESETS.map(
        (preset) => `
        <button type="button" class="preset-chip" data-preset="${preset.id}">
          ${presetIconSvg(preset.icon)}
          <span>${escapeHtml(t("preset_" + preset.id))}</span>
        </button>`
      ).join("");
  }

  function renderCategories() {
    const counts = { all: APPS.length };
    APPS.forEach((a) => {
      counts[a.category] = (counts[a.category] || 0) + 1;
    });

    dom.categoriesContainer.innerHTML = CATEGORIES.map((cat) => {
      const isActive = state.category === cat ? "active" : "";
      return `
        <button type="button" class="cat-pill ${isActive}" data-cat="${cat}">
          <span>${escapeHtml(t("cat_" + cat))}</span>
          <span class="cat-count">${counts[cat] || 0}</span>
        </button>`;
    }).join("");
  }

  function buildIconHtml(app) {
    const hexClean = (app.color || "#4F46E5").replace("#", "");
    const softBg = hexToRgba(app.color, 0.12);
    const softBorder = hexToRgba(app.color, 0.26);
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
          alt="${escapeHtml(app.name)}"
          loading="lazy"
          data-fallback="${fallbackFavicon}"
          data-step="0"
        />
        <span class="app-icon-fallback" style="background: linear-gradient(135deg, ${app.color}, #334155);">${initials}</span>
      </div>`;
  }

  function attachIconErrorHandlers() {
    dom.appsGrid.querySelectorAll(".app-icon-img").forEach((img) => {
      img.addEventListener("error", function () {
        const step = Number(this.dataset.step || "0");
        const fallback = this.dataset.fallback;
        if (step === 0 && fallback && this.src !== fallback) {
          this.dataset.step = "1";
          this.src = fallback;
        } else {
          this.style.display = "none";
          const badge = this.nextElementSibling;
          if (badge) badge.style.display = "flex";
        }
      });
    });
  }

  function renderApps() {
    const list = getFilteredApps();

    if (list.length === 0) {
      dom.appsGrid.innerHTML = "";
      dom.emptyState.classList.add("visible");
      return;
    }

    dom.emptyState.classList.remove("visible");

    dom.appsGrid.innerHTML = list
      .map((app) => {
        const isSelected = state.selectedIds.has(app.id);
        const desc = app.desc[state.lang] || app.desc.en || "";
        const popBadge = app.popular
          ? `<span class="app-pop-tag">${escapeHtml(t("popularBadge"))}</span>`
          : "";

        return `
          <article class="app-card ${isSelected ? "selected" : ""}" data-id="${escapeHtml(app.id)}" tabindex="0" role="checkbox" aria-checked="${isSelected}">
            ${buildIconHtml(app)}
            <div class="app-info">
              <div class="app-header-row">
                <h3 class="app-name" title="${escapeHtml(app.name)}">${escapeHtml(app.name)}</h3>
                ${popBadge}
              </div>
              <p class="app-desc">${escapeHtml(desc)}</p>
              <div class="app-meta-row">
                <span class="app-winget-id" title="${escapeHtml(app.id)}">${escapeHtml(app.id)}</span>
              </div>
            </div>
            <div class="app-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
          </article>`;
      })
      .join("");

    attachIconErrorHandlers();
  }

  // Dynamic Singular vs Plural Action Buttons
  function updateDock() {
    const count = state.selectedIds.size;
    dom.statSelectedApps.textContent = count;
    dom.dockCountBadge.textContent = count;
    dom.dockCountBadge.classList.toggle("zero", count === 0);

    const disabled = count === 0;
    dom.btnInstall.disabled = disabled;
    dom.btnUpdate.disabled = disabled;
    dom.btnUninstall.disabled = disabled;

    if (count === 0) {
      dom.dockTitle.textContent = t("dockEmptyTitle");
      dom.dockSub.textContent = t("dockEmptySub");
      dom.btnInstallLabel.textContent = t("btnInstallSingle");
      dom.btnUpdateLabel.textContent = t("btnUpdateSingle");
      dom.btnUninstallLabel.textContent = t("btnUninstallSingle");
    } else if (count === 1) {
      const selectedApp = getSelectedApps()[0];
      dom.dockTitle.textContent = t("selectedSingle");
      dom.dockSub.textContent = selectedApp ? selectedApp.name : "";
      dom.btnInstallLabel.textContent = t("btnInstallSingle");
      dom.btnUpdateLabel.textContent = t("btnUpdateSingle");
      dom.btnUninstallLabel.textContent = t("btnUninstallSingle");
    } else {
      const namesPreview = getSelectedApps()
        .slice(0, 3)
        .map((a) => a.name)
        .join(" • ");
      const extra = count > 3 ? ` +${count - 3}` : "";
      dom.dockTitle.textContent = t("selectedPlural", { n: count });
      dom.dockSub.textContent = namesPreview + extra;
      dom.btnInstallLabel.textContent = t("btnInstallPlural", { n: count });
      dom.btnUpdateLabel.textContent = t("btnUpdatePlural", { n: count });
      dom.btnUninstallLabel.textContent = t("btnUninstallPlural", { n: count });
    }
  }

  function toggleAppSelection(id) {
    if (state.selectedIds.has(id)) {
      state.selectedIds.delete(id);
    } else {
      state.selectedIds.add(id);
    }
    saveSelected();

    const card = dom.appsGrid.querySelector(`.app-card[data-id="${CSS.escape(id)}"]`);
    if (card) {
      const isSelected = state.selectedIds.has(id);
      card.classList.toggle("selected", isSelected);
      card.setAttribute("aria-checked", String(isSelected));
    }
    updateDock();
  }

  // One-Line Command Modal Functions
  function openScriptModal(action) {
    if (state.selectedIds.size === 0) return;
    state.modalAction = action;
    renderModalContent();
    dom.modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeScriptModal() {
    dom.modalOverlay.classList.remove("open");
    if (!dom.guideModal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  function getCurrentCommandText() {
    return GEN.generateOneLiner(getSelectedApps(), state.modalAction, state.silentMode);
  }

  function renderModalContent() {
    const apps = getSelectedApps();
    const count = apps.length;
    const isSingle = count === 1;
    const action = state.modalAction;

    dom.modalActionIcon.className = `modal-action-icon ${action}`;
    const iconSvgs = {
      install: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
      update: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
      uninstall: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`
    };
    dom.modalActionIcon.innerHTML = iconSvgs[action];

    const capAction = action.charAt(0).toUpperCase() + action.slice(1);
    dom.modalTitle.textContent = t(`modalTitle${capAction}${isSingle ? "Single" : "Plural"}`, { n: count });

    dom.modalNote.className = `modal-note ${action}`;
    dom.modalNote.textContent = t(`modalNote${capAction}`);

    dom.silentCheckbox.checked = state.silentMode;
    dom.codeOutput.textContent = getCurrentCommandText();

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

  // Bind All Events
  function bindEvents() {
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

    // Mobile Sidebar Drawer Events
    dom.mobileMenuBtn.addEventListener("click", openDrawer);
    dom.drawerCloseBtn.addEventListener("click", closeDrawer);
    dom.drawerBackdrop.addEventListener("click", closeDrawer);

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

    // Search & Filters
    dom.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      dom.searchClear.classList.toggle("visible", state.search.length > 0);
      renderApps();
    });

    dom.searchClear.addEventListener("click", () => {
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

    dom.btnSelectVisible.addEventListener("click", () => {
      getFilteredApps().forEach((a) => state.selectedIds.add(a.id));
      saveSelected();
      renderApps();
      updateDock();
    });

    dom.btnClearSelection.addEventListener("click", () => {
      if (state.selectedIds.size === 0) return;
      state.selectedIds.clear();
      saveSelected();
      renderApps();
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

    dom.presetsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-chip");
      if (!btn) return;
      const preset = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!preset) return;
      preset.apps.forEach((id) => {
        if (validIds.has(id)) state.selectedIds.add(id);
      });
      saveSelected();
      renderApps();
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
      state.silentMode = e.target.checked;
      renderModalContent();
    });

    dom.btnCopyScript.addEventListener("click", copyCommandToClipboard);
    dom.btnModalOpenGuide.addEventListener("click", () => {
      closeScriptModal();
      openGuideModal();
    });

    // Visual Guide Modal Events
    dom.guideCloseBtn.addEventListener("click", closeGuideModal);
    dom.guideGotItBtn.addEventListener("click", closeGuideModal);
    dom.guideModal.addEventListener("click", (e) => {
      if (e.target === dom.guideModal) closeGuideModal();
    });

    // Escape key closes modals / drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (dom.guideModal.classList.contains("open")) closeGuideModal();
        else if (dom.modalOverlay.classList.contains("open")) closeScriptModal();
        else if (dom.mobileDrawer.classList.contains("open")) closeDrawer();
      }
    });
  }

  // Initialize App
  applyTheme();
  applyLanguage();
  bindEvents();
})();

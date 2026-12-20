/**
 * OneTap v4.0 Direct One-Line Command Generator
 * - Windows: Microsoft Winget (PowerShell)
 * - macOS:   Homebrew (Terminal)
 * Strictly targeted: Updates & uninstalls ONLY selected applications.
 */
window.OneTapScriptGenerator = (function () {
  function buildWindowsSingle(app, action, silent) {
    const id = app.id;
    const sourceFlag = app.source ? ` --source ${app.source}` : " --source winget";
    const silentFlag = silent ? " --silent" : "";

    if (action === "install") {
      return `winget install --id "${id}" -e${sourceFlag}${silentFlag} --accept-package-agreements --accept-source-agreements`;
    }
    if (action === "update") {
      return `winget upgrade --id "${id}" -e${sourceFlag}${silentFlag} --accept-package-agreements --accept-source-agreements`;
    }
    if (action === "uninstall") {
      return `winget uninstall --id "${id}" -e${sourceFlag}${silentFlag}`;
    }
    return "";
  }

  function generateWindowsOneLiner(apps, action, silent = true) {
    if (!apps || apps.length === 0) return "";
    if (apps.length === 1) return buildWindowsSingle(apps[0], action, silent);
    return apps.map((app) => buildWindowsSingle(app, action, silent)).join("; ");
  }

  function generateMacOneLiner(apps, action, autoBrew = false) {
    if (!apps || apps.length === 0) return "";

    const verbMap = {
      install: "install",
      update: "upgrade",
      uninstall: "uninstall"
    };
    const verb = verbMap[action] || "install";

    const formulae = apps.filter((a) => a.brewType === "formula").map((a) => `"${a.id}"`);
    const casks = apps.filter((a) => a.brewType !== "formula").map((a) => `"${a.id}"`);

    const parts = [];
    if (formulae.length > 0) {
      parts.push(`brew ${verb} ${formulae.join(" ")}`);
    }
    if (casks.length > 0) {
      parts.push(`brew ${verb} --cask ${casks.join(" ")}`);
    }

    const coreCmd = parts.join(" && ");
    if (autoBrew && action === "install") {
      const brewCheck = `command -v brew >/dev/null || /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`;
      return `${brewCheck}; ${coreCmd}`;
    }
    return coreCmd;
  }

  function generateOneLiner(apps, action, options = {}) {
    const os = options.os || "windows";
    if (os === "macos") {
      return generateMacOneLiner(apps, action, Boolean(options.autoBrew));
    }
    return generateWindowsOneLiner(apps, action, options.silent !== false);
  }

  return {
    generateOneLiner
  };
})();

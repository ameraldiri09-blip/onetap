/**
 * OneTap PowerShell Winget One-Line Command Generator
 * Generates ONLY clean direct one-line commands for:
 *  - Install (single or multiple selected apps)
 *  - Targeted Update (ONLY selected apps, never system-wide upgrade)
 *  - Uninstall (single or multiple selected apps)
 */
window.OneTapScriptGenerator = (function () {
  function buildSingleCommand(app, action, silent) {
    const id = app.id;
    const sourceFlag = app.source ? ` --source ${app.source}` : "";
    const silentFlag = silent ? " --silent" : "";

    if (action === "install") {
      return `winget install --id "${id}" -e${sourceFlag}${silentFlag} --accept-package-agreements --accept-source-agreements`;
    }

    if (action === "update") {
      // Strictly targeted update for ONLY this specific app ID
      return `winget upgrade --id "${id}" -e${sourceFlag}${silentFlag} --accept-package-agreements --accept-source-agreements`;
    }

    if (action === "uninstall") {
      return `winget uninstall --id "${id}" -e${sourceFlag}${silentFlag}`;
    }

    return "";
  }

  function generateOneLiner(apps, action, silent = true) {
    if (!apps || apps.length === 0) return "";
    if (apps.length === 1) {
      return buildSingleCommand(apps[0], action, silent);
    }
    return apps.map((app) => buildSingleCommand(app, action, silent)).join("; ");
  }

  return {
    generateOneLiner
  };
})();

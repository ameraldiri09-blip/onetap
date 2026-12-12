# OneTap v3.0 — PC Software Manager (PowerShell & Winget)

**Prepared by Eng. Amer Al-Diri**

## What's New in v3.0
- **Unified Calm OneTap Logo** (`assets/logo.svg`, `assets/logo-dark.svg`, `assets/favicon.svg`) seamlessly merging the download emblem with the OneTap wordmark.
- **Light Mode by Default** with instant Light/Dark switching.
- **Custom Theme-Matched Scrollbars** across the entire page, categories bar, modals, and code blocks (zero clashing white browser scrollbars).
- **Native RTL/LTR Mobile Sidebar Drawer**:
  - Desktop keeps the sleek top bar.
  - Mobile collapses Language, RGB Glow, Light/Dark Mode, and **How to Download** into a responsive sidebar drawer that opens from the **Right in Arabic (RTL)** and from the **Left in English / French / Turkish / Spanish (LTR)**.
- **Direct One-Line PowerShell Command Only**: Streamlined command preview with instant copy (strictly targeted updates & removals for selected apps only).
- **Illustrated "How to Download" Guide**: 4 crisp step-by-step vector illustrations (`assets/guide/`) fully translated across all 5 languages.

## Folder Structure
```text
OneTap/
├── index.html
├── css/style.css
├── js/
│   ├── apps.js              # 109 curated PC apps + 4 Quick Packs
│   ├── i18n.js              # Complete 5-language translations (AR, EN, FR, TR, ES)
│   ├── scriptGenerator.js   # Direct one-line PowerShell Winget command builder
│   └── app.js               # App controller, drawer, filters, theme & modals
├── assets/
│   ├── favicon.svg
│   ├── logo.svg
│   ├── logo-dark.svg
│   └── guide/
│       ├── step1-select.svg
│       ├── step2-copy.svg
│       ├── step3-powershell.svg
│       └── step4-run.svg
└── README.md
```

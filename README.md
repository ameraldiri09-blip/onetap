# OneTap v4.0 — Ultra-Fast Windows & macOS Software Hub

**Prepared by Eng. Amer Al-Diri**

## What's New in v4.0
- **Zero-Lag 60fps Mobile Performance**:
  - Removed `background-attachment: fixed` and heavy mobile `backdrop-filter` compositing stalls.
  - Added `content-visibility: auto` & `contain: layout style` on app cards.
  - Eliminated DOM destruction on **Select Visible**, **Clear All**, and **Presets** — selection updates now toggle classes in `< 1ms` with zero frame drops.
- **Rock-Solid Background Scroll Lock**: Opening the Mobile Sidebar Drawer or any modal freezes the background page cleanly on Android & iOS without jumping.
- **Auto-Show / Auto-Hide Bottom Action Dock**: Smoothly appears only when 1+ apps are selected, and hides cleanly when all selections are cleared.
- **Expanded Catalogs (238 Total Entries)**:
  - **130 Windows PC Apps** (PowerShell • Microsoft Winget)
  - **108 macOS Apps** (Terminal • Homebrew Cask & Formulae, including Raycast, Rectangle, IINA, iTerm2, Warp, AppCleaner, Keka, Stats, AltTab, AlDente, Shottr, Whisky, OrbStack, etc.)
- **5 Complete Languages** (`ar`, `en`, `fr`, `tr`, `es`) with native RTL/LTR Sidebar Drawer & Illustrated Guide for both Windows and macOS.

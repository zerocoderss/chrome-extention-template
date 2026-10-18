# WebLab Starter — Universal Browser & Extension Boilerplate

A modern, ultra-optimized, zero-dependency starter template engineered for maximum performance, accessibility, and universal browser support.

This template functions seamlessly both as a **standalone web application** and as a **Manifest V3 Browser Extension Popup** ready for publication across all major extension stores.

---

## ⚡ Key Highlights

- **Ultra-Fast & Minimal Footprint:** Zero external framework dependencies or heavy JavaScript runtime overhead.
- **Universal Browser Compatibility:** Works out of the box in Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, Opera, and mobile browsers.
- **Manifest V3 Extension Support:** Fully configured `manifest.json` with CSP compliance, local icon sets, and popup responsiveness.
- **Dual Preference Persistence:** Uses `chrome.storage.local` in extension environments with automatic fallback to `localStorage` in web contexts.
- **Light & Dark Theme Switcher:** Smooth theme switching supporting manual toggling and system preference auto-detection (`prefers-color-scheme`).
- **Accessibility First (A11y):** W3C WCAG compliant with keyboard navigation, visible focus rings, ARIA roles, and skip navigation link.
- **Educational Architecture:** Cleanly organized and commented HTML5, CSS3, and ES6+ JavaScript designed for learning modern web standards.

---

## 📂 Project Structure

```
.
├── manifest.json       # Manifest V3 extension configuration
├── index.html          # Lightweight, accessible semantic HTML5 markup
├── css/
│   └── styles.css      # CSS custom properties, grid/flex layouts, dark theme
├── js/
│   └── main.js         # Zero-dependency vanilla JS with async storage fallback
├── icons/              # Extension toolbar icons (16px, 48px, 128px)
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── test/
│   └── verify-template.js  # Automated verification suite
└── README.md           # Documentation & store submission guide
```

---

## 🚀 Local Development & Web Usage

Simply serve or open `index.html` in any web browser. No build steps, transpilers, or `npm install` required!

```bash
# Run automated verification suite
node test/verify-template.js
```

---

## 🛒 Publishing to Browser Extension Stores

### 1. Google Chrome Web Store & Microsoft Edge Add-ons
1. Zip the template directory (ensure `manifest.json`, `index.html`, `css/`, `js/`, and `icons/` are at the zip root).
2. Go to the [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole) or [Edge Partner Center](https://partner.microsoft.com/dashboard/microsoftedge).
3. Create a new item and upload the `.zip` file.

### 2. Mozilla Firefox Add-ons (AMO)
1. Zip the repository contents.
2. Navigate to [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/).
3. Submit your add-on package for automated review.

### 3. Apple Safari (macOS & iOS)
Use Apple's official `safari-web-extension-converter`:
```bash
xcrun safari-web-extension-converter /path/to/template-folder
```
This generates a native Xcode wrapper project ready for submission on the Mac/iOS App Store.

---

## 📄 License

Open-source and free to use under the MIT License.

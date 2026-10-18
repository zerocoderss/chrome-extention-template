# WebLab Starter — Alpine.js Universal Browser & Extension Template

A modern, attractive, reactive starter template powered by **Alpine.js (CSP Build)**. Designed for building high-performance web applications and **Manifest V3 Browser Extensions** for Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, and Extension Popups.

---

## ⚡ Key Features

- **Alpine.js Reactive Engine (CSP Build):** Declarative reactivity (`x-data`, `x-show`, `x-model`, `x-for`) using Alpine's CSP build without `eval()` or dynamic code evaluation, strictly complying with Manifest V3 policies.
- **Glassmorphism Visual UI:** Beautiful CSS backdrop filters, glass cards, smooth color transitions, and responsive dark mode.
- **Interactive Feature Search:** Real-time client-side search filter powered by Alpine computed properties.
- **Universal Browser Support:** Fully compatible with Chrome, Firefox, Safari, Edge, and browser extension popup viewports.
- **Dual Preference Persistence:** Synchronizes dark/light theme state with `chrome.storage.local` in extension mode and `localStorage` in web mode.
- **Accessibility (A11y):** Keyboard navigable tabs, modal dialogs, `[x-cloak]` flicker prevention, visible focus indicators, and semantic markup.

---

## 📂 Project Structure

```
.
├── manifest.json          # Manifest V3 extension configuration
├── index.html             # HTML5 document with Alpine.js reactive directives
├── css/
│   └── styles.css         # Glassmorphic UI styles, CSS variables, dark mode
├── js/
│   ├── alpine-csp.min.js  # Official Alpine.js CSP engine (No unsafe-eval)
│   └── main.js            # Alpine appState component & theme storage sync
├── icons/                 # Extension toolbar icons (16px, 48px, 128px)
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── test/
│   └── verify-template.js # Automated verification test suite
└── README.md              # Project documentation & publishing guide
```

---

## 🚀 Local Quickstart

Open `index.html` directly in any web browser.

```bash
# Execute automated test suite
node test/verify-template.js
```

---

## 🛒 Publishing to Browser Extension Stores

### 1. Google Chrome Web Store & Microsoft Edge Add-ons
1. Zip the repository contents (ensure `manifest.json`, `index.html`, `css/`, `js/`, and `icons/` are at the zip root).
2. Upload the zip package to the [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole) or [Edge Partner Center](https://partner.microsoft.com/dashboard/microsoftedge).

### 2. Mozilla Firefox Add-ons (AMO)
1. Zip the template folder.
2. Submit to the [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/).

### 3. Apple Safari (macOS & iOS)
Convert to a native Xcode project using:
```bash
xcrun safari-web-extension-converter /path/to/template-folder
```

---

## 📄 License

Open-source under the MIT License.

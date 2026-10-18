# Modern Cross-Browser Web Starter & Browser Extension Boilerplate ⚡

An optimized, lightweight, framework-agnostic web starter template and **Manifest V3 Browser Extension** boilerplate engineered for maximum performance, accessibility (A11y), cross-browser compatibility, and educational mastery.

---

## 🌟 Key Highlights

- **🧩 Dual Capability:** Works out-of-the-box as a **standalone web application** AND a fully functional **Manifest V3 Browser Extension** (Chrome, Firefox, Edge, Safari).
- **🌐 Broad Cross-Browser Support:** Formatted and tested for seamless operation on Google Chrome, Mozilla Firefox, Apple Safari (macOS & iOS), Microsoft Edge, and Android mobile browsers.
- **⚡ High Performance & Zero Dependencies:** Pure HTML5, CSS3, and modern Vanilla JavaScript (ES6+). Zero heavy NPM frameworks or runtime render penalties.
- **🎨 Dark & Light Theme System:** Dynamic CSS custom properties supporting system default auto-detection (`prefers-color-scheme`) with dual `chrome.storage.local` and `localStorage` fallback persistence.
- **♿ Accessibility (WCAG 2.1 AA Compliant):** Full keyboard navigation support, skip-to-content links, visible focus outlines, and screen-reader optimized ARIA roles.
- **📱 Responsive & Extension Popup Ready:** Flexible layout designed to adapt effortlessly to browser popup windows (min 380px) and full-screen browser tabs.
- **🎓 Interactive Educational Features:** Built-in tabbed learning modules, interactive self-test quiz widget, modal architecture dialog, and live code copy utility.

---

## 📁 Repository Structure

```text
.
├── manifest.json       # Manifest V3 configuration for Chrome, Firefox, Edge & Safari
├── index.html          # Extension popup & standalone HTML5 document
├── css/
│   └── styles.css      # CSS Custom Properties, extension popup reset, grid & components
├── js/
│   └── main.js         # Vanilla JS modules (chrome.storage, Theme manager, Quiz, Modal, Tabs)
├── icons/              # Extension toolbar icons (16px, 48px, 128px PNG)
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── test/
│   └── verify-template.js # Automated Node.js verification test suite
└── README.md           # Documentation, browser extension store publishing guide & tutorial
```

---

## 💻 Technical Capabilities & Best Practices

### 1. Manifest V3 Extension Standard
- **Manifest V3 Compliant:** Configured with modern `manifest_version: 3`, action popup entry (`index.html`), and declarative `permissions` (`storage`).
- **Strict Content Security Policy (CSP):** Enforces `"extension_pages": "script-src 'self'; object-src 'self';"` ensuring approval on strict Web Extension stores.

### 2. Dual Storage Engine
- **Cross-Browser State Persistence:** `js/main.js` automatically uses `chrome.storage.local` inside extension environments and gracefully falls back to standard `localStorage` when loaded as a website.

### 3. Responsive Popup & Fullscreen Layout
- **Fluid Layout:** Optimized with `min-width: 380px` and responsive auto-scaling for extension popup viewports as well as widescreen monitor displays.

---

## 🌐 Browser Compatibility Matrix

| Environment / Browser | Supported Versions | Extension Manifest | Notes |
| :--- | :--- | :--- | :--- |
| **Google Chrome** | Chrome 88+ | Manifest V3 | Full action popup, `chrome.storage` support |
| **Mozilla Firefox** | Firefox 109+ | Manifest V3 | Standard WebExtension API compliant |
| **Microsoft Edge** | Edge 88+ | Manifest V3 | Chromium extension architecture |
| **Apple Safari** | Safari 15.4+ / iOS 15+ | Manifest V3 | Safari Web Extension converter compatible |
| **Standalone Web** | All Modern Browsers | N/A | Pure static web page support |

---

## 🛒 Testing & Publishing to Browser Extension Stores

### 1. Local Developer Installation (Unpacked Extension)

#### **Google Chrome / Microsoft Edge / Brave**
1. Open browser and navigate to `chrome://extensions` (or `edge://extensions`).
2. Toggle **Developer mode** on in the top right corner.
3. Click **Load unpacked**.
4. Select the project root directory containing `manifest.json`.

#### **Mozilla Firefox**
1. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on...**.
3. Select `manifest.json` from the project folder.

---

### 2. Store Submission & Packaging Guide

#### **A. Chrome Web Store**
1. Zip the repository root files (`manifest.json`, `index.html`, `css/`, `js/`, `icons/`):
   ```bash
   zip -r extension.zip manifest.json index.html css/ js/ icons/
   ```
2. Register at the [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole).
3. Click **Add new item** and upload `extension.zip`.
4. Fill in store listing metadata, screenshots, and privacy policy, then submit for review.

#### **B. Mozilla Add-ons (AMO)**
1. Sign in to the [Mozilla Add-on Developer Hub](https://addons.mozilla.org/developers/).
2. Click **Submit a New Add-on**.
3. Upload `extension.zip`. AMO will automatically validate `manifest.json` and CSP compliance.
4. Complete listing description and submit for sign-off.

#### **C. Microsoft Edge Add-ons**
1. Register at the [Microsoft Partner Center](https://partner.microsoft.com/dashboard/microsoftedge).
2. Create a new extension submission and upload `extension.zip`.
3. Provide store listing details and submit for certification.

#### **D. Apple Safari Web Extensions**
1. Convert the extension using Xcode command line tools on macOS:
   ```bash
   xcrun safari-web-extension-converter . --project-name "WebLabStarter"
   ```
2. Build and run the generated Xcode project to test in Safari.
3. Submit through the [Apple Developer Program / App Store Connect](https://developer.apple.com/custom-context/extensions/).

---

## 🧪 Automated Testing

Verify template integrity and extension readiness using the included Node.js test script:

```bash
node test/verify-template.js
```

---

## 📄 License
Open source and available under the MIT License for learning, personal, and commercial extension projects.

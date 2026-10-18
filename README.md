# Modern Cross-Browser Web Starter & Educational Boilerplate ⚡

An optimized, lightweight, framework-agnostic front-end starter template engineered for maximum performance, accessibility (A11y), cross-browser compatibility, and educational mastery of web standards.

---

## 🌟 Key Highlights

- **🌐 Broad Cross-Browser Support:** Formatted and tested for seamless operation on Google Chrome, Mozilla Firefox, Apple Safari (macOS & iOS), Microsoft Edge, and Android mobile browsers.
- **⚡ High Performance & Zero Dependencies:** Pure HTML5, CSS3, and modern Vanilla JavaScript (ES6+). Zero heavy NPM frameworks or runtime render penalties.
- **🎨 Dark & Light Theme System:** Dynamic CSS custom properties supporting system default auto-detection (`prefers-color-scheme`) with persistent `localStorage` override.
- **♿ Accessibility (WCAG 2.1 AA Compliant):** Full keyboard navigation support, skip-to-content links, visible focus outlines, and screen-reader optimized ARIA roles.
- **📱 Responsive & Mobile-First:** Mobile-first layout system utilizing CSS Grid, Flexbox, and modern fluid typography with `clamp()`.
- **🎓 Interactive Educational Features:** Built-in tabbed learning modules, interactive self-test quiz widget, modal architecture dialog, and live code copy utility.

---

## 📁 Repository Structure

```text
.
├── index.html          # Semantic HTML5 document with structured sections
├── css/
│   └── styles.css      # CSS Custom Properties, reset, grid, components & animations
├── js/
│   └── main.js         # Vanilla JS modules (Theme manager, Quiz, Modal, Tabs, Mobile Nav)
└── README.md           # Documentation, browser support guide & learning concepts
```

---

## 💻 Technical Capabilities & Best Practices

### 1. HTML5 Semantics & Structure
- **Landmark Elements:** Structured using `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` for SEO optimization and screen-reader parser clarity.
- **Viewport Meta:** Includes `<meta name="viewport" content="width=device-width, initial-scale=1.0">` to prevent unwanted scaling anomalies on touch devices.

### 2. CSS3 Architecture & Optimization
- **CSS Custom Properties (Variables):** Standardized design tokens for colors, spacing, typography scales, border radii, shadows, and transition timings.
- **Universal Cross-Browser Reset:** Normalizes box sizing (`border-box`), margins, element defaults, and font smoothing (`-webkit-font-smoothing: antialiased`).
- **Fluid Typography:** Uses `clamp(min, preferred, max)` to dynamically scale text sizes across viewport ranges without choppy breakpoint jumps.

### 3. Vanilla JavaScript Functionality
- **Theme Persistence:** Stores user preference in `localStorage` while honoring system dark mode preferences when untouched.
- **Event Delegation:** Minimizes DOM memory overhead by attaching event listeners efficiently.
- **Modular Component Logic:** Encapsulated initializers (`initTheme`, `initQuiz`, `initModal`, `initTabs`) with guard checks for resilient execution.

---

## 🌐 Browser Compatibility Matrix

| Browser | Supported Versions | Notes |
| :--- | :--- | :--- |
| **Google Chrome** | Chrome 80+ | Full CSS Grid, Custom Properties, Web Storage |
| **Mozilla Firefox** | Firefox 75+ | Full CSS Grid, Custom Properties, Web Storage |
| **Apple Safari** | Safari 13+ / iOS Safari 13+ | Includes `-webkit-backdrop-filter` vendor prefixing |
| **Microsoft Edge** | Edge 80+ | Chromium engine optimized |
| **Mobile Browsers** | Android Chrome / iOS Safari | Tested on touch viewports & responsive breakpoints |

---

## 🚀 How to Use & Get Started

### Option 1: Serve Locally with Node.js
No build step is required! You can serve the static files with any HTTP server.

```bash
# Example using npx http-server
npx http-server . -p 3000
```
Open your browser and navigate to `http://localhost:3000`.

### Option 2: Live Server or Direct File Access
Simply open `index.html` in your web browser of choice.

---

## 📚 Learning & Extension Guide

This repository serves as a practical template for students and developers learning web development fundamentals:

1. **Customizing Design Tokens:** Edit variables in `css/styles.css` under the `:root` block to update colors, typography, or spacing globally.
2. **Adding Quiz Questions:** Update the `quizQuestions` array in `js/main.js` to create customized learning quizzes.
3. **Extending Tabs:** Add a new button in `index.html` within `tablist` with `aria-controls="tab-yourid"` and create a corresponding `tabpanel` block.

---

## 📄 License
Open source and available under the MIT License for learning, personal, and commercial projects.

/**
 * Automated Verification Script for WebLab Starter Template
 */

const fs = require('fs');
const path = require('path');

let totalTests = 0;
let passedTests = 0;

function assert(condition, message) {
    totalTests++;
    if (condition) {
        passedTests++;
        console.log(`  ✓ ${message}`);
    } else {
        console.error(`  ✗ FAIL: ${message}`);
    }
}

console.log('\n--- Starting WebLab Template Verification Suite ---\n');

// 1. Check Required Files
console.log('1. Verifying Core Project Files:');
const requiredFiles = [
    'index.html',
    'css/styles.css',
    'js/main.js',
    'manifest.json',
    'README.md',
    'icons/icon16.png',
    'icons/icon48.png',
    'icons/icon128.png'
];

requiredFiles.forEach(file => {
    const exists = fs.existsSync(path.join(__dirname, '..', file));
    assert(exists, `File exists: ${file}`);
});

// 2. HTML Structure & Accessibility Checks
console.log('\n2. Verifying HTML Accessibility & Markup Structure:');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

assert(html.includes('<!DOCTYPE html>'), 'Contains HTML5 Doctype');
assert(html.includes('lang="en"'), 'Contains lang attribute');
assert(html.includes('class="skip-link"'), 'Contains accessible skip link');
assert(html.includes('id="main-content"'), 'Contains main content anchor');
assert(html.includes('id="theme-toggle"'), 'Contains theme toggle button');
assert(html.includes('role="tablist"'), 'Contains ARIA tablist');
assert(html.includes('role="dialog"'), 'Contains accessible modal dialog');
assert(html.includes('script src="js/main.js" defer'), 'Includes deferred JavaScript execution');

// 3. CSS Checks
console.log('\n3. Verifying CSS Custom Properties & Responsiveness:');
const css = fs.readFileSync(path.join(__dirname, '..', 'css/styles.css'), 'utf8');

assert(css.includes(':root'), 'Contains CSS custom properties (:root)');
assert(css.includes('[data-theme="dark"]'), 'Contains dark theme overrides');
assert(css.includes('*, *::before, *::after'), 'Contains box-sizing reset');
assert(css.includes('@media'), 'Contains responsive media queries');
assert(css.includes('min-width: 360px'), 'Contains popup minimum width constraint');

// 4. JavaScript Checks
console.log('\n4. Verifying JavaScript Functionality & Browser Extension Fallbacks:');
const js = fs.readFileSync(path.join(__dirname, '..', 'js/main.js'), 'utf8');

assert(js.includes('DOMContentLoaded'), 'Uses DOMContentLoaded listener');
assert(js.includes('chrome.storage.local'), 'Includes chrome.storage.local for extensions');
assert(js.includes('localStorage.getItem'), 'Includes localStorage fallback for standard web');
assert(js.includes('matchMedia'), 'Includes system color scheme auto-detection');

// 5. Manifest V3 Checks
console.log('\n5. Verifying Manifest V3 Extension Rules:');
const manifestContent = fs.readFileSync(path.join(__dirname, '..', 'manifest.json'), 'utf8');
const manifest = JSON.parse(manifestContent);

assert(manifest.manifest_version === 3, 'Manifest version is 3');
assert(manifest.action && manifest.action.default_popup === 'index.html', 'Default action popup is index.html');
assert(manifest.permissions && manifest.permissions.includes('storage'), 'Includes storage permission');
assert(manifest.icons && manifest.icons['128'] === 'icons/icon128.png', 'Icons correctly configured');

console.log(`\n--- Test Results: ${passedTests}/${totalTests} Passed ---\n`);

if (passedTests !== totalTests) {
    process.exit(1);
} else {
    console.log('All template verification checks passed successfully!\n');
}

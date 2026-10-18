/**
 * Automated Verification Script for WebLab Starter Template (Alpine.js Enabled)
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

console.log('\n--- Starting WebLab Template Verification Suite (Alpine.js) ---\n');

// 1. Check Required Files
console.log('1. Verifying Core Project Files:');
const requiredFiles = [
    'index.html',
    'css/styles.css',
    'js/main.js',
    'js/alpine-csp.min.js',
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

// 2. HTML Structure & Alpine Directives
console.log('\n2. Verifying HTML Accessibility & Alpine Directives:');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

assert(html.includes('<!DOCTYPE html>'), 'Contains HTML5 Doctype');
assert(html.includes('x-data="appState"'), 'Contains Alpine x-data root component');
assert(html.includes('x-cloak'), 'Contains x-cloak attribute to prevent flicker');
assert(html.includes('script defer src="js/alpine-csp.min.js"'), 'Includes Alpine CSP build script tag');
assert(html.includes('x-model="searchQuery"'), 'Contains reactive feature search input');
assert(html.includes('x-for="feature in filteredFeatures"'), 'Contains Alpine reactive list rendering');

// 3. CSS Checks
console.log('\n3. Verifying CSS Custom Properties & Glassmorphism Rules:');
const css = fs.readFileSync(path.join(__dirname, '..', 'css/styles.css'), 'utf8');

assert(css.includes(':root'), 'Contains CSS custom properties (:root)');
assert(css.includes('[x-cloak]'), 'Contains [x-cloak] display rule');
assert(css.includes('.glass-card'), 'Contains glassmorphism styling (.glass-card)');
assert(css.includes('backdrop-filter'), 'Contains CSS backdrop-filter');

// 4. JavaScript Checks
console.log('\n4. Verifying Alpine.js Registration & Storage Persistence:');
const js = fs.readFileSync(path.join(__dirname, '..', 'js/main.js'), 'utf8');

assert(js.includes("alpine:init"), 'Registers alpine:init listener');
assert(js.includes("Alpine.data('appState'"), 'Defines Alpine.data appState component');
assert(js.includes('chrome.storage.local'), 'Includes chrome.storage.local for extensions');
assert(js.includes('localStorage.setItem'), 'Includes localStorage fallback for web');

// 5. Manifest V3 Checks
console.log('\n5. Verifying Manifest V3 Extension Rules:');
const manifestContent = fs.readFileSync(path.join(__dirname, '..', 'manifest.json'), 'utf8');
const manifest = JSON.parse(manifestContent);

assert(manifest.manifest_version === 3, 'Manifest version is 3');
assert(manifest.action && manifest.action.default_popup === 'index.html', 'Default action popup is index.html');
assert(manifest.permissions && manifest.permissions.includes('storage'), 'Includes storage permission');

console.log(`\n--- Test Results: ${passedTests}/${totalTests} Passed ---\n`);

if (passedTests !== totalTests) {
    process.exit(1);
} else {
    console.log('All template verification checks passed successfully!\n');
}

const fs = require('fs');
const path = require('path');

console.log('--- Beginning Template & Extension Verification Suite ---');

let errorCount = 0;

const assert = (condition, message) => {
    if (condition) {
        console.log(`✅ PASS: ${message}`);
    } else {
        console.error(`❌ FAIL: ${message}`);
        errorCount++;
    }
};

// 1. Verify File Existence
const rootFiles = [
    'index.html',
    'css/styles.css',
    'js/main.js',
    'README.md',
    'manifest.json',
    'icons/icon16.png',
    'icons/icon48.png',
    'icons/icon128.png'
];

rootFiles.forEach(file => {
    assert(fs.existsSync(path.join(__dirname, '..', file)), `File ${file} exists`);
});

// 2. Validate manifest.json Structure
const manifestPath = path.join(__dirname, '..', 'manifest.json');
try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert(manifest.manifest_version === 3, 'manifest.json uses manifest_version 3');
    assert(manifest.action && manifest.action.default_popup === 'index.html', 'manifest.json sets default_popup to index.html');
    assert(manifest.permissions && manifest.permissions.includes('storage'), 'manifest.json includes storage permission');
    assert(manifest.icons && manifest.icons['128'] === 'icons/icon128.png', 'manifest.json specifies 128px icon');
    assert(manifest.content_security_policy && manifest.content_security_policy.extension_pages, 'manifest.json specifies CSP for extension pages');
} catch (e) {
    assert(false, `manifest.json parsing failed: ${e.message}`);
}

// 3. Validate HTML Structure and Critical Tags
const htmlContent = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

assert(htmlContent.includes('<!DOCTYPE html>'), 'HTML contains <!DOCTYPE html>');
assert(htmlContent.includes('<html lang="en"'), 'HTML tag contains lang="en"');
assert(htmlContent.includes('<meta name="viewport"'), 'HTML includes responsive viewport meta tag');
assert(htmlContent.includes('<link rel="stylesheet" href="css/styles.css">'), 'HTML links css/styles.css stylesheet');
assert(htmlContent.includes('<script src="js/main.js" defer></script>'), 'HTML links js/main.js script with defer');
assert(htmlContent.includes('id="theme-toggle"'), 'HTML contains theme-toggle button');
assert(htmlContent.includes('id="quiz"'), 'HTML contains interactive quiz section');
assert(htmlContent.includes('id="learning-tabs"'), 'HTML contains learning tabs section');
assert(htmlContent.includes('id="modal-backdrop"'), 'HTML contains accessible modal backdrop');

// 4. Validate CSS Structural Rules and Modern Features
const cssContent = fs.readFileSync(path.join(__dirname, '..', 'css/styles.css'), 'utf8');

assert(cssContent.includes(':root {'), 'CSS defines :root custom properties');
assert(cssContent.includes('[data-theme="dark"]'), 'CSS defines dark mode theme overrides');
assert(cssContent.includes('box-sizing: border-box;'), 'CSS includes cross-browser box-sizing reset');
assert(cssContent.includes('min-width: 380px'), 'CSS includes extension popup min-width styling');
assert(cssContent.includes('@media'), 'CSS includes media queries for responsiveness');
assert(cssContent.includes('clamp('), 'CSS utilizes clamp() fluid typography');
assert(cssContent.includes(':focus-visible'), 'CSS includes keyboard accessibility focus-visible rules');

// 5. Validate JS Syntax and Required Extension Compatibility Modules
const jsContent = fs.readFileSync(path.join(__dirname, '..', 'js/main.js'), 'utf8');

assert(jsContent.includes('initTheme'), 'JS includes initTheme module');
assert(jsContent.includes('initMobileNav'), 'JS includes initMobileNav module');
assert(jsContent.includes('initTabs'), 'JS includes initTabs module');
assert(jsContent.includes('initQuiz'), 'JS includes initQuiz module');
assert(jsContent.includes('initModal'), 'JS includes initModal module');
assert(jsContent.includes('chrome.storage'), 'JS includes chrome.storage fallback for extension environment');

// Test JS execution using node syntax check
try {
    new Function(jsContent);
    assert(true, 'js/main.js is syntactically valid JavaScript');
} catch (e) {
    assert(false, `js/main.js syntax error: ${e.message}`);
}

console.log('-------------------------------------------');
if (errorCount === 0) {
    console.log('🎉 All verification tests passed successfully!');
    process.exit(0);
} else {
    console.error(`💥 Verification failed with ${errorCount} errors.`);
    process.exit(1);
}

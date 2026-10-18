/**
 * WebLab Starter — Minimal, Zero-Dependency Main Script
 * Cross-browser compatible (Web & Extension Popup)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Cross-Browser Theme Management (chrome.storage.local with localStorage fallback)
    const themeToggleBtn = document.getElementById('theme-toggle');

    const getStoredTheme = (callback) => {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            chrome.storage.local.get(['theme'], (result) => {
                callback(result && result.theme ? result.theme : null);
            });
        } else {
            callback(localStorage.getItem('theme'));
        }
    };

    const setStoredTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            chrome.storage.local.set({ theme });
        } else {
            localStorage.setItem('theme', theme);
        }
    };

    getStoredTheme((savedTheme) => {
        if (savedTheme) {
            setStoredTheme(savedTheme);
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setStoredTheme(prefersDark ? 'dark' : 'light');
        }
    });

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            setStoredTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // 2. Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-navigation');

    if (navToggle && primaryNav) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            primaryNav.classList.toggle('active');
        });
    }

    // 3. Learning Modules Tab Switcher
    const tabList = document.querySelector('.tab-list');
    if (tabList) {
        tabList.addEventListener('click', (e) => {
            const targetBtn = e.target.closest('.tab-btn');
            if (!targetBtn) return;

            const targetPanelId = targetBtn.getAttribute('aria-controls');

            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });

            document.querySelectorAll('.tab-panel').forEach(panel => {
                panel.classList.add('hidden');
            });

            targetBtn.classList.add('active');
            targetBtn.setAttribute('aria-selected', 'true');

            const activePanel = document.getElementById(targetPanelId);
            if (activePanel) {
                activePanel.classList.remove('hidden');
            }
        });
    }

    // 4. Modal Dialog Handlers
    const backdrop = document.getElementById('modal-backdrop');
    const openBtns = [document.getElementById('open-modal-btn'), document.getElementById('hero-modal-btn')];
    const closeBtns = [document.getElementById('close-modal-btn'), document.getElementById('modal-cancel-btn')];

    const toggleModal = (show) => {
        if (!backdrop) return;
        if (show) {
            backdrop.classList.remove('hidden');
            backdrop.setAttribute('aria-hidden', 'false');
        } else {
            backdrop.classList.add('hidden');
            backdrop.setAttribute('aria-hidden', 'true');
        }
    };

    openBtns.forEach(btn => btn && btn.addEventListener('click', () => toggleModal(true)));
    closeBtns.forEach(btn => btn && btn.addEventListener('click', () => toggleModal(false)));

    if (backdrop) {
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) toggleModal(false);
        });
    }

    // Dynamic Year Update
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});

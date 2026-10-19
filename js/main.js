/**
 * WebLab Starter — Alpine.js Reactive State Management (CSP Compliant)
 * Cross-browser compatible (Web & Manifest V3 Extension Popup)
 */

document.addEventListener('alpine:init', () => {
    Alpine.data('appState', () => ({
        theme: 'light',
        showModal: false,
        searchQuery: '',
        activeTab: 'html',
        features: [
            {
                id: 1,
                icon: '🌐',
                title: 'Cross-Browser Support',
                description: '100% compliant with standard DOM APIs for Chrome, Firefox, Safari, Edge, and Extension Popups.'
            },
            {
                id: 2,
                icon: '⚡',
                title: 'Alpine.js Reactivity',
                description: 'Declarative state management powered by Alpine.js CSP engine without unsafe-eval script rules.'
            },
            {
                id: 3,
                icon: '♿',
                title: 'A11y Accessibility',
                description: 'Full keyboard navigation, semantic HTML5 structure, ARIA compliance, and contrast-checked dark mode.'
            },
            {
                id: 4,
                icon: '🔒',
                title: 'Manifest V3 Security',
                description: 'Pre-configured with strict CSP policy rules ensuring frictionless publishing across extension stores.'
            },
            {
                id: 5,
                icon: '🎨',
                title: 'Glassmorphism Design',
                description: 'Modern visual styling with CSS custom properties, backdrop blur filters, and fluid color transitions.'
            },
            {
                id: 6,
                icon: '💾',
                title: 'Dual Preference Storage',
                description: 'Synchronizes preference state via chrome.storage.local with automatic localStorage fallback.'
            }
        ],

        init() {
            this.getStoredTheme((savedTheme) => {
                if (savedTheme) {
                    this.theme = savedTheme;
                } else {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    this.theme = prefersDark ? 'dark' : 'light';
                }
            });
        },

        get isDark() {
            return this.theme === 'dark';
        },

        get isLight() {
            return this.theme !== 'dark';
        },

        get isHtmlTab() {
            return this.activeTab === 'html';
        },

        get isCssTab() {
            return this.activeTab === 'css';
        },

        get isJsTab() {
            return this.activeTab === 'js';
        },

        get tabHtmlClass() {
            return this.isHtmlTab ? 'tab-btn active' : 'tab-btn';
        },

        get tabCssClass() {
            return this.isCssTab ? 'tab-btn active' : 'tab-btn';
        },

        get tabJsClass() {
            return this.isJsTab ? 'tab-btn active' : 'tab-btn';
        },

        get filteredFeatures() {
            if (!this.searchQuery || !this.searchQuery.trim()) {
                return this.features;
            }
            const query = this.searchQuery.toLowerCase();
            return this.features.filter(feature =>
                feature.title.toLowerCase().includes(query) ||
                feature.description.toLowerCase().includes(query)
            );
        },

        get hasNoFeatures() {
            return this.filteredFeatures.length === 0;
        },

        get currentYear() {
            return new Date().getFullYear();
        },

        toggleTheme() {
            this.theme = this.theme === 'dark' ? 'light' : 'dark';
            this.setStoredTheme(this.theme);
        },

        openModal() {
            this.showModal = true;
        },

        closeModal() {
            this.showModal = false;
        },

        selectHtmlTab() {
            this.activeTab = 'html';
        },

        selectCssTab() {
            this.activeTab = 'css';
        },

        selectJsTab() {
            this.activeTab = 'js';
        },

        getStoredTheme(callback) {
            if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
                chrome.storage.local.get(['theme'], (result) => {
                    callback(result && result.theme ? result.theme : null);
                });
            } else {
                callback(localStorage.getItem('theme'));
            }
        },

        setStoredTheme(theme) {
            if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
                chrome.storage.local.set({ theme });
            } else {
                localStorage.setItem('theme', theme);
            }
        }
    }));
});

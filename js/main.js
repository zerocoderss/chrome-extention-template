/**
 * Modern Cross-Browser Web Template JavaScript
 * Optimized Vanilla JS Module for Accessibility, Performance, and Interactive Learning
 */

document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------------------------
    // 1. Theme Management (Light / Dark Mode with System Preference Fallback)
    // --------------------------------------------------------------------------
    const initTheme = () => {
        const themeToggleBtn = document.getElementById('theme-toggle');
        if (!themeToggleBtn) return;

        // Helper to set item in chrome.storage or localStorage
        const saveStorage = (key, val) => {
            try {
                if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
                    chrome.storage.local.set({ [key]: val });
                }
            } catch (e) { /* ignore */ }
            try {
                localStorage.setItem(key, val);
            } catch (e) { /* ignore */ }
        };

        const applyTheme = (theme) => {
            document.documentElement.setAttribute('data-theme', theme);
            saveStorage('theme', theme);
        };

        // Retrieve stored theme with chrome.storage async fallback support
        const getPreferredTheme = (callback) => {
            if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
                chrome.storage.local.get(['theme'], (result) => {
                    if (result && result.theme) {
                        callback(result.theme);
                    } else {
                        const savedTheme = localStorage.getItem('theme');
                        if (savedTheme) {
                            callback(savedTheme);
                        } else {
                            const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                            callback(systemDark ? 'dark' : 'light');
                        }
                    }
                });
            } else {
                const savedTheme = localStorage.getItem('theme');
                if (savedTheme) {
                    callback(savedTheme);
                } else {
                    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                    callback(systemDark ? 'dark' : 'light');
                }
            }
        };

        // Initialize theme on start
        getPreferredTheme((theme) => {
            applyTheme(theme);
        });

        // Toggle theme on button click
        themeToggleBtn.addEventListener('click', () => {
            const activeTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
            applyTheme(newTheme);
        });

        // Listen for system theme preference changes across browsers
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem('theme')) {
                    applyTheme(e.matches ? 'dark' : 'light');
                }
            });
        }
    };

    // --------------------------------------------------------------------------
    // 2. Mobile Navigation Menu Toggle
    // --------------------------------------------------------------------------
    const initMobileNav = () => {
        const navToggle = document.getElementById('nav-toggle');
        const primaryNav = document.getElementById('primary-navigation');

        if (!navToggle || !primaryNav) return;

        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', (!isExpanded).toString());
            primaryNav.classList.toggle('is-open');
        });

        // Close mobile nav when clicking on a nav link
        primaryNav.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                primaryNav.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    };

    // --------------------------------------------------------------------------
    // 3. Tabbed Learning Modules Component
    // --------------------------------------------------------------------------
    const initTabs = () => {
        const tabList = document.querySelector('[role="tablist"]');
        if (!tabList) return;

        const tabs = tabList.querySelectorAll('[role="tab"]');

        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const targetTab = e.currentTarget;
                const targetPanelId = targetTab.getAttribute('aria-controls');

                // Deactivate all tabs
                tabs.forEach(t => {
                    t.setAttribute('aria-selected', 'false');
                    t.classList.remove('active');
                });

                // Hide all panels
                document.querySelectorAll('[role="tabpanel"]').forEach(panel => {
                    panel.classList.add('hidden');
                    panel.classList.remove('active');
                });

                // Activate selected tab
                targetTab.setAttribute('aria-selected', 'true');
                targetTab.classList.add('active');

                // Show target panel
                const targetPanel = document.getElementById(targetPanelId);
                if (targetPanel) {
                    targetPanel.classList.remove('hidden');
                    targetPanel.classList.add('active');
                }
            });
        });
    };

    // --------------------------------------------------------------------------
    // 4. Interactive Quiz / Practice Widget
    // --------------------------------------------------------------------------
    const initQuiz = () => {
        const quizQuestions = [
            {
                question: "Which CSS unit is best suited for responsive fluid typography?",
                options: ["px", "clamp() with rem/vw", "pt", "in"],
                correct: 1,
                explanation: "The `clamp(min, val, max)` function combined with `rem` or `vw` creates responsive fluid typography without requiring multiple media queries."
            },
            {
                question: "Why should `defer` be added to external JavaScript `<script>` tags in `<head>`?",
                options: [
                    "It delays execution until HTML parsing finishes, improving page load speed.",
                    "It renders the script synchronously.",
                    "It stops CSS execution.",
                    "It forces dark mode styling."
                ],
                correct: 0,
                explanation: "`defer` downloads the script in parallel with HTML parsing and executes it after the DOM is fully parsed, preventing layout blocking."
            },
            {
                question: "What is the primary benefit of standard HTML5 semantic elements?",
                options: [
                    "They speed up internet connection.",
                    "They enhance accessibility for screen readers, structure for SEO, and code maintainability.",
                    "They automatically compile JavaScript.",
                    "They replace all CSS styles."
                ],
                correct: 1,
                explanation: "Semantic tags (`<header>`, `<main>`, `<article>`, etc.) convey meaning to assistive technologies, search crawlers, and developers."
            }
        ];

        let currentQuestionIndex = 0;
        let score = 0;

        const questionText = document.getElementById('quiz-question-text');
        const progressText = document.getElementById('quiz-progress');
        const optionsContainer = document.getElementById('quiz-options');
        const feedbackBox = document.getElementById('quiz-feedback');
        const nextBtn = document.getElementById('quiz-next-btn');
        const resetBtn = document.getElementById('quiz-reset-btn');

        if (!questionText || !optionsContainer) return;

        const renderQuestion = () => {
            const currentQ = quizQuestions[currentQuestionIndex];
            progressText.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
            questionText.textContent = currentQ.question;

            optionsContainer.innerHTML = '';
            feedbackBox.className = 'quiz-feedback hidden';
            feedbackBox.textContent = '';
            nextBtn.classList.add('hidden');
            resetBtn.classList.add('hidden');

            currentQ.options.forEach((optText, index) => {
                const btn = document.createElement('button');
                btn.className = 'quiz-option-btn';
                btn.textContent = optText;
                btn.addEventListener('click', () => handleOptionClick(index));
                optionsContainer.appendChild(btn);
            });
        };

        const handleOptionClick = (selectedIndex) => {
            const currentQ = quizQuestions[currentQuestionIndex];
            const optionBtns = optionsContainer.querySelectorAll('.quiz-option-btn');

            // Disable all option buttons after answer selection
            optionBtns.forEach(btn => btn.disabled = true);

            if (selectedIndex === currentQ.correct) {
                score++;
                optionBtns[selectedIndex].classList.add('selected-correct');
                feedbackBox.className = 'quiz-feedback success';
                feedbackBox.textContent = `Correct! ${currentQ.explanation}`;
            } else {
                optionBtns[selectedIndex].classList.add('selected-incorrect');
                optionBtns[currentQ.correct].classList.add('selected-correct');
                feedbackBox.className = 'quiz-feedback error';
                feedbackBox.textContent = `Incorrect. ${currentQ.explanation}`;
            }

            feedbackBox.classList.remove('hidden');

            if (currentQuestionIndex + 1 < quizQuestions.length) {
                nextBtn.classList.remove('hidden');
            } else {
                resetBtn.classList.remove('hidden');
            }
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentQuestionIndex++;
                renderQuestion();
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                currentQuestionIndex = 0;
                score = 0;
                renderQuestion();
            });
        }

        renderQuestion();
    };

    // --------------------------------------------------------------------------
    // 5. Accessible Modal Dialog Component
    // --------------------------------------------------------------------------
    const initModal = () => {
        const openBtn = document.getElementById('open-modal-btn');
        const closeBtn = document.getElementById('close-modal-btn');
        const cancelBtn = document.getElementById('modal-cancel-btn');
        const backdrop = document.getElementById('modal-backdrop');

        if (!openBtn || !backdrop) return;

        const openModal = () => {
            backdrop.classList.remove('hidden');
            backdrop.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Prevent page scrolling behind modal
            closeBtn?.focus();
        };

        const closeModal = () => {
            backdrop.classList.add('hidden');
            backdrop.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            openBtn.focus();
        };

        openBtn.addEventListener('click', openModal);
        closeBtn?.addEventListener('click', closeModal);
        cancelBtn?.addEventListener('click', closeModal);

        // Close on backdrop click
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closeModal();
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) {
                closeModal();
            }
        });
    };

    // --------------------------------------------------------------------------
    // 6. Code Copy Snippet Helper
    // --------------------------------------------------------------------------
    const initCodeCopy = () => {
        const copyBtn = document.getElementById('copy-code-btn');
        const codeSnippet = document.getElementById('snippet-code');

        if (!copyBtn || !codeSnippet) return;

        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(codeSnippet.textContent);
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            } catch (err) {
                copyBtn.textContent = 'Failed';
            }
        });
    };

    // --------------------------------------------------------------------------
    // 7. Dynamic Year Update
    // --------------------------------------------------------------------------
    const initFooterYear = () => {
        const yearSpan = document.getElementById('current-year');
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }
    };

    // Initialize all modules
    initTheme();
    initMobileNav();
    initTabs();
    initQuiz();
    initModal();
    initCodeCopy();
    initFooterYear();
});

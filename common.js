/**
 * Famral - Common Navbar & Footer System
 * File: common.js
 * 
 * Provides centralized markup, styling, and interactive behaviors
 * for the global Navigation Bar and Footer across all Famral pages.
 */

(function () {
    'use strict';

    // 1. Common CSS Styles for Navbar & Footer
    const commonStyles = `
        /* Famral Common CSS Variables Fallback */
        :root {
            --primary-color: #0067b8;
            --primary-hover: #005da6;
            --primary-light: #eff6ff;
            --text-dark: #111827;
            --text-medium: #374151;
            --text-light: #6b7280;
            --border-color: #e5e7eb;
            --surface-color: #f8fafc;
            --surface-card: #ffffff;
            --cm-navy: #0e1446;
            --cm-navy-deep: #060b33;
            --cm-cobalt: #2447d6;
            --cm-cobalt-hover: #1c36b0;
            --cm-cobalt-soft: #eef1ff;
            --cm-saffron: #ffcc22;
            --cm-saffron-hover: #ffd64f;
        }

        /* Navbar Layout & Styling */
        nav.navbar {
            background: rgba(255, 255, 255, 0.94);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-bottom: 1px solid #e2e6ef;
            box-shadow: 0 2px 14px -8px rgba(14, 20, 70, 0.14);
            padding: 0.65rem 0;
            position: sticky;
            top: 0;
            z-index: 1000;
            width: 100%;
            box-sizing: border-box;
        }

        nav.navbar .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1260px;
            margin: 0 auto;
            padding: 0 1.5rem;
            width: 100%;
            box-sizing: border-box;
            gap: 1rem;
        }

        nav.navbar .nav-logo {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            font-weight: 800;
            font-size: 1.28rem;
            color: var(--cm-navy);
            text-decoration: none;
            letter-spacing: -0.02em;
            flex-shrink: 0;
        }

        nav.navbar .nav-logo img {
            width: 32px;
            height: 32px;
            display: block;
            border-radius: 8px;
        }

        nav.navbar .nav-links-wrapper {
            display: flex;
            gap: 0.2rem;
            align-items: center;
            flex-wrap: nowrap;
        }

        nav.navbar .nav-item.dropdown {
            position: relative;
        }

        nav.navbar .nav-link {
            background: none;
            border: none;
            cursor: pointer;
            font-family: inherit;
            font-size: 0.87rem;
            color: #1f2544;
            display: inline-flex;
            align-items: center;
            gap: 0.28rem;
            padding: 0.45rem 0.68rem;
            font-weight: 600;
            border-radius: 9999px;
            transition: background-color 0.15s ease, color 0.15s ease;
            height: 36px;
            white-space: nowrap;
            text-decoration: none;
            box-sizing: border-box;
        }

        nav.navbar .nav-link:hover,
        nav.navbar .nav-link.active {
            background-color: var(--cm-cobalt-soft);
            color: var(--cm-cobalt);
        }

        nav.navbar .nav-cta-pill,
        nav.navbar .nav-cta-pill:visited {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.35rem;
            margin-left: 0.35rem;
            padding: 0.48rem 1rem;
            height: 36px;
            border-radius: 9999px;
            background: var(--cm-navy);
            color: #ffffff;
            font-size: 0.84rem;
            font-weight: 700;
            letter-spacing: -0.01em;
            white-space: nowrap;
            text-decoration: none;
            box-shadow: 0 6px 16px -8px rgba(14, 20, 70, 0.5);
            transition: background-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
            box-sizing: border-box;
            flex-shrink: 0;
        }

        nav.navbar .nav-cta-pill:hover,
        nav.navbar .nav-cta-pill.active {
            background: var(--cm-cobalt);
            color: #ffffff;
            transform: translateY(-1px);
            box-shadow: 0 10px 20px -10px rgba(36, 71, 214, 0.55);
        }

        nav.navbar .nav-cta-arrow {
            transition: transform 0.16s ease;
        }

        nav.navbar .nav-cta-pill:hover .nav-cta-arrow {
            transform: translateX(2px);
        }

        /* Dropdown Menus */
        nav.navbar .dropdown-menu {
            display: none;
            position: absolute;
            top: calc(100% + 0.45rem);
            left: 0;
            background: #ffffff;
            background-color: #ffffff;
            border: 1px solid #e2e6ef;
            border-radius: 14px;
            padding: 0.4rem;
            box-shadow: 0 20px 44px -14px rgba(14, 20, 70, 0.28), 0 6px 14px -4px rgba(14, 20, 70, 0.1);
            z-index: 1200;
            isolation: isolate;
            min-width: 264px;
            max-height: 480px;
            overflow-y: auto;
            scrollbar-width: thin;
            scrollbar-color: #cbd5e1 transparent;
            opacity: 1;
            animation: famralFadeIn 0.14s ease-out;
        }

        nav.navbar .dropdown-menu::-webkit-scrollbar,
        nav.navbar .nav-links-wrapper::-webkit-scrollbar {
            width: 6px;
        }

        nav.navbar .dropdown-menu::-webkit-scrollbar-track,
        nav.navbar .nav-links-wrapper::-webkit-scrollbar-track {
            background: transparent;
        }

        nav.navbar .dropdown-menu::-webkit-scrollbar-thumb,
        nav.navbar .nav-links-wrapper::-webkit-scrollbar-thumb {
            background-color: #cbd5e1;
            border-radius: 999px;
        }

        nav.navbar .dropdown-menu.show {
            display: block;
        }

        @media (min-width: 961px) {
            nav.navbar .nav-item.dropdown:nth-last-child(-n+3) .dropdown-menu {
                left: auto;
                right: 0;
            }
        }

        .dropdown-toggle .famral-icon {
            transition: transform 0.16s ease;
            transform-origin: center center;
            pointer-events: none;
            display: inline-flex;
            flex-shrink: 0;
        }

        .dropdown-toggle[aria-expanded="true"] .famral-icon {
            transform: rotate(180deg);
        }

        nav.navbar .dropdown-menu a {
            display: block;
            padding: 0.58rem 0.9rem;
            font-size: 0.86rem;
            font-weight: 500;
            color: #36415c;
            text-align: left;
            text-decoration: none;
            border-radius: 9px;
            transition: background-color 0.12s ease, color 0.12s ease;
            border-bottom: none;
            margin-bottom: 2px;
        }

        nav.navbar .dropdown-menu a:last-child {
            margin-bottom: 0;
        }

        nav.navbar .dropdown-menu a:hover,
        nav.navbar .dropdown-menu a.active {
            background-color: var(--cm-cobalt-soft);
            color: var(--cm-cobalt);
        }

        @keyframes famralFadeIn {
            from {
                transform: translateY(4px);
            }
            to {
                transform: translateY(0);
            }
        }

        /* Mobile Hamburger Toggle */
        .nav-toggle {
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--text-dark);
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 6px;
            align-items: center;
            justify-content: center;
            min-width: 44px;
            min-height: 44px;
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
            transition: background-color 0.15s ease, color 0.15s ease;
        }

        .nav-toggle:hover,
        .nav-toggle:focus-visible {
            background-color: var(--primary-light, #eff6ff);
            color: var(--primary-color, #0067b8);
            outline: none;
        }

        .nav-toggle svg {
            pointer-events: none;
        }

        /* Footer Layout & Styling */
        footer.site-footer {
            background: linear-gradient(180deg, var(--cm-navy) 0%, var(--cm-navy-deep) 100%);
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            color: #cbd5e1;
            padding: 3.1rem 0 1.4rem;
            margin-top: auto;
            width: 100%;
            box-sizing: border-box;
        }

        footer.site-footer .container {
            max-width: 1260px;
            margin: 0 auto;
            padding: 0 1.5rem;
            box-sizing: border-box;
        }

        footer.site-footer .footer-brand-strip {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 1rem;
            padding-bottom: 1.75rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        footer.site-footer .footer-brand-left {
            display: flex;
            align-items: center;
            gap: 0.85rem;
        }

        footer.site-footer .footer-brand-mark {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            background: #ffffff;
            padding: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }

        footer.site-footer .footer-brand-mark img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
        }

        footer.site-footer .footer-brand-title {
            font-weight: 800;
            font-size: 1.1rem;
            color: #ffffff;
            letter-spacing: -0.015em;
            line-height: 1.2;
        }

        footer.site-footer .footer-brand-sub {
            font-size: 0.8rem;
            color: #9fb0d6;
            margin-top: 0.12rem;
        }

        footer.site-footer .footer-pill-cta {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            padding: 0.52rem 1.05rem;
            border-radius: 9999px;
            background: var(--cm-saffron);
            color: var(--cm-navy);
            font-weight: 700;
            font-size: 0.82rem;
            text-decoration: none;
            transition: background-color 0.15s ease, transform 0.15s ease;
        }

        footer.site-footer .footer-pill-cta:hover {
            background: var(--cm-saffron-hover);
            transform: translateY(-1px);
            color: var(--cm-navy);
        }

        footer.site-footer .footer-links-grid {
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 1.5rem;
            margin-bottom: 1.85rem;
        }

        footer.site-footer .footer-links-grid h4 {
            margin-bottom: 0.72rem;
            font-size: 0.78rem;
            color: #ffffff;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
        }

        footer.site-footer .footer-links-grid ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        footer.site-footer .footer-links-grid ul li {
            margin-bottom: 0.42rem;
            line-height: 1.38;
        }

        footer.site-footer .footer-links-grid a {
            color: #a5b4d4;
            transition: color 0.15s ease;
            font-size: 0.84rem;
            text-decoration: none;
        }

        footer.site-footer .footer-links-grid a:hover {
            color: var(--cm-saffron);
            text-decoration: underline;
        }

        footer.site-footer .footer-links-grid a.footer-highlight-link {
            color: var(--cm-saffron);
            font-weight: 700;
            white-space: nowrap;
        }

        footer.site-footer .footer-content {
            border-top: 1px solid rgba(255, 255, 255, 0.12);
            padding-top: 1.25rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 0.85rem;
            color: #94a3b8;
            font-size: 0.83rem;
        }

        footer.site-footer .footer-bottom-links {
            display: flex;
            gap: 0.75rem;
            align-items: center;
            flex-wrap: wrap;
        }

        footer.site-footer .footer-bottom-links a {
            color: #a5b4d4;
            text-decoration: none;
            transition: color 0.15s ease;
        }

        footer.site-footer .footer-bottom-links a:hover {
            color: #ffffff;
            text-decoration: underline;
        }

        footer.site-footer .footer-bottom-links .sep {
            color: rgba(255, 255, 255, 0.25);
        }

        footer.site-footer .back-to-top {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.16);
            border-radius: 9999px;
            padding: 0.38rem 0.85rem;
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.8rem;
            font-weight: 600;
            text-decoration: none;
            transition: background-color 0.15s ease, border-color 0.15s ease;
            cursor: pointer;
        }

        footer.site-footer .back-to-top:hover {
            background: rgba(255, 255, 255, 0.16);
            border-color: rgba(255, 255, 255, 0.3);
            color: var(--cm-saffron);
        }

        /* SVG Icon Utilities */
        .famral-icon {
            width: 1em;
            height: 1em;
            vertical-align: middle;
            display: inline-block;
            fill: none;
            stroke: currentColor;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
            footer.site-footer .footer-links-grid {
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 1.75rem;
            }
        }

        @media (max-width: 768px) {
            footer.site-footer .footer-links-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 1.6rem 1.25rem;
            }

            footer.site-footer .footer-links-grid > div:last-child {
                grid-column: 1 / -1;
            }

            footer.site-footer .footer-links-grid > div:last-child ul {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                column-gap: 1.25rem;
            }
        }

        @media (min-width: 961px) and (max-width: 1180px) {
            nav.navbar .nav-container {
                padding: 0 1rem;
                gap: 0.5rem;
            }
            nav.navbar .nav-link {
                padding: 0.4rem 0.48rem;
                font-size: 0.82rem;
                gap: 0.2rem;
            }
            nav.navbar .nav-links-wrapper {
                gap: 0.08rem;
            }
            nav.navbar .nav-cta-pill {
                padding: 0.42rem 0.78rem;
                font-size: 0.8rem;
                margin-left: 0.2rem;
            }
        }

        @media (max-width: 960px) {
            nav.navbar {
                padding: 0.5rem 0;
            }

            nav.navbar .nav-container {
                padding: 0 1rem;
            }

            .nav-toggle {
                display: inline-flex;
            }

            nav.navbar .nav-links-wrapper {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                width: 100%;
                background: #ffffff;
                flex-direction: column;
                align-items: stretch;
                padding: 0.75rem 1rem 1.25rem;
                border-bottom: 2px solid #e2e6ef;
                box-shadow: 0 16px 32px rgba(14, 20, 70, 0.16);
                gap: 0.35rem;
                max-height: calc(100vh - 65px);
                max-height: calc(100dvh - 65px);
                overflow-y: auto;
                scrollbar-width: thin;
                scrollbar-color: #cbd5e1 transparent;
                -webkit-overflow-scrolling: touch;
                overscroll-behavior: contain;
                z-index: 1001;
                box-sizing: border-box;
            }

            nav.navbar .nav-links-wrapper.active {
                display: flex;
            }

            nav.navbar .nav-item.dropdown {
                width: 100%;
                position: relative;
            }

            nav.navbar .nav-link {
                width: 100%;
                height: auto !important;
                min-height: 44px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0.7rem 0.85rem;
                font-size: 0.96rem;
                border-radius: 10px;
                white-space: normal;
                touch-action: manipulation;
                -webkit-tap-highlight-color: transparent;
                box-sizing: border-box;
            }

            nav.navbar .nav-cta-pill,
            nav.navbar .nav-cta-pill:visited {
                width: 100%;
                height: 44px;
                margin: 0.5rem 0 0;
                padding: 0.72rem 1rem;
                font-size: 0.94rem;
            }

            .dropdown-toggle {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }

            .dropdown-toggle .famral-icon {
                width: 14px;
                height: 14px;
            }

            .dropdown-toggle[aria-expanded="true"] {
                background-color: var(--cm-cobalt-soft);
                color: var(--cm-cobalt);
                font-weight: 700;
            }

            nav.navbar .dropdown-menu {
                position: static !important;
                top: auto;
                left: auto;
                right: auto;
                float: none;
                width: 100% !important;
                min-width: 0 !important;
                max-width: 100% !important;
                max-height: none;
                box-shadow: none;
                border: 1px solid #e2e6ef;
                background-color: #f4f5fa;
                border-radius: 12px;
                padding: 0.3rem;
                margin: 0.35rem 0 0.5rem 0;
                box-sizing: border-box;
                overflow: hidden;
                animation: none;
            }

            nav.navbar .dropdown-menu.show {
                display: block !important;
            }

            nav.navbar .dropdown-menu a {
                display: block;
                padding: 0.65rem 0.9rem;
                font-size: 0.9rem;
                line-height: 1.4;
                color: #36415c;
                text-align: left;
                text-decoration: none;
                border-radius: 8px;
                border-bottom: none;
                white-space: normal;
                word-break: break-word;
                min-height: 40px;
                box-sizing: border-box;
                touch-action: manipulation;
                -webkit-tap-highlight-color: transparent;
            }

            nav.navbar .dropdown-menu a:hover,
            nav.navbar .dropdown-menu a:focus-visible,
            nav.navbar .dropdown-menu a.active {
                background-color: #e8edfd;
                color: var(--cm-cobalt);
            }
        }

        @media (max-width: 540px) {
            footer.site-footer {
                padding: 2.2rem 0 1.2rem;
            }

            footer.site-footer .footer-links-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 1.35rem 1rem;
            }

            footer.site-footer .footer-links-grid a {
                font-size: 0.81rem;
            }

            footer.site-footer .footer-links-grid a.footer-highlight-link {
                font-size: 0.77rem;
                white-space: nowrap;
            }

            footer.site-footer .footer-content {
                flex-direction: column;
                align-items: center;
                text-align: center;
            }
        }
    `;

    // 2. Navbar HTML Template
    const navbarTemplate = `
    <nav class="navbar" aria-label="Main navigation">
        <div class="nav-container">
            <!-- Logo -->
            <a href="https://www.famral.com/" class="nav-logo">
                <img src="/image/famral.webp" alt="Famral Logo" width="32" height="32">
                Famral
            </a>

            <!-- Mobile Menu Toggle Button -->
            <button type="button" class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false" aria-controls="navLinks">
                <svg class="famral-icon icon-bars" style="width: 24px; height: 24px;" viewBox="0 0 24 24" stroke-width="2">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
                <svg class="famral-icon icon-times" style="width: 24px; height: 24px; display: none;" viewBox="0 0 24 24" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>

            <!-- Navigation Links -->
            <div class="nav-links-wrapper" id="navLinks">
                <a href="/" class="nav-link">Home</a>

                <!-- Practice Dropdown -->
                <div class="nav-item dropdown">
                    <button type="button" class="nav-link dropdown-toggle" aria-haspopup="true" aria-expanded="false">
                        Practice
                        <svg class="famral-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24" stroke-width="2.5">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    <div class="dropdown-menu">
                        <a href="/exam/jee-main/test-series">JEE Main Test Series</a>
                        <a href="/exam/jee-main/mock-test">JEE Main Mock Test</a>
                        <a href="/exam/jee-advanced/test-series">JEE Advanced Test Series</a>
                        <a href="/exam/jee-advanced/mock-test">JEE Advanced Mock Test</a>
                        <a href="/exam/bitsat/test-series">BITSAT Test Series</a>
                        <a href="/exam/bitsat/mock-test">BITSAT Mock Test</a>
                        <a href="/practice/mock-tests">All Mock Tests</a>
                        <a href="/practice" style="font-weight: 600; color: var(--primary-color, #0067b8); background: var(--surface-color, #f8fafc);">Practice Overview &rarr;</a>
                    </div>
                </div>

                <a href="/notes" class="nav-link">Notes</a>

                <!-- Predictors Dropdown -->
                <div class="nav-item dropdown">
                    <button type="button" class="nav-link dropdown-toggle" aria-haspopup="true" aria-expanded="false">
                        Predictors
                        <svg class="famral-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24" stroke-width="2.5">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    <div class="dropdown-menu">
                        <a href="/college-predictor">College Predictors (50+)</a>
                        <a href="/rank-predictor">Rank Predictors</a>
                        <a href="/percentile-predictor">Percentile Predictors</a>
                        <a href="/exam/jee-main/college-predictor">JEE Main College Predictor</a>
                        <a href="/exam/jee-advanced/college-predictor">JEE Advanced College Predictor</a>
                        <a href="/exam/bitsat/college-predictor">BITSAT College Predictor</a>
                        <a href="/exam/cuet/college-predictor">CUET College Predictor</a>
                    </div>
                </div>

                <!-- Navigator Dropdown -->
                <div class="nav-item dropdown">
                    <button type="button" class="nav-link dropdown-toggle" aria-haspopup="true" aria-expanded="false">
                        Navigator
                        <svg class="famral-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24" stroke-width="2.5">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    <div class="dropdown-menu">
                        <a href="/navigator/josaa-choice-builder">JoSAA Choice List Builder</a>
                        <a href="/counselling/josaa">JoSAA Counselling Guide</a>
                        <a href="/counselling/csab">CSAB Counselling Guide</a>
                        <a href="/navigator" style="font-weight: 600; color: var(--primary-color, #0067b8); background: var(--surface-color, #f8fafc);">Navigator Overview &rarr;</a>
                    </div>
                </div>

                <!-- Counselling Dropdown -->
                <div class="nav-item dropdown">
                    <button type="button" class="nav-link dropdown-toggle" aria-haspopup="true" aria-expanded="false">
                        Counselling
                        <svg class="famral-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24" stroke-width="2.5">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    <div class="dropdown-menu">
                        <a href="/counselling/josaa">JoSAA Counselling</a>
                        <a href="/counselling/csab">CSAB Special Rounds</a>
                        <a href="/counselling/uptac">UPTAC Counselling</a>
                        <a href="/counselling/reap">REAP Rajasthan</a>
                        <a href="/counselling/tnea">TNEA Tamil Nadu</a>
                        <a href="/counselling/mp-dte">MP DTE Counselling</a>
                        <a href="/counselling/acpc">ACPC Gujarat</a>
                        <a href="/counselling" style="font-weight: 600; color: var(--primary-color, #0067b8); background: var(--surface-color, #f8fafc);">View All Counselling Guides &rarr;</a>
                    </div>
                </div>

                <!-- Exams Dropdown -->
                <div class="nav-item dropdown">
                    <button type="button" class="nav-link dropdown-toggle" aria-haspopup="true" aria-expanded="false">
                        Exams
                        <svg class="famral-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24" stroke-width="2.5">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    <div class="dropdown-menu">
                        <a href="/exams#active-registrations" style="font-weight: 600; color: #059669; background: #ecfdf5;">Active 2027 Registrations</a>
                        <a href="/exam/jee-main">JEE Main</a>
                        <a href="/exam/jee-advanced">JEE Advanced</a>
                        <a href="/exam/bitsat">BITSAT</a>
                        <a href="/exam/mht-cet">MHT CET</a>
                        <a href="/exam/kcet">KCET</a>
                        <a href="/exam/comedk">COMEDK</a>
                        <a href="/exam/wbjee">WBJEE</a>
                        <a href="/exams" style="font-weight: 700; color: #2447d6; background: #eef1ff;">View All Entrance Exams &rarr;</a>
                    </div>
                </div>

                <a href="/practice" class="nav-cta-pill">Start Free <span class="nav-cta-arrow" aria-hidden="true">&rarr;</span></a>
            </div>
        </div>
    </nav>
    `;

    // 3. Footer HTML Template
    const footerTemplate = `
    <footer class="site-footer">
        <div class="container">
            <div class="footer-brand-strip">
                <div class="footer-brand-left">
                    <div class="footer-brand-mark">
                        <img src="/image/famral.webp" alt="Famral Logo" width="30" height="30">
                    </div>
                    <div>
                        <div class="footer-brand-title">Famral</div>
                        <div class="footer-brand-sub">Mock Tests, Revision Notes, Predictors &amp; Counselling &bull; 2027 Cycle</div>
                    </div>
                </div>
                <a href="/college-predictor" class="footer-pill-cta">Explore 50+ Predictors &rarr;</a>
            </div>
            <div class="footer-links-grid">

                <!-- Col 1: Platforms & Hubs -->
                <div>
                    <h4>Platforms</h4>
                    <ul>
                        <li><a href="/practice">Famral Practice</a></li>
                        <li><a href="/notes">Famral Notes</a></li>
                        <li><a href="/navigator">Famral Navigator</a></li>
                        <li><a href="/exam/jee-main/test-series">JEE Main Test Series</a></li>
                        <li><a href="/exam/jee-advanced/test-series">JEE Advanced Test Series</a></li>
                        <li><a href="/exam/bitsat/test-series">BITSAT Test Series</a></li>
                        <li><a href="/exams">All Entrance Exams</a></li>
                        <li><a href="/counselling" class="footer-highlight-link">Counselling Hub &rarr;</a></li>
                    </ul>
                </div>

                <!-- Col 2: College Predictors -->
                <div>
                    <h4>College Predictors</h4>
                    <ul>
                        <li><a href="/exam/jee-main/college-predictor">JEE Main Predictor</a></li>
                        <li><a href="/exam/jee-advanced/college-predictor">JEE Advanced Predictor</a></li>
                        <li><a href="/exam/cuet/college-predictor">CUET UG Predictor</a></li>
                        <li><a href="/exam/mht-cet/college-predictor">MHT CET Predictor</a></li>
                        <li><a href="/exam/comedk/college-predictor">COMEDK Predictor</a></li>
                        <li><a href="/exam/kcet/college-predictor">KCET Predictor</a></li>
                        <li><a href="/exam/wbjee/college-predictor">WBJEE Predictor</a></li>
                        <li><a href="/college-predictor" class="footer-highlight-link">All College Predictors&nbsp;&rarr;</a></li>
                    </ul>
                </div>

                <!-- Col 3: Rank & Percentile -->
                <div>
                    <h4>Rank &amp; Percentile</h4>
                    <ul>
                        <li><a href="/exam/jee-main/rank-predictor">JEE Main Rank</a></li>
                        <li><a href="/exam/jee-advanced/rank-predictor">JEE Advanced Rank</a></li>
                        <li><a href="/exam/cuet/rank-predictor">CUET Rank Predictor</a></li>
                        <li><a href="/exam/mht-cet/rank-predictor">MHT CET Rank</a></li>
                        <li><a href="/exam/jee-main/percentile-predictor">JEE Main Percentile</a></li>
                        <li><a href="/exam/cat/percentile-predictor">CAT Percentile</a></li>
                        <li><a href="/rank-predictor" class="footer-highlight-link">All Rank Predictors &rarr;</a></li>
                        <li><a href="/percentile-predictor" class="footer-highlight-link">Percentile Predictors &rarr;</a></li>
                    </ul>
                </div>

                <!-- Col 4: Top Exams 2027 -->
                <div>
                    <h4>Exams 2027</h4>
                    <ul>
                        <li><a href="/exam/jee-main">JEE Main 2027</a></li>
                        <li><a href="/exam/jee-advanced">JEE Advanced 2027</a></li>
                        <li><a href="/exam/bitsat">BITSAT 2027</a></li>
                        <li><a href="/exam/viteee">VITEEE 2027</a></li>
                        <li><a href="/exam/srmjeee">SRMJEEE 2027</a></li>
                        <li><a href="/exam/comedk">COMEDK 2027</a></li>
                        <li><a href="/exam/mht-cet">MHT CET 2027</a></li>
                        <li><a href="/exams" class="footer-highlight-link">View All Exams &rarr;</a></li>
                    </ul>
                </div>

                <!-- Col 5: Counselling 2027 -->
                <div>
                    <h4>Counselling 2027</h4>
                    <ul>
                        <li><a href="/counselling/josaa">JoSAA 2027</a></li>
                        <li><a href="/counselling/csab">CSAB Special 2027</a></li>
                        <li><a href="/counselling/reap">REAP 2027</a></li>
                        <li><a href="/counselling/tnea">TNEA 2027</a></li>
                        <li><a href="/counselling/uptac">UPTAC 2027</a></li>
                        <li><a href="/counselling/jac-delhi">JAC Delhi 2027</a></li>
                        <li><a href="/counselling/mp-dte">MP DTE 2027</a></li>
                        <li><a href="/counselling" class="footer-highlight-link">All Counselling &rarr;</a></li>
                    </ul>
                </div>

            </div>

            <div class="footer-content">
                <p>&copy; <span id="current-year"></span> Famral. All Rights Reserved.</p>
                <div class="footer-bottom-links">
                    <a href="/about">About Us</a>
                    <span class="sep">|</span>
                    <a href="/privacy">Privacy Policy</a>
                    <span class="sep">|</span>
                    <a href="/terms">Terms &amp; Conditions</a>
                    <span class="sep">|</span>
                    <a href="/contact">Contact Us</a>
                </div>
                <p><a href="#" class="back-to-top">Back to Top <svg class="famral-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24" stroke-width="2.5"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg></a></p>
            </div>
        </div>
    </footer>
    `;

    // 4. Inject Styles
    function injectStyles() {
        if (!document.getElementById('famral-common-styles')) {
            const style = document.createElement('style');
            style.id = 'famral-common-styles';
            style.textContent = commonStyles;
            document.head.appendChild(style);
        }
    }

    // 5. Inject or Replace Navbar
    function injectNavbar() {
        const placeholder = document.getElementById('navbar-placeholder') || document.querySelector('[data-common-navbar]');
        const existingNav = document.querySelector('nav.navbar');

        const wrapper = document.createElement('div');
        wrapper.innerHTML = navbarTemplate.trim();
        const newNav = wrapper.firstChild;

        if (placeholder) {
            placeholder.replaceWith(newNav);
        } else if (existingNav) {
            existingNav.replaceWith(newNav);
        } else {
            document.body.insertAdjacentElement('afterbegin', newNav);
        }
    }

    // 6. Inject or Replace Footer
    function injectFooter() {
        const placeholder = document.getElementById('footer-placeholder') || document.querySelector('[data-common-footer]');
        const existingFooter = document.querySelector('footer.site-footer');

        const wrapper = document.createElement('div');
        wrapper.innerHTML = footerTemplate.trim();
        const newFooter = wrapper.firstChild;

        if (placeholder) {
            placeholder.replaceWith(newFooter);
        } else if (existingFooter) {
            existingFooter.replaceWith(newFooter);
        } else {
            document.body.appendChild(newFooter);
        }
    }

    // 7. Initialize Interactive Events
    function initInteractivity() {
        // Mobile Toggle Elements
        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links-wrapper');
        const iconBars = navToggle ? navToggle.querySelector('.icon-bars') : null;
        const iconTimes = navToggle ? navToggle.querySelector('.icon-times') : null;
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

        function setMobileNavOpen(isOpen) {
            if (!navToggle || !navLinks) return;
            navLinks.classList.toggle('active', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (iconBars && iconTimes) {
                iconBars.style.display = isOpen ? 'none' : 'inline-block';
                iconTimes.style.display = isOpen ? 'inline-block' : 'none';
            }
            if (!isOpen) {
                // When mobile menu closes, also close all open dropdowns
                closeAllDropdowns();
            }
        }

        function closeAllDropdowns() {
            document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
                menu.classList.remove('show');
            });
            dropdownToggles.forEach(toggle => {
                toggle.setAttribute('aria-expanded', 'false');
            });
        }

        if (navToggle && navLinks) {
            navToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const isCurrentlyActive = navLinks.classList.contains('active');
                setMobileNavOpen(!isCurrentlyActive);
            });

            // Close mobile menu on clicking any navigation link
            navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    if (navLinks.classList.contains('active')) {
                        setMobileNavOpen(false);
                    }
                });
            });
        }

        // Dropdown Menus
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const menu = toggle.nextElementSibling;
                const isCurrentlyOpen = menu && menu.classList.contains('show');

                // Close all other dropdowns and reset their aria-expanded
                dropdownToggles.forEach(otherToggle => {
                    if (otherToggle !== toggle) {
                        otherToggle.setAttribute('aria-expanded', 'false');
                        const otherMenu = otherToggle.nextElementSibling;
                        if (otherMenu) otherMenu.classList.remove('show');
                    }
                });

                // Toggle current dropdown
                if (menu) {
                    if (isCurrentlyOpen) {
                        menu.classList.remove('show');
                        toggle.setAttribute('aria-expanded', 'false');
                    } else {
                        menu.classList.add('show');
                        toggle.setAttribute('aria-expanded', 'true');
                    }
                }
            });
        });

        // Close dropdowns & mobile menu on document click outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-item.dropdown')) {
                closeAllDropdowns();
            }

            if (navLinks && navToggle && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
                if (navLinks.classList.contains('active')) {
                    setMobileNavOpen(false);
                }
            }
        });

        // Close menus on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeAllDropdowns();
                if (navLinks && navLinks.classList.contains('active')) {
                    setMobileNavOpen(false);
                }
            }
        });

        // Reset mobile menu if resized to desktop viewport
        window.addEventListener('resize', () => {
            if (window.innerWidth > 960 && navLinks && navLinks.classList.contains('active')) {
                setMobileNavOpen(false);
            }
        });

        // Current Year
        const yearEl = document.getElementById('current-year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }

        // Back to Top smooth scroll
        const backToTopBtn = document.querySelector('.back-to-top');
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }

        // Active link highlighting
        const currentPath = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
        const allNavLinks = document.querySelectorAll('.nav-links-wrapper a');
        allNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && (href === currentPath || (href !== '/' && currentPath.endsWith(href)))) {
                link.classList.add('active');
                // Also highlight parent dropdown if nested
                const parentDropdown = link.closest('.nav-item.dropdown');
                if (parentDropdown) {
                    const toggleBtn = parentDropdown.querySelector('.dropdown-toggle');
                    if (toggleBtn) toggleBtn.classList.add('active');
                }
            }
        });
    }

    // 8. Bootstrap Common Components
    function init() {
        injectStyles();
        injectNavbar();
        injectFooter();
        initInteractivity();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose FamralCommon API on window for programmatic control if needed
    window.FamralCommon = {
        init: init,
        injectNavbar: injectNavbar,
        injectFooter: injectFooter,
        injectStyles: injectStyles
    };
})();
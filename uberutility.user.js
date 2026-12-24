// ==UserScript==
// @name         UberUtility
// @namespace    tampermonkey.uber.dark.mode
// @version      1.0.0
// @description  
// @author       FaceOff
// @match        https://m.uber.com/*
// @match        https://m-staging.uber.com/*
// @icon         https://d3i4yxtzktqr9n.cloudfront.net/web-plan/99c4bc580c8b57b7.ico
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @run-at       document-start
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    const STYLE_ID = 'tm-uber-dark-mode-style';
    const STORAGE_KEY = 'tm-uber-dark-mode-enabled';

    function isEnabled() {
        if (typeof GM_getValue === 'function') {
            return GM_getValue(STORAGE_KEY, true);
        }
        return localStorage.getItem(STORAGE_KEY) !== 'false';
    }

    function setEnabled(value) {
        if (typeof GM_setValue === 'function') {
            GM_setValue(STORAGE_KEY, value);
        } else {
            localStorage.setItem(STORAGE_KEY, value ? 'true' : 'false');
        }
    }

    const css = `
        html {
            filter: invert(1) hue-rotate(180deg) !important;
            background-color: #1a1a1a !important;
        }

        img,
        video,
        picture,
        canvas,
        iframe,
        .gm-style,
        [style*="background-image"] {
            filter: invert(1) hue-rotate(180deg) !important;
        }
    `;

    function applyStyle() {
        if (document.getElementById(STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
    }

    function removeStyle() {
        const style = document.getElementById(STYLE_ID);
        if (style) style.remove();
    }

    function refresh() {
        if (isEnabled()) {
            applyStyle();
        } else {
            removeStyle();
        }
    }

    refresh();

    const observer = new MutationObserver(() => {
        if (document.head) {
            refresh();
            observer.disconnect();
        }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });

    if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('Alternar modo escuro', () => {
            setEnabled(!isEnabled());
            location.reload();
        });
    }
})();

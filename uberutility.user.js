// ==UserScript==
// @name         UberUtility
// @namespace    https://github.com/OFaceOff/UberUtility
// @version      1.0.3
// @description  Conjunto de utilidades para o m.uber.com: modo escuro com botao integrado ao app, botao para abrir a posicao do carro no Google Maps, foto do motorista ampliavel ao clicar, e espaco pronto para novas funcoes.
// @author       FaceOff
// @match        https://m.uber.com/*
// @match        https://m-staging.uber.com/*
// @icon         data:image/png;base64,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
// @updateURL    https://raw.githubusercontent.com/OFaceOff/UberUtility/main/uberutility.user.js
// @downloadURL  https://raw.githubusercontent.com/OFaceOff/UberUtility/main/uberutility.user.js
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @run-at       document-start
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    const DARK_STYLE_ID = 'uu-dark-mode-style';
    const DARK_KEY = 'uu-dark-mode-enabled';
    const BTN_ID = 'uu-toggle-button';
    const MAPS_BTN_ID = 'uu-open-maps-button';
    const MAPS_TOOLTIP_ID = 'uu-open-maps-tooltip';

    function darkEnabled() {
        if (typeof GM_getValue === 'function') {
            return GM_getValue(DARK_KEY, true);
        }
        return localStorage.getItem(DARK_KEY) !== 'false';
    }

    function setDarkEnabled(value) {
        if (typeof GM_setValue === 'function') {
            GM_setValue(DARK_KEY, value);
        } else {
            localStorage.setItem(DARK_KEY, value ? 'true' : 'false');
        }
    }

    const darkCSS = `
        html {
            filter: invert(1) hue-rotate(180deg) !important;
            background-color: #1a1a1a !important;
        }

        .gm-style {
            filter: invert(1) hue-rotate(180deg) !important;
        }

        img:not(.gm-style img),
        video:not(.gm-style video),
        picture:not(.gm-style picture),
        canvas:not(.gm-style canvas),
        iframe:not(.gm-style iframe),
        [style*="background-image"]:not(.gm-style [style*="background-image"]) {
            filter: invert(1) hue-rotate(180deg) !important;
        }
    `;

    function applyDark() {
        if (document.getElementById(DARK_STYLE_ID)) return;
        const style = document.createElement('style');
        style.id = DARK_STYLE_ID;
        style.textContent = darkCSS;
        (document.head || document.documentElement).appendChild(style);
    }

    function removeDark() {
        const style = document.getElementById(DARK_STYLE_ID);
        if (style) style.remove();
    }

    function refreshDark() {
        if (darkEnabled()) {
            applyDark();
        } else {
            removeDark();
        }
        updateButtonState();
    }

    refreshDark();

    const headObserver = new MutationObserver(() => {
        if (document.head) {
            refreshDark();
            headObserver.disconnect();
        }
    });
    headObserver.observe(document.documentElement, { childList: true, subtree: true });

    const sunPath = 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 17.5a1 1 0 0 1 1 1V22a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1ZM3 11a1 1 0 0 1 1-1h1.5a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1Zm16.5 0a1 1 0 0 1 1-1H22a1 1 0 1 1 0 2h-1.5a1 1 0 0 1-1-1ZM5.64 5.64a1 1 0 0 1 1.41 0l1.06 1.06a1 1 0 1 1-1.41 1.41L5.64 7.05a1 1 0 0 1 0-1.41Zm10.25 10.25a1 1 0 0 1 1.41 0l1.06 1.06a1 1 0 0 1-1.41 1.41l-1.06-1.06a1 1 0 0 1 0-1.41ZM18.36 5.64a1 1 0 0 1 0 1.41l-1.06 1.06a1 1 0 1 1-1.41-1.41l1.06-1.06a1 1 0 0 1 1.41 0ZM8.11 15.89a1 1 0 0 1 0 1.41l-1.06 1.06a1 1 0 1 1-1.41-1.41l1.06-1.06a1 1 0 0 1 1.41 0Z';
    const moonPath = 'M20.742 13.045a8.088 8.088 0 0 1-2.077.273c-4.508 0-8.164-3.656-8.164-8.164 0-1.579.448-3.055 1.225-4.307a.998.998 0 0 0-1.1-1.488C5.432 .59 2 4.822 2 9.858 2 15.457 6.543 20 12.142 20c4.887 0 8.964-3.447 9.935-8.045a.999.999 0 0 0-1.335-1.11Z';
    const pinPath = 'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z';

    function buttonSVG(isDark) {
        return '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="' + (isDark ? sunPath : moonPath) + '"></path></svg>';
    }

    function pinSVG() {
        return '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="' + pinPath + '"></path></svg>';
    }

    function updateButtonState() {
        const btn = document.getElementById(BTN_ID);
        if (!btn) return;
        const isDark = darkEnabled();
        btn.innerHTML = buttonSVG(isDark);
        btn.setAttribute('aria-label', isDark ? 'Desativar modo escuro' : 'Ativar modo escuro');
        btn.title = btn.getAttribute('aria-label');
    }

    function mountButton() {
        if (!document.body || document.getElementById(BTN_ID)) return;
        const btn = document.createElement('button');
        btn.id = BTN_ID;
        btn.type = 'button';
        btn.style.cssText = [
            'position:fixed',
            'left:20px',
            'bottom:24px',
            'z-index:2147483647',
            'width:48px',
            'height:48px',
            'border-radius:50%',
            'border:1px solid rgba(255,255,255,0.14)',
            'background:rgba(20,20,22,0.82)',
            'backdrop-filter:blur(10px)',
            '-webkit-backdrop-filter:blur(10px)',
            'color:#f5f5f5',
            'display:flex',
            'align-items:center',
            'justify-content:center',
            'cursor:pointer',
            'box-shadow:0 2px 10px rgba(0,0,0,0.35)',
            'transition:transform .15s ease, background .15s ease',
            'padding:0'
        ].join(';');
        btn.addEventListener('mouseenter', () => { btn.style.transform = 'scale(1.06)'; });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'scale(1)'; });
        btn.addEventListener('mousedown', () => { btn.style.transform = 'scale(0.94)'; });
        btn.addEventListener('mouseup', () => { btn.style.transform = 'scale(1.06)'; });
        btn.addEventListener('click', () => {
            setDarkEnabled(!darkEnabled());
            refreshDark();
        });
        document.body.appendChild(btn);
        updateButtonState();
    }

    let carPosition = null;
    let mapInstance = null;
    let mapProjection = null;
    let trackerOverlay = null;

    function attachTrackerOverlay() {
        const maps = pageWindow.google && pageWindow.google.maps;
        if (!maps || !maps.OverlayView || !mapInstance) return;
        if (!trackerOverlay) {
            function TrackerOverlay() {}
            TrackerOverlay.prototype = Object.create(maps.OverlayView.prototype);
            TrackerOverlay.prototype.onAdd = function () {};
            TrackerOverlay.prototype.onRemove = function () {};
            TrackerOverlay.prototype.draw = function () {
                mapProjection = this.getProjection();
            };
            trackerOverlay = new TrackerOverlay();
        }
        if (trackerOverlay.getMap() !== mapInstance) {
            trackerOverlay.setMap(mapInstance);
        }
    }

    function patchMapConstructor(targetObject, key) {
        if (!targetObject) return;
        const OriginalClass = targetObject[key];
        if (typeof OriginalClass !== 'function' || OriginalClass.__uuWrapped) return;
        function PatchedMap(...args) {
            const instance = new OriginalClass(...args);
            mapInstance = instance;
            attachTrackerOverlay();
            return instance;
        }
        PatchedMap.prototype = OriginalClass.prototype;
        Object.setPrototypeOf(PatchedMap, OriginalClass);
        PatchedMap.__uuWrapped = true;
        targetObject[key] = PatchedMap;
    }

    function tryPatchGoogleMaps() {
        const maps = pageWindow.google && pageWindow.google.maps;
        if (!maps) return;
        if (typeof maps.Map === 'function') {
            patchMapConstructor(maps, 'Map');
        }
        attachTrackerOverlay();
        if (typeof maps.importLibrary === 'function' && !maps.importLibrary.__uuWrapped) {
            const originalImportLibrary = maps.importLibrary;
            const wrappedImportLibrary = function (name, ...rest) {
                const result = originalImportLibrary.call(this, name, ...rest);
                if (result && typeof result.then === 'function') {
                    result.then((lib) => {
                        if (lib && typeof lib.Map === 'function') {
                            patchMapConstructor(lib, 'Map');
                        }
                        if (maps.Map) patchMapConstructor(maps, 'Map');
                        attachTrackerOverlay();
                    }).catch(() => {});
                }
                return result;
            };
            wrappedImportLibrary.__uuWrapped = true;
            maps.importLibrary = wrappedImportLibrary;
        }
    }

    tryPatchGoogleMaps();
    setInterval(tryPatchGoogleMaps, 1000);

    function updateCarPositionFromDOM() {
        const maps = pageWindow.google && pageWindow.google.maps;
        if (!maps || !maps.Point || !mapProjection) return;
        const img = document.querySelector('img[data-map-obstacle="vehicle"]');
        if (!img) return;
        const posEl = img.parentElement && img.parentElement.parentElement;
        if (!posEl) return;
        const style = posEl.getAttribute('style') || '';
        const match = style.match(/translate\(\s*(-?[\d.]+)px,\s*(-?[\d.]+)px\s*\)/);
        if (!match) return;
        const x = parseFloat(match[1]);
        const y = parseFloat(match[2]);
        if (Number.isNaN(x) || Number.isNaN(y)) return;
        let latLng;
        try {
            latLng = mapProjection.fromContainerPixelToLatLng(new maps.Point(x, y));
        } catch (err) {
            return;
        }
        if (!latLng) return;
        const lat = latLng.lat();
        const lng = latLng.lng();
        if (!carPosition || carPosition.lat !== lat || carPosition.lng !== lng) {
            carPosition = { lat, lng, updatedAt: Date.now() };
            if (typeof console !== 'undefined' && console.debug) {
                console.debug('[UberUtility] posicao estimada do carro', lat, lng);
            }
            updateMapsButtonState();
        }
    }

    setInterval(updateCarPositionFromDOM, 800);

    function showMapsTooltip(text) {
        let tip = document.getElementById(MAPS_TOOLTIP_ID);
        if (tip) tip.remove();
        tip = document.createElement('div');
        tip.id = MAPS_TOOLTIP_ID;
        tip.textContent = text;
        tip.style.cssText = [
            'position:fixed',
            'left:76px',
            'bottom:88px',
            'z-index:2147483647',
            'background:rgba(20,20,22,0.92)',
            'color:#f5f5f5',
            'padding:8px 12px',
            'border-radius:8px',
            'font-size:13px',
            'font-family:system-ui,-apple-system,sans-serif',
            'box-shadow:0 2px 10px rgba(0,0,0,0.35)',
            'opacity:0',
            'transition:opacity .15s ease'
        ].join(';');
        document.body.appendChild(tip);
        requestAnimationFrame(() => { tip.style.opacity = '1'; });
        setTimeout(() => {
            tip.style.opacity = '0';
            setTimeout(() => tip.remove(), 200);
        }, 2200);
    }

    function updateMapsButtonState() {
        const btn = document.getElementById(MAPS_BTN_ID);
        if (!btn) return;
        if (carPosition) {
            btn.style.opacity = '1';
            btn.setAttribute('aria-label', 'Abrir posicao do carro no Google Maps');
        } else {
            btn.style.opacity = '0.45';
            btn.setAttribute('aria-label', 'Aguardando localizacao do carro');
        }
        btn.title = btn.getAttribute('aria-label');
    }

    function mountMapsButton() {
        if (!document.body || document.getElementById(MAPS_BTN_ID)) return;
        const btn = document.createElement('button');
        btn.id = MAPS_BTN_ID;
        btn.type = 'button';
        btn.innerHTML = pinSVG();
        btn.style.cssText = [
            'position:fixed',
            'left:20px',
            'bottom:80px',
            'z-index:2147483647',
            'width:48px',
            'height:48px',
            'border-radius:50%',
            'border:1px solid rgba(255,255,255,0.14)',
            'background:rgba(20,20,22,0.82)',
            'backdrop-filter:blur(10px)',
            '-webkit-backdrop-filter:blur(10px)',
            'color:#f5f5f5',
            'display:flex',
            'align-items:center',
            'justify-content:center',
            'cursor:pointer',
            'box-shadow:0 2px 10px rgba(0,0,0,0.35)',
            'transition:transform .15s ease, opacity .15s ease',
            'padding:0'
        ].join(';');
        btn.addEventListener('mouseenter', () => { btn.style.transform = 'scale(1.06)'; });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'scale(1)'; });
        btn.addEventListener('mousedown', () => { btn.style.transform = 'scale(0.94)'; });
        btn.addEventListener('mouseup', () => { btn.style.transform = 'scale(1.06)'; });
        btn.addEventListener('click', () => {
            if (!carPosition) {
                showMapsTooltip('Ainda nao identifiquei a posicao do carro');
                return;
            }
            const url = 'https://www.google.com/maps/search/?api=1&query=' + carPosition.lat + ',' + carPosition.lng;
            window.open(url, '_blank', 'noopener');
        });
        document.body.appendChild(btn);
        updateMapsButtonState();
    }

    const AVATAR_OVERLAY_ID = 'uu-avatar-overlay';

    function isLikelyDriverPhoto(img) {
        if (!img || img.tagName !== 'IMG') return false;
        if (img.closest('.gm-style')) return false;
        if (img.closest('#' + BTN_ID) || img.closest('#' + MAPS_BTN_ID) || img.closest('#' + AVATAR_OVERLAY_ID)) return false;
        const rect = img.getBoundingClientRect();
        if (rect.width < 24 || rect.width > 120) return false;
        if (Math.abs(rect.width - rect.height) > 6) return false;
        const computed = getComputedStyle(img);
        const radius = parseFloat(computed.borderRadius);
        const isRound = computed.borderRadius.indexOf('%') !== -1 || (radius && radius >= rect.width / 2 - 2);
        return isRound;
    }

    function closeAvatarPreview() {
        const overlay = document.getElementById(AVATAR_OVERLAY_ID);
        if (overlay) overlay.remove();
    }

    function openAvatarPreview(src) {
        closeAvatarPreview();
        const overlay = document.createElement('div');
        overlay.id = AVATAR_OVERLAY_ID;
        overlay.style.cssText = [
            'position:fixed',
            'inset:0',
            'z-index:2147483647',
            'background:rgba(0,0,0,0.82)',
            'display:flex',
            'align-items:center',
            'justify-content:center',
            'cursor:zoom-out'
        ].join(';');
        const img = document.createElement('img');
        img.src = src;
        img.style.cssText = [
            'max-width:86vw',
            'max-height:86vh',
            'border-radius:16px',
            'box-shadow:0 10px 40px rgba(0,0,0,0.5)'
        ].join(';');
        overlay.appendChild(img);
        overlay.addEventListener('click', closeAvatarPreview);
        document.body.appendChild(overlay);
    }

    document.addEventListener('click', (event) => {
        const img = event.target.closest ? event.target.closest('img') : null;
        if (img && isLikelyDriverPhoto(img)) {
            openAvatarPreview(img.src);
        }
    }, true);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeAvatarPreview();
    });

    document.addEventListener('mouseover', (event) => {
        const img = event.target.closest ? event.target.closest('img') : null;
        if (img && isLikelyDriverPhoto(img)) {
            img.style.cursor = 'zoom-in';
        }
    }, true);

    function mountButtons() {
        mountButton();
        mountMapsButton();
    }

    if (document.body) {
        mountButtons();
    } else {
        document.addEventListener('DOMContentLoaded', mountButtons);
    }

    const bodyObserver = new MutationObserver(() => {
        if (document.body && (!document.getElementById(BTN_ID) || !document.getElementById(MAPS_BTN_ID))) {
            mountButtons();
        }
    });
    bodyObserver.observe(document.documentElement, { childList: true, subtree: true });

    if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('Alternar modo escuro', () => {
            setDarkEnabled(!darkEnabled());
            refreshDark();
        });
    }
})();

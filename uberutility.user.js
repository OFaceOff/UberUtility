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

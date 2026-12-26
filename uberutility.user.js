// ==UserScript==
// @name         UberUtility
// @namespace    https://github.com/OFaceOff/UberUtility
// @version      1.0.4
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

    function findCurrentLocationLink() {
        const anchors = document.querySelectorAll('a[href*="google.com/maps/dir/"][href*="destination="]');
        let fallback = null;
        for (const a of anchors) {
            const container = a.closest('li') || a.parentElement;
            const text = container ? container.textContent.toLowerCase() : '';
            if (text.indexOf('atual') !== -1 || text.indexOf('current') !== -1) {
                return a;
            }
            if (!fallback) fallback = a;
        }
        return fallback;
    }

    function setCarPosition(lat, lng) {
        if (!carPosition || carPosition.lat !== lat || carPosition.lng !== lng) {
            carPosition = { lat, lng, updatedAt: Date.now() };
            if (typeof console !== 'undefined' && console.debug) {
                console.debug('[UberUtility] posicao estimada do carro', lat, lng);
            }
            updateMapsButtonState();
        }
    }

    function updateCarPositionFromLink() {
        const link = findCurrentLocationLink();
        if (!link) return false;
        const href = link.getAttribute('href') || '';
        const match = href.match(/destination=(-?[\d.]+),(-?[\d.]+)/);
        if (!match) return false;
        const lat = parseFloat(match[1]);
        const lng = parseFloat(match[2]);
        if (Number.isNaN(lat) || Number.isNaN(lng)) return false;
        setCarPosition(lat, lng);
        return true;
    }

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
        setCarPosition(latLng.lat(), latLng.lng());
    }

    function updateCarPosition() {
        if (updateCarPositionFromLink()) return;
        updateCarPositionFromDOM();
    }

    setInterval(updateCarPosition, 800);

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

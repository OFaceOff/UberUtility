// ==UserScript==
// @name         UberUtility
// @namespace    https://github.com/OFaceOff/UberUtility
// @version      1.0.6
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

/* Optional deterrents for public project previews. This is not access control. */
(function () {
    'use strict';

    const config = Object.freeze({
        enabled: true,
        blockImageContextMenu: true,
        blockImageDrag: true,
        protectedImages: /^\/(?:images\/(?:project\d+|pr-hirafi|pr-asso1)\.webp)$/i
    });

    if (!config.enabled) return;

    function isProtectedImage(target) {
        if (!(target instanceof HTMLImageElement)) return false;
        try {
            const url = new URL(target.currentSrc || target.src, document.baseURI);
            return url.origin === location.origin && config.protectedImages.test(url.pathname);
        } catch (_) {
            return false;
        }
    }

    document.addEventListener('contextmenu', function (event) {
        if (config.blockImageContextMenu && isProtectedImage(event.target)) event.preventDefault();
    });

    document.addEventListener('dragstart', function (event) {
        if (config.blockImageDrag && isProtectedImage(event.target)) event.preventDefault();
    });
})();

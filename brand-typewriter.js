(function () {
    'use strict';
    const name = 'ABDELILAH';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let length = 0;
    let deleting = false;

    function tick() {
        const labels = document.querySelectorAll('.brand-standalone-name');
        if (reducedMotion.matches) {
            labels.forEach(function (label) {
                label.textContent = name;
                label.setAttribute('aria-label', name);
            });
            length = 0;
            deleting = false;
            window.setTimeout(tick, 1000);
            return;
        }
        length += deleting ? -1 : 1;
        labels.forEach(function (label) {
            label.setAttribute('aria-label', name);
            label.textContent = name.slice(0, length);
        });
        let delay = deleting ? 130 : 220;
        if (length === name.length) { deleting = true; delay = 2000; }
        else if (length === 0) { deleting = false; delay = 600; }
        window.setTimeout(tick, delay);
    }
    tick();
})();

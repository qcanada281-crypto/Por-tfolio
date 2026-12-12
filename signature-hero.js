(function () {
  'use strict';

  var hero;
  var frame;
  var active = false;
  var lastScroll = performance.now();
  var idleStart = null;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function findHero() {
    return Array.from(document.querySelectorAll('section')).find(function (section) {
      return section.classList.contains('h-[300vh]');
    });
  }

  function mount() {
    var section = findHero();
    var canvas = section && section.querySelector('canvas');
    var portraitLayer = canvas && canvas.parentElement && canvas.parentElement.parentElement;
    var marquee = section && section.querySelector('.opacity-0');
    if (!portraitLayer || !marquee) return;

    var signature = portraitLayer.querySelector('.scroll-hero-signature');
    if (!signature) {
      signature = document.createElement('img');
      signature.className = 'scroll-hero-signature';
      signature.src = 'images/hero-signature-a-elabed.png';
      signature.alt = '';
      signature.setAttribute('aria-hidden', 'true');
      signature.draggable = false;
      portraitLayer.appendChild(signature);
    }
    hero = { section: section, signature: signature, marquee: marquee };
    update();
  }

  function update() {
    if (!hero || !hero.section.isConnected || !hero.signature.isConnected) return;
    // The marquee already follows the site's spring-based scroll animation.
    // Reading its rendered opacity keeps both layers in sync in either direction.
    var opacity = Number.parseFloat(getComputedStyle(hero.marquee).opacity) || 0;
    var scrollOpacity = Math.max(0, Math.min(1, (opacity - 0.35) / 0.65));
    var rect = hero.section.getBoundingClientRect();
    var distance = Math.max(1, rect.height - window.innerHeight);
    var progress = -rect.top / distance;
    var idle = !reduceMotion.matches && progress >= 0.4 && progress < 0.85 && performance.now() - lastScroll >= 250;
    if (idle && idleStart === null) idleStart = performance.now();
    if (!idle) idleStart = null;
    hero.signature.classList.toggle('scroll-hero-signature--idle', idle);
    var visible = !idle || (performance.now() - idleStart) % 3000 >= 2000;
    hero.signature.style.opacity = String(visible ? scrollOpacity : 0);
  }

  function tick() {
    if (!active) return;
    update();
    frame = requestAnimationFrame(tick);
  }

  function start() {
    mount();
    var observer = new MutationObserver(mount);
    observer.observe(document.body, { childList: true, subtree: true });
    function syncVisibility() {
      var section = findHero();
      var rect = section && section.getBoundingClientRect();
      var visible = !!rect && rect.bottom > 0 && rect.top < window.innerHeight;
      if (visible && !active) {
        active = true;
        frame = requestAnimationFrame(tick);
      } else if (!visible && active) {
        active = false;
        cancelAnimationFrame(frame);
      }
    }
    window.addEventListener('scroll', function () {
      lastScroll = performance.now();
      idleStart = null;
      syncVisibility();
    }, { passive: true });
    window.addEventListener('resize', syncVisibility, { passive: true });
    syncVisibility();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}());

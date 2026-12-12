(function () {
  'use strict';

  var hero;
  var frame;
  var active = false;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var drawn = false;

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
      drawn = false;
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
    if (scrollOpacity < 0.01) {
      drawn = false;
      hero.signature.classList.remove('scroll-hero-signature--drawing');
    } else if (!drawn && !reduceMotion.matches) {
      drawn = true;
      hero.signature.classList.add('scroll-hero-signature--drawing');
    }
    hero.signature.style.opacity = String(scrollOpacity);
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
      syncVisibility();
    }, { passive: true });
    window.addEventListener('resize', syncVisibility, { passive: true });
    syncVisibility();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}());

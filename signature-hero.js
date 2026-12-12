(function () {
  function init() {
    var stage = document.getElementById('signature-hero-stage');
    var trigger = stage && stage.querySelector('.signature-hero-portrait-trigger');
    var svg = document.getElementById('signature-hero-svg');

    if (!stage || !trigger || !svg || stage.dataset.signatureReady) return;
    stage.dataset.signatureReady = 'true';

    var paths = Array.from(svg.querySelectorAll('.hero-signature-path'));
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)');
    var animationFrame;
    var playing = false;

    function setStrokeOffset(offset) {
      paths.forEach(function (path) {
        path.style.strokeDashoffset = path.getTotalLength() * offset;
      });
    }

    function reset() {
      paths.forEach(function (path) {
        var length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
      });
    }

    function reveal(animate) {
      stage.classList.add('signature-hero--active');

      if (!animate || reducedMotion.matches) {
        window.cancelAnimationFrame(animationFrame);
        setStrokeOffset(0);
        playing = false;
        return;
      }

      if (playing) return;
      window.cancelAnimationFrame(animationFrame);
      playing = true;
      reset();

      var duration = 1300;
      var startedAt = window.performance.now();
      function draw(now) {
        var progress = Math.min(1, (now - startedAt) / duration);
        var eased = 1 - Math.pow(1 - progress, 3);
        setStrokeOffset(1 - eased);

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(draw);
          return;
        }

        setStrokeOffset(0);
        playing = false;
      }
      animationFrame = window.requestAnimationFrame(draw);
    }

    function conceal() {
      if (coarsePointer.matches || reducedMotion.matches) return;
      window.cancelAnimationFrame(animationFrame);
      playing = false;
      stage.classList.remove('signature-hero--active');
    }

    reset();

    if (coarsePointer.matches || reducedMotion.matches) {
      reveal(false);
      return;
    }

    trigger.addEventListener('pointerenter', function () { reveal(true); });
    trigger.addEventListener('pointerleave', conceal);
    trigger.addEventListener('focusin', function () { reveal(true); });
    trigger.addEventListener('focusout', conceal);
    trigger.addEventListener('click', function () { reveal(true); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

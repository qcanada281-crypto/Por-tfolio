(() => {
  const getWrap = (el) => el?.closest(".identity-card-wrap") || document.querySelector(".identity-card-wrap");

  // Full 360° UNO rotation on mouse hover over the card (pauses automatically when hovering a corner point)
  document.addEventListener("pointerover", (event) => {
    if (event.pointerType !== "mouse") return;
    const wrap = event.target.closest(".identity-card-wrap");
    if (!wrap) return;
    if (event.target.closest(".identity-point")) {
      wrap.classList.add("identity-paused");
    } else {
      wrap.classList.add("identity-spinning");
      if (!wrap.querySelector('.identity-point-btn[aria-expanded="true"]')) {
        wrap.classList.remove("identity-paused");
      }
    }
  });

  document.addEventListener("pointerout", (event) => {
    if (event.pointerType !== "mouse") return;
    const wrap = event.target.closest(".identity-card-wrap");
    if (!wrap) return;

    const point = event.target.closest(".identity-point");
    if (point && !(event.relatedTarget instanceof Node && point.contains(event.relatedTarget))) {
      if (!wrap.querySelector('.identity-point-btn[aria-expanded="true"]')) {
        wrap.classList.remove("identity-paused");
      }
    }

    if (!(event.relatedTarget instanceof Node && wrap.contains(event.relatedTarget))) {
      wrap.classList.remove("identity-spinning");
    }
  });

  // Click any corner dot to toggle its tooltip & pause/resume rotation
  document.addEventListener("click", (event) => {
    const btn = event.target.closest(".identity-point-btn");
    if (btn) {
      const willExpand = btn.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll('.identity-point-btn[aria-expanded="true"]').forEach((open) => {
        if (open !== btn) open.setAttribute("aria-expanded", "false");
      });
      btn.setAttribute("aria-expanded", willExpand ? "true" : "false");
      const wrap = getWrap(btn);
      if (wrap) wrap.classList.toggle("identity-paused", willExpand);
      return;
    }

    // Close open tooltip when clicking outside a corner point
    if (!event.target.closest(".identity-info")) {
      document.querySelectorAll('.identity-point-btn[aria-expanded="true"]').forEach((open) => {
        open.setAttribute("aria-expanded", "false");
      });
      const wrap = document.querySelector(".identity-card-wrap");
      if (wrap) wrap.classList.remove("identity-paused");
    }
  });

  // Escape closes any open corner tooltip & resumes
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll('.identity-point-btn[aria-expanded="true"]').forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
      });
      const wrap = document.querySelector(".identity-card-wrap");
      if (wrap) wrap.classList.remove("identity-paused");
    }
  });

  // Reset spinning class when flipping so the 180° flip animation plays cleanly
  document.addEventListener("change", (event) => {
    if (event.target.matches("#identity-flip")) {
      const wrap = event.target.closest(".identity-card-wrap");
      if (wrap) wrap.classList.remove("identity-spinning");
    }
  });

  // Smooth arrival animation when scrolled into view
  if (!("IntersectionObserver" in window)) return;
  const seen = new WeakSet();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("identity-entered");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.2 }
  );

  const findStage = () => {
    document.querySelectorAll(".identity-stage").forEach((stage) => {
      if (!seen.has(stage)) {
        seen.add(stage);
        observer.observe(stage);
      }
    });
  };

  findStage();
  new MutationObserver(findStage).observe(document.body, { childList: true, subtree: true });
})();

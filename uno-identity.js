(() => {
  document.addEventListener("click", event => {
    const button = event.target.closest(".identity-point button");
    document.querySelectorAll('.identity-point button[aria-expanded="true"]').forEach(open => {
      if (open !== button) open.setAttribute("aria-expanded", "false");
    });
    if (button) button.setAttribute("aria-expanded", button.getAttribute("aria-expanded") !== "true" ? "true" : "false");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") document.querySelectorAll('.identity-point button[aria-expanded="true"]').forEach(button => button.setAttribute("aria-expanded", "false"));
  });
  if (!("IntersectionObserver" in window)) return;
  const seen = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("identity-entered");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.2 });
  const findStage = () => {
    document.querySelectorAll(".identity-stage").forEach(stage => {
      if (!seen.has(stage)) {
        seen.add(stage);
        observer.observe(stage);
      }
    });
  };
  findStage();
  // The portfolio can replace its static markup during hydration.
  new MutationObserver(findStage).observe(document.body, { childList: true, subtree: true });
})();

(() => {
  const carousel = document.querySelector(".role-carousel");
  if (!carousel) return;
  const viewport = carousel.querySelector(".role-viewport");
  const cards = [...carousel.querySelectorAll(".role-card")];
  const pauseButton = carousel.querySelector("[data-carousel-pause]");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = motion.matches;
  let visible = false;
  let hovered = false;
  let focused = false;
  let dragging = null;
  let touching = false;
  let timer = null;

  carousel.querySelector(".carousel-controls").hidden = false;

  function updateMotion() {
    window.clearTimeout(timer);
    pauseButton.textContent = motion.matches ? "Reduced motion on" : paused ? "Resume motion" : "Pause motion";
    pauseButton.disabled = motion.matches;
    pauseButton.setAttribute("aria-pressed", String(paused));
    if (paused || motion.matches || !visible || hovered || focused || dragging || touching || document.hidden) return;
    timer = window.setTimeout(() => {
      move(1, true);
      updateMotion();
    }, 5000);
  }

  function move(direction, wrap = false) {
    const max = viewport.scrollWidth - viewport.clientWidth;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    let target = Math.max(0, Math.min(max, viewport.scrollLeft + direction * step));
    if (wrap && viewport.scrollLeft >= max - 2) target = 0;
    viewport.scrollTo({ left: target, behavior: motion.matches ? "instant" : "smooth" });
  }

  pauseButton.addEventListener("click", () => {
    // A system-level reduced-motion preference always takes precedence.
    if (motion.matches) {
      pauseButton.textContent = "Reduced motion on";
      return;
    }
    paused = !paused;
    updateMotion();
  });
  carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => move(-1));
  carousel.querySelector("[data-carousel-next]").addEventListener("click", () => move(1));
  viewport.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home" || event.key === "End") {
      viewport.scrollTo({
        left: event.key === "Home" ? 0 : viewport.scrollWidth,
        behavior: motion.matches ? "instant" : "smooth"
      });
    } else move(event.key === "ArrowLeft" ? -1 : 1);
  });
  carousel.addEventListener("mouseenter", () => { hovered = true; updateMotion(); });
  carousel.addEventListener("mouseleave", () => { hovered = false; updateMotion(); });
  carousel.addEventListener("focusin", () => { focused = true; updateMotion(); });
  carousel.addEventListener("focusout", () => {
    window.setTimeout(() => {
      focused = carousel.contains(document.activeElement);
      updateMotion();
    }, 0);
  });

  // Touch keeps native scrolling; mouse drag captures on the listening viewport.
  viewport.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    viewport.focus({ preventScroll: true });
    dragging = { id: event.pointerId, x: event.clientX, left: viewport.scrollLeft };
    viewport.classList.add("is-dragging");
    viewport.setPointerCapture(event.pointerId);
    updateMotion();
    event.preventDefault();
  });
  viewport.addEventListener("pointermove", event => {
    if (!dragging || dragging.id !== event.pointerId) return;
    viewport.scrollLeft = dragging.left + dragging.x - event.clientX;
  });
  function endDrag(event) {
    if (!dragging || dragging.id !== event.pointerId) return;
    dragging = null;
    viewport.classList.remove("is-dragging");
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    updateMotion();
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  viewport.addEventListener("lostpointercapture", endDrag);
  viewport.addEventListener("touchstart", () => { touching = true; updateMotion(); }, { passive: true });
  function endTouch() { touching = false; updateMotion(); }
  viewport.addEventListener("touchend", endTouch, { passive: true });
  viewport.addEventListener("touchcancel", endTouch, { passive: true });
  viewport.addEventListener("wheel", updateMotion, { passive: true });
  document.addEventListener("visibilitychange", updateMotion);
  motion.addEventListener("change", () => {
    if (motion.matches) paused = true;
    updateMotion();
  });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    updateMotion();
  }, { threshold: 0.25 }).observe(carousel);
  updateMotion();
})();

(() => {
  const ticker = document.querySelector(".economy-ticker");
  if (!ticker) return;
  const group = ticker.querySelector(".economy-ticker-group");
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute("aria-hidden", "true");
  group.after(duplicate);
  const button = ticker.querySelector("[data-ticker-pause]");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = motion.matches;
  let visible = false;
  let hovered = false;
  ticker.classList.add("is-enhanced");
  ticker.querySelector(".carousel-controls").hidden = false;

  function updateTicker() {
    const focused = ticker.contains(document.activeElement);
    ticker.classList.toggle("is-running", !paused && !motion.matches && visible && !hovered && !focused && !document.hidden);
    button.textContent = motion.matches ? "Reduced motion on" : paused ? "Resume ticker" : "Pause ticker";
    button.disabled = motion.matches;
    button.setAttribute("aria-pressed", String(paused));
  }
  button.addEventListener("click", () => { paused = !paused; updateTicker(); });
  ticker.addEventListener("mouseenter", () => { hovered = true; updateTicker(); });
  ticker.addEventListener("mouseleave", () => { hovered = false; updateTicker(); });
  ticker.addEventListener("focusin", updateTicker);
  ticker.addEventListener("focusout", () => window.setTimeout(updateTicker, 0));
  document.addEventListener("visibilitychange", updateTicker);
  motion.addEventListener("change", () => {
    if (motion.matches) paused = true;
    updateTicker();
  });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    updateTicker();
  }).observe(ticker);
  updateTicker();
})();

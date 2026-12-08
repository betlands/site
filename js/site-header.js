(() => {
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileClose = document.getElementById("mobileClose");
  if (!menuToggle || !mobileMenu) return;

  const header = menuToggle.closest(".site-header");
  const pageContent = Array.from(document.body.children).filter(element =>
    element !== header && element !== mobileMenu && !element.matches("script, .skip-link")
  );

  function setMenu(open, restoreFocus = false) {
    document.body.classList.toggle("menu-open", open);
    mobileMenu.classList.toggle("active", open);
    mobileMenu.inert = !open;
    pageContent.forEach(element => { element.inert = open; });
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    if (open) mobileMenu.querySelector("a").focus();
    else if (restoreFocus) menuToggle.focus();
  }

  menuToggle.addEventListener("click", () => setMenu(!mobileMenu.classList.contains("active"), true));
  if (mobileClose) mobileClose.addEventListener("click", () => setMenu(false, true));
  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false, true));
  });
  document.addEventListener("keydown", event => {
    if (!mobileMenu.classList.contains("active")) return;
    if (event.key === "Escape") setMenu(false, true);
    if (event.key === "Tab") {
      const items = [menuToggle, ...mobileMenu.querySelectorAll("a, button")];
      const current = items.indexOf(document.activeElement);
      event.preventDefault();
      items[(current + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus();
    }
  });
  window.matchMedia("(min-width: 1201px)").addEventListener("change", event => {
    if (event.matches) setMenu(false);
  });
})();

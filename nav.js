/*
 * Header and phone menu, shared by every page (index, Impressum, Datenschutz).
 * - shrinks the header after scrolling
 * - phone menu: X icon, matching button label, Escape closes it,
 *   focus goes back to the button, the page behind does not scroll and cannot be tabbed into
 */
(function () {
  const header = document.getElementById("siteHeader");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("mainNav");
  if (!header || !toggle || !nav) return;

  const labels = {
    de: { open: "Menü öffnen", close: "Menü schließen" },
    en: { open: "Open menu", close: "Close menu" }
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "de");

  let ticking = false;
  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 40);
    ticking = false;
  }
  updateHeader();
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateHeader);
    }
  }, { passive: true });

  const isOpen = () => nav.classList.contains("open");

  function setOpen(open, returnFocus) {
    nav.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
    document.querySelectorAll("main, footer").forEach((el) => { el.inert = open; });
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", labels[lang()][open ? "close" : "open"]);
    if (!open && returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => setOpen(!isOpen(), false));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false, false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) setOpen(false, true);
  });

  // close the menu when the window grows to the desktop layout
  const desktop = window.matchMedia("(min-width: 901px)");
  desktop.addEventListener("change", (event) => { if (event.matches && isOpen()) setOpen(false, false); });

  // the language switch on the homepage changes the button label
  document.addEventListener("site:langchange", () => setOpen(isOpen(), false));
})();

/* Theme persistence (no build tools, plain script).
   The checkbox toggle in section 19 of css/style.css already switches the
   theme per page; this script saves the choice in localStorage and
   re-applies it on every page load, so light/dark survives navigating
   between sections. Without JavaScript the CSS-only toggle still works,
   it just resets on each new page. */
(function () {
  var storageKey = "kaiser-portfolio-theme";
  var root = document.documentElement;

  function savedTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch (e) {
      return null;
    }
  }

  function saveTheme(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch (e) {
      /* Storage unavailable (private mode, file://): toggle still works. */
    }
  }

  /* Apply the saved theme immediately (this runs before DOMContentLoaded),
     so html[data-theme="light"] in the stylesheet paints the correct
     colours on the first frame instead of flashing dark first. */
  if (savedTheme() === "light") {
    root.setAttribute("data-theme", "light");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("theme-toggle");
    if (!toggle || toggle.type !== "checkbox") {
      return;
    }

    function syncToggle() {
      var isLight = root.getAttribute("data-theme") === "light";
      /* Check the box so the CSS :has() pill text/state matches the
         saved theme on this page. */
      toggle.checked = isLight;
      toggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    }

    syncToggle();

    toggle.addEventListener("change", function () {
      if (toggle.checked) {
        root.setAttribute("data-theme", "light");
        saveTheme("light");
      } else {
        root.removeAttribute("data-theme");
        saveTheme("dark");
      }
      syncToggle();
    });
  });
})();

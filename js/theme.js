(function () {
  var storageKey = "kaiser-portfolio-theme";
  var root = document.documentElement;
  var saved = null;

  try {
    saved = localStorage.getItem(storageKey);
  } catch (e) {
    saved = null;
  }

  if (saved === "light") {
    root.setAttribute("data-theme", "light");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function syncButton() {
      var isLight = root.getAttribute("data-theme") === "light";
      btn.setAttribute("aria-pressed", isLight ? "true" : "false");
      btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      btn.querySelector(".theme-toggle-text").textContent = isLight ? "Dark" : "Light";
    }

    syncButton();

    btn.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light";
      if (isLight) {
        root.removeAttribute("data-theme");
        try { localStorage.setItem(storageKey, "dark"); } catch (e) {}
      } else {
        root.setAttribute("data-theme", "light");
        try { localStorage.setItem(storageKey, "light"); } catch (e) {}
      }
      syncButton();
    });
  });
})();

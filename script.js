(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var year = document.getElementById("year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  function currentTheme() {
    var explicit = root.dataset.theme;
    if (explicit === "light" || explicit === "dark") {
      return explicit;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateLabel() {
    if (!toggle) return;
    var active = currentTheme();
    toggle.textContent = active === "dark" ? "Light" : "Dark";
    toggle.setAttribute("aria-pressed", String(active === "dark"));
  }

  updateLabel();

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      updateLabel();
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }
})();

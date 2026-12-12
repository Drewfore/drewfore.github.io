(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const copyEmailBtn = document.getElementById("copy-email");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function syncThemeButtonState() {
    if (!themeToggle) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  syncThemeButtonState();

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      syncThemeButtonState();
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  if (copyEmailBtn) {
    const defaultLabel = copyEmailBtn.textContent.trim();
    let resetTimer = null;

    copyEmailBtn.addEventListener("click", async function () {
      const email = copyEmailBtn.getAttribute("data-email") || "";
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
      } catch (e) {
        copyEmailBtn.textContent = email;
      }

      if (resetTimer) {
        clearTimeout(resetTimer);
      }
      resetTimer = setTimeout(function () {
        copyEmailBtn.textContent = defaultLabel;
      }, 2000);
    });
  }
})();

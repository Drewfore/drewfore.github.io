(function () {
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var navToggle = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");
  var topBtn = document.getElementById("top-btn");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var isDark = root.hasAttribute("dark");
      if (isDark) {
        root.removeAttribute("dark");
        try { localStorage.setItem("theme", "light"); } catch (e) {}
      } else {
        root.setAttribute("dark", "");
        try { localStorage.setItem("theme", "dark"); } catch (e) {}
      }
    });
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  var animated = document.querySelectorAll(".animate");
  if ("IntersectionObserver" in window && animated.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    animated.forEach(function (el) { observer.observe(el); });
  } else {
    animated.forEach(function (el) { el.classList.add("is-visible"); });
  }

  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("is-visible", window.scrollY > 360);
    }, { passive: true });

    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.querySelectorAll(".zoomable").forEach(function (img) {
    img.addEventListener("click", function () {
      var overlay = document.createElement("div");
      overlay.className = "zoom-overlay";
      var clone = document.createElement("img");
      clone.src = img.src;
      clone.alt = img.alt;
      overlay.appendChild(clone);
      overlay.addEventListener("click", function () { overlay.remove(); });
      document.body.appendChild(overlay);
    });
  });

  // Support tag query filtering on /tags/?tag=<name>
  var tagHeading = document.getElementById("active-tag-heading");
  if (tagHeading) {
    var params = new URLSearchParams(window.location.search);
    var activeTag = params.get("tag");
    if (activeTag) {
      tagHeading.textContent = "Posts tagged \"" + activeTag + "\"";
      document.querySelectorAll("[data-tags]").forEach(function (el) {
        var tags = (el.getAttribute("data-tags") || "").split(",");
        el.style.display = tags.indexOf(activeTag) !== -1 ? "" : "none";
      });
    }
  }
})();

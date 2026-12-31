(function () {
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  var storageKey = "clearticket-theme";

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    if (theme === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");

    if (button) {
      var dark = theme === "dark";
      button.setAttribute("aria-pressed", dark ? "true" : "false");
      button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }

    if (persist) {
      try {
        localStorage.setItem(storageKey, theme);
      } catch (err) {}
    }
  }

  applyTheme(currentTheme(), false);

  if (button) {
    button.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  var nodes = document.querySelectorAll("main .hero, main .demo-section, main .band, .site-footer");
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  for (var i = 0; i < nodes.length; i += 1) {
    nodes[i].classList.add("reveal");
    observer.observe(nodes[i]);
  }
})();

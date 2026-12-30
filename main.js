(function () {
  "use strict";

  // Mobile navigation toggle
  var toggler = document.getElementById("nav-toggler");
  var menu = document.getElementById("nav-menu");
  if (toggler && menu) {
    toggler.addEventListener("click", function () {
      var willOpen = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", willOpen);
      toggler.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  }

  // Reading progress bar below navbar
  var bar = document.getElementById("progress-bar");
  function updateProgress() {
    if (!bar) return;
    var doc = document.documentElement;
    var maxScroll = doc.scrollHeight - window.innerHeight;
    var pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
    bar.style.width = pct.toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  // Abstract and BibTeX toggles
  var toggles = document.querySelectorAll("[data-toggle]");
  toggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-toggle");
      if (!id) return;
      var box = document.getElementById(id);
      if (!box) return;
      var willOpen = box.hidden;
      box.hidden = !willOpen;
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  // BibTeX clipboard copy
  var copies = document.querySelectorAll("[data-copy]");
  copies.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-copy");
      if (!id) return;
      var pre = document.getElementById(id);
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent || "").then(function () {
        btn.textContent = "Copied";
        window.setTimeout(function () {
          btn.textContent = "Copy";
        }, 1600);
      });
    });
  });
})();

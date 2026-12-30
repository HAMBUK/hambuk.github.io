(function () {
  "use strict";

  // Theme toggle (light default, in-memory only)
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        themeBtn.textContent = "dark";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        themeBtn.textContent = "light";
      }
    });
  }

  // Publication filter (All / Selected)
  var filterTabs = document.querySelectorAll(".filter-tab");
  var pubItems = document.querySelectorAll(".pub-item");
  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var mode = tab.getAttribute("data-filter");
      filterTabs.forEach(function (btn) {
        var active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      pubItems.forEach(function (item) {
        if (mode === "selected") {
          item.hidden = item.getAttribute("data-selected") !== "true";
        } else {
          item.hidden = false;
        }
      });
    });
  });

  // BibTeX panel toggles
  var bibButtons = document.querySelectorAll("[data-bib-toggle]");
  bibButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-bib-toggle");
      if (!targetId) return;
      var panel = document.getElementById(targetId);
      if (!panel) return;
      var willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  // BibTeX clipboard copy
  var copyButtons = document.querySelectorAll("[data-copy-target]");
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var codeId = btn.getAttribute("data-copy-target");
      if (!codeId) return;
      var pre = document.getElementById(codeId);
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

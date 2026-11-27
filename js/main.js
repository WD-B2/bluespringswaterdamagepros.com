(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  var BP = 768;

  var toggle = document.getElementById("mob-toggle");
  var drawer = document.getElementById("mob-drawer");
  var closeBtn = document.getElementById("mob-close");
  function setDrawer(open) {
    if (!drawer || !toggle) { return; }
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    doc.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) { closeBtn.focus(); }
    if (!open) { toggle.focus(); }
  }
  if (toggle && drawer) {
    toggle.addEventListener("click", function () { setDrawer(!drawer.classList.contains("is-open")); });
    if (closeBtn) { closeBtn.addEventListener("click", function () { setDrawer(false); }); }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) { setDrawer(false); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > BP && drawer.classList.contains("is-open")) { setDrawer(false); }
    });
  }

  var menuBtns = document.querySelectorAll(".nav-links button[aria-haspopup]");
  Array.prototype.forEach.call(menuBtns, function (b) {
    b.addEventListener("click", function () {
      var li = b.parentNode;
      var open = li.classList.toggle("is-open");
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  var items = document.querySelectorAll(".faq-item");
  Array.prototype.forEach.call(items, function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) { return; }
    q.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0px";
    });
  });
})();

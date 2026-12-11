(function () {
  var root = document.documentElement, btn = document.getElementById("theme-toggle");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function current() { return root.getAttribute("data-theme") || (mq.matches ? "dark" : "light"); }
  function label() { var l = current() === "dark" ? (btn.getAttribute("data-to-light") || "Light theme") : (btn.getAttribute("data-to-dark") || "Dark theme"); btn.setAttribute("aria-label", l); btn.title = l; }
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("idb-theme", next); } catch (e) {}
    label();
  });
  if (mq.addEventListener) mq.addEventListener("change", label);
  label();
})();

(function () {
  var menu = document.querySelector(".lang-menu");
  if (!menu) return;
  document.addEventListener("click", function (e) { if (!menu.contains(e.target)) menu.removeAttribute("open"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu.removeAttribute("open"); });
})();

(function () {
  var nav = document.querySelector(".nav"), btn = document.getElementById("nav-burger");
  if (!nav || !btn) return;
  function set(open) { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  btn.addEventListener("click", function (e) { e.stopPropagation(); set(!nav.classList.contains("open")); });
  nav.querySelectorAll(".nav-links a").forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
})();

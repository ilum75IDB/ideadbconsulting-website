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
  var nav = document.querySelector(".nav");
  var inner = nav && nav.querySelector(".nav-inner");
  var list = document.getElementById("nav-links");
  var btn = document.getElementById("nav-burger");
  if (!inner || !list || !btn) return;
  var items = Array.prototype.slice.call(list.children);
  var cta = inner.querySelector(":scope > .btn");
  var phone = window.matchMedia("(max-width: 600px)");

  // tendina per le voci che non stanno nella barra
  var drop = document.createElement("ul");
  drop.className = "nav-drop"; drop.id = "nav-drop";
  // pannello dal basso per il telefono: sta nel body perché la barra,
  // con backdrop-filter, farebbe da riferimento agli elementi fixed
  var sheet = document.createElement("div");
  sheet.className = "nav-sheet"; sheet.id = "nav-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", btn.getAttribute("aria-label"));
  sheet.innerHTML = '<div class="nav-sheet-handle" aria-hidden="true"></div>';
  var sheetList = document.createElement("ul");
  sheet.appendChild(sheetList);
  var backdrop = document.createElement("div");
  backdrop.className = "nav-backdrop";
  items.forEach(function (li) {
    drop.appendChild(li.cloneNode(true));
    sheetList.appendChild(li.cloneNode(true));
  });
  if (cta) {
    var c = cta.cloneNode(true);
    c.classList.add("nav-sheet-cta");
    sheet.appendChild(c);
  }
  inner.appendChild(drop);
  document.body.appendChild(backdrop);
  document.body.appendChild(sheet);
  var dropItems = Array.prototype.slice.call(drop.children);

  function fits() {
    var gap = parseFloat(getComputedStyle(list).columnGap) || 0, total = 0, n = 0;
    items.forEach(function (li) {
      if (!li.hidden) { total += li.getBoundingClientRect().width; n++; }
    });
    return total + gap * Math.max(n - 1, 0) <= list.clientWidth + 0.5;
  }
  function fit() {
    close();
    items.forEach(function (li, i) { li.hidden = false; dropItems[i].hidden = true; });
    nav.classList.remove("has-more");
    if (phone.matches || fits()) return;
    nav.classList.add("has-more");
    for (var i = items.length - 1; i >= 0 && !fits(); i--) {
      items[i].hidden = true;
      dropItems[i].hidden = false;
    }
  }
  function isOpen() {
    return nav.classList.contains("open") || document.body.classList.contains("sheet-open");
  }
  function open() {
    if (phone.matches) {
      document.body.classList.add("sheet-open");
      btn.setAttribute("aria-controls", "nav-sheet");
    } else {
      drop.style.right = (inner.getBoundingClientRect().right - btn.getBoundingClientRect().right) + "px";
      nav.classList.add("open");
      btn.setAttribute("aria-controls", "nav-drop");
    }
    btn.setAttribute("aria-expanded", "true");
  }
  function close() {
    nav.classList.remove("open");
    document.body.classList.remove("sheet-open");
    btn.setAttribute("aria-expanded", "false");
  }

  btn.addEventListener("click", function (e) { e.stopPropagation(); if (isOpen()) close(); else open(); });
  backdrop.addEventListener("click", close);
  [drop, sheet].forEach(function (el) {
    el.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("open") && !nav.contains(e.target)) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  // su iPhone la barra degli indirizzi cambia l'altezza a ogni scroll: si ricalcola solo se cambia la larghezza
  var lastWidth = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    fit();
  });
  fit();
})();

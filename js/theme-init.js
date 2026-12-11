document.documentElement.classList.add("js");
try { var t = localStorage.getItem("idb-theme"); if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t); } catch (e) {}

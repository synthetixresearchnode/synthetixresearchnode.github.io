/* SRN site: small helpers shared by all pages under /node/. The pages work without this file. */
(function () {
  "use strict";
  var SHOW = 5; // editions shown before "Show all"

  // Editions lists (.editions ul): editions on sale (a row with a store link) go first and always stay visible;
  // the first SHOW rows are visible, the rest open with a "Show all N" button. Counts come from the rows themselves.
  function editions(ul) {
    var rows = [], i;
    for (i = 0; i < ul.children.length; i++) if (ul.children[i].tagName === "LI") rows.push(ul.children[i]);
    var sale = rows.filter(function (li) { return li.querySelector("a[href]"); });
    var rest = rows.filter(function (li) { return !li.querySelector("a[href]"); });
    sale.concat(rest).forEach(function (li) { ul.appendChild(li); });
    var keep = Math.max(SHOW, sale.length);
    if (rows.length <= keep + 1) return; // hiding a single row is not worth a button
    var extra = sale.concat(rest).slice(keep);
    extra.forEach(function (li) { li.classList.add("extra"); });
    ul.classList.add("folded");
    if (!ul.id) ul.id = "editions-" + Math.random().toString(36).slice(2, 8);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hx show-all";
    btn.setAttribute("aria-controls", ul.id);
    btn.setAttribute("aria-expanded", "false");
    var more = "Show all " + rows.length, less = "Show fewer";
    btn.textContent = more;
    btn.addEventListener("click", function () {
      var open = ul.classList.toggle("folded") === false;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? less : more;
      if (!open) ul.scrollIntoView({ block: "nearest" });
    });
    ul.parentNode.insertBefore(btn, ul.nextSibling);
  }

  function init() {
    var lists = document.querySelectorAll(".editions ul");
    for (var i = 0; i < lists.length; i++) editions(lists[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

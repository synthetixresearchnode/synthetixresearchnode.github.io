/* SRN site: small helpers shared by all pages under /node/. The pages work without this file. */
(function () {
  "use strict";

  // Editions lists (.editions ul): editions on sale (a row with a store link) move to the top, the rest keep their order.
  function editions(ul) {
    var rows = [], i;
    for (i = 0; i < ul.children.length; i++) if (ul.children[i].tagName === "LI") rows.push(ul.children[i]);
    var sale = rows.filter(function (li) { return li.querySelector("a[href]"); });
    if (!sale.length) return;
    var rest = rows.filter(function (li) { return !li.querySelector("a[href]"); });
    sale.concat(rest).forEach(function (li) { ul.appendChild(li); });
  }

  function init() {
    var lists = document.querySelectorAll(".editions ul");
    for (var i = 0; i < lists.length; i++) editions(lists[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

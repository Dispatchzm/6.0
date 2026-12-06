/* Builds the loads table from loads-data.js, plus search and payment sorting. */
(function () {
  "use strict";
  var loader = window.dispatchLoad ? window.dispatchLoad(["loads"]) : Promise.resolve();
  loader.then(init);
  function init() {
  var region = document.body.getAttribute("data-region");
  var tb = document.getElementById("tb"), box = document.getElementById("q"),
      sort = document.getElementById("psort"), nm = document.getElementById("nm");
  var loads = (window.DISPATCH_LOADS || []).filter(function (l) { return l.region === region && l.show !== false; });
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function date(p) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p || ""); return m ? (+m[3]) + " " + MON[+m[2] - 1] + " " + m[1] : esc(p || ""); }
  function nums(r) { var o = [], re = /([K$])\s*([\d,]+(?:\.\d+)?)/g, m; while ((m = re.exec(r || ""))) o.push({ c: m[1], v: parseFloat(m[2].replace(/,/g, "")) }); return o; }

  function row(l, i) {
    var n = nums(l.rate), vals = n.map(function (x) { return x.v; });
    var max = vals.length ? Math.max.apply(0, vals) : 0, min = vals.length ? Math.min.apply(0, vals) : 0;
    var usd = n.length && n[0].c === "$";
    var band = !usd && max ? (max >= 40000 ? 8 : max >= 30000 ? 7 : 6) : 0;       // commission band (Kwacha loads)
    var stt = l.status || "Open", open = stt === "Open";
    var need = l.tonnes ? l.tonnes + " tonne" : (l.truck || "Not stated");
    var terms = [l.payment ? l.payment + " payment" : "", l.totalLoads ? "Total " + l.totalLoads : "", l.note].filter(Boolean).join(" \u00b7 ");
    var text = [l.cargo, need, l.from, l.to, l.rate, terms, stt, region].join(" ").toLowerCase();
    return '<tr data-i="' + i + '" data-t="' + esc(text) + '" data-max="' + max + '" data-min="' + min + '" data-cur="' + (usd ? 1 : 0) + '" data-posted="' + esc(l.posted || "") + '">' +
      '<td><span class="st ' + esc(stt) + '">' + esc(stt) + '</span></td>' +
      '<td>' + date(l.posted) + '</td>' +
      '<td class="tn">' + esc(need) + '</td>' +
      '<td class="g">' + esc(l.cargo) + '</td>' +
      '<td>' + esc(l.from) + '</td><td>' + esc(l.to) + '</td>' +
      '<td class="pay"><b>' + esc(l.rate) + (band ? '<em>(' + band + '%)</em>' : '') + '</b>' + (terms ? '<span>' + esc(terms) + '</span>' : '') + '</td>' +
      '<td class="dc">' + (open ? '<a class="dt" href="book-load.html?id=' + encodeURIComponent(l.id) + '">Book</a>' : '<span class="dt off">' + esc(stt) + '</span>') + '</td></tr>';
  }

  if (!loads.length) {
    tb.innerHTML = '<tr><td colspan="8" class="empty">No loads posted here right now. Please check back soon.</td></tr>';
    return;
  }
  tb.innerHTML = loads.map(row).join("");
  var rows = [].slice.call(tb.querySelectorAll("tr"));

  function order() {
    var v = sort.value, r = rows.slice();
    if (v === "high" || v === "low") {
      r.sort(function (a, b) {
        var ca = +a.dataset.cur, cb = +b.dataset.cur; if (ca !== cb) return ca - cb;       // Kwacha first, then USD
        var d = v === "high" ? b.dataset.max - a.dataset.max : a.dataset.min - b.dataset.min;
        return d || a.dataset.i - b.dataset.i;
      });
    } else r.sort(function (a, b) { return b.dataset.posted.localeCompare(a.dataset.posted) || a.dataset.i - b.dataset.i; });
    r.forEach(function (x) { tb.appendChild(x); });
  }
  function apply() {
    var w = box.value.trim().toLowerCase().split(/\s+/).filter(Boolean), n = 0;
    rows.forEach(function (r) { var ok = w.every(function (x) { return r.dataset.t.indexOf(x) > -1; }); r.style.display = ok ? "" : "none"; if (ok) n++; });
    nm.style.display = n ? "none" : "block";
  }
  sort.addEventListener("change", order);
  box.addEventListener("input", apply);
  order();
  }
})();

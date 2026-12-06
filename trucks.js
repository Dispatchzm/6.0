/* Shared truck helpers: category pages fill their tables from trucks-data.js. */
(function (root) {
  "use strict";
  var TYPES = { "30t": "30 Tonne Trucks", superlink: "Super Link Trucks", reefer: "Refrigerator Trucks",
                notrailer: "No Trailer Trucks", below30: "Below 30 Tonnes", work: "Work / Construction Trucks", sale: "Trucks for Sale" };
  var WA = "260958167213", MAIL = "dispatchzm26@gmail.com";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cls(s) { s = (s || "").toLowerCase(); return /pending/.test(s) ? "Assigned" : /busy|sold|taken/.test(s) ? "Closed" : "Open"; }
  function contact(t) {
    var m = "Hi Dispatch, is this truck still available? " + t.truck + " - " + t.going;
    return '<div class="mb"><a class="w" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(m) + '" target="_blank" rel="noopener">WhatsApp</a>' +
           '<a class="g" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=' + MAIL + '&amp;su=Truck%20enquiry&amp;body=' + encodeURIComponent(m) + '" target="_blank" rel="noopener">Gmail</a></div>';
  }
  function list(type) { return (root.DISPATCH_TRUCKS || []).filter(function (t) { return !type || t.type === type; }); }
  function stat(t) { return '<span class="st ' + cls(t.status) + '">' + esc(t.status) + '</span>'; }

  // Truck category pages: Status | Truck | Going to | Rate | Contact
  function fillCategory(type) {
    return (root.dispatchLoad ? root.dispatchLoad(["trucks"]) : Promise.resolve()).then(function () { renderCategory(type); });
  }
  function renderCategory(type) {
    var rows = list(type), tb = document.querySelector(".tw tbody");
    var html = rows.map(function (t) {
      return '<tr><td>' + stat(t) + '</td><td class="g">' + esc(t.truck) + '</td><td>' + esc(t.going) + '</td><td>' + esc(t.rate) + '</td><td>' + contact(t) + '</td></tr>';
    }).join("");
    if (tb) { tb.innerHTML = html || '<tr><td colspan="5" class="empty" style="text-align:center;padding:50px 20px;color:#9fb0c3">No trucks listed yet. New trucks will show here.</td></tr>'; return; }
    if (!rows.length) return;                                         // page keeps its own "nothing yet" message
    var wrap = document.createElement("div"); wrap.className = "tw";
    wrap.innerHTML = '<table><thead><tr><th>Status</th><th>Truck</th><th>Going to</th><th>Rate Requested</th><th>Contact</th></tr></thead><tbody>' + html + '</tbody></table>';
    var empty = document.querySelector("p.empty"); if (empty) { empty.parentNode.insertBefore(wrap, empty); empty.style.display = "none"; }
  }

  // Truck sourcing page: Status | Truck | Type | Company | Going to | Rate | Contact
  function sourcingRow(t) {
    return '<tr><td>' + stat(t) + '</td><td class="tk">' + esc(t.truck) + '</td><td>' + esc(TYPES[t.type] || t.type) + '</td>' +
           '<td>' + (t.company ? esc(t.company) : '<span class="nc">Not stated</span>') + '</td>' +
           '<td>' + esc(t.going) + '</td><td>' + esc(t.rate) + '</td><td>' + contact(t) + '</td></tr>';
  }
  root.DispatchTrucks = { TYPES: TYPES, list: list, fillCategory: fillCategory, sourcingRow: sourcingRow, esc: esc };
})(window);

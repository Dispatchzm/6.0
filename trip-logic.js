/* Dispatch trip planner - calculation logic (no page code in here). */
(function (root) {
  // Shortest distance (km) from point p=[lon,lat] to segment a-b, plus position t (0..1) on it.
  function segDist(p, a, b) {
    var ky = 111.0, kx = 111.32 * Math.cos(p[1] * Math.PI / 180);
    var ax = (a[0] - p[0]) * kx, ay = (a[1] - p[1]) * ky;
    var bx = (b[0] - p[0]) * kx, by = (b[1] - p[1]) * ky;
    var dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
    var t = len2 ? -(ax * dx + ay * dy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    var px = ax + t * dx, py = ay + t * dy;
    return Math.sqrt(px * px + py * py);
  }

  // Which plazas does the route pass? Returns them in driving order.
  function tollsOnRoute(coords, plazas) {
    var found = [];
    plazas.forEach(function (pl) {
      var p = [pl.lon, pl.lat], best = Infinity, bestIdx = 0;
      // quick reject: skip segments clearly too far away
      var pad = (pl.r + 5) / 100;
      for (var i = 0; i < coords.length - 1; i++) {
        var a = coords[i], b = coords[i + 1];
        if (Math.abs(a[1] - pl.lat) > pad + 0.5 && Math.abs(b[1] - pl.lat) > pad + 0.5) continue;
        var d = segDist(p, a, b);
        if (d < best) { best = d; bestIdx = i; }
      }
      if (best <= pl.r) found.push({ plaza: pl, dist: best, idx: bestIdx });
    });
    found.sort(function (x, y) { return x.idx - y.idx; });
    return found;
  }

  // Turn a route + the driver's settings into the numbers shown on screen.
  function computeTrip(o) {
    var mult = o.settings.round ? 2 : 1;
    var items = o.tolls.map(function (t) {
      return { name: t.plaza.name, road: t.plaza.road, fee: o.data.rates[t.plaza.rate][o.settings.cls] };
    });
    var oneWayToll = items.reduce(function (s, i) { return s + i.fee; }, 0);
    var fuelL = o.distKm * o.settings.cons / 100 * mult;
    var fuelCost = fuelL * o.settings.price;
    return {
      mult: mult,
      distKm: o.distKm * mult,
      fuelL: fuelL,
      fuelCost: fuelCost,
      tollItems: items,
      tollCount: items.length * mult,
      tollTotal: oneWayToll * mult,
      minutes: o.distKm / o.settings.speed * 60 * mult,
      totalCost: fuelCost + oneWayToll * mult
    };
  }

  function fmtK(n) { return "K" + Math.round(n).toLocaleString("en-US"); }
  function fmtTime(min) {
    var m = Math.round(min / 5) * 5, h = Math.floor(m / 60), r = m % 60;
    return h ? h + " h" + (r ? " " + r + " min" : "") : r + " min";
  }
  // Rough check: is any part of the trip outside Zambia?
  function leavesZambia(coords) {
    for (var i = 0; i < coords.length; i += 5) {
      var c = coords[i];
      if (c[1] > -8.2 || c[1] < -18.1 || c[0] < 21.9 || c[0] > 33.8) return true;
    }
    return false;
  }

  root.TripLogic = { segDist: segDist, tollsOnRoute: tollsOnRoute, computeTrip: computeTrip,
                     fmtK: fmtK, fmtTime: fmtTime, leavesZambia: leavesZambia };
  if (typeof module !== "undefined" && module.exports) module.exports = root.TripLogic;
})(typeof window !== "undefined" ? window : globalThis);

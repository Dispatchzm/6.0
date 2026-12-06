/* Loads data for the page: from the database when available, otherwise the built-in files. */
(function () {
  window.dispatchLoad = function (names) {
    var work = (async function () {
      try {
        var mod = await import("./data-source.js");
        var r = await mod.fetchData(names);
        if (r) { if (r.loads) window.DISPATCH_LOADS = r.loads; if (r.trucks) window.DISPATCH_TRUCKS = r.trucks; if (r.news) window.DISPATCH_NEWS = r.news; }
      } catch (e) { console.warn("Using built-in data:", e && e.message); }
    })();
    return Promise.race([work, new Promise(function (res) { setTimeout(res, 7000); })]);
  };
})();

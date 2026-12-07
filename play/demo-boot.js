/* Seedtide demo: runs before the game.
   The real game talks to a Laravel server. Here everything lives in this page's memory:
   nothing is sent anywhere and nothing is kept after a reload. */
(function () {
  // memory-only storage, used by the game in place of localStorage
  var mem = new Map();
  window.demoStore = {
    getItem: function (k) { return mem.has(k) ? mem.get(k) : null; },
    setItem: function (k, v) { mem.set(String(k), String(v)); },
    removeItem: function (k) { mem.delete(k); },
    clear: function () { mem.clear(); },
    key: function (i) { return Array.from(mem.keys())[i] || null; },
    get length() { return mem.size; }
  };
  mem.set('tilehavenSeen', '1');

  // light or dark: set by the portfolio page (?theme=dark, or a message when the visitor switches)
  function setTheme(t) {
    if (t === 'light' || t === 'dark') { document.documentElement.dataset.theme = t; mem.set('byTheme', t); }
    else { delete document.documentElement.dataset.theme; mem.delete('byTheme'); }
  }
  try { setTheme(new URLSearchParams(location.search).get('theme')); } catch (e) {}
  addEventListener('message', function (e) {
    if (e.origin === location.origin && e.data && e.data.seedtideTheme) setTheme(e.data.seedtideTheme);
  });

  var now = Date.now() / 1000;
  window.BY_PLAYER = { id: 'demo', name: '', picked: false, user: 'Guest', real: '', showReal: false, pic: null, admin: false };
  window.BY_ECO = {
    chips: 0, max_chips: 1000000, unlimited: false, inv: {}, broke: 0, placed: 0, xp: 0, ach: [],
    slots: 20, shop: {}, yard_slot: 0, yards_owned: 1, tutorial: false, tutorial_reward: 100,
    daily: { on: false, ready: false, day: 1, pays: [20, 25, 30, 35, 40, 45, 50], next: 3600 },
    supporter: false, titles: [], title: '', yard: { keeps: {}, pass: {} }, t: now
  };
  window.BY_TOFF = 0;

  // ---- db: a tiny in-memory document store with the same shape the game expects ----
  var docs = new Map(), subs = new Set(), seq = 0;
  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function snap(id, exists, data) { return { id: id, exists: !!exists, data: function () { return exists ? clone(data) : undefined; } }; }
  function changed() { subs.forEach(function (f) { setTimeout(f, 0); }); }
  function colOf(p) { return p.split('/').slice(0, -1).join('/'); }
  function test(v, op, w) {
    switch (op) {
      case '==': return v === w; case '!=': return v !== w; case '<': return v < w; case '<=': return v <= w;
      case '>': return v > w; case '>=': return v >= w; case 'in': return Array.isArray(w) && w.indexOf(v) >= 0;
      case 'array-contains': return Array.isArray(v) && v.indexOf(w) >= 0;
      case 'array-contains-any': return Array.isArray(v) && Array.isArray(w) && w.some(function (x) { return v.indexOf(x) >= 0; });
      default: return false;
    }
  }
  function listen(load, next, onErr) {
    var alive = true;
    var run = function () { load().then(function (s) { if (alive) next(s); }).catch(function (e) { if (alive && onErr) onErr(e); }); };
    run(); subs.add(run);
    return function () { alive = false; subs.delete(run); };
  }
  function doc(path) {
    var d = {
      id: path.split('/').pop(), path: path,
      get: function () { return Promise.resolve(snap(d.id, docs.has(path), docs.get(path))); },
      set: function (data) { docs.set(path, clone(data)); changed(); return Promise.resolve({ ok: true }); },
      update: function (data) { docs.set(path, Object.assign(clone(docs.get(path)) || {}, clone(data))); changed(); return Promise.resolve({ ok: true }); },
      delete: function () { docs.delete(path); changed(); return Promise.resolve({ ok: true }); },
      collection: function (c) { return query(path + '/' + c); },
      onSnapshot: function (next, onErr) { return listen(d.get, next, onErr); }
    };
    return d;
  }
  function query(col, where, orderBy, limit) {
    where = where || []; limit = limit || 1000;
    var q = {
      where: function (f, op, v) { return query(col, where.concat([[f, op, v]]), orderBy, limit); },
      orderBy: function (f, dir) { return query(col, where, [f, dir || 'asc'], limit); },
      limit: function (n) { return query(col, where, orderBy, n); },
      get: function () {
        var out = [];
        docs.forEach(function (data, p) {
          if (colOf(p) !== col) return;
          if (where.every(function (w) { return test(data && data[w[0]], w[1], w[2]); })) out.push([p.split('/').pop(), data]);
        });
        if (orderBy) out.sort(function (a, b) { var x = a[1][orderBy[0]], y = b[1][orderBy[0]]; var c = x < y ? -1 : x > y ? 1 : 0; return orderBy[1] === 'desc' ? -c : c; });
        var list = out.slice(0, limit).map(function (x) { return snap(x[0], true, x[1]); });
        return Promise.resolve({ docs: list, size: list.length, empty: !list.length });
      },
      onSnapshot: function (next, onErr) { return listen(q.get, next, onErr); },
      add: function (data) { var id = 'd' + (++seq) + Math.random().toString(36).slice(2, 7); docs.set(col + '/' + id, clone(data)); changed(); return Promise.resolve(doc(col + '/' + id)); },
      doc: function (id) { return doc(col + '/' + id); }
    };
    return q;
  }
  var db = { doc: doc, collection: function (c) { return query(c); } };
  var user = {
    id: function () { return Promise.resolve('demo'); },
    canEdit: function () { return Promise.resolve(false); },
    me: function () { return Promise.resolve({ name: window.BY_PLAYER.name || 'Guest' }); }
  };
  var tools = { db: db, user: user, room: null }; // no room: this demo is single player
  window.__byReady = Promise.resolve({ use: function (n) { return Promise.resolve(tools[n] || null); } });
  window.__byResolve = function () {};
  window.claude = { use: function (n) { return Promise.resolve(tools[n] || null); } };
  window.byYard = { watch: function () { return function () {}; }, onPass: function () {}, onTrade: function () {} };
  // replaced by the demo server at the end of the game script
  window.byApi = function () { return Promise.reject(Object.assign(new Error('demo'), { code: 'not_permitted' })); };
})();

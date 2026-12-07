/* Seedtide demo: phone play mode from the game page (the account and log-out parts are left out). */
(function () {
  // ---- Phone game mode: full screen, sideways, with a small menu ----
  var touch = window.matchMedia('(pointer: coarse)').matches;
  function fit() { window.dispatchEvent(new Event('resize')); }
  function enterPlay() {
    if (!touch || document.getElementById('start')) return;
    document.body.classList.add('mplay'); document.body.classList.remove('bagopen');
    var el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
    var lock = function () { try { var o = screen.orientation; if (o && o.lock) o.lock('landscape').catch(function () {}); } catch (e) {} };
    if (req && !document.fullscreenElement) { try { var pr = req.call(el); if (pr && pr.then) pr.then(lock, function () {}); else lock(); } catch (e) {} } else lock();
    setTimeout(fit, 300);
  }
  function exitPlay() {
    if (!document.body.classList.contains('mplay')) return;
    document.body.classList.remove('mplay', 'bagopen');
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (e) {}
    window.scrollTo(0, 0);
  }
  function leavePlay() {
    exitPlay();
    var b = document.querySelector('.tabs [data-view="worlds"]'); if (b) b.click(); // show the menu pages
    window.scrollTo(0, 0);
  }
  if (touch) {
    var sf = document.getElementById('startForm');
    window.addEventListener('by:started', function () { setTimeout(enterPlay, 0); });
    // a door, a yard card or a button can switch pages without the Menu button:
    // menu pages (like the yard picker after leaving through a door) must leave game mode so the page can scroll,
    // and going back into a yard goes back into game mode
    window.addEventListener('by:view', function (e) { if (e.detail == 'play') setTimeout(enterPlay, 0); else exitPlay(); });
    var pt = document.querySelector('.tabs [data-view="play"]');
    if (pt) pt.addEventListener('click', function () { setTimeout(enterPlay, 0); });
    document.getElementById('mMenu').onclick = leavePlay;
    document.getElementById('rotMenu').onclick = leavePlay;
    document.getElementById('mBag').onclick = function () { document.body.classList.toggle('bagopen'); };
    document.getElementById('bagShut').onclick = function () { document.body.classList.remove('bagopen'); };
    // picking an item from the bag closes it, so you can play right away
    document.getElementById('bag').addEventListener('click', function () { setTimeout(function () { document.body.classList.remove('bagopen'); }, 150); });
    window.addEventListener('orientationchange', function () { setTimeout(fit, 300); });
    document.addEventListener('fullscreenchange', function () { setTimeout(fit, 200); });
  }
})();

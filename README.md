# Dennis Rodriguez: portfolio

Plain static site (HTML, CSS, JavaScript). No build step, no server, no database.

- `index.html`, `styles.css`, `site.js`: the portfolio. Projects, experience and skills are lists at the top of `site.js`.
- `img/profile.jpg`: your profile picture (square, about 400 x 400 px). Add it and it replaces the pixel avatar; remove it and the avatar comes back.
- `play/`: an offline copy of Seedtide. It runs only in the browser; nothing is saved (storage is in memory).
- `tools/build-demo.py`: rebuilds `play/index.html` from the game in the blockyard repo:
  `python3 tools/build-demo.py ../blockyard/resources/views/play.blade.php`
  It pastes `tools/demo-server.js` (a pretend server in memory) into the game.

Preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
Works on GitHub Pages as is.

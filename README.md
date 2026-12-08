# Dennis Rodriguez: portfolio

Personal profile and portfolio of Dennis M. Rodriguez, web developer.

**Live site:** https://dennis-rodriguez.vercel.app
**Also on GitHub Pages:** https://dennis-rodriguez-dev.github.io/my-profile/

Plain static site (HTML, CSS, JavaScript). No build step, no server, no database.

## Files

- `index.html`, `styles.css`, `site.js`: the portfolio. Projects, experience and skills are lists at the top of `site.js`.
- `img/profile.jpg`: your profile picture (square, about 400 x 400 px). Add it and it replaces the pixel avatar; remove it and the avatar comes back.
- `play/`: an offline copy of Seedtide. It runs only in the browser; nothing is saved (storage is in memory).
- `tools/build-demo.py`: rebuilds `play/index.html` from the game in the blockyard repo:
  `python3 tools/build-demo.py ../blockyard/resources/views/play.blade.php`
  It pastes `tools/demo-server.js` (a pretend server in memory) into the game.

## Deployment

- **Vercel:** the repo is connected to Vercel. Every push to `main` redeploys automatically. No framework preset, build command or output directory is needed.
- **GitHub Pages:** also works as is (`.nojekyll` is included).
- **AWS:** planned next (Amplify Hosting, or S3 + CloudFront).

## Notes

Use relative paths (for example `styles.css`, `img/profile.jpg`) so the site works on both Vercel and GitHub Pages, which serves from the `/my-profile/` subpath.

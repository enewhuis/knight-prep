# Knight Prep

A mobile-first web app (PWA) for preparing for the Knights of Columbus Exemplification of Charity, Unity and Fraternity in seven days.

- Static site in `public/`: plain HTML, CSS and JS. No build step.
- Progress is saved in the browser's localStorage under the key `koc-prep-app-v1`, so it stays on one device and browser. Use More → Progress → Copy backup to move it.
- The service worker (`public/sw.js`) caches the app so it works offline once it has been opened.
- Content comes from public sources only and is paraphrased. It does not include confidential ritual text. See More → Sources in the app.
- `tools/shots.mjs` takes mobile screenshots with Playwright and checks that progress survives a reload.

Hosted on DigitalOcean App Platform as a free static site (app `koc-knight-prep`), live at https://koc-knight-prep-kv2uu.ondigitalocean.app. It builds from this public repo by clone URL, so pushing to `main` does not redeploy on its own: click Deploy in the DigitalOcean console after you push. When you change cached files, bump CACHE in `public/sw.js`.

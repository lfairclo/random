# Invader Radar

A web app for finding Space Invader mosaics on a map. Open `index.html` in a browser, or add it to your phone's Home Screen to use it as an app.

## Files

- `index.html`: the app
- `invaders.json`: mosaic locations and statuses, refreshed daily by `.github/workflows/update-invaders.yml` using `scripts/update_invaders.py`
- `photos.json`: links to photos on Invader Spotter, made by `scripts/build_photos.py`
- `firebase/`: set-up, rules and a check for the leaderboard, which is off until `BOARD` in `index.html` is filled in
- `manifest.webmanifest`, `*.png`: Home Screen app support
- `icons/`: the other app icons, and a manifest for each
- `sw.js`: keeps the app and invader data for offline use
- `CHANGELOG.md`: what changed in each version

Originally made by [lfairclo](https://github.com/lfairclo/random).

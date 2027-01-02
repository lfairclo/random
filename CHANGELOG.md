# Changelog

Everything that changed in Invader Radar since [lfairclo's version 2.8.0](https://github.com/lfairclo/random) (12 December 2026), newest first.

## 2.23.0 (2 January 2027)

### Added
- **Your player card.** Menu → My card makes a picture to share with your points, invaders, cities and overall rank. Its invader has its own look, and can wear anything you've bought or found in a city. App icons work as backgrounds, and flashed marks as a stamp. The leaderboard shows the same invader.
- **Overall rank.** If you're on the leaderboard, it now shows your place among everyone on it, not only the people you follow. Ranks are counted from a list of points without names.

## 2.22.0 (2 January 2027)

### Added
- **Leaderboard.** Choose a name in Menu → Leaderboard, then type your friends' names to follow their points. Anyone who types your name can see your points, how many invaders and cities you've flashed, and what your invader wears, but not which invaders or where you are. You can leave at any time, which deletes your name and score.

## 2.21.2 (2 January 2027)

### Changed
- The update notes in the app are shorter and only cover the main features. This file still lists everything.

## 2.21.1 (2 January 2027)

### Changed
- Miami's collectible is a palm tree instead of a roller skate.

## 2.21.0 (2 January 2027)

### Added
- **City collectibles.** The first invader you flash in a city opens a chest with something from there to wear, and 100 points. There are 83, one for every city that still has invaders on its walls. Menu → City collectibles shows them all. Cities you'd already been to get their chests after the update.
- On phones, two buttons at the top right of the map hide or show flashed and destroyed invaders.

### Changed
- The umbrella is teal instead of purple.

## 2.20.1 (1 January 2027)

### Added
- The shop can show its items on OK, damaged, destroyed, hidden or flashed invaders.

## 2.20.0 (1 January 2027)

### Added
- **Accessories** in the shop: things to hold (balloons, an umbrella, a paintbrush, a flag, a camera, a magnifier) and trails. An invader has one at a time.
- Three app icons: black and white, dark gray, and a radar.

### Changed
- For flashed invaders, "As before" is now "Match OK".

## 2.19.0 (1 January 2027)

### Added
- **Customize.** A third button above the search bar opens it. Choose colors, hats, faces, bodies and outlines for OK, damaged, destroyed, hidden and flashed invaders, and the mark on flashed ones.
- **Shop.** Invaders you mark as flashed give you their points, and items cost points. Purchases can't be refunded. Unmarking an invader takes its points away. If that leaves you in debt, your newest items are locked until you've flashed enough to pay it off.
- **App icons.** The icon in the menu changes straight away. For the Home Screen the app has to be added again, and there are steps for that.
- Backups include your items and looks.

### Changed
- Nearby, Routes and Customize share the width of the screen.

## 2.18.1 (1 January 2027)

### Added
- A small looping animation in the update windows and What's new: an invader downloads a hat, and there are three to collect.

## 2.18.0 (1 January 2027)

### Added
- **Update notes.** When a new version is out, the app says so, lists everything new since the version you're on, and has a button to update. If you choose Later, it updates the next time you open it and shows the list then.

### Changed
- The app no longer reloads by itself when it finds a new version.

## 2.17.1 (1 January 2027)

### Fixed
- The empty strip at the bottom of the iPhone Home Screen app, which had come back. The fix for it could switch itself off while the app was open.

## 2.17.0 (1 January 2027)

### Added
- An opening animation: the mothership flies to Earth and beams invaders down into a city, then waits for a tap. An invader jumps at the screen to open the app. Tap early to skip it, or turn it off in Map & settings.

## 2.16.0 (1 January 2027)

### Added
- Opening the app without a connection shows a window with what still works, when the invaders were last updated, and the cities you've downloaded.

### Changed
- Offline maps has its own place in the menu, under Map, filters & settings.

## 2.15.0 (31 December 2026)

### Added
- **Works offline.** The app and every invader's place and status are saved on the device after the first visit. When there's a connection it still uses the newest version, and the saved copy is only a backup.
- **Offline maps.** Save the streets of a city in Map & settings → Offline maps. Tiles you've looked at recently are kept too. Dark and Satellite switch to a saved street map while offline.
- New statuses arrive while the app stays open, or when you come back to it, without reloading.

## 2.14.0 (29 December 2026)

### Added
- **Traffic.** Driving times and directions now use [Mapbox](https://www.mapbox.com), including traffic. Each part of a route uses the traffic at the time you'd get there, counting your stops. If Mapbox can't be reached, routes still work without traffic and say so. Each device can make up to 2,000 traffic requests a month, to stay inside Mapbox's free allowance.
- **Leaving time.** On a driving route, leave now or pick a day and time, in the local time where the route is. Walking, buses and trains don't use it.

## 2.13.0 (29 December 2026)

### Added
- **Photos of each invader.** Photos now shows the mosaic in the street and a close-up, instead of opening Instagram (which is still one tap away). The pictures load from [Invader Spotter](https://www.invader-spotter.art/) when you ask for them and aren't copied here. `photos.json` holds the links, taken from [space-invaders-db](https://github.com/jojosh1er/space-invaders-db); run `scripts/build_photos.py` to refresh it.

## 2.12.0 (29 December 2026)

### Added
- **Choose where a route you pick starts.** When you pick invaders on the map, start where you are, at the best invader (the one that makes the shortest route), or at one you tap.
- **Driving.** Any route can switch between "Walk & transport" and "Drive", on the route itself or in Make my own. Driving routes have their own directions, allow about 3 minutes to park after each drive, and open in Google Maps or Apple Maps as driving routes. Times don't include traffic.

### Changed
- If your location isn't available, a route you pick starts at the best invader instead of the one furthest west.

## 2.11.0 (26 December 2026)

### Added
- **Address search.** Type a street, address or place into the search bar to jump there. A red pin marks the spot. Lookups use [Photon](https://photon.komoot.io) (OpenStreetMap data), which gets the text you type and roughly where the map is, not your location. Invader IDs aren't sent.
- This changelog.

### Changed
- **Groups break up much earlier.** Every invader is shown by itself from zoom 8, about a whole city on a phone. Before, that started at zoom 13. Icons get smaller as you zoom out.
- **Groups show two numbers again**, as in 2.8.0: pink for invaders still up, grey for destroyed.
- Tapping a group fits all of its invaders on the screen.
- What's new no longer opens by itself after an update. It's in the menu when you want it.
- Tapping a spot where several icons overlap zooms in there instead of opening one of them at random.

### Fixed
- **Invaders no longer disappear when you change the map style** (Streets, Light, Dark, Satellite). Routes and your location stay too. This bug was also in 2.8.0.
- Picking two map styles in quick succession ends on the second one.
- Screen readers read out a group's numbers again instead of "Map marker".

## 2.10.6 to 2.10.10 (20 December 2026)

### Added
- Opening Routes outlines all of the city's suggested routes on the map. Tap an outline to find it in the list.
- Small arcade touches: the open invader "breathes", marking one as flashed plays a short pixel burst, the Nearby arrows snap to 16 directions, and an invader walks across the search bar if loading is slow. They all stop when the device is set to reduce motion.

### Changed
- The 7-page intro is now three short panels.
- Flashed invaders have a big green tick across the whole icon.
- The search bar sits just above the keyboard, with the results above it.
- The Home Screen app is called "Radar".
- New README.

### Fixed
- The empty strip at the bottom of the iPhone Home Screen app after a cold start.

### Removed
- The nearest-station lookup (Overpass). Routes start at the first invader or where you are, so they open without waiting for it.
- `invaders.html`, an older copy of the app that nothing used.

## 2.10.0 to 2.10.5 (19 December 2026)

### Added
- **Statuses refresh every day.** A GitHub Action (`.github/workflows/update-invaders.yml`) runs `scripts/update_invaders.py`, which updates `invaders.json` from [pnote.eu](https://pnote.eu/projects/invaders/). The app loads that file and falls back to its built-in copy. The first refresh corrected 448 invaders.

### Changed
- Panels follow the curve of iPhone screen corners.
- Groups became circles with one number (undone in 2.11.0).
- While you search, there's a clear button inside the field, and Cancel takes the place of the location button.

### Fixed
- The iPhone Home Screen app fills the whole screen, including on iOS 26.
- The compass lines up with the menu button and is readable in dark mode.
- Tapping a group while the map style was loading no longer causes an error.

## 2.9.0 and 2.9.1 (17 to 19 December 2026)

### Added
- **Reworked suggested routes:**
  - Every invader you haven't flashed in a city is on exactly one route.
  - Areas stay put as you flash, and show how many are left.
  - Choose a length (about 1 hour, 2 hours or half a day) and where to start, and loop back if you like.
  - Sort by invaders or points per hour.
  - Take any stop off a route before you start or save it.
  - Times count the transport you ticked.
- A side menu with your progress, saved routes, importing, settings and help.

### Changed
- **New look:** hot pink on charcoal, solid panels, one set of line icons and a neutral dark mode.
- The map starts in the Light style instead of Streets, unless the device is in dark mode.
- The search bar, location button, Nearby and Routes are at the bottom of the screen, in reach of your thumb.
- The invader panel has one main button, with Directions, Photos and Copy location below it.
- Photos opens the invader's Instagram hashtag. It replaces the Wikimedia Commons photos that were shown in the app.

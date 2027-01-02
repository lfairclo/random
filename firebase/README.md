# Leaderboard set-up

The leaderboard is built into `index.html` but stays off until `BOARD` has a Firebase project ID and web API key. It needs only the free Spark plan: Firestore for names and scores, and anonymous sign-in so a name belongs to whoever made it. Never add billing for this.

Use the newest Firebase tools: `npx -y firebase-tools@latest`. Run the commands from this `firebase` folder.

1. `login` (the owner signs in with Google in the browser).
2. `projects:create invader-radar-XXXX --display-name "Invader Radar"`, with some random letters for XXXX. If it asks for the Firebase terms to be accepted, the owner does that at https://console.firebase.google.com. Don't turn on Google Analytics.
3. `firestore:databases:create "(default)" --location europe-west2 --project ID`. If it demands billing, create the database in the console instead (Standard edition, production mode).
4. `deploy --only firestore:rules,auth --project ID`. If anonymous sign-in can't be turned on this way, do it in the console: Authentication → Sign-in method → Anonymous.
5. `apps:create WEB "Invader Radar" --project ID` (unless `deploy` already made a web app), then `apps:sdkconfig WEB --project ID` for `projectId` and `apiKey`.
6. In `../index.html`, fill in `const BOARD = {project: "ID", key: "API KEY"};`. Both are public values, so they belong in the code.
7. `node check.mjs` from this folder. Every line must say `ok`.

After changing `firestore.rules`, run `deploy --only firestore:rules --project invader-radar-mdxvfr`, then `node check.mjs`.

For the first release:

- Raise `APP_VERSION` to the next minor version, such as 2.22.0.
- Add a line at the top of the `news` list in `index.html`, with that version: `["2.22.0", "🏆", "Leaderboard", "Choose a name, then type your friends’ names to follow their points. It’s in the menu."],`
- Add the version to `CHANGELOG.md`, like the ones before it.
- Commit and push to `main`. GitHub Pages publishes it in a minute or two.

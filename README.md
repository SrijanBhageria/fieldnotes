# Fieldnotes

An offline travel companion for iPhone. It runs as a Home Screen web app, with no server and no account.
This folder holds app code only. **Never upload your trip file or backups here: this repository is public.**

## Put it online (free)
1. On github.com, create a new **public** repository called `fieldnotes`.
2. Choose **uploading an existing file**, drag in every file from this folder, then **Commit changes**.
3. Open **Settings > Pages**. Under Branch choose `main` and `/ (root)`, then **Save**.
4. Wait a minute or two. Your link is `https://YOUR-USERNAME.github.io/fieldnotes/`.

## Install on iPhone
1. Open the link in Safari. Tap Share, then **Add to Home Screen**.
2. Open Fieldnotes from its new icon and tap **Import my trip file**.
3. Wait until Home shows "Works offline: Ready", then test in airplane mode.

## Updating
Back up in the app first. Upload all files over the old ones. Open the app, wait a few seconds, then tap **New version ready**.
For your own changes, raise the version on line 1 of `sw.js`.

## Data and services
- Data is stored in the browser's IndexedDB on the phone. Documents and backups are encrypted with the passcode (AES-GCM, key from PBKDF2). Bookings, expenses, file names, notes and photos rely on the phone's own lock.
- Weather: Open-Meteo. Exchange rates: open.er-api.com. No API keys are needed.
- Maps: OpenFreeMap tiles (© OpenMapTiles, data from OpenStreetMap), drawn with MapLibre GL JS (BSD 3-Clause). Each area is downloaded only when you tap it.
- PDFs: PDF.js by Mozilla (Apache License 2.0). Titles: Yeseva One (SIL Open Font License 1.1).

## Known limits
- No background GPS, push reminders or live traffic. The map shows streets and pins, not turn-by-turn directions. Use the calendar file for reminders.
- PDF details are read by rules, so always check them. Text in screenshots is not read.
- Deleting the app from the Home Screen deletes its data. Keep backups.

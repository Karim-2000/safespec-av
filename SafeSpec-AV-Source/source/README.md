# SafeSpec AV – local edition

This is the React/Vite frontend of your Startup Venture Hub export (the existing SafeSpec AV proof of concept). The six original sample scenes, defect definitions, scripted model findings and confidence values, dashboards, and printable specification sheet remain in the app.

## Run without any installation
1. Extract the downloaded ZIP to a normal folder on your computer.
2. Double-click SafeSpec-AV-Offline.html (or Open SafeSpec AV.bat on Windows).
3. The app opens in Edge, Chrome or another modern browser, entirely from the file system. The demo needs no Replit account, Internet connection, Node.js, server, API key or database.

The external IEEE paper link still requires Internet access. The supplied demo uses prewritten sample results, not real AI inference. Uploading arbitrary SRS files remains unavailable, as in the original demo.

## Edit the source (optional)
Install Node.js 24 LTS (with npm) from https://nodejs.org/. Open a terminal in the source folder:
```
npm ci
npm run dev
```
Open http://localhost:3000 in your browser. If the port is occupied, see the alternate URL printed by Vite. To regenerate the offline file:
```
npm run build
```
The rebuilt standalone SafeSpec-AV-Offline.html will appear in the source folder. Copy it over to wherever you keep your offline copy. The browser-openable HTML includes the necessary images, styles, scripts and Inter font. The original public-demo QR code is replaced by a local-demo note when running offline or on localhost, since a local file is not accessible on other devices.

## Scope
This package contains the primary website's source and a ready-to-use build, not the unrelated Replit mockup sandbox, unused API/database workspace, Replit settings, Git history, or project research PDFs. Keep your original Replit ZIP as your archival backup. No project data needed migrating: existing demo state is in source and temporary React state, not a remote database.

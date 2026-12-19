# Jayasuriya S · AI Developer

Open **index.html** in a modern browser. Keep the assets directory beside it. No build step or server is needed.

The card shows a photo, role, employer, location, education and three skills. Use the sun or moon to switch themes. The page remembers the choice when browser storage is available. Motion follows the device’s reduced-motion preference.

**Contact Me** opens a dialog. Copy Email puts the address on the clipboard or selects it for manual copying if access is blocked. Compose in Gmail opens a new tab with the recipient filled in. Sign in if prompted and press Send in Gmail. Open default mail app requires a configured handler. The LinkedIn and GitHub links need internet access. Close the dialog with ×, Escape or a click outside it.

## Maintenance

- Edit the card and contact text in index.html. The email action reads the displayed address. Both LinkedIn links use the navigation URL.
- Replace assets/profile.jpg to change the portrait.
- After replacing assets/resume.pdf, run `node docs/sync-cv.cjs` from the project root. This updates assets/local-cv.js, a second copy used only when opening the page directly from disk. Hosted pages link to the PDF itself.
- Before publishing, review the contact information, both résumé copies and screenshots for personal details.

## Project notes

[Development log](docs/development-log.md) · [Testing report](docs/testing-report.md) · [Interview notes](docs/interview-preparation.md)

[Desktop preview](docs/desktop.png) · [Mobile contact dialog](docs/mobile.png)


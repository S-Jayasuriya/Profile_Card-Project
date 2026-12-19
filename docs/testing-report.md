# Browser test report

Tested index.html directly from disk in isolated headless Google Chrome on Windows using Playwright. These are viewport simulations. No physical phone, other browser engine or hosted deployment was tested.

| Check | Observed result |
|---|---|
| Light mode | Passed. Light class state restored after switching back and refreshing. |
| Dark mode | Passed. Dark state active after switching and refreshing. |
| Preference persistence | Passed for both choices in the same browser context. |
| LinkedIn | Both link targets matched the supplied URL. The navigation link opened the expected profile path. The tab returned no title, so profile content is unconfirmed. |
| GitHub | Passed. New tab showed S-Jayasuriya (S.Jayasuriya) on GitHub. |
| Download CV | Initially opened the PDF viewer. After the local fallback, Chrome downloaded a byte-for-byte match to assets/resume.pdf. |
| Contact Me | Passed. Opened and dismissed via ×, Escape and backdrop. Clipboard readback matched the address, success text appeared, and simulating an unavailable API selected the address. |
| Desktop | Passed at 1280 × 800. Also reviewed the 1280 × 720 light screenshot. |
| Smaller screens | Passed at 768, 430, 390 and 320 pixels wide with 800 pixels height, plus 667 × 375 landscape. |
| Horizontal overflow | No page overflow detected. Dialog content fit its width in each size and theme. |
| Keyboard | Enter opened the dialog. Focus started on Close. Tab reached Copy, Gmail, default mail app and LinkedIn. Escape returned focus to Contact Me. |
| Console | No console errors or uncaught page exceptions observed during the local checks. |

In the original test, the Send Email click resolved to mailto:jayasuriya2811@gmail.com. The test intercepted the action before launching a mail app. No email was sent. The popup LinkedIn action was also intercepted for destination verification. The two navigation links were separately opened in new tabs.

## Repeat

With Node.js, Playwright and Google Chrome available, run `node docs/check.cjs` from the project root. This refreshes the two screenshots, exercises the clipboard, intercepts outbound links and prints destinations for review. Compare printed targets with docs/profile.md. The revised test checks the Gmail compose recipient and new tab with a local response. No request reaches Gmail. The social profile loading observations above are from the earlier live run.


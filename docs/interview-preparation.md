# Interview preparation

## How would you describe the project?

I used Codex to build and refine a responsive profile card in HTML, CSS and JavaScript. I supplied the profile details, approved the design stages and requested browser checks. One issue we found was that Chrome previewed the local CV instead of downloading it. We verified the fix by comparing the downloaded file with the original.

## Why use a button for Contact Me?

A button performs an action on the page. Links navigate to profiles, open Gmail or the system mail handler or download the CV. Calling showModal() puts the dialog above the card and makes the background inactive. The browser handles Escape. A close listener returns focus to the opening button.

## How does copying work?

The click handler awaits navigator.clipboard.writeText(). It reports success through a status region only after the promise resolves. If access fails, it selects the address so the user can copy manually.

## How does the layout adapt?

Grid arranges the three skills and action columns. Flexbox aligns icons with labels. The card has a maximum width and shrinks with the viewport. The dialog limits its height so content can scroll on short screens. A media query reduces spacing on phones.

## How does the theme work?

CSS custom properties define the colors. JavaScript changes the dark class and aria-pressed state together. A saved preference takes priority over the system setting. If storage is unavailable, switching still works for the current page.

## What trade-off did the download fix introduce?

A generated data URL avoids local file navigation in Chrome. It duplicates the PDF and must be regenerated when the résumé changes. On a hosted site the regular PDF link avoids loading that extra copy.

## What would you test next?

Try physical iOS and Android devices, other browser engines, a configured mail client and a signed-in LinkedIn session. Explain which checks were automated and which still require real devices or accounts.


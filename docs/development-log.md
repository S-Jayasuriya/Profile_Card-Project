# Development log

## Initial card

Built a single HTML page with an inline illustration, placeholder profile, skill badges and a theme switch. Checked layout and theme switching in Chrome.

## Personalization

Prepared the supplied profile text and portrait before updating the page. Added Jayasuriya’s photo, skills, education, employer, social profiles and résumé. Kept the illustrated mountain banner and added pointer tilt and reduced-motion handling.

## Contact dialog and verification

Replaced the direct email link with a button that opens a native dialog. Kept an explicit Send Email action inside it. Reused the existing theme variables and added a selectable fallback for blocked clipboard access.

The first test harness used an incorrect Node URL helper. Corrected it to pathToFileURL. Chrome then opened the local PDF in its viewer on two attempts. Added a generated data URL for file-based launches and retained the normal hosted PDF link. The repeat test received a download and compared its bytes successfully.

Saved screenshots and the browser check script. The testing report separates observed results from external services and devices that were not fully verified.

## AI banner and email revision

Replaced the mountains with an inline AI processor and circuit paths. Added Gmail compose because mailto alone can appear unresponsive without a configured mail app. Kept the native app option and clipboard fallback.

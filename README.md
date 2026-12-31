# Maroon wedding invitation

Open index.html in a modern browser to preview. No build step or external dependencies. Abhishek and Ruchi’s celebrations are configured for 14 and 15 February 2027. Edit CONFIG near the bottom of index.html. The countdown targets midnight at the start of 15 February in India (UTC+05:30). Both days share one venue. Edit CONFIG.mapsUrl to change the directions link, which opens in a new tab. No audio is included.

## Hosting on GitHub Pages
1. Create a public GitHub repository (e.g. wedding-invitation).
2. Upload index.html to the root. Do not upload guest response data.
3. In Settings > Pages, choose Deploy from a branch, main, /(root), Save.
4. Open the URL GitHub provides and test on a phone. Free public hosting eligibility and UI may change.

## RSVP collection
RSVP collection is disabled until you configure the endpoint. The website does not save local test responses or falsely confirm receipt.
1. Create a private Google Sheet.
2. Extensions > Apps Script; replace editor content with Code.gs.
3. Run setup once and authorize. Confirm RSVP sheet and headings were created.
4. Deploy > New deployment > Web app. Execute as Me, access Anyone (if available on your account). Copy the /exec URL.
5. Paste it into CONFIG.RSVP_ENDPOINT in index.html and upload updated file to GitHub.
6. Test a submission from the live GitHub site in a private browser window, verify the sheet row AND success message. Cross-origin behavior and anonymous deployment availability depend on Google; if it fails, use a hosted form instead (e.g. Google Forms). A network error can occur after a row was saved, so check before retrying. No live Google integration has been tested here.
7. Keep the Sheet private, restrict editors, delete test responses. The public endpoint can receive unsolicited submissions; this starter does not include CAPTCHA or rate limiting. Review the sheet before using counts. Avoid publishing private venue or personal information you don't want publicly accessible.

The artwork is original procedural SVG/CSS, not photographic. Animations support reduced-motion settings. Actual phone performance has not been tested.

Both wedding days use the same Google Maps link: https://maps.app.goo.gl/bDUB133kG5wbuzLu6

V15: All three diyas must be lit before later sections appear. RSVP stores the selected celebration groups (one per day).

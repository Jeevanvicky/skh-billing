SKH Billing - web app for SRI KRISHNA HARDWARE, Chelur
========================================================

What is in this folder
  index.html             the whole app (billing, prices, history, insights, receipts, settings)
  manifest.webmanifest   makes it installable as an app (name, icon, colours)
  sw.js                  service worker: lets the app open and work without internet
  icons/                 app icons (Home Screen, Android, browser tab)
  firestore.rules        security rules for the optional cloud database

STEP 1 - Put the app online (free, about 5 minutes)
  Option A, Netlify (easiest):
    1. On a computer, open https://app.netlify.com/drop and sign up (free).
    2. Drag this whole folder onto the page.
    3. You get a link like https://something.netlify.app . In Site settings you can
       rename it, for example https://skh-billing.netlify.app
  Option B, your own website: upload this folder to a folder such as /billing on
    your site. It must be served over https.

STEP 2 - Install on phones
  iPhone : open the link in Safari > Share > Add to Home Screen (keep "Open as Web App" on).
  Android: open the link in Chrome > menu > Install app.
  Without step 3 the bills are saved on that phone only. Use Settings > Backup often.

STEP 3 - (Optional) Same bills on every device: free Firebase database
  1. https://console.firebase.google.com > Add project > name it "skh-billing" (Analytics off).
  2. Build > Authentication > Get started > Email/Password > Enable.
  3. Build > Firestore Database > Create database > Production mode > region asia-south1 (Mumbai).
  4. Firestore > Rules: paste the text of firestore.rules > Publish.
  5. Project settings (gear) > Your apps > Web (</>) > register "SKH Billing".
     Copy the firebaseConfig { ... } block.
  6. In the app: Settings (gear, top right) > Cloud sync > paste the block > Save config.
     Then type your email and a password > Create account. On other devices: paste the
     same config and Sign in with the same email and password.
  7. On the phone that already has bills: Settings > Cloud sync > Upload this device's bills.

Updating the app later: replace index.html (and the other files) on the host with the
new version, and change VERSION in sw.js (for example skh-v2) so phones fetch the update.

# Guinan Wisdom of the Day — LCARS Progressive Web App (PWA)

## What's Included
  - **All 365 Interleaved Entries (`data/guinan_wisdom.json`):** Quotes, Wisdom Reflections, Trivia Facts, Snarky Guinan, and Ten Forward Mocktails.
  - Full LCARS Edition Interface (`index.html`):**
  - Full **GUINAN WISDOM OF THE DAY** header + TNG Stardate + accurate real-date weekday tracking (handles Dec 31 → Jan 1 rollovers cleanly).
  - Synthesized LCARS audio chirps with an on/off toggle in `SUBROUTINE 47-CFG`.
  - Touch swipe left/right navigation + Share button + Viewport Contrast Scrim slider.
  - Built-in ADD PHOTOS button inside Options so you can add Guinan and TNG stills straight from your iPhone Photos library and store them privately offline on your device.
  - Offline Support (`sw.js` & `manifest.json`): Caches the entire 365-day library, LCARS icons, and 8 Ten Forward starter backgrounds so the app works even in Airplane Mode.

---

## Installing on Any iPhone (No Expiration!)
1. Open your hosted HTTPS link in **Safari** on your iPhone.
2. Tap the **Share** button (square with upward arrow) at the bottom of Safari.
3. Scroll down and tap **Add to Home Screen**, then tap **Add**.
4. Launch **Guinan Wisdom** from your Home Screen—it opens full-screen without Safari's address bar and works offline forever.

### Optional: Guaranteed Daily iPhone Notification (30 Seconds)
1. Open Apple's built-in **Shortcuts** app → **Automation** → **+**.
2. Tap **Time of Day** → set your preferred daily time → choose **Daily** and **Run Immediately**.
3. Tap **New Blank Automation** → add **Show Notification** → set the text to *"New Guinan Wisdom Available in Ten Forward!"*.

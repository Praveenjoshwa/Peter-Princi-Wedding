# Peter & Princi — Christian Marriage Invitation Micro-Site

A bespoke, lightweight, single-page micro-site created for the Christian Marriage Ceremony and Reception of **Peter & Princi**, designed specifically to be accessed via a QR code printed on the physical invitations.

---

## Event Details

- **Couple**: Peter & Princi
- **Occasion**: Christian Marriage Ceremony & Reception
- **Date**: Monday, December 28, 2026
- **Wedding Ceremony**: 3:00 PM IST at **CSI All Saints Church, Pollachi** (`https://maps.app.goo.gl/1Vx69NMCk6gGWAJP7`)
- **Wedding Reception**: 6:00 PM – 9:00 PM IST at **GK Mahal, Pethappampatti** (`https://maps.app.goo.gl/1erMBnWdriLoUxV68`)
- **Scripture Passage**: 
  - *"The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you."* (Numbers 6:24-25)

---

## Key Features & Highlights

1. **Post-Christmas Winter Theme**:
   - Palette of frosted winter sky (`#EFF4F8`), crisp snow white, royal pine evergreen (`#123B2D`), holly crimson (`#9E2135`), and champagne gold accents (`#C8A24B`).
   - High-contrast readability on mobile screens in broad daylight (essential for wedding/church guests).
2. **Christian Winter & Christmas-Season Motifs**:
   - Traditional Latin cross emblem (`✝`) with pine & holly crest, Star of Bethlehem accents, and intertwining gold & diamond wedding rings monogram.
   - Scripture verse woven into the layout.
   - Gentle falling December snow and 6-pointed frost crystals via HTML5 Canvas.
3. **Live Countdown Timer**:
   - Real-time countdown to December 28, 2026, 3:00 PM IST.
4. **Wedding & Reception Venues & Directions**:
   - Direct 1-click "Open in Google Maps" links for both **CSI All Saints Church, Pollachi** and **GK Mahal, Pethappampatti**.
   - One-tap "Copy Address" buttons with instant toast notification.
5. **Add to Calendar**:
   - Instant "Google Calendar" event creator.
   - Downloadable `.ics` iCalendar helper compatible with Apple Calendar, Outlook, and mobile devices.
6. **WhatsApp & Native Share**:
   - Direct "Share via WhatsApp" and native share options pre-populated with both venue links and timings.
7. **Ambient Tamil Wedding Karaoke Audio**:
   - Configured to play *"Aasirvathiyum Karthare (Karaoke)"* (`aasirvathiyum-karthare-karaoke.mp3` / `.m4a` / `.aac`) on opening the invitation, with a bottom-bar toggle.

---

## How to Test & Preview Locally

You can preview the website in any modern web browser:

1. **Option A: Open directly**:
   Double click or open `index.html` in Chrome, Safari, Edge, or Firefox.

2. **Option B: Run a local test server using Node.js**:
   ```bash
   npx serve .
   ```
   or using Python:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

---

## How to Deploy Free for the Physical QR Code

To print the QR code on physical invites, host this folder on any free static hosting platform:

### 1. GitHub Pages (Recommended)
1. Create a repository on GitHub (e.g. `peter-princi-engagement`).
2. Push `index.html`, `style.css`, and `app.js`.
3. Go to **Settings > Pages** and select `main` branch.
4. Your URL will be `https://<your-username>.github.io/peter-princi-engagement/`.

### 2. Netlify Drop
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop this folder `engagement-invitation`.
3. You will immediately get a live URL (e.g. `https://peter-princi-engagement.netlify.app`).

### 3. Vercel or Cloudflare Pages
- Connect the Git repository or drag the folder to get a fast global HTTPS URL.

---

## Linking to the Physical QR Code

Once you have your live public URL:
1. Generate your high-resolution QR code using any free vector QR generator (e.g., [qr-code-generator.com](https://www.qr-code-generator.com/) or Canva).
2. Provide the QR code SVG/PNG to your card printer with the caption:
   *"Scan for Event Schedule, GPS Church Directions & RSVP"*.

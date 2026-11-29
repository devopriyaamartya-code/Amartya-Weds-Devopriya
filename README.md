# Amartya & Devopriya · Bou-bhaat Reception — wedding microsite

A royal Bengali e-invitation made with plain HTML, CSS and JavaScript. Guests open it straight from a WhatsApp link on Android or iPhone, with no app to install. It is bilingual (English / বাংলা) and everything runs inside the three files.

---

## 1. Folder structure

```
amartya-devopriya-reception/
├── index.html        ← page structure, English text, SEO + WhatsApp preview tags
├── style.css         ← royal maroon & gold design, animations, mobile layout
├── script.js         ← illustrations, Bengali text, countdown, RSVP, gallery, music…
├── og-image.jpg      ← preview picture WhatsApp shows when you share the link
├── README.md         ← this guide
└── assets/           ← OPTIONAL, only if you add your own photos / music later
    ├── images/
    │   ├── groom.jpg
    │   ├── bride.jpg
    │   └── gallery-1.jpg … gallery-8.jpg
    └── music/
        └── rabindrasangeet-esraj.mp3
```

## 2. Assets required

**None beyond the files above.** The site works as delivered:

| Item | Status |
|---|---|
| Illustrations (palace, portraits, shankha, lotus, alpana, prodip, topor, mukut, prajapati, paan) | Drawn in code (SVG) inside `script.js` |
| Icons | Inline SVG set at the top of `index.html` — no icon library |
| Music | Built-in instrumental (Raga Bhupali, esraj-style with tanpura drone) generated in the browser |
| Fonts | Loaded from Google Fonts automatically |
| Map | Google Maps embed — no API key needed |
| Share preview | `og-image.jpg` (1200 × 630) |

## 3. Images (optional)

You chose illustrated gold portraits, so no photos are needed. To swap in real photos later:

| Image | Size | Format | Where to set it |
|---|---|---|---|
| Groom portrait | 800 × 1040 px (portrait, 10:13) | JPG/WebP, under 250 KB | `CONFIG.photos.groom` in `script.js` |
| Bride portrait | 800 × 1040 px | JPG/WebP, under 250 KB | `CONFIG.photos.bride` |
| Gallery photos (up to 8) | 1200 px on the long side | JPG/WebP, under 300 KB each | add `src: 'assets/images/gallery-1.jpg'` to an item in `CONFIG.gallery` |

```js
photos: { groom: 'assets/images/groom.jpg', bride: 'assets/images/bride.jpg' },
```

Compress photos with squoosh.app before uploading, so the site stays fast on mobile data.

## 4. Music

Out of the box the site plays an **original raga-style instrumental composed live in the browser** (esraj-like melody over a tanpura drone). It needs no audio file and has no copyright issues.

To use a real Rabindra Sangeet instrumental instead (for example an esraj or sitar recording of “Amaro Porano Jaha Chay”):

1. Use a recording you have the rights to: one you commissioned from a musician, recorded yourselves, or licensed. Tagore’s melodies are in the public domain, but **commercial recordings of them are not**.
2. Export it as MP3, 128 kbps, ideally 2–4 minutes and 2–4 MB, so it loops smoothly.
3. Save it as `assets/music/rabindrasangeet-esraj.mp3`.
4. In `script.js` set:
   ```js
   music: { src: 'assets/music/rabindrasangeet-esraj.mp3', title: { en: 'Amaro Porano Jaha Chay · esraj', bn: 'আমারো পরাণো যাহা চায় · এসরাজ' }, volume: 0.7 },
   ```

Music starts when the guest taps **Open Invitation** (phones block sound before a tap). It pauses automatically when they switch apps.

## 5. Fonts

Loaded automatically from Google Fonts:

| Font | Used for |
|---|---|
| **Cinzel** | Royal capitals, labels, buttons |
| **Cormorant Garamond** | English body text |
| **Pinyon Script** | Names in English |
| **Galada** | Bengali headings and names |
| **Tiro Bangla** | Bengali body text |

## 6. Icons

All icons are an inline SVG sprite at the top of `index.html` (`<symbol id="i-…">`). They cover calendar, map pin, directions, phone, chat, music, gallery controls and navigation.

## 7. Editing details later

* **Event facts, WhatsApp number, map, photos, music, gallery** → the `CONFIG` block at the top of `script.js`.
* **English wording** → directly in `index.html`.
* **Bengali wording** → the `BN` dictionary in `script.js`. Each key matches a `data-i18n="…"` in `index.html`.
* **Calendar end time** is set to 11:00 PM (`CONFIG.event.end`). It is used only by calendar invites and the countdown.

---

## 8. Deploy on GitHub Pages (free)

1. Sign in at **github.com** and click **New repository**. Name it, for example, `amartya-devopriya`, and set it to **Public**.
2. Click **uploading an existing file** (or **Add file → Upload files**), drag in `index.html`, `style.css`, `script.js`, `og-image.jpg` (and `assets/` if used), then **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, then Branch to **main** and **/ (root)**, then click **Save**.
4. After 1–2 minutes your site is live at `https://<your-username>.github.io/amartya-devopriya/`.

## 9. Deploy on Netlify (free, easiest)

1. Sign in (free) at **app.netlify.com** and choose **Add new site → Deploy manually**, or open **app.netlify.com/drop**.
2. Drag the whole project folder (or the zip) onto the page.
3. The site goes live instantly at a random address. Under **Site configuration → Change site name**, rename it, e.g. `amartya-weds-devopriya`, which gives `https://amartya-weds-devopriya.netlify.app`.
4. To update the site later, open **Deploys** and drag the folder in again.

## 10. Deploy on Vercel (free)

**Option A: from GitHub.** Push the files to a GitHub repo as in section 8. Then go to **vercel.com → Add New → Project**, import the repo, set Framework Preset to **Other**, and leave the build command empty. Click **Deploy**.

**Option B: from your computer.**
```bash
npm i -g vercel
cd amartya-devopriya-reception
vercel          # answer the prompts; framework: Other
vercel --prod   # publish the production URL
```

---

## 11. After deploying: make the WhatsApp preview perfect

1. In `index.html`, change the two preview-image lines to your full site address:
   ```html
   <meta property="og:image" content="https://amartya-weds-devopriya.netlify.app/og-image.jpg">
   <meta name="twitter:image" content="https://amartya-weds-devopriya.netlify.app/og-image.jpg">
   ```
   WhatsApp only shows the picture when the address is complete. Re-upload after editing.
2. Send the link to yourself on WhatsApp to check the card. WhatsApp caches previews, so if you changed something, add `?v=2` to the end of the link.
3. Guests tap the link and it opens inside WhatsApp’s own browser on Android and iPhone. No app or download is needed.

## 12. How RSVPs and wishes reach you

* **RSVP form**: it checks the guest's answers, then opens WhatsApp with a neatly formatted message addressed to **+91 94323 00411**. The guest just taps *Send*.
* **Guest book**: the wish appears on the guest’s screen (saved on their phone) and opens WhatsApp with the wish ready to send to the same number.
* Nothing is stored on a server, so there is no backend to maintain.

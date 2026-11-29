# Amartya & Devopriya · Bou-bhaat Reception — wedding microsite

Live at **https://devopriyaamartya-code.github.io/Amartya-Weds-Devopriya/**

A royal Bengali e-invitation in plain HTML, CSS and JavaScript. Guests open it straight from WhatsApp on Android or iPhone. It is bilingual (English / বাংলা).

---

## 1. Folder structure (everything sits side by side, no sub-folders)

```
Amartya-Weds-Devopriya/        ← your GitHub repository
├── index.html                 ← page structure & English text
├── style.css                  ← design & animations
├── script.js                  ← illustrations, Bengali text, all interactions
├── og-image.jpg               ← WhatsApp preview picture
├── README.md                  ← this guide
│
├── groom.jpg                  ← OPTIONAL: groom portrait
├── bride.jpg                  ← OPTIONAL: bride portrait
├── photo1.jpg … photoN.jpg    ← OPTIONAL: couple photos for the gallery
└── music.mp3                  ← OPTIONAL: your own song
```

The site **detects the optional files automatically**, so you don't need to edit any code. Until a file is uploaded, the gold illustration or the built-in instrumental is used instead.

## 2. Interactive moments for guests

| Where | What the guest does |
|---|---|
| Landing screen | **Pulls the gold tassel down** (or taps it). A temple bell rings, the palace doors swing open and confetti falls |
| Home | **Taps a shankha** to blow it, with petals bursting out |
| Invitation | **Breaks the wax seal** (A & D). The gate-fold cover opens to reveal the card |
| Couple | **Taps for Shubhodrishti**. The betel leaves part to reveal the bride |
| Families | **Lights a diya** in memory of Late Soumen Roy. It stays lit on that phone |
| Gallery | **Swipes** through photos; full-screen view |

Every moment also works with a simple tap, or with the keyboard on a computer.

## 3. Your photos

| File name | What it is | Best shape | Size |
|---|---|---|---|
| `groom.jpg` | Groom portrait | Portrait (vertical), face in the upper half | about 1000 px tall, under 400 KB |
| `bride.jpg` | Bride portrait | Portrait (vertical), face in the upper half | about 1000 px tall, under 400 KB |
| `photo1.jpg`, `photo2.jpg` … | Gallery photos, in display order | Any; vertical photos look best | 1200–1600 px, under 400 KB each |

Rules:
* Number the gallery photos **without gaps**: photo1, photo2, photo3 … The gallery stops at the first missing number. Up to 30 photos are supported.
* `.jpg`, `.jpeg`, `.png` and `.webp` all work. **iPhone HEIC photos do not display on Android**, so convert them to JPG first.
* Names are case-sensitive on GitHub: use `photo1.jpg`, not `Photo1.jpg`.
* When photos are found, the gallery heading changes from "A Bengali Wedding, in Gold" to **"Our Moments" / "আমাদের মুহূর্ত"** and shows only your photos.

**Optional captions:** in `script.js`, find `captions: {}` and fill it in like this:
```js
captions: {
  1: { en: 'Where it began', bn: 'যেখানে শুরু' },
  4: { en: 'The proposal', bn: 'মনের কথা' }
}
```

## 4. Your music

* Upload your song as **`music.mp3`** (or `music.m4a`). It loops automatically.
* Ideal file: 2–5 minutes, under 5 MB (128 kbps MP3), so it starts quickly on mobile data.
* The music player shows "Our chosen song". To show the song's name instead, change `title:` under `music:` in `script.js`.
* If no music file is found, the built-in Raga Bhupali instrumental plays.

## 5. Fonts and icons

* Fonts (loaded automatically from Google Fonts): **Cinzel**, **Cormorant Garamond**, **Pinyon Script**, **Galada**, **Tiro Bangla**.
* Icons: a built-in SVG set at the top of `index.html`, so no icon library is needed.

## 6. Editing text later

* English wording: `index.html`.
* Bengali wording: the `BN` list near the top of `script.js` (keys match `data-i18n="…"` in `index.html`).
* Dates, map, WhatsApp number: the `CONFIG` block at the top of `script.js`.

## 7. Updating the GitHub Pages site

1. Open the repository on github.com and click **Add file → Upload files**.
2. Drag in (or choose) the files. Files with the same name replace the old ones.
3. Click **Commit changes**.
4. Wait 1–2 minutes, then reload the site. If you still see the old version, add `?v=2` to the end of the address to skip the browser's cache.

## 8. Other hosting (optional)

* **Netlify:** app.netlify.com → Add new site → Deploy manually → drag the folder.
* **Vercel:** vercel.com → Add New → Project → import the GitHub repo → Framework preset **Other** → Deploy.

## 9. WhatsApp preview

The preview tags already point to `https://devopriyaamartya-code.github.io/Amartya-Weds-Devopriya/og-image.jpg`. If you move the site to another address, update the `og:url`, `og:image`, `og:image:secure_url` and `twitter:image` lines in `index.html`.

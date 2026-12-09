# Cluj in 3 colors – starter project

This project loads all the photos and shows them as thumbnails. It is the first step of every project (Mosaic, Where is this?, Color Memory).

## How to start

### 1. Download the photos

In Google Drive, right-click each folder (`red`, `yellow`, `green`, `places`) → **Download**. Unzip them into a new folder called `photos-original`:

- `photos-original/red` → `red-01.jpg` ... `red-20.jpg`
- `photos-original/yellow` → `yellow-01.jpg` ... `yellow-20.jpg`
- `photos-original/green` → `green-01.jpg` ... `green-20.jpg`
- `photos-original/places` → the 12 place photos (`unirii-square.jpg` ...)

### 2. Make small copies (once)

Phone photos are big (3–5 MB each), which makes the page slow. This script makes small copies (max 800 px) in the `photos` folder. Open a terminal in VS Code (**Terminal → New Terminal**) and run:

```
npm install
node resize-photos.js
```

The script also turns photos the right way up, and changes names like `Red-01.JPG` to `red-01.jpg`, so they match the names in `script.js`.

**iPhone photos:** if a photo is `.HEIC`, the script skips it. Convert it to JPG first (for example in Photos on a Mac, or with an online converter), or before taking photos set on the iPhone **Settings → Camera → Formats → Most Compatible** before taking photos.

### 3. Open the project

1. In `script.js`, complete the `places` list (part 3) with all 12 place photos.
2. Open the folder in VS Code.
3. Right-click `index.html` → **Open with Live Server**. Never open it by double-click.

## What you should see

- "72 of 72 photos loaded" at the top (60 color photos + 12 places).
- The photos grouped by color, and the places with their names.
- If a photo is missing or has a wrong name, it appears in red in the error list. Fix the file name and save: the page reloads by itself.

## The files

| File | What it does |
| --- | --- |
| `index.html` | The page: a status line, an error list, one gallery per color |
| `style.css` | The look: small portrait thumbnails |
| `script.js` | `loadImage`, the photo list, `Promise.allSettled`, the thumbnails |
| `resize-photos.js` | Makes small copies of the photos (run once with Node.js) |
| `package.json` | Tells `npm install` to install `sharp`, the image library the resize script uses |
| `.gitignore` | Keeps the photos and `node_modules` out of Git (they are too big) |

## Questions to check you understand the code

1. Why does `loadImage` return a Promise?
2. What would happen with `Promise.all` instead of `Promise.allSettled` if one photo is missing?
3. Why is `<script>` at the end of `<body>`?
4. What does `padStart(2, "0")` do?
5. What is in `readyPhotos` at the end, and how will your project use it?

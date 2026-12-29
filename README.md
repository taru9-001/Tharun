# Tharun — Personal Website

A minimalist retro-editorial static personal website built with semantic HTML, custom CSS, vanilla JavaScript, and inline monochrome SVG icons. Zero build tools, zero npm dependencies, and ready to deploy anywhere.

## Project Structure

```text
.
├── index.html                  # Main page, metadata, sections, lightbox dialog
├── styles.css                  # Layout, retro beveled frames, icons, responsive rules
├── script.js                   # Tab-title interaction, live IST clock, gallery & lightbox
├── favicon.ico                 # Multi-resolution browser favicon (16x16 & 32x32)
├── README.md                   # Setup and deployment guide
└── assets/
    ├── tharun.jpg              # Full uncropped portrait photograph (720x956)
    ├── favicon-16x16.png       # 16x16 PNG favicon
    ├── favicon-32x32.png       # 32x32 PNG favicon
    ├── apple-touch-icon.png    # 180x180 iOS/touch icon
    └── photos/                 # Drop extracted PDF photographs here
```

## Features

- Minimalist editorial layout with beveled retro frames, teal pixel-gem bullets, and crisp inline monochrome icons.
- Full uncropped portrait photograph (`assets/tharun.jpg`) preserving its natural aspect ratio.
- Custom browser favicon from the profile photo + Page Visibility tab-title interaction (`Tharun` → `come back :(` → `Welcome Back Mate :)` → restores `Tharun` after 2.5s).
- Chronological basketball timeline (`2023`, `2024`, `2025`), separate year-free `competitions & innovation:` list with 9 linked entries and personal descriptions, coding journey, current work, minimal technologies list, `building something?` contact box, and live IST footer clock.
- Filterable 4-category photography gallery (`casual`, `nature`, `landscape`, `astrophotography`) with aspect-ratio-safe image styling and a keyboard-accessible full-screen lightbox (`Esc`, `←`, `→`).

## Local Preview

Open `index.html` directly in a browser, or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying Online (Free Static Hosting)

### Option 1: Netlify Drop (Fastest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the unzipped project folder (containing `index.html` at the top level) onto the page.
3. Your site goes live immediately with a free HTTPS URL.

### Option 2: GitHub Pages
1. Create a new public GitHub repository (e.g. `tharun-website` or `<username>.github.io`).
2. Upload all files from inside this ZIP directly to the root of the repository.
3. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<username>.github.io/<repo-name>/` within a minute or two.

### Option 3: Vercel
1. Push the folder to a GitHub repository (or install the Vercel CLI).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Leave the Framework Preset as **Other** and build command empty, then click **Deploy**.

## Adding Your Photography PDF Later

1. Export/extract optimised JPEG or WebP images into `assets/photos/`.
2. Open `script.js` and update the `PHOTOS` array with each image's relative path (`src: "assets/photos/your-photo.jpg"`), `category` (`"casual"`, `"nature"`, `"landscape"`, or `"astrophotography"`), `alt`, and optional `title` / `caption`.
3. Re-upload or push the updated files.

## Pending Notes

- **GITAM Innovation Challenge — Junior Track:** Event year intentionally left unspecified until verified.
- **Photography Archive:** Replace labelled placeholders once your photography PDF is ready.

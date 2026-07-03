# SANAYA Establishment — Website

## Project Structure

```
sanaya_site/
│
├── index.html          ← Main HTML page
├── style.css           ← All styles
├── main.js             ← All JavaScript (slideshow, lightbox, animations)
│
└── images/             ← All image assets
    │
    ├── — Real site photos (uploaded) —
    ├── panel_abb_plc.jpg
    ├── junction_box.jpg
    ├── lifting_station_airport.jpg
    ├── lifting_station_palms.jpg
    ├── lifting_station_muscat_airport.jpg
    ├── siemens_sitrans_lorawan.jpg
    ├── lorawan_commissioning.jpg
    ├── engineer_sanaya_vest.jpg
    ├── engineer_commissioning.jpg
    ├── sanaya_helmet_banner.jpg
    │
    └── — From company profile PDF —
        ├── pdf_cover-01.jpg       (cover — engineer with yellow vest)
        ├── pdf_gallery-19.jpg     (Gallery — pipelines)
        ├── pdf_gallery-20.jpg     (Gallery — instrumentation)
        └── pdf_gallery-21.jpg     (Gallery — solar)
```

## How to Open in VS Code

1. Open VS Code
2. File → Open Folder → select `sanaya_site/`
3. Install extension: **Live Server** (by Ritwick Dey)
4. Right-click `index.html` → **Open with Live Server**
5. Browser opens at `http://127.0.0.1:5500`

## Features

- **Hero Slideshow** — 6 slides with Ken Burns zoom, scan line animation, slide indicators
- **Masonry Gallery** — 18 real project photos, hover captions
- **Lightbox** — click any photo/cert → full screen viewer, keyboard nav (← →  Esc), swipe on mobile
- **Certifications** — 6 certificate images displayed as cards, clickable
- **Projects Table** — 12 completed/ongoing contracts with status badges
- **Scroll Reveal** — all sections animate in on scroll
- **Counter Animation** — stats bar numbers count up
- **Contact Form** — ready for backend integration
- **Fully Responsive** — mobile burger menu, 2-col → 1-col breakpoints

## To Deploy (GitHub Pages)

```bash
cd sanaya_site
git init
git add .
git commit -m "SANAYA website v1"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sanaya-site.git
git push -u origin main
```
Then enable GitHub Pages in repo Settings → Pages → Branch: main

## Contact Info (update in index.html if needed)
- Email: Sales@sanaya-esta.com
- Phone: +968 921 263 2408 / +968 993 344 800
- Website: www.sanaya-esta.com
- Address: Muscat Al-Khwair, Opal Business Center, Office No. 23, P.O. Box 1447 P.C. 116

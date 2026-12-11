# Santa Caterina – Website

A one-page website for Santa Caterina, a castle in the hills around Florence, Tuscany. It presents the property through a scroll-driven video and lets visitors prepare an availability request for their stay.

Designed and developed by **Lorenzo Ottaviani**.

> The website is in Italian. This version is a preview: the property's contact details still need to be added.

## Highlights

- **Scroll-driven video cover:** as the visitor scrolls, the video advances frame by frame (24 fps) and three short chapters (the water, the garden, the house) fade in and out over it.
- **Separate video for phones and tablets,** loaded only when needed, with fixes for Safari on iOS (stable scene height while the browser bars change, local preloading after download).
- **Accessibility:** a "skip the cover" link, keyboard focus styles, and a static version for users who prefer reduced motion.
- **Availability request form:** checks that the dates are valid (no past dates, departure after arrival) and creates a summary the visitor can download. No data is sent or stored: everything stays in the browser.
- **No frameworks:** plain HTML, CSS and JavaScript in a single page.

## How the video is stored

The two cover videos are larger than GitHub's limit for a single file, so they are split into small parts in the `media` folder (`media/smooth` for desktop, `media/mobile` for phones and tablets). At build time, `build.cjs` joins the parts back together, checks that the result is intact with a SHA-256 hash, and writes the site into the `dist` folder.

## Project structure

```
index.html                 The whole page: markup, styles and scripts
cover-davinci-fullhd.jpg   Poster image shown before the video loads
media/smooth/              Desktop video, split into parts
media/mobile/              Mobile video, split into parts
build.cjs                  Build script (joins and verifies the videos)
vercel.json                Vercel settings
```

## Build and run

Requirements: Node.js.

```bash
npm run build     # creates the dist folder
npx serve dist    # previews the site locally
```

The site is deployed on Vercel, which runs `npm run build` and publishes the `dist` folder.

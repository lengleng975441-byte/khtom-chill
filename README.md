# ខ្ទម Chill – Digital Menu (Vue 3 + Vite)

Vue rebuild of the Webflow menu site, updated with the latest menu (A–H, 113 items).

## Run
```bash
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
```

## Edit the menu
All items live in `src/data/menu.js`:
`['CODE', 'Name', price, 'image-file-on-webflow-cdn', isNew]`
Photos live in `public/images/` named by item code (e.g. `B07.jpg`). Items without an image show a branded placeholder — drop a photo in that folder and add its file name to the item line.

## Structure
- `src/App.vue` – layout + scroll-spy
- `src/components/AppHeader.vue` – fixed brown header with logo
- `src/components/CategoryNav.vue` – horizontal category buttons
- `src/components/MenuSection.vue` – section title + 2-column grid
- `src/components/MenuCard.vue` – item card (code, photo, name, price, "ថ្មី" badge)
- `src/components/AppFooter.vue` – footer with TikTok link

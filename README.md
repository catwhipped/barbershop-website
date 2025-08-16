# Clip & Crown — Barbershop Website

A polished, mobile-friendly, single-page site for a barbershop. No build step. Just static HTML/CSS/JS.

## ✨ Features
- Hero with open/closed status pill
- Services with filters + search
- Quick price estimator
- Barber cards + booking modal
- Gallery + reviews carousels
- Hours, map, contact form (Formspree)
- Mobile action bar (Call / Directions / Book)
- SEO: JSON‑LD for HairSalon + FAQ
- Accessible (skip link, labels, aria), responsive, fast

## 🗂 Structure
```
.
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
│       ├── favicon.ico
│       └── og-image.jpg
└── README.md
```

## 🔧 Configure (edit once)
Open `assets/js/main.js` and set:
```js
const CONFIG = {
  PHONE: '+15550100',
  PHONE_DISPLAY: '(555) 0100',
  ADDRESS: '123 Crown St, Your City, VA',
  MAP_QUERY: '123%20Crown%20St%20Your%20City%20VA',
  FORMSPREE_CONTACT: 'your-id',
  FORMSPREE_BOOKING: 'your-id-book',
};
```
- `MAP_QUERY` should be URL-encoded for Google Maps.
- Create two Formspree forms and paste the IDs.

## 🚀 Deploy
### GitHub Pages
1. Create a repo, add files, push to `main`.
2. Settings → Pages → Deploy from branch → `/ (root)`.

### Netlify
- Drag & drop the folder to the Netlify dashboard.

### Vercel
- Import the repo, framework = **Other**, output dir = `/`.

## 🧪 Local preview
Just open `index.html` in your browser. No server required.

## 📸 Images
Replace the placeholder files in `assets/img/` with your own:
- `favicon.ico`
- `og-image.jpg`

## 🔒 Notes
- Booking + contact use Formspree. For Square Appointments or Calendly, swap the booking modal trigger/button for their embed widget.
- No external JS frameworks. Lighthouse friendly.

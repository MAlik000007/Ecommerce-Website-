# 🛒 Brand — E-Commerce Frontend

A fully-featured multi-page e-commerce frontend built with pure HTML, CSS and JavaScript. No frameworks, no build tools — just clean, readable code ready to drop into any project.

## 🚀 Live Preview

Open `index.html` in your browser to get started.

## 📁 Project Structure

```
project/
├── index.html              # Homepage
├── css/
│   └── style.css           # Global stylesheet (all pages)
├── js/
│   └── shared.js           # Shared logic — header, footer, cart, helpers
├── assets/
│   └── images.js           # Base64 image bundle
└── pages/
    ├── automobiles.html     # Automobiles category
    ├── clothes.html         # Clothes & Wear category
    ├── home-interiors.html  # Home Interiors category
    ├── computer-tech.html   # Computer & Tech category
    ├── tools-equipment.html # Tools & Equipment category
    ├── sports-outdoor.html  # Sports & Outdoor category
    ├── animal-pets.html     # Animal & Pets category
    ├── machinery-tools.html # Machinery Tools category
    ├── more-categories.html # More Categories
    ├── grid-view.html       # Product grid listing
    ├── list-view.html       # Product list listing
    ├── details.html         # Single product detail page
    └── cart.html            # Shopping cart
```

## ✨ Features

- **9 Category Pages** — Each with unique hero banner, subcategory tabs, 16 real products
- **Product Listings** — Grid & list view toggle, sort, filters, pagination
- **Sidebar Filters** — Brand, features, price range, star rating, verified only
- **Shopping Cart** — Add/remove items, quantity control, save for later, coupon codes
- **Product Detail** — Image gallery, pricing tiers, specs, reviews, related items
- **Shared Header** — Search bar, category dropdown, cart badge, language selector
- **Shared Footer** — Newsletter signup, links, social icons, app store badges
- **Wishlist** — Toggle favourites on any product card
- **Responsive Layout** — Flexbox & CSS Grid throughout
- **No Dependencies** — Zero npm packages, zero build steps

## 🗂️ Pages

| Page | Description |
|------|-------------|
| `index.html` | Homepage with hero, deals timer, category grids, recommended items |
| `automobiles.html` | Car parts, accessories, tyres, electronics — 16 products |
| `clothes.html` | Men's, women's & kids clothing, footwear, bags — 16 products |
| `home-interiors.html` | Furniture, lighting, appliances, decor — 16 products |
| `computer-tech.html` | Laptops, monitors, peripherals, components — 16 products |
| `tools-equipment.html` | Hand tools, power tools, measuring, ladders — 16 products |
| `sports-outdoor.html` | Fitness, camping, cycling, team sports — 16 products |
| `animal-pets.html` | Dog & cat food, accessories, tanks, cages — 16 products |
| `machinery-tools.html` | CNC, welding, compressors, hydraulics — 16 products |
| `more-categories.html` | Health, office, toys, food & beverage — 16 products |
| `grid-view.html` | Generic product grid with full filter sidebar |
| `list-view.html` | Generic product list with full filter sidebar |
| `details.html` | Product detail with gallery, tiers, tabs, reviews |
| `cart.html` | Cart with coupon, order summary, saved for later |

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| HTML5 | Semantic page structure |
| CSS3 | Flexbox, Grid, custom properties, transitions |
| Vanilla JS (ES6+) | DOM rendering, localStorage cart, filters |
| Google Fonts | Inter typeface |
| Flag CDN | Country flag images in region selector |

## 💾 Cart Persistence

Cart and "saved for later" items are stored in `localStorage` under the keys `ec_cart` and `ec_saved`. They persist across page refreshes and navigation.

**Coupon codes:**
| Code | Discount |
|------|----------|
| `SAVE10` | $100 off |

## 🔧 Customisation

### Change the colour scheme
Edit CSS variables at the top of `css/style.css`:
```css
/* Primary blue accent */
background: #0d6efd;

/* Swap to any colour e.g. green */
background: #16a34a;
```

### Add a product
Open any category page and add an entry to the `PRODS` array:
```js
{
  id: 17,
  name: "My New Product",
  price: 49.99,
  oldPrice: 69.99,       // null if no sale price
  rating: 4.5,
  orders: 120,
  ship: "Free Shipping",
  verified: true,
  brand: "MyBrand",
  feat: "Special Feature",
  img: "image_key",      // key from assets/images.js
  desc: "Product description shown in list view."
}
```

### Add a new page
1. Copy any existing category page (e.g. `clothes.html`)
2. Update `PRODS`, `title`, hero colours and subcategories
3. Add a link in `index.html` `CATS` array and `js/shared.js` `cats` array

## 📦 Deployment

This is a static site — deploy anywhere:

- **GitHub Pages** — Push to a repo, enable Pages in Settings → Pages
- **Netlify** — Drag and drop the folder at netlify.com/drop
- **Vercel** — `vercel` CLI or import from GitHub
- **Any web host** — Upload via FTP/cPanel

## 📄 License

MIT — free to use, modify and distribute.

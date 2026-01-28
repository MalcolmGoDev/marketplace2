# Lenovo Marketplace Clone

A frontend replica of the Lenovo Software & Subscriptions portal.

## Features

- Responsive grid layout
- Product cards with hover effects
- Category tags
- Clean Lenovo-inspired design

## Quick Start

Just open `index.html` in a browser, or:

```bash
# Python
python -m http.server 8080

# Node
npx serve
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

## Structure

```
├── index.html    # Main page
├── styles.css    # Styling
├── app.js        # Product data & rendering
└── README.md
```

## Customization

Edit the `products` array in `app.js` to add/modify products.

Each product has:
- `name` - Product name
- `description` - Short description
- `tags` - Category tags array
- `image` - Logo URL (optional)
- `logoText` - Text logo if no image
- `bgColor` - Card header background
- `textColor` - Text color for header

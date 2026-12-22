# Pitchside — Football Store

## Structure
- `index.html` — Home page
- `products/index.html` — Product catalogue
- `contact/index.html` — Contact page
- `assets/css/style.css` — Shared responsive styling
- `assets/js/` — Shared and page-specific JavaScript

## Run
Open `index.html` in a browser, or use VS Code Live Server.

## Product API
The catalogue requests `https://dummyjson.com/products/category/sports-accessories?limit=100` first and falls back to `https://dummyjson.com/products?limit=100`.
DummyJSON is sample data, so the API may not return football-specific products in every response. Replace the API endpoint or product mapping with your own API when ready.

## Notes
- AOS is used for scroll animations.
- The contact form is front-end demo only; connect a backend/form service to receive messages.
- External fonts, AOS, product API, and product images require an internet connection.

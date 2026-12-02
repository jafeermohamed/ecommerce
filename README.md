# NOVA — Ecommerce storefront

A responsive React + Vite ecommerce storefront with a clean editorial UI.

## Features
- Responsive home page, product collection and category filters
- Product search and sorting
- Wishlist saved in local storage
- Shopping cart with quantity controls and free-shipping progress
- Demo checkout and order confirmation
- Newsletter signup interaction
- Mobile navigation and toast notifications

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed in the terminal.

## Important
This is a frontend demo. Checkout does not process payments and there is no backend, inventory service, customer account system or order database. Product photography loads from Unsplash, so an internet connection is needed for those images. Connect a secure backend and a payment provider before accepting real orders.

## Deploy
Run `npm run build`. Upload the generated `dist` folder to a static host such as Netlify or Vercel.

# E-Commerce Product Catalog & Interactive Shopping Cart

A modern, responsive e-commerce storefront powered by FakeStoreAPI featuring category filtering, product search, and a persistent slide-out shopping cart drawer with tax and shipping calculations.

🔗 **Live Demo:** https://aymen-belkhatir.github.io/ecommerce-store-cart/

## ✨ Features
- **Live Product Catalog:** Fetches products dynamically from FakeStoreAPI with ratings, prices, and category badges.
- **Search & Category Filtering:** Instant search and filters for *Electronics*, *Jewelry*, *Men's Clothing*, and *Women's Clothing*.
- **Slide-out Cart Drawer:** Persistent cart stored in `localStorage` with navbar badge counter.
- **Cart Math & Actions:** `addToCart()`, `removeFromCart()`, `updateQuantity()`, and `calculateTotal()` (subtotal, 10% tax, and free shipping over $100).
- **Simulated Checkout:** Order confirmation modal upon checkout.

## 🛠️ Tech Stack
- **HTML5 & CSS3** (CSS Grid, Flexbox, Responsive Layout)
- **JavaScript (ES6+)** (Fetch API, Async/Await, `localStorage`)
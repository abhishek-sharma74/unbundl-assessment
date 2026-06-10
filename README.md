# Unbundl Frontend Assessment — Abhishek Sharma

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and go to `http://localhost:5173`

---

## API Used

**Fake Store API** — `https://fakestoreapi.com/products`

The Figma design showed a product listing section. I used the Fake Store API as it returns products with title, price, category, rating, and image — which mapped well to the card layout in the design.

---

## Approach

I built three sections from the Figma design: a Hero section, a Products section with dynamic API data, and a Testimonials section with local data. For the interaction (Task C), I implemented a category filter on the products section that filters cards by category in real time — the filter tabs are visible and intentional UI elements. I kept the code simple and readable, using plain CSS files per component instead of any UI library.

---

## Tech Used

- React 18 (Vite)
- Plain CSS (per component)
- Fake Store API for dynamic product data

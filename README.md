# 🛍️ ShopEase - E-Commerce Storefront

## Project Description
ShopEase is a responsive e-commerce storefront built with **React** and **Vite** for
Milestone Project 2. Products are fetched live from the free
[Fake Store API](https://fakestoreapi.com). Users can browse, search, filter and sort
products, view product details, and manage a shopping cart that is saved in
`localStorage`.

## Features
- Product listing with image, title, price and rating (data fetched from the API)
- Loading indicator and friendly API error message with a "Try Again" button
- Search products by title while typing
- Filter by category (categories are fetched from the API)
- Sort by price: Low to High and High to Low
- "Latest arrivals" section using `GET /products?limit=5&sort=desc`
- Product details page (`/product/:id`) with Add to Cart and Back to Products
- Shopping cart: increase / decrease quantity, remove item, item subtotal, grand total
- Live cart count badge in the Navbar
- Cart saved in Local Storage (survives page refresh)
- Friendly empty cart page with a Continue Shopping link
- 404 Not Found page for invalid routes
- Responsive design for mobile, tablet and desktop (with a mobile menu)

## Technologies Used
- React 18 (functional components, hooks)
- Vite
- JavaScript (ES6+)
- HTML5
- Plain CSS (no UI libraries)
- React Router DOM v6
- Context API (`useContext`) for global cart state
- `useState` and `useEffect`
- Fetch API
- Local Storage
- Git, GitHub and Vercel

## Project Folder Structure
```
Ecommerce-Storefront/
├── public/
├── src/
│   ├── components/
│   │   ├── CategoryFilter.jsx
│   │   ├── Footer.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── SortFilter.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── ProductDetails.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

## Installation Instructions
Make sure Node.js (v20.19 or higher) is installed, then run:

```bash
npm install
npm run dev
```

Open the local link shown in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## API Details
Base URL: `https://fakestoreapi.com`

| Endpoint | Used for |
|---|---|
| `GET /products` | All products on the Home page |
| `GET /products/:id` | Product Details page |
| `GET /products/categories` | Category filter dropdown |
| `GET /products/category/:categoryName` | Filtering products by category |
| `GET /products?limit=5&sort=desc` | "Latest arrivals" section |

Each product has: `id`, `title`, `price`, `description`, `category`, `image`, `rating`.

## Screenshots
> Add your own screenshots here after running the project.

**Desktop view**

`![Desktop screenshot](screenshots/desktop.png)`

**Mobile view**

`![Mobile screenshot](screenshots/mobile.png)`

(Create a `screenshots` folder in the project, save your images there, and make sure the file names match.)

## Links
- **GitHub Repository:** _add your repository link here_
- **Live Website:** _add your Vercel link here_

## AI Usage Note
AI (Claude by Anthropic) was used for code guidance, explanations and debugging help
while building this project. I reviewed, tested and understood the code and can explain
how each part works.

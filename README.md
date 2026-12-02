<p align="center">
  <img src="./public/images/readme-banner.jpg" alt="Connecting Families & Farmers — Know Your Food, Know Your Farmer" width="100%" />
</p>

# Farm Fresh Market — React + Vite Frontend

A pure **React 19 + Vite + React Router (`react-router-dom`) + Tailwind CSS** version of the Local Farmer Product Marketplace, structured with a standard `src/` directory (`src/main.jsx`, `src/App.jsx`, `src/pages/`, `src/components/`, `src/context/`, `src/hooks/`).

## Tech Stack
- **Build Tool**: Vite 6 (`vite.config.js`)
- **UI Library**: React 19
- **Routing**: React Router v7 (`BrowserRouter`, `Routes`, `Route`, `Outlet`, `Link`, `useNavigate`, `useParams`, `useLocation`)
- **State Management**: React Context API (`AuthContext`, `CartContext`, `AdminAuthContext`, `AdminContext`) + custom `useLocalStorage` hook
- **Styling**: Tailwind CSS 3

## Folder Structure

```text
React-Vite-Project/
├── index.html
├── vite.config.js           # Includes /api proxy -> http://localhost:3000
├── package.json
└── src/
    ├── main.jsx             # Root render + BrowserRouter + Context Providers
    ├── App.jsx              # Client-side route table (public + nested /admin/*)
    ├── index.css            # Tailwind CSS + custom theme tokens
    ├── components/          # Reusable UI components (Navbar, ProductCard, DeliveryTimeline, ContactFarmerModal, EditProductModal, etc.)
    ├── context/             # Global React Context providers
    ├── hooks/               # Custom React hooks
    └── pages/               # Marketplace & Admin page components
```

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Make sure the backend API server (`NextJS-Project`) is running on `http://localhost:3000` (so Vite's `/api` proxy connects live to MongoDB, ImageKit.io, and Razorpay).
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

# LUXURY SHOP

> **Silent Luxury E-commerce Interface**
>
> A conceptual digital storefront exploring the aesthetics of "Silent Luxury" — characterized by minimalist geometry, monochromatic palettes, and a focus on typography and negative space.

![Project Status](https://img.shields.io/badge/Status-Prototype-black?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-Next.js_16_%7C_Tailwind_v4-black?style=for-the-badge)

## ✧ Essence

This project is not just a shop; it is a design exercise in **subtraction**. Every element exists for a purpose.
The interface adheres to a strict "Sharp Protocol":
- **0px Border Radius**: No rounded corners. Brutalist precision.
- **Monochrome**: Black, White, and Gray scale. Color is used only for semantic alerts (Sale, Error).
- **Motion**: Subtle, fluid transitions powered by Framer Motion.

## ⚡ Features

### Core Experience
- **Curated Catalog**: Categorized products (Apparel, Footwear, Leather) with "New" and "Sale" distinctions.
- **Offers Engine**: Dedicated `/offers` section for promotional items with visualized savings.
- **Wishlist System**: Heart items to save them for later. Persisted in session memory.
- **Smart Cart**: Slide-out drawer with quantity management and real-time validation.

### Checkout Flow
1.  **Bag Summary**: Review selected items.
2.  **Shipping**: Minimalist address form.
3.  **Payment**: Simulated Credit Card & Pix flows.
4.  **Confirmation**: Order success feedback.

### Administration (Mock)
- **Role-Based Access**: Toggle between 'User' and 'Admin' modes via the Navbar.
- **Dashboard**: Protected route (`/admin`) to Add/Delete products.
- **Persistence**: Data and Roles are saved to `LocalStorage` (Client-side persistence).

## 🛠 Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State**: React Context API + LocalStorage
- **Language**: TypeScript

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/luxury-shop.git
    cd luxury-shop
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Access the application**
    Open [http://localhost:3000](http://localhost:3000)

## 📂 Project Structure

```bash
luxury-shop/
├── src/
│   ├── app/                # Next.js App Router Pages
│   │   ├── admin/          # Admin Dashboard (Protected)
│   │   ├── checkout/       # Checkout Flow
│   │   ├── offers/         # Sales Page
│   │   ├── product/[id]/   # Product Details
│   │   └── shop/           # Main Catalog
│   ├── components/
│   │   ├── domain/         # Business Components (ProductCard)
│   │   └── layout/         # UI Shell (Navbar, CartDrawer)
│   ├── context/            # Global State (Cart, Admin, Wishlist)
│   └── data/               # Mock Data & Types
└── public/
    └── images/             # Local Assets
```

## 🎨 Design System

The system uses a custom Tailwind v4 configuration to enforce the aesthetic:

| Token | Value | usage |
|-------|-------|-------|
| `radius` | `0px` | Components, Cards, Buttons |
| `font-serif` | `Playfair Display` | Headings, Prices, Hero Text |
| `font-sans` | `Inter` | UI, Body text, Inputs |

---

**Developed with precision.**

# Moonlit Bakes 🧁 — Artisanal Confectionery

Moonlit Bakes is an elegant, highly polished, and fully responsive web application designed for a premium artisanal cloud kitchen. Crafted with an immersive user interface, interactive dessert catalogs, and a direct-to-WhatsApp order dispatch workflow, it provides a seamless dessert exploration and ordering experience.

The application has been styled with the bespoke **"Natural Tones"** design theme, utilizing a warm, rich palette of soft cream, deep espresso, and earthy gold, paired with high-end typography and smooth micro-animations.

---

## 🎨 Design Theme & Visual Identity

The interface has been tailored with the **Natural Tones** aesthetic:
- **Warm & Organic Palette**: Features a soft, inviting cream background (`#FFF9F2`), cozy secondary accents (`#F7E7D3`), earthy gold highlights (`#C89B5D`), and rich dark-chocolate text (`#3B2A20`) to evoke the premium quality of baked confectioneries.
- **High-End Typography**: Employs **Playfair Display** (a classic, graceful serif typeface) for display headings and brand logos, paired with **Poppins** (a highly readable, clean sans-serif) for body text and navigation.
- **Authentic Indicators**: Integrates classic Indian vegetarian credentials, such as the standard green border-and-dot symbol to emphasize **100% Eggless** dessert selections.
- **Sensory Details**: Leverages elegant shadows (`var(--shadow-natural)`) and smooth transitions (`motion` via `motion/react`) that create a polished, tactile feeling upon interaction.

---

## ✨ Features

- **Interactive Product Catalog (`MenuView`)**: 
  - Real-time search across names, ingredients, and categories.
  - Multi-tiered filtering including a live Max Price slider, category pill selection, and availability switches (Ready-to-Ship vs. Eggless only).
  - Individual item quantities with instant direct WhatsApp ordering.
- **Chef's Specials & Best Sellers**: Highlighting signature desserts with rich imagery and quick-add actions.
- **Dynamic Dessert Box (`CartDrawer`)**:
  - A responsive slide-out cart drawer tracking selected baked treats.
  - Custom increment/decrement and item removal controls.
  - Complimentay luxe packaging indicator with an automatically calculated subtotal.
  - One-click **WhatsApp Combined Order Dispatch** that compiles the items, quantities, and subtotal into a perfectly formatted, pre-written WhatsApp message for checkout.
- **Interactive Product Modals**: Deep-dive details for each confectionery, including allergen statements, preparation times, and ingredient highlights.
- **Fully Featured Admin Dashboard (`AdminDashboard`)**:
  - Accessible directly through the navigation interface.
  - Allows live creation, editing, and deletion of products, reviews, and gallery items.
  - Live configuration of store settings (such as the contact number, WhatsApp order recipient, delivery terms, and announcement banner).
  - Leverages local storage (`localStorage`) for persistence, giving a mock-free backend editing experience directly in the sandbox without complex database setup.
- **Bespoke Components**:
  - Interactive Customer Reviews, visual showcase gallery, Frequently Asked Questions (FAQ), and clear ordering guidelines.
  - Fully responsive, mobile-first design with fluid width boundaries (`w-full max-w-7xl mx-auto`).

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with native `@import` CSS configuration.
- **Animation**: [Motion](https://motion.dev/) (imported from `motion/react`) for fluid transitions, layout animations, and component entries.
- **Icons**: [Lucide React](https://lucide.dev/)
- **Type Safety**: Fully typed with strict [TypeScript 5](https://www.typescriptlang.org/) declarations (`/src/types.ts`).

---

## 📁 Key File Structure

```text
├── .env.example            # Template for environment variables (Vite-supported)
├── package.json            # Scripts, project metadata, and dependencies
├── vite.config.ts          # Vite build and plugin configurations
├── tsconfig.json           # TypeScript configuration details
├── index.html              # Core HTML mounting page
├── src/
│   ├── main.tsx            # Main application bootstrapper
│   ├── App.tsx             # Master Router, theme provider, and state sincronizer
│   ├── types.ts            # Core TypeScript model definitions (Product, Review, etc.)
│   ├── data.ts             # Initial product catalog, gallery assets, and fallback data
│   ├── index.css           # Global stylesheets integrating Tailwind CSS v4 & custom variables
│   └── components/         # Modular user interface components
│       ├── Navbar.tsx             # Sticky header with responsive menus and cart triggers
│       ├── Hero.tsx               # Warm branding introduction with call-to-action triggers
│       ├── FeaturedCategories.tsx # High-level category overview
│       ├── BestSellers.tsx        # Showcases chef's signature baking items
│       ├── MenuView.tsx           # Interactive full-menu layout with filter system
│       ├── CartDrawer.tsx         # Slide-in checkout drawer
│       ├── ProductModal.tsx       # Detail overlay for selected confectioneries
│       ├── About.tsx              # Brand story and kitchen details
│       ├── WhyChooseUs.tsx        # Core values (100% Eggless, Premium ingredients)
│       ├── Reviews.tsx            # Customer testimonials and review manager
│       ├── Gallery.tsx            # Immersive photo display of freshly baked goods
│       ├── OrderingOptions.tsx    # Step-by-step local pickup and delivery options
│       ├── FAQ.tsx                # Frequently Asked Questions accordion
│       ├── Contact.tsx            # Integrated address, phone, and contact details
│       ├── Footer.tsx             # Multi-link footer
│       └── AdminDashboard.tsx     # Fully operational administrative console
```

---

## 🚀 Local Setup Instructions

Follow these instructions to clone, configure, and run the Moonlit Bakes application on your local machine.

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (Version `18.x` or higher is recommended)
- [npm](https://www.npmjs.com/) (usually bundled with Node.js)

### Step 1: Clone & Extract
Extract the project archive or navigate to the workspace directory in your terminal:
```bash
cd moonlit-bakes
```

### Step 2: Install Dependencies
Run the package installation command to pull down all necessary modules (Vite, React 19, Tailwind CSS v4, Motion, Lucide, etc.):
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy the example environment file to create your local `.env` configuration:
```bash
cp .env.example .env
```
*(Optional)* Open `.env` in your text editor and specify any relevant variables such as `GEMINI_API_KEY` (if utilizing advanced AI capabilities) or your preferred development port variables.

### Step 4: Run the Development Server
Spin up the local development hot-reloading server:
```bash
npm run dev
```
Once started, the terminal will print the local host address. Typically, you can access the application at:
- **URL**: `http://localhost:3000` (or the port specified in your output terminal)

### Step 5: Type Checking & Code Quality (Linting)
Run the TypeScript compiler type-check to verify that all components compile error-free:
```bash
npm run lint
```

### Step 6: Production Build & Local Preview
To compile the application into static HTML, CSS, and JS assets for production hosting, execute:
```bash
npm run build
```
The compiled files will be outputted to the `/dist` folder. To preview the production-ready build locally, run:
```bash
npm run preview
```

---

## 🍰 Ordering Workflow Guide

1. **Browse**: Visitors search or filter the **Handcrafted Menu** by dessert category or dietary preferences.
2. **Add to Box**: Visitors click **Add to Order** to compile customized quantities of delicacies in their dynamic Dessert Box.
3. **Checkout**: Clicking **Order Dessert Box via WhatsApp** redirects the user directly to the store's configured business WhatsApp number, automatically populating a beautifully structured order summary text containing all products, sub-totals, and recipient detail forms. No card processing configuration required!

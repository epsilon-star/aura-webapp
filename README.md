# Specialty Coffee Webshop

A premium specialty coffee and espresso webshop built with React and Vite. Browse artisanal roasts, explore tasting notes, and shop through a polished, responsive storefront.

## Features

- Product catalog with detailed tasting notes and pricing
- Shopping cart and checkout flow
- Customer profile and order history
- Content management for products and storefront copy
- RTL-friendly layout with Persian typography support
- Smooth page transitions powered by Motion

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

## Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server on port 3000 |
| `npm run build`   | Build the app for production         |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run TypeScript type checks           |
| `npm run clean`   | Remove build artifacts               |

## Tech Stack

- **React 19** — UI framework
- **Vite 6** — Build tool and dev server
- **Tailwind CSS 4** — Utility-first styling
- **Motion** — Animations and transitions
- **Lucide React** — Icon set
- **TypeScript** — Static typing

## Project Structure

```
src/
├── components/
│   ├── layout/     # Navbar, Footer
│   ├── shop/       # Store views (Home, Shop, Checkout, CMS, etc.)
│   └── ui/         # Shared UI primitives
├── context/        # Global app state and routing
├── data/           # Product catalog and localized content
├── assets/         # Fonts, images, and static files
└── utils/          # Helpers (e.g. Persian digit formatting)
```

## License

Apache-2.0

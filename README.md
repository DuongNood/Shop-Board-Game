#Board Game Store

A modern Next.js e-commerce application for board games built with TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- 🎲 Modern board game e-commerce store
- 🛒 Shopping cart functionality
- 📱 Responsive design
- 🎨 Beautiful UI with Tailwind CSS
- ⚡ Fast performance with Next.js
- 🔍 Product search and filtering
- 📄 Product categories and details

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **State Management**: React Query (TanStack Query)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd quest-and-cart
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   ├── products/       # Products page
│   ├── categories/     # Categories page
│   ├── about/          # About page
│   ├── cart/           # Cart page
│   ├── checkout/       # Checkout page
│   └── product/[id]/   # Dynamic product detail page
├── components/         # Reusable components
│   ├── ui/            # shadcn/ui components
│   ├── Header.tsx     # Site header
│   ├── Footer.tsx     # Site footer
│   ├── Hero.tsx       # Hero section
│   ├── ProductCard.tsx # Product card component
│   └── FeaturedProducts.tsx # Featured products
├── pages/             # Page components (legacy structure)
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
└── types/             # TypeScript type definitions
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.# Shop-Board-Game

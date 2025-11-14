# POS Inventory Manager

A modern, professional inventory management system built with Next.js and React. Manage your products, track inventory, calculate profits, and monitor your business metrics all in one place.

![POS Inventory Manager](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **Product Management**

  - Add, edit, and delete products
  - Upload product images
  - Track product details (name, category, SKU, cost price, sell price, quantity)
  - Automatic profit and margin calculations

- **Dashboard Analytics**

  - Total products count
  - Total inventory value (based on sell price)
  - Total profit calculation
  - Real-time statistics updates

- **Search & Filter**

  - Search products by name, category, or SKU
  - Instant filtering as you type
  - Empty state handling

- **Data Persistence**

  - All data stored in browser localStorage
  - Automatic save on changes
  - Data persists across browser sessions

- **Modern UI/UX**
  - Responsive design (mobile, tablet, desktop)
  - Beautiful gradient backgrounds
  - Smooth animations and transitions
  - Hover effects and interactive elements
  - Clean, professional interface

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/simple-inventory.git
cd simple-inventory
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
simple-inventory/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── header.tsx          # Application header
│   ├── product-card.tsx    # Product card component
│   └── product-modal.tsx   # Add/Edit product modal
├── lib/
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16.0 (App Router)
- **UI Library**: React 19.2
- **Language**: TypeScript 5.0
- **Styling**: Tailwind CSS 4.1
- **Icons**: Lucide React
- **UI Components**: Radix UI
- **Storage**: Browser localStorage

## 📝 Usage

### Adding a Product

1. Click the **"+ Add Product"** button
2. Fill in the product details:
   - Product Name (required)
   - Category (required)
   - SKU (required)
   - Cost Price (required)
   - Sell Price (required)
   - Quantity (required)
   - Product Image (optional - click to upload)
3. Click **"Add Product"** to save

### Editing a Product

1. Click the **"Edit"** button on any product card
2. Modify the product details in the modal
3. Click **"Update Product"** to save changes

### Deleting a Product

1. Click the **trash icon** on any product card
2. Confirm the deletion

### Searching Products

- Use the search bar to filter products by:
  - Product name
  - Category
  - SKU

## 💡 Key Features Explained

### Automatic Calculations

- **Margin**: Calculated as `((Sell Price - Cost Price) / Sell Price) × 100`
- **Total Profit**: Calculated as `(Sell Price - Cost Price) × Quantity`
- **Total Value**: Sum of all products' `Quantity × Sell Price`
- **Total Profit**: Sum of all products' individual profits

### Data Storage

All product data is stored in browser localStorage under the key `pos_products`. This means:

- Data persists across browser sessions
- Data is specific to each browser/device
- No backend or database required
- Data can be cleared by clearing browser storage

## 🎨 Customization

### Styling

The project uses Tailwind CSS with a custom theme. You can customize colors, spacing, and other design tokens in `app/globals.css`.

### Currency

Currently, the application uses the dollar sign ($) for currency display. You can modify the currency symbol in:

- `components/product-card.tsx`
- `app/page.tsx`

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**KR Shanto**

- Website: [https://www.krshanto.com](https://www.krshanto.com)
- Email: krshanto2005@gmail.com
- LinkedIn: [https://linkedin.com/in/krshanto](https://linkedin.com/in/krshanto)
- X (Twitter): [https://x.com/KRShanto2005](https://x.com/KRShanto2005)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [Radix UI](https://www.radix-ui.com)
- Icons from [Lucide](https://lucide.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

Made with ❤️ by KR Shanto

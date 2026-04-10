# ShopHub - E-commerce Store

A modern, fully-functional e-commerce store built with React and Vite. This application demonstrates a complete shopping flow from browsing products to checkout.

## Features

- **Home Page**: Welcoming hero section with featured products
- **Products Page**: Browse all products with search and category filtering
- **Product Detail Page**: View detailed product information with related products
- **Shopping Cart**: Add/remove items, update quantities, see order summary
- **Checkout**: Complete purchase with shipping and payment forms
- **About Page**: Company information and values
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Cart Persistence**: Cart data is saved in localStorage
- **Free Shipping**: Automatic free shipping on orders over $50

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Context API** - State management for cart
- **CSS3** - Styling with animations and responsive design

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with cart count
│   ├── Navbar.css
│   ├── ProductCard.jsx     # Reusable product card component
│   └── ProductCard.css
├── context/
│   └── CartContext.jsx     # Cart state management
├── data/
│   └── products.js         # Sample product data
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── Home.css
│   ├── Products.jsx        # Product listing with filters
│   ├── Products.css
│   ├── ProductDetail.jsx   # Individual product view
│   ├── ProductDetail.css
│   ├── Cart.jsx            # Shopping cart page
│   ├── Cart.css
│   ├── Checkout.jsx        # Checkout form
│   ├── Checkout.css
│   └── About.jsx           # About page
│   └── About.css
├── App.jsx                 # Main app with routing
├── index.css               # Global styles
└── main.jsx                # Entry point
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd ecommerce-store
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## User Flow

1. **Browse Products**: 
   - Visit homepage to see featured products
   - Navigate to "Products" to see all items
   - Use search and category filters

2. **View Product Details**:
   - Click on any product to see details
   - View related products in the same category

3. **Add to Cart**:
   - Click "Add to Cart" from product cards or detail page
   - Select quantity before adding
   - Cart icon shows item count

4. **Manage Cart**:
   - View all items in cart
   - Update quantities or remove items
   - See order summary with shipping calculation

5. **Checkout**:
   - Fill in shipping information
   - Enter payment details
   - Review order and place order
   - Receive confirmation

## Features Highlights

### Cart Functionality
- Add products with custom quantities
- Update quantities in cart
- Remove items individually
- Clear entire cart
- Persistent storage using localStorage
- Real-time cart count in navbar

### Product Features
- 8 sample products across different categories
- High-quality product images from Unsplash
- Stock availability tracking
- Category-based filtering
- Search functionality

### Checkout Process
- Form validation
- Order summary
- Free shipping calculator (orders over $50)
- Order confirmation with order number
- Email confirmation message

## Customization

### Adding Products
Edit `src/data/products.js` to add or modify products:

```javascript
{
  id: 9,
  name: "Your Product",
  price: 99.99,
  description: "Product description",
  image: "https://example.com/image.jpg",
  category: "Category",
  stock: 50
}
```

### Styling
All components have corresponding CSS files. Modify them to change:
- Color schemes
- Layouts
- Animations
- Responsive breakpoints

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)

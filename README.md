# Vue.js E-commerce Dashboard

## Requirements
- Node.js 18+
- npm 8+
- Laravel Backend running on port 8000

## Setup
1. Clone repo
2. `npm install`
3. `npx tailwindcss init -p`
4. Update `src/services/api.js` with your Laravel backend URL (default: `http://localhost:8000/api`)
5. `npm run dev`
6. Open `http://localhost:5173`



## Project Structure
```
src/
├── components/
│   ├── LoginPage.vue          # Login interface
│   ├── RegisterPage.vue       # Registration
│   ├── Navbar.vue             # Top navigation
│   ├── DashboardHome.vue      # Statistics dashboard
│   ├── ProductsPage.vue       # Products CRUD
│   ├── CartPage.vue           # Shopping cart
│   ├── OrdersPage.vue         # Orders list
│   └── AddToCartModal.vue     # Add to cart modal
├── services/
│   └── api.js                 # API service layer
├── App.vue                    # Root component
├── main.js                    # Entry point
└── style.css                  # Global styles + Tailwind
```

## Usage

### Authentication
- **Register**: Fill name, email, password → JWT token stored in localStorage
- **Login**: Email + password → JWT token stored in localStorage
- Token automatically sent with all API requests via `Authorization: Bearer <token>`

### Features
- **Dashboard**: View total products and orders
- **Products**: 
  - Create: Click "Add Product" → fill name, description, price, stock
  - Edit: Click edit icon → update → save
  - Delete: Click delete icon → confirm
  - Add to Cart: Click cart icon → enter quantity → add
- **Cart**: 
  - View all items with quantities and totals
  - Remove items with trash icon
  - Checkout: Enter address + phone → places order → clears cart
- **Orders**: 
  - View order history
  - Click "View" for detailed order info (items, address, phone, total)

## API Integration
All API calls in `src/services/api.js`:
- `api.auth.register(data)` → POST /auth/register
- `api.auth.login(data)` → POST /auth/login
- `api.auth.logout()` → POST /auth/logout
- `api.auth.me()` → GET /auth/me
- `api.products.getAll()` → GET /products
- `api.products.create(data)` → POST /products
- `api.products.update(id, data)` → PUT /products/{id}
- `api.products.delete(id)` → DELETE /products/{id}
- `api.cart.get()` → GET /cart
- `api.cart.add(data)` → POST /cart {product_id, quantity}
- `api.cart.remove(id)` → DELETE /cart/{id}
- `api.orders.getAll()` → GET /orders
- `api.orders.create(data)` → POST /orders {address, phone}
- `api.orders.getOne(id)` → GET /orders/{id}


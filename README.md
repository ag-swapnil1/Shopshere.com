# 🛍️ ShopSphere — Modern E-Commerce Frontend

ShopSphere is a modern, responsive e-commerce frontend built with React. It provides a complete shopping experience, including product discovery, authentication, cart management, wishlists, checkout, and order tracking.

The project focuses on practical React development, reusable components, state management, API integration, form validation, and responsive UI design.

## ✨ Features

### 🏠 Home & Product Discovery
- Modern e-commerce homepage.
- Browse products and product categories.
- Product details with descriptions, pricing, and images.
- Search, filter, and sort products.
- Loading and error states for API requests.

### 🔐 Authentication
- User login using API-based authentication.
- Persistent authentication state.
- Protected routes.
- Logout functionality.
- Authentication state management using React Context.

### 🛒 Shopping Cart
- Add and remove products.
- Update product quantities.
- Calculate subtotal and total price.
- Persistent cart state.
- Handle empty cart scenarios.

### ❤️ Wishlist
- Add and remove products from wishlist.
- Manage saved products.
- Persistent wishlist state.

### 💳 Checkout
- Checkout form with React Hook Form.
- Form validation using Zod.
- Country, state, and city selection.
- Multiple payment method selections.
- Order summary and price calculation.
- Order placement flow.

> **Note:** Checkout is a frontend demonstration. No real payment is processed.

### 📦 Order Management
- View placed orders.
- Display order details and status.
- Track estimated delivery dates.
- Cancel eligible orders.

### 👤 User Account
- Account-related pages.
- Protected account routes.
- Order history and user-specific shopping information.

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| Vite | Development server and build tool |
| JavaScript (ES6+) | Application logic |
| Tailwind CSS | Styling and responsive design |
| React Router | Client-side routing |
| Axios | HTTP requests |
| TanStack Query | Server-state management and caching |
| React Context API | Global state management |
| React Hook Form | Form handling |
| Zod | Form validation |
| Lucide React | Icons |
| DummyJSON API | Demo product and authentication data |

## 📁 Project Structure

```text
ShopSphere/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validate/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

*The structure above is illustrative; adjust folder names to match the final repository.*

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ag-swapnil1/Shopshere.com
```

### 2. Navigate to the project directory

```bash
cd ShopSphere
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit:

```text
http://localhost:5173
```

## 🌐 API Integration

ShopSphere uses the [DummyJSON API](https://dummyjson.com/) for demonstration data.

The API provides:
- Product information.
- Product categories.
- User authentication.
- Product search and filtering data.

Some application features, such as cart, wishlist, and order management, are handled on the frontend.

## 🧠 Key Concepts Practiced

This project helped implement and practice:

- Component-based architecture.
- React Hooks and custom hooks.
- Context API and reducers.
- Client-side routing and protected routes.
- API integration using Axios.
- Server-state management with TanStack Query.
- Caching, mutations, and query invalidation.
- Form management and schema validation.
- Persistent state using localStorage.
- Reusable UI components.
- Responsive frontend development.
- Git and GitHub workflow.

## 🧪 Testing

Testing and final verification are the remaining project-completion activities.

Planned checks include:
- Authentication and protected route flows.
- Product browsing and search.
- Cart and wishlist operations.
- Checkout validation.
- Order placement and cancellation.
- Responsive layouts.
- Production build verification.

## ⚠️ Project Limitations

- This is a frontend-focused project.
- DummyJSON is used for demonstration API data.
- Registration is not implemented as a backend feature.
- Checkout does not process real payments.
- Cart, wishlist, and order data are managed on the frontend.

## 🔮 Future Improvements

- Integration with a custom backend.
- Real database-backed cart and wishlist.
- Payment gateway integration.
- Automated unit and end-to-end testing.
- Improved accessibility and performance.

## 👨‍💻 Author

Swapnil Agraharu

B.Sc. (Hons.) Computer Science

GitHub: [Swapnil Agrahari](https://github.com/ag-swapnil1)

---

⭐ If you find this project useful, consider giving it a star!
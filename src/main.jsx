import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { ThemeProvider } from "./context/themeContext";
import { AuthProvider } from "./context/authContext";

import {CartProvider} from './context/cartContext'
import { WishlistProvider } from "./context/wishlistContext";
import { OrderProvider } from "./context/orderContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <OrderProvider>
        <CartProvider>
          <WishlistProvider>
            <App />
          </WishlistProvider>
        </CartProvider>
      </OrderProvider>
    </AuthProvider>
  </ThemeProvider>,
);

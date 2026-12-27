import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { ThemeProvider } from "./context/themeContext";
import { AuthProvider } from "./context/authContext";
import { ProductProvider } from "./context/productContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <ProductProvider>
      <App />
      </ProductProvider>
    </AuthProvider>
  </ThemeProvider>,
);

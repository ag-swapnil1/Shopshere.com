import {
  Register,
  Home,
  ProductDetails,
  Products,
  Cart,
  Checkout,
  Auth,
  Account,
  Admin,
  Layout,
  PageNotFound
} from "../pages/index";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router";
import { AuthenticatedRoutes, AuthenticatedLoginRoutes } from "./ProtectedRoutes";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="shop" element={<Products />}>
        <Route path="fashion" element={<Products />} />
        <Route path="living" element={<Products />} />
        <Route path="tech" element={<Products />} />
      </Route>
      <Route path="productDetails" element={<ProductDetails />} />

      <Route element={<AuthenticatedLoginRoutes />}>
        <Route path="register" element={<Register />} />
        <Route path="auth" element={<Auth />} />
      </Route>



      <Route element={<AuthenticatedRoutes />}>
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="account" element={<Account />} />
        <Route path="admin" element={<Admin />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Route>,
  ),
);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}

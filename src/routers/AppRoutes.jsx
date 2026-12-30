import {
  Register,
  Home,
  ProductDetails,
  Products,
  Cart,
  Checkout,
  Auth,
  Account,
  Layout,
  PageNotFound
} from "../pages/index";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router";
import { AuthenticatedRoutes, AuthenticatedLoginRoutes } from "./AuthenticatedRoutes";
import Orders from "../pages/Orders";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="shop" element={<Products />}/>
      <Route path="shop/category/:category" element={<Products />}/>
      <Route path="shop/product/:id" element={<ProductDetails />} />

      <Route element={<AuthenticatedLoginRoutes />}>
        <Route path="register" element={<Register />} />
        <Route path="auth" element={<Auth />} />
      </Route>
      
      <Route element={<AuthenticatedRoutes />}>
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="account" element={<Account />} />
        <Route path="account/:menu" element={<Account />} />
        <Route path="/orders" element ={<Orders/>} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Route>,
  ),
);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}

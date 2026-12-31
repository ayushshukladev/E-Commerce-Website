
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProductCart from "./components/ProductCart";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Disclaimer from "./pages/Disclaimer";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout.jsx";
import OrderSuccess from "./pages/OrderSuccess";
import Profile from "./pages/Profile";

import AdminDashboard from "./admin/AdminDashboard.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import AdminProducts from "./admin/AdminProducts.jsx";
import EditProduct from "./admin/EditProduct.jsx";
import AdminOrders from "./admin/AdminOrders.jsx";
import AdminUser from "./admin/AdminUser.jsx";

import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

import "./styles/global.css";

function App() {
  return (
    <Router>
      <Navbar />

      <ProductCart />

      <Routes>

        {/* Customer Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/About" element={<About />} />
        <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
        <Route path="/Disclaimer" element={<Disclaimer />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/Checkout" element={<Checkout />} />
        <Route path="/OrderSuccess" element={<OrderSuccess />} />
        <Route path="/Profile" element={<Profile />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/add-product" element={<AddProduct />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route
            path="/admin/edit-products/:id"
            element={<EditProduct />}
          />
          <Route path="/admin/Orders" element={<AdminOrders />} />
          <Route path="/admin/user" element={<AdminUser />} />
        </Route>

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;

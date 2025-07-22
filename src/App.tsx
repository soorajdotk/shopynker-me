// import "./App.css";

import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import ShopLayout from "./layouts/ShopLayout";
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";

import Home from "./pages/Home";
import ShopProfile from "./pages/Shop/ShopProfile";
import ProductPage from "./pages/Shop/ProductPage";
import CustomersPage from "./pages/Shop/CustomersPage";
import Product from "./pages/Product";
import Shops from "./pages/Shops";
import UserProfile from "./pages/User/UserProfile";
import Favorites from "./pages/User/Favorites";
import Coins from "./pages/User/Coins";
import Following from "./pages/User/Following";
import EditProfile from "./pages/User/EditProfile";
import EditNotification from "./pages/User/EditNotification";
import ShopRegister from "./pages/ShopRegister";
import Login from "./pages/Login";

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/shop-register" element={<ShopRegister />} />
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Product />} />
          <Route path="shops" element={<Shops />} />
        </Route>

        <Route path="shop" element={<ShopLayout />}>
          <Route index element={<ShopProfile />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="customers" element={<CustomersPage />} />
        </Route>

        <Route path="user" element={<UserLayout />}>
          <Route index element={<UserProfile />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="coins" element={<Coins />} />
          <Route path="help" element={<div>Help Center</div>} />
          <Route path="following" element={<Following />} />
          <Route path="edit-profile" element={<EditProfile />} />
          <Route path="address" element={<div>Address</div>} />
          <Route path="notification-settings" element={<EditNotification />} />
          <Route path="privacy-center" element={<div>Privacy Center</div>} />
        </Route>

        <Route path="admin" element={<AdminLayout />}></Route>
      </Routes>
    </Suspense>
  );
}

export default App;

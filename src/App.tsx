import "./App.css";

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

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
        </Route>

        <Route path="shop" element={<ShopLayout />}>
          <Route index element={<ShopProfile />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="customers" element={<CustomersPage />} />
        </Route>

        <Route path="admin" element={<AdminLayout />}></Route>
        <Route path="user" element={<UserLayout />}></Route>
      </Routes>
    </Suspense>
  );
}

export default App;

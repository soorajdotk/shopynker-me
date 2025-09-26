// import "./App.css";

import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import ShopLayout from "./layouts/ShopLayout";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";
import PublicLayout from "./layouts/PublicLayout";
import ShopSectionLayout from "./layouts/ShopSectionLayout";

import Home from "./pages/Home";
import Shops from "./pages/Shops";
import Login from "./pages/Login";
import Product from "./pages/Product";
import Coins from "./pages/User/Coins";
import Register from "./pages/Register";
import Offers from "./pages/Shop/Offers";
import EditShop from "./pages/Shop/EditShop";
import ShopPage from "./pages/Shop/ShopPage";
import QRScanner from "./pages/User/QRScanner";
import Favorites from "./pages/User/Favorites";
import Following from "./pages/User/Following";
import Dashboard from "./pages/Admin/Dashboard";
import ShopRegister from "./pages/ShopRegister";
import Notificaton from "./pages/User/Notificaton";
import UserProfile from "./pages/User/UserProfile";
import ShopProfile from "./pages/Shop/ShopProfile";
import ProductPage from "./pages/Shop/ProductPage";
import EditProfile from "./pages/User/EditProfile";
import LoadingPage from "./pages/Error/LoadingPage";
import ShopSettings from "./pages/Shop/ShopSettings";
import ShopTable from "./components/Table/ShopTable";
import Unauthorized from "./pages/Error/Unauthorized";
import CustomersPage from "./pages/Shop/CustomersPage";
import BannerTable from "./components/Table/BannerTable";
import ProductTable from "./components/Table/ProductTable";
import ProductEachPage from "./pages/Shop/ProductEachPage";
import EditNotification from "./pages/User/EditNotification";
import CategoryTable from "./components/Table/CategoryTable";
import SubCategoryTable from "./components/Table/SubCategoryTable";
import NotificationTable from "./components/Table/NotificationTable";
import UserTable from "./components/Table/UserTable";
import TagsTable from "./components/Table/TagsTable";
import LoginWithOTP from "./pages/Error/LoginWithOTP";
import LuckyDraw from "./components/Table/LuckyDraw";
import Badge from "./components/Table/Badge";
import OTPVerify from "./pages/Error/OTPVerify";
import ShopSchedule from "./components/ShopSettings/ShopSchedule";
import ShopDashboard from "./components/Dashboard/ShopDashboard";
import ShopProducts from "./components/AdminShop/ShopProducts";
import ShopOffers from "./components/AdminShop/ShopOffers";
import Subscription from "./pages/Shop/Subscription";


function App() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/403" element={<Unauthorized />} />
        <Route path="/register" element={<Register />} />
        <Route path="/shop-register" element={<ShopRegister />} />
        <Route path="/login-with-OTP" element={<LoginWithOTP />} />
        <Route path="/verify-OTP" element={<OTPVerify />} />


        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Product />} />
          <Route path="shops" element={<Shops />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="store/:shopId" element={<ShopPage />} />
          <Route
            path="products/:productId/:shopId"
            element={<ProductEachPage />}
          />
          <Route path="notificaton" element={<Notificaton />} />
          <Route path="scanner" element={<QRScanner />} />
        </Route>

        <Route path="shop" element={<ShopLayout />}>
          <Route index element={<ShopProfile />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="offers" element={<Offers />} />
          <Route path="settings" element={<ShopSettings />} />
          <Route path="schedule" element={<ShopSchedule />} />
          <Route path="edit" element={<EditShop />} />
          <Route path="subscription" element={<Subscription />} />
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

        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductTable />} />
          <Route path="shops" element={<ShopTable />} />
          <Route path="users" element={<UserTable/>} />
          <Route path="shops/:shopId" element={<ShopSectionLayout />}>
            <Route index element={<ShopDashboard />} />
            <Route path="products" element={<ShopProducts />} />
            <Route path="offers" element={<ShopOffers />} />
          </Route>
          <Route path="categories" element={<CategoryTable />} />
          <Route path="subcategories" element={<SubCategoryTable />} />
          <Route path="banners" element={<BannerTable />} />
          <Route path="notifications" element={<NotificationTable />} />
          <Route path="tags" element={<TagsTable />} />
          <Route path="lucky-draw" element={<LuckyDraw />} />
          <Route path="badge" element={<Badge />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;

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
import Badge from "./components/Table/Badge";
import QRScanner from "./pages/User/QRScanner";
import Favorites from "./pages/User/Favorites";
import Following from "./pages/User/Following";
import OTPVerify from "./pages/Error/OTPVerify";
import Dashboard from "./pages/Admin/Dashboard";
import ShopRegister from "./pages/ShopRegister";
import ShopNotification from "./pages/Shop/ShopNotification";
import Notificaton from "./pages/User/Notificaton";
import UserProfile from "./pages/User/UserProfile";
import ShopProfile from "./pages/Shop/ShopProfile";
import ProductPage from "./pages/Shop/ProductPage";
import EditProfile from "./pages/User/EditProfile";
import LoadingPage from "./pages/Error/LoadingPage";
import UserTable from "./components/Table/UserTable";
import TagsTable from "./components/Table/TagsTable";
import LuckyDraw from "./components/Table/LuckyDraw";
import ShopSettings from "./pages/Shop/ShopSettings";
import ShopTable from "./components/Table/ShopTable";
import Subscription from "./pages/Shop/Subscription";
import SubscriptionDetail from "./pages/Shop/SubscriptionDetail";
import SubscriptionSuccess from "./pages/Shop/SubscriptionSuccess";
import LoginWithOTP from "./pages/Error/LoginWithOTP";
import Unauthorized from "./pages/Error/Unauthorized";
import CustomersPage from "./pages/Shop/CustomersPage";
import RewardTable from "./components/Table/RewardTable";
import BannerTable from "./components/Table/BannerTable";
import ShopOffers from "./components/AdminShop/ShopOffers";
import Todaysspecial from "./pages/Shop/TodaysSpecial";

import Loyalty from "./pages/Shop/Loyalty";
import AssignCoinsPage from "./pages/Shop/AssignCoinsPage";

import ProductTable from "./components/Table/ProductTable";
import ProductEachPage from "./pages/Shop/ProductEachPage";
import EditNotification from "./pages/User/EditNotification";
import CategoryTable from "./components/Table/CategoryTable";
import ShopProducts from "./components/AdminShop/ShopProducts";
import ShopDashboard from "./components/Dashboard/ShopDashboard";
import ShopSchedule from "./components/ShopSettings/ShopSchedule";
import SubCategoryTable from "./components/Table/SubCategoryTable";
import ReviewsRatingsTable from "./components/Table/ReviewsRatingsTable";
import NotificationTable from "./components/Table/NotificationTable";
import TopPerformers from "./pages/Admin/TopPerformers";
import Search from "./pages/Search";
import MySubscriptions from "./pages/Shop/MySubscriptions";
import ProtectedLayout from "./components/ProtectedLayout/ProtectedLayout";
import ForgetPassword from "./pages/User/ForgetPassword";
import VerifyResetPasswordOtp from "./pages/User/VerifyResetPasswordOtp";
import ResetPassword from "./pages/User/ResetPassword";
import CoinTracking from "./components/Table/CoinTracking";
import AdminSettings from "./pages/Admin/Settings";
import PromotionTable from "./components/Table/PromotionTable";
import PaymentHistory from "./pages/Shop/PaymentHistory";

function App() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/403" element={<Unauthorized />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-OTP" element={<OTPVerify />} />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/verify-reset-otp" element={<VerifyResetPasswordOtp />} />
        <Route path="/shop-register" element={<ShopRegister />} />
        <Route path="/login-with-OTP" element={<LoginWithOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="shops" element={<Shops />} />
          <Route path="products" element={<Product />} />
          <Route
            path="scanner"
            element={
              <ProtectedLayout>
                <QRScanner />
              </ProtectedLayout>
            }
          />
          <Route path="profile" element={<UserProfile />} />
          <Route path="store/:shopId" element={<ShopPage />} />
          <Route path="notification" element={<Notificaton />} />
          <Route
            path="products/:productId/:shopId"
            element={<ProductEachPage />}
          />
        </Route>

        <Route path="/shop" element={<ShopLayout />}>
          <Route index element={<ShopProfile />} />
          <Route path="offers" element={<Offers />} />
          <Route path="todays-special" element={<Todaysspecial />} />
          <Route path="edit" element={<EditShop />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="schedule" element={<ShopSchedule />} />
          <Route path="settings" element={<ShopSettings />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="subscription">
            <Route index element={<Subscription />} />
            <Route path="success" element={<SubscriptionSuccess />} />
            <Route path=":planName" element={<SubscriptionDetail />} />
          </Route>
          <Route path="my-subscriptions" element={<MySubscriptions />} />
          <Route path="notification" element={<ShopNotification />} />
          <Route path="payment-history" element={<PaymentHistory />} />
          <Route path="loyalty" element={<Loyalty />} />
          <Route path="loyalty/assign" element={<AssignCoinsPage />} />
        </Route>

        <Route path="user" element={<UserLayout />}>
          <Route index element={<UserProfile />} />
          <Route path="coins" element={<Coins />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="following" element={<Following />} />
          <Route path="address" element={<div>Address</div>} />
          <Route path="help" element={<div>Help Center</div>} />
          <Route path="edit-profile" element={<EditProfile />} />
          <Route path="notification-settings" element={<EditNotification />} />
          <Route path="privacy-center" element={<div>Privacy Center</div>} />
        </Route>

        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="badge" element={<Badge />} />
          <Route path="tags" element={<TagsTable />} />
          <Route path="shops" element={<ShopTable />} />
          <Route path="users" element={<UserTable />} />
          <Route path="rewards" element={<RewardTable />} />
          <Route path="banners" element={<BannerTable />} />
          <Route path="lucky-draw" element={<LuckyDraw />} />
          <Route path="products" element={<ProductTable />} />
          <Route path="categories" element={<CategoryTable />} />
          <Route path="subcategories" element={<SubCategoryTable />} />
          <Route path="notifications" element={<NotificationTable />} />

          <Route path="reviews-ratings" element={<ReviewsRatingsTable />} />
          <Route path="coin-tracking" element={<CoinTracking />} />
          <Route path="performers" element={<TopPerformers />} />
          <Route path="content-scheduler" element={<div>Content</div>} />
          <Route path="promotions" element={<PromotionTable />} />
          <Route path="settings" element={<AdminSettings />} />

          <Route path="shops/:shopId" element={<ShopSectionLayout />}>
            <Route index element={<ShopDashboard />} />
            <Route path="offers" element={<ShopOffers />} />
            <Route path="products" element={<ShopProducts />} />
            <Route path="loyalty" element={<Loyalty />} />
            <Route path="loyalty/assign" element={<AssignCoinsPage />} />
          
            <Route path="subscriptions" element={<MySubscriptions />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;

import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ProductsPage from '@/pages/ProductsPage.jsx';
import NewProductPage from '@/pages/NewProductPage.jsx';
import FarmersPage from '@/pages/FarmersPage.jsx';
import NewFarmerPage from '@/pages/NewFarmerPage.jsx';
import FarmerDetailPage from '@/pages/FarmerDetailPage.jsx';
import CartPage from '@/pages/CartPage.jsx';
import AuthGlassLayout from '@/components/AuthGlassLayout.jsx';
import AdminLayout from '@/pages/admin/AdminLayout.jsx';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage.jsx';
import AdminApprovalsPage from '@/pages/admin/AdminApprovalsPage.jsx';
import AdminProductsPage from '@/pages/admin/AdminProductsPage.jsx';
import AdminCategoriesPage from '@/pages/admin/AdminCategoriesPage.jsx';
import AdminFarmersPage from '@/pages/admin/AdminFarmersPage.jsx';
import AdminCustomersPage from '@/pages/admin/AdminCustomersPage.jsx';
import AdminOrdersPage from '@/pages/admin/AdminOrdersPage.jsx';
import AdminPaymentsPage from '@/pages/admin/AdminPaymentsPage.jsx';
import AdminReviewsPage from '@/pages/admin/AdminReviewsPage.jsx';
import AdminNotificationsPage from '@/pages/admin/AdminNotificationsPage.jsx';
import AdminReportsPage from '@/pages/admin/AdminReportsPage.jsx';
import AdminSettingsPage from '@/pages/admin/AdminSettingsPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public & Role-Based Marketplace Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/new" element={<NewProductPage />} />
      <Route path="/farmers" element={<FarmersPage />} />
      <Route path="/farmers/new" element={<NewFarmerPage />} />
      <Route path="/farmers/:id" element={<FarmerDetailPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route element={<AuthGlassLayout />}>
        <Route path="/login" element={null} />
        <Route path="/register" element={null} />
      </Route>

      {/* Nested Super Admin Console Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="approvals" element={<AdminApprovalsPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="farmers" element={<AdminFarmersPage />} />
        <Route path="customers" element={<AdminCustomersPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="reviews" element={<AdminReviewsPage />} />
        <Route path="notifications" element={<AdminNotificationsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

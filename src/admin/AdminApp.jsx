import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Products from "./pages/Products";
import AddEditProduct from "./pages/AddEditProduct";
import Users from "./pages/Users";
import Categories from "./pages/Categories";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import PrivateAdminRoute from "./PrivateAdminRoute";

const AdminApp = () => {
  return (
    <Routes>
      {/* Public Admin Login */}
      <Route path="login" element={<AdminLogin />} />

      {/* Protected Admin Panel */}
      <Route
        path="*"
        element={
          <PrivateAdminRoute>
            <div className="flex min-h-screen bg-gray-100">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <TopBar />
                <main className="flex-1 p-6">
                  <Routes>
                    <Route index element={<Dashboard />} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="orders/:orderId" element={<OrderDetails />} />
                    <Route path="products" element={<Products />} />
                    <Route path="products/add" element={<AddEditProduct />} />
                    <Route path="products/edit/:productId" element={<AddEditProduct />} />
                    <Route path="users" element={<Users />} />
                    <Route path="categories" element={<Categories />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
              </div>
            </div>
          </PrivateAdminRoute>
        }
      />
    </Routes>
  );
};

export default AdminApp;

// src/admin/PrivateAdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAdminAuth } from "./context/AdminAuthContext";
import LoadingSpinner from "../components/LoadingSpinner";

const PrivateAdminRoute = ({ children }) => {
  const { admin, loading } = useAdminAuth();

  if (loading) return <LoadingSpinner />;

  if (!admin || admin.role !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default PrivateAdminRoute;

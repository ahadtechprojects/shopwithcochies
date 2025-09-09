// src/admin/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import StatsCard from "../components/StatsCard";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { FaShoppingCart, FaUsers, FaDollarSign, FaBox } from "react-icons/fa";

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  const fetchData = async () => {
    try {
      const ordersSnap = await getDocs(collection(db, "orders"));
      setOrders(ordersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const productsSnap = await getDocs(collection(db, "products"));
      setProducts(productsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const usersSnap = await getDocs(collection(db, "users"));
      setUsers(usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <DashboardCard title="Total Orders" value={orders.length} icon={<FaShoppingCart />} color="bg-blue-500" />
        <DashboardCard title="Total Products" value={products.length} icon={<FaBox />} color="bg-green-500" />
        <DashboardCard title="Total Users" value={users.length} icon={<FaUsers />} color="bg-yellow-500" />
        <DashboardCard title="Revenue" value={`₦${totalRevenue.toLocaleString()}`} icon={<FaDollarSign />} color="bg-purple-500" />
      </div>

      {/* Additional Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatsCard label="Orders Today" value={orders.filter(o => {
          const today = new Date();
          const orderDate = o.timestamp?.toDate?.();
          return orderDate && orderDate.toDateString() === today.toDateString();
        }).length} />
        <StatsCard label="Products Low in Stock" value={products.filter(p => p.stock <= 5).length} />
        <StatsCard label="Pending Orders" value={orders.filter(o => o.status === "Pending").length} />
      </div>
    </div>
  );
};

export default Dashboard;

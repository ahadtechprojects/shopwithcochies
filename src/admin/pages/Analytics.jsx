// src/admin/pages/Analytics.jsx
import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs } from "firebase/firestore";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const Analytics = () => {
  const [orders, setOrders] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const snapshot = await getDocs(collection(db, "orders"));
      const data = snapshot.docs.map(doc => doc.data());
      setOrders(data);

      // Aggregate daily totals
      const dailyTotals = {};
      data.forEach(order => {
        const date = order.timestamp?.toDate?.()?.toLocaleDateString();
        if (!date) return;
        if (!dailyTotals[date]) dailyTotals[date] = 0;
        dailyTotals[date] += order.total || 0;
      });
      setChartData(Object.entries(dailyTotals).map(([date, total]) => ({ date, total })));
    };
    fetchOrders();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="font-semibold mb-4">Revenue Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;

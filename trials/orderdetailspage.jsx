// src/pages/OrderDetailsPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

const OrderDetailsPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const docRef = doc(db, "orders", orderId);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          setOrder({ id: snapshot.id, ...snapshot.data() });
        }
      } catch (error) {
        console.error("Error fetching order details:", error);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p className="text-gray-500">Loading order details...</p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "text-yellow-600";
      case "Processing": return "text-blue-600";
      case "Shipped": return "text-purple-600";
      case "Delivered": return "text-green-600";
      case "Cancelled": return "text-red-600";
      default: return "text-gray-500";
    }
  };

  const statusSteps = ["Pending", "Processing", "Shipped", "Delivered"];

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Order Details</h1>
      <p className="font-semibold">Order Number: {order.orderNumber}</p>
      <p className="text-gray-500 text-sm mb-2">
        {order.timestamp?.toDate?.()?.toLocaleString() || "Date unavailable"}
      </p>

      {/* Status */}
      {order.status && (
        <p className={`mb-4 font-semibold ${getStatusColor(order.status)}`}>
          Status: {order.status}
        </p>
      )}

      {/* Progress Tracker */}
      <div className="flex items-center mb-6 space-x-2">
        {statusSteps.map((step, index) => {
          const isCompleted = statusSteps.indexOf(order.status || "Pending") >= index;
          return (
            <div key={index} className="flex-1 flex items-center">
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  isCompleted ? "bg-green-500 border-green-500 text-white" : "bg-white border-gray-300 text-gray-300"
                }`}
              >
                {index + 1}
              </div>
              {index < statusSteps.length - 1 && (
                <div
                  className={`flex-1 h-1 ${
                    isCompleted ? "bg-green-500" : "bg-gray-300"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Items */}
      <div className="border rounded p-4 mb-4 bg-white">
        {order.items.map((item, index) => (
          <div
            key={index}
            className="flex justify-between text-sm border-b py-1"
          >
            <span>{item.name} x {item.quantity}</span>
            <span>₦{(item.price * item.quantity).toLocaleString()}</span>
          </div>
        ))}
        <p className="mt-2 font-semibold">
          Total: ₦{order.total?.toLocaleString()}
        </p>
      </div>

      <Link
        to="/orders"
        className="text-blue-600 hover:underline text-sm font-medium"
      >
        ← Back to Orders
      </Link>
    </div>
  );
};

export default OrderDetailsPage;

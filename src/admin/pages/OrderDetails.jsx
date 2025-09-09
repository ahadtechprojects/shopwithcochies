// src/admin/pages/OrderDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

const statusOptions = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const OrderDetails = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const snapshot = await getDoc(doc(db, "orders", orderId));
      if (snapshot.exists()) setOrder({ id: snapshot.id, ...snapshot.data() });
    };
    fetchOrder();
  }, [orderId]);

  const handleStatusChange = async (newStatus) => {
    await updateDoc(doc(db, "orders", orderId), { status: newStatus });
    setOrder(prev => ({ ...prev, status: newStatus }));
  };

  if (!order) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Order {order.orderNumber}</h1>
      <p>Status:
        <select value={order.status} onChange={e => handleStatusChange(e.target.value)} className="ml-2 border p-1 rounded">
          {statusOptions.map(status => <option key={status} value={status}>{status}</option>)}
        </select>
      </p>
      <div className="border rounded p-4 mt-4 bg-white">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between border-b py-1">
            <span>{item.name} x {item.quantity}</span>
            <span>₦{(item.price * item.quantity).toLocaleString()}</span>
          </div>
        ))}
        <p className="mt-2 font-semibold">Total: ₦{order.total?.toLocaleString()}</p>
      </div>
      <Link to="/admin/orders" className="text-blue-600 hover:underline mt-4 inline-block">← Back to Orders</Link>
    </div>
  );
};

export default OrderDetails;

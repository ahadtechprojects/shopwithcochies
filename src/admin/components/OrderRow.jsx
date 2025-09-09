// src/admin/components/OrderRow.jsx
import React from "react";
import { Link } from "react-router-dom";

const OrderRow = ({ order, onStatusChange, statusOptions }) => {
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

  return (
    <tr className="text-center border-b hover:bg-gray-50">
      <td className="p-2">{order.orderNumber}</td>
      <td className="p-2">{order.customer?.name || "N/A"}</td>
      <td className="p-2">₦{order.total?.toLocaleString()}</td>
      <td className={`p-2 font-semibold ${getStatusColor(order.status)}`}>
        <select
          value={order.status}
          onChange={(e) => onStatusChange(order.id, e.target.value)}
          className="border px-2 py-1 rounded"
        >
          {statusOptions.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </td>
      <td className="p-2">{order.timestamp?.toDate?.()?.toLocaleString() || "N/A"}</td>
      <td className="p-2">
        <Link to={`/admin/orders/${order.id}`} className="text-blue-600 hover:underline">View</Link>
      </td>
    </tr>
  );
};

export default OrderRow;

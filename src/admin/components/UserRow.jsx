// src/admin/components/UserRow.jsx
import React from "react";
import { Link } from "react-router-dom";

const UserRow = ({ user }) => {
  return (
    <tr className="text-center border-b hover:bg-gray-50">
      <td className="p-2">{user.name}</td>
      <td className="p-2">{user.email}</td>
      <td className="p-2">{user.role || "Customer"}</td>
      <td className="p-2">{user.createdAt?.toDate?.()?.toLocaleDateString() || "N/A"}</td>
      <td className="p-2">
        <Link to={`/admin/users/${user.id}`} className="text-blue-600 hover:underline">View</Link>
      </td>
    </tr>
  );
};

export default UserRow;

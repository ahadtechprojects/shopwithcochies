// src/admin/components/StatsCard.jsx
import React from "react";

const StatsCard = ({ label, value, icon }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
      {icon && <div className="text-2xl text-gray-400">{icon}</div>}
    </div>
  );
};

export default StatsCard;

// src/admin/components/Sidebar.jsx
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Box,
  Users,
  BarChart2,
  Settings,
  Layers,
  Menu,
} from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Dashboard", path: "/admin/", icon: <Home size={20} /> },
    { name: "Orders", path: "/admin/orders", icon: <Box size={20} /> },
    { name: "Products", path: "/admin/products", icon: <Layers size={20} /> },
    { name: "Users", path: "/admin/users", icon: <Users size={20} /> },
    { name: "Categories", path: "/admin/categories", icon: <Layers size={20} /> },
    { name: "Analytics", path: "/admin/analytics", icon: <BarChart2 size={20} /> },
    { name: "Settings", path: "/admin/settings", icon: <Settings size={20} /> },
  ];

  return (
    <>
      {/* Mobile top menu button */}
      <div className="md:hidden flex items-center bg-white shadow p-2">
        <button onClick={() => setIsOpen(!isOpen)}>
          <Menu size={28} />
        </button>
        <h1 className="ml-4 font-bold text-lg">Admin Panel</h1>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-md w-64 p-4 transform md:translate-x-0 transition-transform duration-300 z-50
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <h1 className="text-xl font-bold mb-6 hidden md:block">Admin Panel</h1>
        <nav className="flex flex-col space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md hover:bg-gray-100 ${
                  isActive ? "bg-gray-200 font-semibold" : ""
                }`
              }
            >
              <span className="mr-2">{link.icon}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;

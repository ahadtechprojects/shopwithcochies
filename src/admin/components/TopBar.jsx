// src/admin/components/TopBar.jsx
import React from "react";
import { FiLogOut } from "react-icons/fi";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const TopBar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-end bg-white shadow px-6 py-3">
      <button
        onClick={handleLogout}
        className="flex items-center px-4 py-2 text-sm bg-red-500 text-white rounded-md hover:bg-red-600"
      >
        <FiLogOut className="mr-2" /> Logout
      </button>
    </header>
  );
};

export default TopBar;

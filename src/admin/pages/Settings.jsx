// src/admin/pages/Settings.jsx
import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

const Settings = () => {
  const [settings, setSettings] = useState({ storeName: "", contactEmail: "" });

  useEffect(() => {
    const fetchSettings = async () => {
      const snapshot = await getDoc(doc(db, "settings", "general"));
      if (snapshot.exists()) setSettings(snapshot.data());
    };
    fetchSettings();
  }, []);

  const handleChange = e => setSettings(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    await updateDoc(doc(db, "settings", "general"), settings);
    alert("Settings saved successfully");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <div className="mb-4">
        <label className="block text-gray-600 mb-1">Store Name</label>
        <input value={settings.storeName} name="storeName" onChange={handleChange} className="w-full p-2 border rounded-md" />
      </div>
      <div className="mb-4">
        <label className="block text-gray-600 mb-1">Contact Email</label>
        <input value={settings.contactEmail} name="contactEmail" onChange={handleChange} className="w-full p-2 border rounded-md" />
      </div>
      <button onClick={handleSave} className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800">Save Settings</button>
    </div>
  );
};

export default Settings;

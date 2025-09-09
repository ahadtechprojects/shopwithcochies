// src/admin/components/ProductForm.jsx
import React, { useState, useEffect } from "react";

const ProductForm = ({ onSubmit, initialData = {} }) => {
  const [form, setForm] = useState({
    name: "",
    price: 0,
    description: "",
    stock: 0,
    imageUrl: "",
    ...initialData
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <div>
        <label className="block text-gray-700 mb-1">Product Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full p-2 border rounded"/>
      </div>

      <div>
        <label className="block text-gray-700 mb-1">Price (₦)</label>
        <input type="number" name="price" value={form.price} onChange={handleChange} className="w-full p-2 border rounded"/>
      </div>

      <div>
        <label className="block text-gray-700 mb-1">Stock Quantity</label>
        <input type="number" name="stock" value={form.stock} onChange={handleChange} className="w-full p-2 border rounded"/>
      </div>

      <div>
        <label className="block text-gray-700 mb-1">Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} className="w-full p-2 border rounded"/>
      </div>

      <div>
        <label className="block text-gray-700 mb-1">Image URL</label>
        <input type="text" name="imageUrl" value={form.imageUrl} onChange={handleChange} className="w-full p-2 border rounded"/>
      </div>

      <button type="submit" className="w-full bg-black text-white py-2 rounded hover:bg-gray-800">Save Product</button>
    </form>
  );
};

export default ProductForm;

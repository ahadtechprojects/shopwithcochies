// src/admin/pages/Categories.jsx
import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const fetchCategories = async () => {
    const snapshot = await getDocs(collection(db, "categories"));
    setCategories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    await addDoc(collection(db, "categories"), { name });
    setName("");
    fetchCategories();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "categories", id));
    fetchCategories();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Categories</h1>
      <div className="flex mb-4">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="New category" className="flex-1 p-2 border rounded-l-md" />
        <button onClick={handleAdd} className="bg-blue-500 text-white px-4 rounded-r-md">Add</button>
      </div>
      <ul>
        {categories.map(cat => (
          <li key={cat.id} className="flex justify-between border p-2 rounded mb-2">
            {cat.name}
            <button onClick={() => handleDelete(cat.id)} className="text-red-500">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;

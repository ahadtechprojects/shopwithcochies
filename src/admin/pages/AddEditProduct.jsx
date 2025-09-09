// src/admin/pages/AddEditProducts.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { db } from "../../firebase";
import { doc, getDoc, addDoc, collection, updateDoc } from "firebase/firestore";

const AddEditProducts = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (!productId) return;
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", productId);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) setProduct({ id: snapshot.id, ...snapshot.data() });
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleSave = async (data) => {
    try {
      if (productId) {
        const docRef = doc(db, "products", productId);
        await updateDoc(docRef, data);
      } else {
        await addDoc(collection(db, "products"), data);
      }
      navigate("/admin/products");
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">{productId ? "Edit Product" : "Add Product"}</h1>
      <ProductForm initialData={product} onSave={handleSave} />
    </div>
  );
};

export default AddEditProducts;

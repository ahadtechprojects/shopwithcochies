// src/pages/ProductDetailsPage.jsx
import React, { useContext, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { CartContext } from "../context/CartContext";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaTelegramPlane,
  FaLink,
} from "react-icons/fa";
import { toast } from "react-toastify";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart, cartItems } = useContext(CartContext);

  const [currentImage, setCurrentImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  // Build sharable product link (works with HashRouter)
  const productUrl = `${window.location.origin}${window.location.pathname}#/product/${product?.id}`;

  useEffect(() => {
    if (!product) return;

    const savedReviews =
      JSON.parse(localStorage.getItem(`reviews_${product.id}`)) || [];
    setReviews(savedReviews);

    // Reflect quantity if already in cart
    const cartItem = cartItems.find((item) => item.id === product.id);
    if (cartItem) setQuantity(cartItem.quantity);
  }, [product?.id, cartItems]);

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  const prevImage = () =>
    setCurrentImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );

  // ✅ Submit review
  const submitReview = () => {
    if (reviewText && userRating > 0) {
      const newReview = {
        text: reviewText,
        rating: userRating,
        date: new Date().toLocaleString(),
      };
      const newReviews = [...reviews, newReview];
      setReviews(newReviews);
      localStorage.setItem(`reviews_${product.id}`, JSON.stringify(newReviews));
      setReviewText("");
      setUserRating(0);
      toast.success("Review submitted successfully!");
    } else {
      toast.error("Please add a comment and select a rating.");
    }
  };

  // ✅ Copy link with toast
  const copyLink = () => {
    navigator.clipboard.writeText(productUrl);
    toast.info("Product link copied to clipboard!");
  };

  if (!product) {
    return <div className="p-6 text-red-500">Product not found.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6 text-sm text-gray-600">
        <Link to="/" className="hover:underline">
          Home
        </Link>{" "}
        / <span>{product.category}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div className="relative">
          <img
            src={`${import.meta.env.BASE_URL}${product.images[currentImage].replace(/^\//, '')}`}
            alt={product.name}
            className="w-full h-[450px] object-contain rounded-lg shadow"
          />
          {product.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
              >
                ◀
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
              >
                ▶
              </button>
            </>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-2xl text-gray-700 mb-4">
            ₦{product.price.toLocaleString()}
          </p>

          <p className="mb-2 text-gray-600">Category: {product.category}</p>
          <p className="mb-2">
            {product.inStock ? (
              <span className="text-green-600 font-medium">In Stock</span>
            ) : (
              <span className="text-red-600 font-medium">Out of Stock</span>
            )}
          </p>

          {/* Rating Stars */}
          <div className="flex mb-2 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setUserRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className={`text-2xl ${
                  star <= (hoverRating || userRating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                } focus:outline-none`}
              >
                ★
              </button>
            ))}
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-medium">Quantity:</span>
            <div className="flex items-center border rounded">
              <button
                onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
              >
                -
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          {product.inStock ? (
            <button
              onClick={() => addToCart({ ...product, quantity })}
              className="bg-black text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
          ) : (
            <button
              disabled
              className="bg-gray-300 text-gray-600 py-3 px-6 rounded-lg cursor-not-allowed"
            >
              Out of Stock
            </button>
          )}

          {/* Share Links */}
          <div className="mt-8">
            <p className="font-medium mb-2">Share:</p>
            <div className="flex gap-4 text-xl text-gray-700 items-center">
              <a
                href={`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  productUrl
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebookF />
              </a>
              <a
                href={`https://instagram.com/?url=${encodeURIComponent(
                  productUrl
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href={`https://www.tiktok.com/share?url=${encodeURIComponent(
                  productUrl
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaTiktok />
              </a>
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(
                  productUrl
                )}&text=${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaTelegramPlane />
              </a>

              {/* Copy Link */}
              <button
                onClick={copyLink}
                className="ml-2 text-gray-700 hover:text-black transition"
                title="Copy link"
              >
                <FaLink />
              </button>
            </div>
          </div>

          {/* User Review Section */}
          <div className="mt-8">
            <textarea
              className="w-full border rounded p-2 mb-2"
              rows="3"
              placeholder="Leave a review..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            ></textarea>

            <button
              onClick={submitReview}
              className="bg-black text-white py-2 px-4 rounded hover:bg-gray-700 transition"
            >
              Submit Review
            </button>

            {reviews.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold mb-4">Customer Reviews:</h3>
                {reviews.map((r, idx) => (
                  <div
                    key={idx}
                    className="border-b py-3 flex flex-col gap-1 text-sm"
                  >
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-lg ${
                            star <= r.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-700">{r.text}</p>
                    <span className="text-xs text-gray-500">{r.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;

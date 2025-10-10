// src/pages/ProductDetail.tsx
import { useEffect, useState } from "react";
import axios from "axios";
import { useAppDispatch } from "../hooks";
import { addToCart } from "../features/cart/cartSlice";
import type { Product } from "../features/products/productsSlice";

interface ProductDetailProps {
  productId?: number;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!productId) return; // ✅ prevent API call with undefined id
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/products/${productId}/`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [productId]);

  if (!productId)
    return <div className="p-4 text-gray-500">No product selected.</div>;
  if (!product) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-64 w-full object-cover rounded-md"
      />
      <h1 className="text-xl font-bold mt-2">{product.name}</h1>
      <p className="text-gray-600">{product.description}</p>
      <p className="text-lg font-semibold mt-2">${product.price}</p>

      <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() =>
          dispatch(addToCart({ productId: product.id, quantity: 1 }))
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchProducts } from "../features/products/productsSlice";
import { NavLink } from "react-router";
import type { Product } from "../features/products/productsSlice";

export default function Home() {
  const dispatch = useAppDispatch();

  // ✅ products array is in state.products.products (not .items)
  const { products, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts()); // Thunk to GET /api/products/
  }, [dispatch]);

  if (status === "loading") return <p className="p-4">Loading...</p>;
  if (status === "failed")
    return <p className="p-4 text-red-500">Error: {error}</p>;

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {Array.isArray(products) && products.length > 0 ? (
        products.map((prod: Product) => (
          <div key={prod.id} className="border p-2 rounded-lg shadow">
            <NavLink to={`/products/${prod.id}`}>
              <img
                src={prod.image}
                alt={prod.name}
                className="h-40 w-full object-cover"
              />
              <h2 className="font-bold mt-2">{prod.name}</h2>
              <p className="text-gray-700">${prod.price}</p>
            </NavLink>
          </div>
        ))
      ) : (
        <p>No products available</p>
      )}
    </div>
  );
}

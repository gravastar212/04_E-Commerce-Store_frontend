// src/pages/Cart.tsx
import { useAppSelector, useAppDispatch } from '../hooks'
import { removeFromCart, clearCart } from '../features/cart/cartSlice'
import type { Product } from '../features/products/productsSlice'

// ✅ Product type in the cart with quantity
interface CartProduct extends Product {
  quantity: number
}

export default function Cart() {
  const items = useAppSelector(state => state.cart.items)
  const products = useAppSelector(state => state.products.products)
  const dispatch = useAppDispatch()

  // ✅ Merge cart items with products
  const cartProducts: CartProduct[] = items
    .map(item => {
      const prod = products.find(p => p.id === item.productId)
      if (!prod) return null
      return { ...prod, quantity: item.quantity } as CartProduct
    })
    .filter((p): p is CartProduct => p !== null)

  const total = cartProducts.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  )

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>

      {cartProducts.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          {cartProducts.map(p => (
            <div
              key={p.id}
              className="flex items-center justify-between border-b py-2"
            >
              <div className="flex items-center gap-4">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h2 className="font-semibold">{p.name}</h2>
                  <p className="text-sm text-gray-500">${p.price}</p>
                  <p className="text-sm text-gray-500">
                    In Stock: {p.stock_quantity}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span>× {p.quantity}</span>
                <span className="font-semibold">
                  ${(p.price * p.quantity).toFixed(2)}
                </span>
                <button
                  className="px-2 py-1 bg-red-500 text-white rounded"
                  onClick={() => dispatch(removeFromCart(p.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="mt-4 flex justify-between items-center">
            <h2 className="text-lg font-semibold">
              Total: ${total.toFixed(2)}
            </h2>
            <div className="flex gap-2">
              <button
                className="px-4 py-2 bg-gray-500 text-white rounded"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>

              <button
                className="px-4 py-2 bg-green-600 text-white rounded"
                onClick={() => alert('Proceeding to checkout...')}
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// src/pages/Checkout.tsx
import { useState } from 'react'
import axios from 'axios'
import { useAppSelector } from '../hooks'

// ✅ Type for Stripe object
interface Stripe {
  redirectToCheckout: (options: { sessionId: string }) => Promise<void>
}

// ✅ Extend Window type (no any)
declare global {
  interface Window {
    Stripe: (publicKey: string) => Stripe
  }
}

interface CheckoutSession {
  sessionId: string
  publicKey: string
}

export default function Checkout() {
  const items = useAppSelector(state => state.cart.items)
  const [loading, setLoading] = useState(false)

  const handleCheckout = async (): Promise<void> => {
    setLoading(true)
    try {
      // 1️⃣ Create order in backend
      const orderResponse = await axios.post(
        '/api/orders/create/',
        { items },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        }
      )

      const orderId: number = orderResponse.data.id

      // 2️⃣ Create Stripe checkout session
      const checkoutResponse = await axios.post<CheckoutSession>(
        '/api/checkout/create-session/',
        { order_id: orderId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        }
      )

      const { sessionId, publicKey } = checkoutResponse.data

      // 3️⃣ Redirect to Stripe Checkout (type-safe)
      const stripe = window.Stripe(publicKey)
      await stripe.redirectToCheckout({ sessionId })
    } catch (error) {
      console.error('Checkout error:', error)
      window.location.assign('/checkout-cancel')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <p className="text-gray-600 mb-4">
        Ready to complete your purchase? Click below to proceed to payment.
      </p>

      <button
        className={`px-4 py-2 rounded text-white ${
          loading ? 'bg-gray-500' : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
        onClick={handleCheckout}
        disabled={loading}
      >
        {loading ? 'Processing…' : 'Pay Now'}
      </button>
    </div>
  )
}

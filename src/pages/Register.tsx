// src/pages/Register.tsx
import { useState } from 'react'
import { useAppDispatch } from '../hooks'
import { registerUser } from '../features/auth/authSlice'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const dispatch = useAppDispatch()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await dispatch(registerUser({ username, email, password })).unwrap()
      alert('Registration successful! Please login.')
      window.location.assign('/login')
    } catch (err) {
      console.error(err)
      alert('Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="p-4 max-w-md mx-auto" onSubmit={handleSubmit}>
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
        required
      />
      <button
        type="submit"
        className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
        disabled={loading}
      >
        {loading ? 'Registering…' : 'Register'}
      </button>
    </form>
  )
}

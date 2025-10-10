// src/pages/Login.tsx
import { useState } from 'react'
import { useAppDispatch } from '../hooks'
import { loginUser } from '../features/auth/authSlice'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const dispatch = useAppDispatch()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      // ✅ Dispatch Redux thunk to login
      await dispatch(loginUser({ username, password })).unwrap()

      // Navigate manually since no react-router-dom
      window.location.assign('/') 
    } catch (err) {
      console.error(err)
      alert('Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="p-4 max-w-md mx-auto" onSubmit={handleSubmit}>
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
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
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
        disabled={loading}
      >
        {loading ? 'Logging in…' : 'Login'}
      </button>
    </form>
  )
}

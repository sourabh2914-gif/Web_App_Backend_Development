import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { register as apiRegister } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.password || form.password.length < 6) e.password = 'Password must be at least 6 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const res = await apiRegister({ name: form.name, email: form.email, password: form.password })
      const token = res.data?.token || res.data
      if (token) {
        await login(token)
        navigate('/dashboard')
      }
    } catch (err) {
      setErrors({ form: err.response?.data?.message || 'Registration failed' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="center-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-6 rounded card-shadow">
        <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
        {errors.form && <div className="text-sm text-red-600 mb-2">{errors.form}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700">Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full border rounded px-3 py-2" />
            {errors.name && <div className="text-xs text-red-600">{errors.name}</div>}
          </div>
          <div>
            <label className="block text-sm text-gray-700">Email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full border rounded px-3 py-2" />
            {errors.email && <div className="text-xs text-red-600">{errors.email}</div>}
          </div>
          <div>
            <label className="block text-sm text-gray-700">Password</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-1 w-full border rounded px-3 py-2" />
            {errors.password && <div className="text-xs text-red-600">{errors.password}</div>}
          </div>

          <div>
            <button disabled={loading} className="w-full bg-indigo-600 text-white py-2 rounded">{loading ? 'Creating...' : 'Create account'}</button>
          </div>
        </form>

        <p className="mt-4 text-sm text-gray-600">Already have an account? <Link to="/login" className="text-indigo-600">Login</Link></p>
      </div>
    </div>
  )
}

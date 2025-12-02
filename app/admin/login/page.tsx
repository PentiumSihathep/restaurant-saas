'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
  
    try {
      console.log('Attempting login...')
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
  
      console.log('Login response:', { data, error })
  
      if (error) {
        console.error('Login error:', error)
        setError(error.message)
        setLoading(false)
        return
      }
  
      console.log('Login successful, user:', data.user?.id)
  
      // Get restaurant for this user
      const { data: userData, error: userError } = await supabase
        .from('restaurant_users')
        .select('restaurant_id')
        .eq('email', email)
        .single()
  
      console.log('Restaurant lookup:', { userData, userError })
  
      if (userError || !userData) {
        setError('No restaurant found for this user')
        setLoading(false)
        return
      }
  
      console.log('Redirecting to:', `/admin/${userData.restaurant_id}`)
      
      // Force a hard redirect
      window.location.href = `/admin/${userData.restaurant_id}`
      
    } catch (err: any) {
      console.error('Caught error:', err)
      setError(err.message || 'Login failed')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🍜 Restaurant Dashboard
          </h1>
          <p className="text-gray-600">Sign in to manage your menu</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 text-center mb-2 font-semibold">
            Demo Credentials:
          </p>
          <p className="text-xs text-gray-600 text-center">
            Email: admin@lao-bbq-house.com<br/>
            Password: demo123456
          </p>
        </div>
      </div>
    </div>
  )
}
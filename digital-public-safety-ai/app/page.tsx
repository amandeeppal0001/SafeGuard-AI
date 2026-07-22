'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Shield, Lock, Mail, Phone, User, Radio, AlertTriangle } from 'lucide-react'
import { api } from '@/lib/api'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    role: 'Citizen' as 'Citizen' | 'LEA',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  useEffect(() => {
    // Clear tokens on landing on auth page
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRoleChange = (role: 'Citizen' | 'LEA') => {
    setFormData((prev) => ({ ...prev, role }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg(null)
    setSuccessMsg(null)

    try {
      if (isLogin) {
        // Login Flow
        const response = await api.post('/auth/login', {
          email: formData.email,
          password: formData.password,
        })
        const { token, ...userData } = response.data
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(userData))

        setSuccessMsg('Authenticated successfully! Redirecting...')
        setTimeout(() => {
          window.location.href = '/dashboard'
        }, 1000)
      } else {
        // Register Flow
        const response = await api.post('/auth/register', formData)
        const { token, ...userData } = response.data
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(userData))

        setSuccessMsg('Account created successfully! Redirecting...')
        setTimeout(() => {
          window.location.href = '/dashboard'
        }, 1000)
      }
    } catch (err: any) {
      console.error('Authentication Error:', err)
      const message = err.response?.data?.message || 'Authentication failed. Please check your credentials.'
      setErrorMsg(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl -z-10" />

      <div className="w-full max-w-lg">
        <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800 p-8 md:p-10">
          {/* Logo and Title */}
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg shadow-indigo-500/20 mb-4">
              <Shield className="w-8 h-8 text-white animate-pulse" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              SafeGuard AI
            </h1>
            <p className="text-center text-sm text-slate-400 mt-2">
              Digital Public Safety & Fraud Intelligence Platform
            </p>
          </div>

          {/* Form Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-xl border border-slate-800/80 mb-8">
            <button
              type="button"
              onClick={() => {
                setIsLogin(true)
                setErrorMsg(null)
                setSuccessMsg(null)
              }}
              className={`py-2.5 text-sm font-semibold rounded-lg transition-all ${
                isLogin
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setIsLogin(false)
                setErrorMsg(null)
                setSuccessMsg(null)
              }}
              className={`py-2.5 text-sm font-semibold rounded-lg transition-all ${
                !isLogin
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Messages */}
          {errorMsg && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3 mb-6 animate-in fade-in slide-in-from-top-4 duration-300">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-200">{errorMsg}</p>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3 mb-6 animate-in fade-in slide-in-from-top-4 duration-300">
              <Shield className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-200">{successMsg}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3 w-5 h-5 text-slate-500" />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required={!isLogin}
                      className="pl-11 bg-slate-950 border-slate-800 text-white focus-visible:ring-indigo-600 focus-visible:border-indigo-600 w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3 w-5 h-5 text-slate-500" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="e.g. +91 9876543210"
                      value={formData.phone}
                      onChange={handleChange}
                      required={!isLogin}
                      className="pl-11 bg-slate-950 border-slate-800 text-white focus-visible:ring-indigo-600 focus-visible:border-indigo-600 w-full"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-5 h-5 text-slate-500" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@agency.gov or personal@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="pl-11 bg-slate-950 border-slate-800 text-white focus-visible:ring-indigo-600 focus-visible:border-indigo-600 w-full"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-5 h-5 text-slate-500" />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="pl-11 bg-slate-950 border-slate-800 text-white focus-visible:ring-indigo-600 focus-visible:border-indigo-600 w-full"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Account Access Role
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleRoleChange('Citizen')}
                    className={`flex items-center justify-center gap-2 p-3 border rounded-xl transition-all ${
                      formData.role === 'Citizen'
                        ? 'border-indigo-600 bg-indigo-600/10 text-indigo-400 font-bold'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span className="text-sm">Citizen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRoleChange('LEA')}
                    className={`flex items-center justify-center gap-2 p-3 border rounded-xl transition-all ${
                      formData.role === 'LEA'
                        ? 'border-indigo-600 bg-indigo-600/10 text-indigo-400 font-bold'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <Radio className="w-4 h-4" />
                    <span className="text-sm">LEA Officer</span>
                  </button>
                </div>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white hover:bg-indigo-500 py-6 text-base font-bold shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  <span>{isLogin ? 'Sign In to SafeGuard' : 'Create Secure Profile'}</span>
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-slate-500 mt-8">
            Access to this system is restricted to authorized personnel and verified citizens. Cyber activities are logged under IPC Sec 66A.
          </p>
        </div>

        {/* Security Notice */}
        <div className="mt-6 p-4 bg-slate-900/50 backdrop-blur-sm border border-slate-800/80 rounded-xl flex items-center justify-center gap-2.5">
          <Shield className="w-4 h-4 text-indigo-400 animate-pulse" />
          <p className="text-xs text-slate-400 text-center">
            Secured via AES-256 and SSL Transport encryption.
          </p>
        </div>
      </div>
    </main>
  )
}

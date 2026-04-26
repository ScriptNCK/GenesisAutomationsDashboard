'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [agentId, setAgentId] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const existing = localStorage.getItem('agent_id')
    if (existing) {
      router.replace('/dashboard')
    } else {
      setChecking(false)
    }
  }, [router])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const id = agentId.trim()
    if (!id) {
      setError('Please enter your Agent ID')
      return
    }
    localStorage.setItem('agent_id', id)
    router.push('/dashboard')
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div
          className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: '#0B1F3A', borderTopColor: 'transparent' }}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-lg"
            style={{ background: '#0B1F3A' }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="12" stroke="white" strokeWidth="2" fill="none" />
              <path d="M10 16 L14 20 L22 12" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Genesis Automations</h1>
          <p className="text-gray-500 mt-1 text-sm">Agent Dashboard</p>
        </div>

        {/* Login card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-6">Sign in to your dashboard</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="agentId" className="block text-sm font-medium text-gray-700 mb-1.5">
                Agent ID
              </label>
              <input
                id="agentId"
                type="text"
                value={agentId}
                onChange={e => { setAgentId(e.target.value); setError('') }}
                placeholder="Enter your agent ID"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                autoFocus
              />
              {error && <p className="text-red-500 text-xs mt-1.5">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg text-white text-sm font-medium transition hover:opacity-90 active:scale-95"
              style={{ background: '#0B1F3A' }}
            >
              Access Dashboard
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Genesis Automations &copy; {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}

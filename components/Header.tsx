'use client'

import { LogOut, User } from 'lucide-react'

interface HeaderProps {
  agentId: string
  onLogout: () => void
}

export default function Header({ agentId, onLogout }: HeaderProps) {
  const now = new Date()
  const monthLabel = now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

  return (
    <header style={{ background: '#0B1F3A' }} className="shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10">
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="12" stroke="white" strokeWidth="2.5" fill="none" />
                <path d="M10 16 L14 20 L22 12" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <span className="text-white font-semibold text-sm sm:text-base">Genesis Automations</span>
              <span className="hidden sm:inline text-blue-300 text-xs ml-3">{monthLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 text-blue-200 text-sm">
              <User size={14} />
              <span className="font-mono text-xs bg-white/10 px-2 py-0.5 rounded">{agentId}</span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 text-blue-200 hover:text-white text-sm transition-colors px-3 py-1.5 rounded-lg hover:bg-white/10"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

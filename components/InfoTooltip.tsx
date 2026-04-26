'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'

interface InfoTooltipProps {
  content: string
  light?: boolean
}

export default function InfoTooltip({ content, light = false }: InfoTooltipProps) {
  const [show, setShow] = useState(false)

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
        className={`transition-colors ${
          light ? 'text-blue-300 hover:text-white' : 'text-gray-400 hover:text-gray-600'
        }`}
        aria-label="More information"
      >
        <Info size={13} />
      </button>
      {show && (
        <div className="absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 w-72 p-3 bg-gray-900 text-white text-xs rounded-xl shadow-2xl leading-relaxed pointer-events-none">
          {content}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-gray-900" />
        </div>
      )}
    </div>
  )
}

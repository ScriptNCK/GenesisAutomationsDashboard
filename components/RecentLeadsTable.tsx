'use client'

import type { Lead } from '@/lib/types'
import { Clock, AlertCircle } from 'lucide-react'

interface RecentLeadsTableProps {
  leads: Lead[]
}

const PRIORITY_STYLES: Record<string, string> = {
  Hot: 'bg-red-50 text-red-700 border-red-200',
  Warm: 'bg-amber-50 text-amber-700 border-amber-200',
  Cold: 'bg-gray-100 text-gray-600 border-gray-200',
}

function formatTime(val: string | null | undefined) {
  if (!val) return '—'
  try {
    return new Date(val).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  } catch {
    return val
  }
}

function formatDate(val: string | null | undefined) {
  if (!val) return '—'
  try {
    return new Date(val).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  } catch {
    return val
  }
}

function formatCurrency(n: number | null | undefined) {
  if (!n) return '—'
  return `£${n.toLocaleString('en-GB', { maximumFractionDigits: 0 })}`
}

export default function RecentLeadsTable({ leads }: RecentLeadsTableProps) {
  return (
    <section className="pb-8">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Recent Leads
      </h2>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {leads.length === 0 ? (
          <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
            No leads to display
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {[
                    'Name',
                    'Address',
                    'Score',
                    'Priority',
                    'Management Type',
                    'Est. Monthly Value',
                    'Vacant',
                    'Time of Call',
                    'Out of Hours',
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {leads.slice(0, 20).map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800 whitespace-nowrap">
                      {lead.name || '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-500 max-w-[180px] truncate">
                      {lead.address || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono font-semibold text-gray-800">
                        {lead.score ?? '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {lead.priority ? (
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                            PRIORITY_STYLES[lead.priority] ?? 'bg-gray-100 text-gray-600 border-gray-200'
                          }`}
                        >
                          {lead.priority}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {lead.management_type || '—'}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-800 whitespace-nowrap">
                      {formatCurrency(lead.monthly_management_fee)}
                    </td>
                    <td className="px-4 py-3">
                      {lead.vacant ? (
                        <span className="flex items-center gap-1 text-amber-600 font-medium">
                          <AlertCircle size={13} />
                          Yes
                        </span>
                      ) : (
                        <span className="text-gray-400">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span>{formatTime(lead.time_of_call || lead.created_at)}</span>
                        <span className="text-[10px] text-gray-400">{formatDate(lead.created_at)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {lead.out_of_hours ? (
                        <span className="flex items-center gap-1">
                          <Clock size={13} className="text-indigo-500" />
                          <span className="text-indigo-600 font-medium text-[11px]">Yes</span>
                        </span>
                      ) : (
                        <span className="text-gray-400 text-[11px]">No</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {leads.length > 0 && (
          <div className="px-4 py-3 border-t border-gray-100 text-xs text-gray-400">
            Showing {Math.min(leads.length, 20)} most recent leads
          </div>
        )}
      </div>
    </section>
  )
}

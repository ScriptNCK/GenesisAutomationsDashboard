'use client'

import { Users, TrendingUp, Flame, Home, Star } from 'lucide-react'

interface MetricsGridProps {
  totalLeads: number
  avgScore: number
  hotLeads: number
  vacantProperties: number
  fullManagementLeads: number
}

interface CardProps {
  icon: React.ReactNode
  label: string
  value: string | number
  accent: string
  iconBg: string
  badge?: string
}

function MetricCard({ icon, label, value, accent, iconBg, badge }: CardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        {badge && (
          <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
            {badge}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs text-gray-500 font-medium mb-1">{label}</p>
        <p className={`text-3xl font-bold ${accent}`}>{value}</p>
      </div>
    </div>
  )
}

export default function MetricsGrid({
  totalLeads,
  avgScore,
  hotLeads,
  vacantProperties,
  fullManagementLeads,
}: MetricsGridProps) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Key Metrics — This Month
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <MetricCard
          icon={<Users size={18} className="text-blue-600" />}
          iconBg="bg-blue-50"
          label="Total Leads Scored"
          value={totalLeads}
          accent="text-gray-900"
        />
        <MetricCard
          icon={<TrendingUp size={18} className="text-indigo-600" />}
          iconBg="bg-indigo-50"
          label="Average Lead Score"
          value={avgScore > 0 ? avgScore.toFixed(1) : '—'}
          accent="text-gray-900"
        />
        <MetricCard
          icon={<Flame size={18} className="text-red-500" />}
          iconBg="bg-red-50"
          label="Hot Leads"
          value={hotLeads}
          accent="text-red-600"
          badge={hotLeads > 0 ? 'Action' : undefined}
        />
        <MetricCard
          icon={<Home size={18} className="text-amber-600" />}
          iconBg="bg-amber-50"
          label="Vacant Properties"
          value={vacantProperties}
          accent="text-amber-700"
          badge={vacantProperties > 0 ? 'Urgent' : undefined}
        />
        <MetricCard
          icon={<Star size={18} className="text-emerald-600" />}
          iconBg="bg-emerald-50"
          label="Full Management Leads"
          value={fullManagementLeads}
          accent="text-emerald-700"
        />
      </div>
    </section>
  )
}

'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

interface LeadBreakdownChartsProps {
  hot: number
  warm: number
  cold: number
  fullManagement: number
  tenantFind: number
}

const PRIORITY_COLORS: Record<string, string> = {
  Hot: '#ef4444',
  Warm: '#f59e0b',
  Cold: '#94a3b8',
}

const MGMT_COLORS: Record<string, string> = {
  'Full Management': '#3b82f6',
  'Tenant Find': '#8b5cf6',
}

interface ChartCardProps {
  title: string
  data: { name: string; value: number }[]
  colors: Record<string, string>
}

function ChartCard({ title, data, colors }: ChartCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex-1 min-w-0">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: '#1e293b',
              border: 'none',
              borderRadius: 8,
              color: 'white',
              fontSize: 12,
            }}
            cursor={{ fill: '#f8fafc' }}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={64}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={colors[entry.name] ?? '#60a5fa'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-3">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm inline-block"
              style={{ background: colors[entry.name] ?? '#60a5fa' }}
            />
            <span className="text-xs text-gray-500">
              {entry.name}: <strong className="text-gray-700">{entry.value}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function LeadBreakdownCharts({
  hot,
  warm,
  cold,
  fullManagement,
  tenantFind,
}: LeadBreakdownChartsProps) {
  const priorityData = [
    { name: 'Hot', value: hot },
    { name: 'Warm', value: warm },
    { name: 'Cold', value: cold },
  ]

  const mgmtData = [
    { name: 'Full Management', value: fullManagement },
    { name: 'Tenant Find', value: tenantFind },
  ]

  return (
    <section>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Lead Breakdown
      </h2>
      <div className="flex flex-col md:flex-row gap-4">
        <ChartCard title="Priority Split" data={priorityData} colors={PRIORITY_COLORS} />
        <ChartCard title="Management Type Split" data={mgmtData} colors={MGMT_COLORS} />
      </div>
    </section>
  )
}

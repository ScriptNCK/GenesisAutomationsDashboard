'use client'

import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import type { TrendDataPoint } from '@/lib/types'

interface MonthlyTrendChartProps {
  data: TrendDataPoint[]
}

export default function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
        Monthly Trend
      </h2>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        {data.length === 0 ? (
          <div className="flex items-center justify-center h-52 text-gray-400 text-sm">
            No historical data available yet
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={data} margin={{ top: 8, right: 24, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="leads"
                orientation="left"
                allowDecimals={false}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                label={{ value: 'Leads', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11, dy: 30 }}
              />
              <YAxis
                yAxisId="score"
                orientation="right"
                domain={[0, 10]}
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                label={{ value: 'Avg Score', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 11, dy: -30 }}
              />
              <Tooltip
                contentStyle={{
                  background: '#1e293b',
                  border: 'none',
                  borderRadius: 8,
                  color: 'white',
                  fontSize: 12,
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: 12, color: '#64748b', paddingTop: 12 }}
              />
              <Bar
                yAxisId="leads"
                dataKey="totalLeads"
                name="Total Leads"
                fill="#dbeafe"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
              <Line
                yAxisId="score"
                type="monotone"
                dataKey="avgScore"
                name="Avg Score"
                stroke="#3b82f6"
                strokeWidth={2.5}
                dot={{ fill: '#3b82f6', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#2563eb' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  )
}

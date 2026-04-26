'use client'

import { useEffect, useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { AgentStats, Lead, TrendDataPoint } from '@/lib/types'
import Header from '@/components/Header'
import ValueBanner from '@/components/ValueBanner'
import MetricsGrid from '@/components/MetricsGrid'
import LeadBreakdownCharts from '@/components/LeadBreakdownCharts'
import MonthlyTrendChart from '@/components/MonthlyTrendChart'
import RecentLeadsTable from '@/components/RecentLeadsTable'

function getMonthRange() {
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999).toISOString()
  return { start, end }
}

export default function DashboardPage() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState('')
  const [fullName, setFullName] = useState<string | null>(null)
  const [agentId, setAgentId] = useState('')
  const [stats, setStats] = useState<AgentStats | null>(null)
  const [monthLeads, setMonthLeads] = useState<Lead[]>([])
  const [recentLeads, setRecentLeads] = useState<Lead[]>([])
  const [trendLeads, setTrendLeads] = useState<Pick<Lead, 'score' | 'created_at' | 'monthly_management_fee'>[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) {
        router.replace('/')
        return
      }

      setUserEmail(session.user.email ?? '')

      // Look up profile to get agent_id and name
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('agent_id, full_name')
        .eq('id', session.user.id)
        .single()

      if (profileError || !profile) {
        setError('No agent profile found for this account. Contact your administrator.')
        setLoading(false)
        return
      }

      setFullName(profile.full_name)
      setAgentId(profile.agent_id)
      fetchData(profile.agent_id)
    })

    // Listen for auth changes (e.g. session expiry)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') router.replace('/')
    })

    return () => subscription.unsubscribe()
  }, [router])

  const fetchData = async (id: string) => {
    try {
      const { start, end } = getMonthRange()

      const twelveMonthsAgo = new Date()
      twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12)

      const [statsRes, monthRes, recentRes, trendRes] = await Promise.all([
        supabase
          .from('agent_lead_stats')
          .select('*')
          .eq('agent_id', id)
          .maybeSingle(),

        supabase
          .from('lead_scores')
          .select('*')
          .eq('agent_id', id)
          .gte('created_at', start)
          .lte('created_at', end)
          .order('created_at', { ascending: false }),

        supabase
          .from('lead_scores')
          .select('*')
          .eq('agent_id', id)
          .order('created_at', { ascending: false })
          .limit(20),

        supabase
          .from('lead_scores')
          .select('score, created_at, monthly_management_fee')
          .eq('agent_id', id)
          .gte('created_at', twelveMonthsAgo.toISOString())
          .order('created_at', { ascending: true }),
      ])

      if (statsRes.data)  setStats(statsRes.data)
      if (monthRes.data)  setMonthLeads(monthRes.data)
      if (recentRes.data) setRecentLeads(recentRes.data)
      if (trendRes.data)  setTrendLeads(trendRes.data as typeof trendLeads)

      if (statsRes.error)  console.warn('agent_lead_stats:', statsRes.error.message)
      if (monthRes.error)  console.warn('month leads:',       monthRes.error.message)
      if (recentRes.error) console.warn('recent leads:',      recentRes.error.message)
      if (trendRes.error)  console.warn('trend data:',        trendRes.error.message)
    } catch (err) {
      console.error(err)
      setError('Failed to load dashboard data. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  const derived = useMemo(() => {
    const hot          = monthLeads.filter(l => l.priority === 'Hot').length
    const warm         = monthLeads.filter(l => l.priority === 'Warm').length
    const cold         = monthLeads.filter(l => l.priority === 'Cold').length
    const vacant       = monthLeads.filter(l => l.vacant).length
    const fullManagement = monthLeads.filter(l => l.management_type === 'Full Management').length
    const tenantFind   = monthLeads.filter(l => l.management_type === 'Tenant Find').length
    const totalScore   = monthLeads.reduce((s, l) => s + (l.score || 0), 0)
    const avgScore     = monthLeads.length > 0 ? Math.round((totalScore / monthLeads.length) * 10) / 10 : 0
    const totalPipeline = monthLeads.reduce((s, l) => s + (l.monthly_management_fee || 0), 0)
    return { hot, warm, cold, vacant, fullManagement, tenantFind, avgScore, totalPipeline }
  }, [monthLeads])

  const trendData = useMemo<TrendDataPoint[]>(() => {
    const map: Record<string, { totalScore: number; count: number }> = {}
    trendLeads.forEach(lead => {
      const d = new Date(lead.created_at)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      if (!map[key]) map[key] = { totalScore: 0, count: 0 }
      map[key].totalScore += lead.score || 0
      map[key].count++
    })
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, v]) => ({
        month:      new Date(`${key}-01`).toLocaleDateString('en-GB', { month: 'short', year: '2-digit' }),
        avgScore:   v.count > 0 ? Math.round((v.totalScore / v.count) * 10) / 10 : 0,
        totalLeads: v.count,
      }))
  }, [trendLeads])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div
            className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
            style={{ borderColor: '#0B1F3A', borderTopColor: 'transparent' }}
          />
          <p className="text-gray-500 text-sm">Loading your dashboard…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <p className="text-red-500 font-medium mb-2">Something went wrong</p>
          <p className="text-gray-500 text-sm mb-6">{error}</p>
          <button
            onClick={() => { supabase.auth.signOut(); router.push('/') }}
            className="px-5 py-2 rounded-lg text-white text-sm font-medium"
            style={{ background: '#0B1F3A' }}
          >
            Back to login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header email={userEmail} fullName={fullName} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <ValueBanner
          callsHandled={stats?.total_calls_handled ?? 0}
          estimatedMissed={stats?.total_estimated_missed_calls ?? 0}
          outOfHoursCalls={stats?.total_out_of_hours_calls ?? 0}
          totalPipeline={derived.totalPipeline}
          totalLeads={monthLeads.length}
        />
        <MetricsGrid
          totalLeads={monthLeads.length}
          avgScore={derived.avgScore}
          hotLeads={derived.hot}
          vacantProperties={derived.vacant}
          fullManagementLeads={derived.fullManagement}
        />
        <LeadBreakdownCharts
          hot={derived.hot}
          warm={derived.warm}
          cold={derived.cold}
          fullManagement={derived.fullManagement}
          tenantFind={derived.tenantFind}
        />
        <MonthlyTrendChart data={trendData} />
        <RecentLeadsTable leads={recentLeads} />
      </main>
    </div>
  )
}

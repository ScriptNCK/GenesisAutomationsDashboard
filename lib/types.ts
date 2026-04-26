export interface AgentStats {
  agent_id: string
  total_calls_handled: number
  total_estimated_missed_calls: number
  total_out_of_hours_calls: number
  total_leads_scored?: number
  avg_lead_score?: number
  hot_leads?: number
  warm_leads?: number
  cold_leads?: number
  portfolio_landlords?: number
  vacant_properties?: number
  full_management_leads?: number
  rent_collection_leads?: number
  tenant_find_leads?: number
}

export interface Lead {
  id: string
  agent_id: string
  name: string
  address: string
  score: number
  priority: 'Hot' | 'Warm' | 'Cold'
  management_type: 'Full Management' | 'Rent Collection' | 'Tenant Find' | string
  monthly_management_fee: number
  vacant: boolean
  time_of_call: string
  out_of_hours: boolean
  portfolio_landlord?: boolean
  created_at: string
}

export interface TrendDataPoint {
  month: string
  avgScore: number
  totalLeads: number
}

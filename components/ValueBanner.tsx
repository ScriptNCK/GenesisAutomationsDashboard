'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import InfoTooltip from './InfoTooltip'

interface ValueBannerProps {
  callsHandled: number
  estimatedMissed: number
  outOfHoursCalls: number
  totalPipeline: number
  totalLeads: number
}

function fmt(n: number) {
  return `£${n.toLocaleString('en-GB', { maximumFractionDigits: 0 })}`
}

interface StatCellProps {
  label: string
  value: string
  sub?: string
  tooltip?: string
}

function StatCell({ label, value, sub, tooltip }: StatCellProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        <span className="text-[10px] uppercase tracking-wider text-blue-300 font-medium">{label}</span>
        {tooltip && <InfoTooltip content={tooltip} light />}
      </div>
      <span className="text-3xl font-bold text-white leading-none">{value}</span>
      {sub && <span className="text-xs text-blue-300 leading-tight">{sub}</span>}
    </div>
  )
}

interface StepProps {
  n: number
  headline: string
  children?: React.ReactNode
}

function Step({ n, headline, children }: StepProps) {
  return (
    <li className="flex gap-4">
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 text-blue-200 text-[11px] font-bold flex items-center justify-center mt-0.5">
        {n}
      </span>
      <div className="flex flex-col gap-1.5">
        <span className="text-sm text-white font-medium leading-snug">{headline}</span>
        {children && (
          <ul className="space-y-1 pl-1">
            {children}
          </ul>
        )}
      </div>
    </li>
  )
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-xs text-blue-300 leading-relaxed">
      <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-400 flex-shrink-0" />
      <span>{children}</span>
    </li>
  )
}

function Citation({ children }: { children: React.ReactNode }) {
  return <span className="text-blue-400/70 italic">{children}</span>
}

export default function ValueBanner({
  callsHandled,
  estimatedMissed,
  outOfHoursCalls,
  totalPipeline,
  totalLeads,
}: ValueBannerProps) {
  const [open, setOpen] = useState(false)

  const pipelineMultiple = totalPipeline > 0 ? totalPipeline / 500 : 0
  const expectedReturn = totalPipeline > 0 ? (totalPipeline * 0.35) / 500 : 0

  // Breakdown figures for the accordion
  const workingHoursCalls = Math.max(0, callsHandled - outOfHoursCalls)
  const missedDuringHours = Math.round(workingHoursCalls * 0.35)

  return (
    <section
      className="rounded-2xl shadow-xl text-white overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0B1F3A 0%, #1a3a6b 100%)' }}
    >
      <div className="p-6 sm:p-8">
        <h2 className="text-xs font-semibold tracking-widest text-blue-300 uppercase mb-6">
          Value Delivered This Month
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-x-8 gap-y-6">
          <StatCell
            label="Calls Handled"
            value={callsHandled.toLocaleString()}
          />
          <StatCell
            label="Calls You'd Have Missed"
            value={estimatedMissed.toLocaleString()}
            tooltip="Based on out of hours calls plus 35% of working hours calls. Multiple UK industry studies including Kerfuffle (2024) and Cymphony (2025) report that independent estate agents miss between 25–40% of inbound calls during working hours due to viewings, client meetings and concurrent calls. We use 35% as a conservative midpoint."
          />
          <StatCell
            label="Monthly Pipeline Value"
            value={fmt(totalPipeline)}
            tooltip="Sum of estimated monthly management fees across all leads scored this month. Based on live rental market data from PropertyData.co.uk and an 11% management fee rate."
          />
          <StatCell
            label="Pipeline Multiple"
            value={`${pipelineMultiple.toFixed(1)}x`}
            sub={`For every £1 spent, ${pipelineMultiple.toFixed(1)}x pipeline identified`}
            tooltip="Calculated as total estimated monthly pipeline value divided by your £500/month retainer. This represents gross pipeline before conversion."
          />
          <StatCell
            label="Expected Return"
            value={`${expectedReturn.toFixed(1)}x`}
            sub="per £1 spent"
            tooltip="Applies a 35% valuation-to-instruction conversion rate, based on Propertymark (NAEA) industry data showing independent UK letting agents typically convert 30–40% of valuations into instructions. We use 35% as the midpoint."
          />
          <StatCell
            label="Your Fee This Month"
            value="£500"
            sub="per month"
          />
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-end gap-3">
          <p className="text-[11px] text-blue-400 leading-relaxed max-w-3xl flex-1">
            85% of callers who reach voicemail do not call back (Cymphony, 2025). Pipeline values
            are estimates based on local market rental data and are not guaranteed.
          </p>

          {/* Toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-1.5 text-[11px] text-blue-400 hover:text-blue-200 transition-colors whitespace-nowrap group self-start sm:self-auto"
            aria-expanded={open}
          >
            <span>How we calculated this</span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Collapsible body */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="px-6 sm:px-8 pb-8 border-t border-white/10 pt-6">
          <p className="text-[11px] text-blue-300 uppercase tracking-wider font-semibold mb-5">
            Calculation Breakdown
          </p>
          <ol className="space-y-5">
            <Step
              n={1}
              headline={`Total calls handled this month: ${callsHandled.toLocaleString()}`}
            />

            <Step
              n={2}
              headline={`Estimated calls you would have missed: ${estimatedMissed.toLocaleString()}`}
            >
              <Bullet>
                {outOfHoursCalls.toLocaleString()} out of hours{' '}
                <Citation>(before 9am, after 6pm, weekends)</Citation>
              </Bullet>
              <Bullet>
                {missedDuringHours.toLocaleString()} estimated missed during working hours{' '}
                <Citation>
                  (35% of {workingHoursCalls.toLocaleString()} working hours calls —
                  Kerfuffle 2024, Cymphony 2025)
                </Citation>
              </Bullet>
            </Step>

            <Step
              n={3}
              headline={`Leads qualified from those calls: ${totalLeads.toLocaleString()}`}
            />

            <Step
              n={4}
              headline={`Monthly pipeline value: ${fmt(totalPipeline)}`}
            >
              <Bullet>Sum of estimated monthly management fees per lead</Bullet>
              <Bullet>
                Rental values sourced from{' '}
                <Citation>PropertyData.co.uk</Citation>
              </Bullet>
              <Bullet>Management fee calculated at 11% of monthly rent</Bullet>
              <Bullet>Industry standard rate for UK independent letting agents</Bullet>
            </Step>

            <Step
              n={5}
              headline={`Pipeline multiple: ${fmt(totalPipeline)} ÷ £500 = ${pipelineMultiple.toFixed(2)}x`}
            />

            <Step
              n={6}
              headline={`Conservative expected return: ${fmt(totalPipeline)} × 35% ÷ £500 = ${expectedReturn.toFixed(2)}x`}
            >
              <Bullet>
                35% conversion rate: <Citation>Propertymark NAEA member data</Citation>
              </Bullet>
            </Step>
          </ol>
        </div>
      </div>
    </section>
  )
}

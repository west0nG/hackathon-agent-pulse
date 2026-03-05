import { AlertTriangle } from 'lucide-react'

export default function DiscrepancyAlert({ discrepancy }) {
  return (
    <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-3">
      <div className="flex items-start gap-2 mb-3">
        <AlertTriangle size={16} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
        <p className="text-sm font-medium text-[#F59E0B]">{discrepancy.description}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <span className="text-xs font-semibold text-[#64748B] block mb-1">Jira says</span>
          <p className="text-xs text-[#F1F5F9]">{discrepancy.jira_says}</p>
        </div>
        <div>
          <span className="text-xs font-semibold text-[#64748B] block mb-1">Slack says</span>
          <p className="text-xs text-[#F1F5F9]">{discrepancy.slack_says}</p>
        </div>
      </div>
    </div>
  )
}

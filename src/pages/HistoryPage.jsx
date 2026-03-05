import { Link } from 'react-router-dom'
import { History, Inbox } from 'lucide-react'
import NavBar from '../components/NavBar'
import StatusBadge from '../components/StatusBadge'
import { useAppContext } from '../App'
import { formatTimestamp, relativeTime } from '../utils/formatters'

function HistoryRow({ report }) {
  const { id, generated_at, posted_at, stakeholder_channel, summary, item_counts } = report

  return (
    <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 hover:bg-[#293548] hover:border-[#475569] transition-colors duration-150 cursor-pointer">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="text-[#F1F5F9] text-sm font-medium">{formatTimestamp(generated_at)}</p>
          <p className="text-[#64748B] text-xs mt-0.5">{relativeTime(generated_at)}</p>
        </div>
        <div>
          {posted_at ? (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#22C55E] bg-green-500/10 border border-green-500/20 rounded-full px-2.5 py-1">
              Posted
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] bg-[#0F172A] border border-[#334155] rounded-full px-2.5 py-1">
              Not posted
            </span>
          )}
        </div>
      </div>

      {summary && (
        <p className="text-[#94A3B8] text-sm mb-3 leading-relaxed">{summary}</p>
      )}

      <div className="flex flex-wrap gap-2 mb-3">
        <StatusBadge status="shipped" count={item_counts.shipped} size="sm" />
        <StatusBadge status="in-progress" count={item_counts.in_progress} size="sm" />
        <StatusBadge status="blocked" count={item_counts.blocked} size="sm" />
        <StatusBadge status="at-risk" count={item_counts.at_risk} size="sm" />
      </div>

      {posted_at ? (
        <p className="text-xs text-[#64748B]">
          Posted to {stakeholder_channel} at {formatTimestamp(posted_at)}
        </p>
      ) : (
        <p className="text-xs text-[#64748B]">Not posted</p>
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <Inbox size={40} className="text-[#64748B] mb-4" />
      <p className="text-[#F1F5F9] text-lg font-semibold mb-2">No reports yet</p>
      <p className="text-[#94A3B8] text-sm mb-6">Run your first report from the dashboard</p>
      <Link
        to="/"
        className="text-sm text-[#2563EB] hover:text-blue-400 transition-colors no-underline"
      >
        Go to Dashboard
      </Link>
    </div>
  )
}

export default function HistoryPage() {
  const { config, pastReports } = useAppContext()

  return (
    <div className="min-h-screen bg-[#0F172A] page-enter">
      <NavBar workspaceName={config?.team_name ?? null} />
      <div className="px-8 py-8 max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#F1F5F9] flex items-center gap-2">
            <History size={24} />
            Report History
          </h1>
          <p className="text-[#94A3B8] text-sm mt-1">All generated stakeholder updates</p>
        </div>

        {pastReports.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            {pastReports.map((report) => (
              <HistoryRow key={report.id} report={report} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

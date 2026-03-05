import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Settings, FileText } from 'lucide-react'
import NavBar from '../components/NavBar'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'
import { useAppContext } from '../App'

function ConfigSummary({ config }) {
  const rows = [
    { label: 'Team', value: config.team_name },
    { label: 'Jira Project', value: config.jira?.project_key },
    { label: 'GitHub', value: config.github ? `${config.github.owner}/${config.github.repo}` : null },
    { label: 'Slack Channels', value: config.slack?.scan_channels?.join(' · ') },
    {
      label: 'Schedule',
      value: config.schedule
        ? `${config.schedule.day} at ${config.schedule.time} ${config.schedule.timezone}`
        : null,
    },
    { label: 'Tone', value: config.tone },
  ]

  return (
    <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[#F1F5F9] font-semibold text-base">
          <Settings size={16} className="text-[#94A3B8]" />
          Workspace
        </div>
        <Link to="/setup">
          <Button variant="ghost" size="sm">Edit</Button>
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        {rows.map(({ label, value }) =>
          value ? (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-[#94A3B8] text-xs">{label}</span>
              <span className="text-[#F1F5F9] text-sm">{value}</span>
            </div>
          ) : null
        )}
      </div>
    </div>
  )
}

function LastRunSummary({ report }) {
  if (!report) {
    return (
      <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2 text-[#F1F5F9] font-semibold text-base">
          <FileText size={16} className="text-[#94A3B8]" />
          Last Report
        </div>
        <div className="flex flex-col items-center justify-center flex-1 py-8 gap-2">
          <p className="text-[#64748B] text-sm">No reports yet</p>
          <p className="text-[#64748B] text-xs">Run Pulse to generate your first report.</p>
        </div>
      </div>
    )
  }

  const generatedAt = new Date(report.generated_at).toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  const postedAt = report.posted_at
    ? new Date(report.posted_at).toLocaleString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Not posted'

  const { shipped, in_progress, blocked, at_risk } = report.item_counts || {}

  return (
    <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 text-[#F1F5F9] font-semibold text-base">
        <FileText size={16} className="text-[#94A3B8]" />
        Last Report
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-[#94A3B8] text-xs">Generated</span>
          <span className="text-[#F1F5F9] text-sm">{generatedAt}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[#94A3B8] text-xs">Posted</span>
          <span className="text-[#F1F5F9] text-sm">{postedAt}</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[#94A3B8] text-xs">Channel</span>
          <span className="text-[#F1F5F9] text-sm">{report.stakeholder_channel}</span>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {shipped != null && <StatusBadge status="shipped" count={shipped} />}
          {in_progress != null && <StatusBadge status="in-progress" count={in_progress} />}
          {blocked != null && <StatusBadge status="blocked" count={blocked} />}
          {at_risk != null && <StatusBadge status="at-risk" count={at_risk} />}
        </div>
        {report.summary && (
          <p className="text-[#94A3B8] text-sm leading-relaxed">{report.summary}</p>
        )}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { config, pastReports } = useAppContext()

  useEffect(() => {
    if (!config) {
      const saved = localStorage.getItem('pulse_config')
      if (!saved) navigate('/setup')
    }
  }, [config, navigate])

  const lastReport = pastReports?.[0] ?? null

  const scheduleText = config?.schedule
    ? `Scheduled every ${config.schedule.day} at ${config.schedule.time} ${config.schedule.timezone}`
    : null

  return (
    <div className="min-h-screen bg-[#0F172A] page-enter">
      <NavBar workspaceName={config?.team_name ?? null} />
      <div className="px-8 py-8 max-w-4xl mx-auto flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {config && <ConfigSummary config={config} />}
          <LastRunSummary report={lastReport} />
        </div>

        <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-8 text-center flex flex-col items-center gap-4">
          <h2 className="text-xl font-semibold text-[#F1F5F9]">Ready for your Monday update?</h2>
          <p className="text-[#94A3B8] text-sm max-w-md">
            Pulse will pull from Jira, Slack, and GitHub — and deliver a draft in seconds.
          </p>
          <Button variant="primary" size="lg" onClick={() => navigate('/run')}>
            Run Now →
          </Button>
          {scheduleText && (
            <p className="text-[#64748B] text-xs">{scheduleText}</p>
          )}
        </div>
      </div>
    </div>
  )
}

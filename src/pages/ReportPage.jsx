import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import NavBar from '../components/NavBar'
import Button from '../components/Button'
import ReportSection from '../components/ReportSection'
import SourcePanel from '../components/SourcePanel'
import DiscrepancyAlert from '../components/DiscrepancyAlert'
import { MOCK_DRAFT_UPDATE, MOCK_SOURCE_ANNOTATIONS, MOCK_RECONCILED_ACTIVITY } from '../data/mockData'
import { useAppContext } from '../App'

export default function ReportPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { config } = useAppContext()

  const draft_update = location.state?.draft_update ?? MOCK_DRAFT_UPDATE
  const source_annotations = location.state?.source_annotations ?? MOCK_SOURCE_ANNOTATIONS
  const reconciled = MOCK_RECONCILED_ACTIVITY

  const [sourcePanelOpen, setSourcePanelOpen] = useState(false)
  const [activeAnnotations, setActiveAnnotations] = useState([])
  const [approved, setApproved] = useState(false)
  const [copied, setCopied] = useState(false)
  const [postedAt, setPostedAt] = useState(null)

  if (!draft_update) {
    navigate('/')
    return null
  }

  function handleApprove() {
    setApproved(true)
    setPostedAt(new Date().toLocaleTimeString())
  }

  function handleCopy() {
    navigator.clipboard.writeText(draft_update.raw_text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleViewSources() {
    setSourcePanelOpen(true)
    setActiveAnnotations(source_annotations)
  }

  function handleItemClick(clickedItem) {
    const matching = source_annotations.filter(ann =>
      clickedItem.source_evidence?.length > 0 ||
      ann.claim.toLowerCase().includes(clickedItem.item.toLowerCase().slice(0, 20))
    )
    setActiveAnnotations(matching.length > 0 ? matching : source_annotations)
    setSourcePanelOpen(true)
  }

  const shippedItems = draft_update.sections.shipped.map(s => ({ item: s, source_evidence: [] }))
  const inProgressItems = draft_update.sections.in_progress.map((s, i) => ({
    item: s,
    source_evidence: reconciled.in_progress[i]?.source_evidence ?? [],
    status_note: reconciled.in_progress[i]?.status_note,
  }))
  const blockedItems = draft_update.sections.blocked.map((s, i) => ({
    item: s,
    source_evidence: reconciled.blocked[i]?.source_evidence ?? [],
    blocker_description: reconciled.blocked[i]?.blocker_description,
  }))
  const atRiskItems = draft_update.sections.at_risk.map((s, i) => ({
    item: s,
    source_evidence: reconciled.at_risk[i]?.source_evidence ?? [],
    risk_note: reconciled.at_risk[i]?.risk_note,
  }))

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F1F5F9] page-enter">
      <NavBar workspaceName={config?.team_name ?? null} />

      {approved && (
        <div className="bg-green-500/10 border-b border-green-500/20 px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-[#22C55E]" />
            <span className="text-[#22C55E] text-sm font-medium">
              Posted to {config?.slack?.stakeholder_channel_id ?? '#leadership-updates'} at {postedAt}
            </span>
          </div>
        </div>
      )}

      <div className="px-8 py-8 max-w-4xl mx-auto">
        {/* Executive Summary */}
        <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 mb-6">
          <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wide mb-2">Executive Summary</p>
          <p className="text-[#F1F5F9] text-sm leading-relaxed">{draft_update.executive_summary}</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mb-6">
          <Button
            variant="primary"
            onClick={handleApprove}
            disabled={approved}
          >
            {approved ? 'Posted ✓' : 'Approve & Post'}
          </Button>
          <Button
            variant="secondary"
            onClick={handleCopy}
          >
            {copied ? 'Copied!' : 'Copy Draft'}
          </Button>
          <Button
            variant="ghost"
            onClick={handleViewSources}
          >
            View Sources
          </Button>
        </div>

        {/* Report sections */}
        <ReportSection
          title="What Shipped"
          status="shipped"
          items={shippedItems}
          onItemClick={handleItemClick}
        />
        <ReportSection
          title="In Progress"
          status="in-progress"
          items={inProgressItems}
          onItemClick={handleItemClick}
        />
        <ReportSection
          title="Blocked"
          status="blocked"
          items={blockedItems}
          onItemClick={handleItemClick}
        />
        <ReportSection
          title="At Risk"
          status="at-risk"
          items={atRiskItems}
          onItemClick={handleItemClick}
        />

        {/* Discrepancy alerts */}
        {reconciled.discrepancies.map((discrepancy, i) => (
          <DiscrepancyAlert key={i} discrepancy={discrepancy} />
        ))}

        {/* Raw draft copy block */}
        <div className="mt-6">
          <p className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wide mb-2">Raw Draft (for copy-paste)</p>
          <pre className="bg-[#0F172A] border border-[#334155] rounded-xl p-4 text-xs text-[#94A3B8] font-mono overflow-auto max-h-48 whitespace-pre-wrap leading-relaxed">
            {draft_update.raw_text}
          </pre>
        </div>
      </div>

      <SourcePanel
        annotations={activeAnnotations}
        open={sourcePanelOpen}
        onClose={() => setSourcePanelOpen(false)}
      />
    </div>
  )
}

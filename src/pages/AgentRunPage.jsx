import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Zap, ChevronDown } from 'lucide-react'
import NavBar from '../components/NavBar'
import AgentCard from '../components/AgentCard'
import Button from '../components/Button'
import { useAgentPipeline } from '../hooks/useAgentPipeline'
import { useAppContext } from '../App'

const agentDefs = [
  { id: 'jira',        name: 'Jira Collector',       description: 'Fetches ticket status and comments from the past 7 days', accentColor: 'text-blue-500' },
  { id: 'slack',       name: 'Slack Collector',       description: 'Scans configured channels for work-related messages', accentColor: 'text-purple-400' },
  { id: 'github',      name: 'GitHub Collector',      description: 'Retrieves PR activity including merges and open reviews', accentColor: 'text-slate-400' },
  { id: 'reconciler',  name: 'Reconciler',            description: 'Cross-references all three sources and resolves conflicts', accentColor: 'text-purple-500' },
  { id: 'synthesizer', name: 'Narrative Synthesizer', description: 'Generates a ready-to-send stakeholder update draft', accentColor: 'text-cyan-400' },
]

const stageText = {
  idle:        'Starting up...',
  collecting:  'Collecting data from Jira, Slack, and GitHub...',
  reconciling: 'Reconciling data across sources...',
  synthesizing:'Generating your stakeholder update...',
  done:        'Done! Redirecting to report...',
  error:       'Pipeline failed',
}

function ElapsedTimer({ startedAt }) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!startedAt) return
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [startedAt])

  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  const label = minutes > 0 ? `${minutes}m ${seconds}s` : `${elapsed}s`

  return (
    <span className="ml-3 text-sm text-[#94A3B8]">{label}</span>
  )
}

export default function AgentRunPage() {
  const { config } = useAppContext()
  const { state, start } = useAgentPipeline(config)
  const { stage, agents, startedAt } = state

  useEffect(() => {
    start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isRunning = stage !== 'idle' && stage !== 'done' && stage !== 'error'
  const isDone = stage === 'done'

  const collectors = agentDefs.slice(0, 3)
  const bottom = agentDefs.slice(3)

  return (
    <div className="min-h-screen bg-[#0F172A] page-enter">
      <NavBar workspaceName={config?.workspaceName ?? null} />

      <div className="px-8 py-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={24} className="text-[#F59E0B]" />
            <h1 className="text-2xl font-bold text-[#F1F5F9]">Running Pipeline</h1>
            {isRunning && startedAt && <ElapsedTimer startedAt={startedAt} />}
          </div>
          <p className="text-[#94A3B8]">{stageText[stage] ?? ''}</p>
        </div>

        {/* Collectors row */}
        <div className="grid grid-cols-3 gap-4">
          {collectors.map(agent => {
            const a = agents[agent.id]
            const durationMs = a.completedAt && a.startedAt ? a.completedAt - a.startedAt : null
            return (
              <AgentCard
                key={agent.id}
                name={agent.name}
                status={a.status}
                description={agent.description}
                resultSummary={a.resultSummary}
                durationMs={durationMs}
                accentColor={agent.accentColor}
              />
            )
          })}
        </div>

        {/* Arrow connector */}
        <div className="flex flex-col items-center my-1 gap-0.5 text-[#475569]">
          <div className="w-px h-4 bg-[#334155]" />
          <ChevronDown size={20} />
        </div>

        {/* Reconciler + Synthesizer row */}
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          {bottom.map(agent => {
            const a = agents[agent.id]
            const durationMs = a.completedAt && a.startedAt ? a.completedAt - a.startedAt : null
            return (
              <AgentCard
                key={agent.id}
                name={agent.name}
                status={a.status}
                description={agent.description}
                resultSummary={a.resultSummary}
                durationMs={durationMs}
                accentColor={agent.accentColor}
              />
            )
          })}
        </div>

        {/* Bottom actions */}
        {isDone && (
          <div className="mt-8 flex justify-center">
            <Link to="/">
              <Button variant="ghost" size="md">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

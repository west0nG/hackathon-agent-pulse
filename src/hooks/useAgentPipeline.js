import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchJiraSnapshot, fetchSlackDigest, fetchGithubSummary, runReconciler, runSynthesizer } from '../data/mockData'

const initialAgentState = { status: 'idle', startedAt: null, completedAt: null, resultSummary: null }

const initialState = {
  stage: 'idle',
  agents: {
    jira: { ...initialAgentState },
    slack: { ...initialAgentState },
    github: { ...initialAgentState },
    reconciler: { ...initialAgentState },
    synthesizer: { ...initialAgentState },
  },
  result: null,
  startedAt: null,
  completedAt: null,
}

export function useAgentPipeline(config) {
  const [state, setState] = useState(initialState)
  const navigate = useNavigate()

  function updateAgent(id, patch) {
    setState(s => ({ ...s, agents: { ...s.agents, [id]: { ...s.agents[id], ...patch } } }))
  }

  const start = useCallback(async () => {
    setState({ ...initialState, stage: 'collecting', startedAt: Date.now() })

    // Start all three collectors in parallel
    const now = Date.now()
    setState(s => ({
      ...s,
      stage: 'collecting',
      startedAt: now,
      agents: {
        ...s.agents,
        jira: { status: 'running', startedAt: now, completedAt: null, resultSummary: null },
        slack: { status: 'running', startedAt: now, completedAt: null, resultSummary: null },
        github: { status: 'running', startedAt: now, completedAt: null, resultSummary: null },
      }
    }))

    const cfg = config || {}
    const [jira, slack, github] = await Promise.all([
      fetchJiraSnapshot(cfg).then(r => {
        const t = Date.now()
        setState(s => ({ ...s, agents: { ...s.agents, jira: { status: 'done', startedAt: s.agents.jira.startedAt, completedAt: t, resultSummary: '5 tickets retrieved' } } }))
        return r
      }),
      fetchSlackDigest(cfg).then(r => {
        const t = Date.now()
        setState(s => ({ ...s, agents: { ...s.agents, slack: { status: 'done', startedAt: s.agents.slack.startedAt, completedAt: t, resultSummary: '12 relevant messages found' } } }))
        return r
      }),
      fetchGithubSummary(cfg).then(r => {
        const t = Date.now()
        setState(s => ({ ...s, agents: { ...s.agents, github: { status: 'done', startedAt: s.agents.github.startedAt, completedAt: t, resultSummary: '4 PRs found' } } }))
        return r
      }),
    ])

    // Reconciler
    const reconcilerStart = Date.now()
    setState(s => ({ ...s, stage: 'reconciling', agents: { ...s.agents, reconciler: { status: 'running', startedAt: reconcilerStart, completedAt: null, resultSummary: null } } }))
    const reconciled = await runReconciler(jira, slack, github)
    const reconcilerEnd = Date.now()
    setState(s => ({ ...s, agents: { ...s.agents, reconciler: { status: 'done', startedAt: reconcilerStart, completedAt: reconcilerEnd, resultSummary: '1 discrepancy flagged, 1 at-risk item' } } }))

    // Synthesizer
    const synthStart = Date.now()
    setState(s => ({ ...s, stage: 'synthesizing', agents: { ...s.agents, synthesizer: { status: 'running', startedAt: synthStart, completedAt: null, resultSummary: null } } }))
    const { draft_update, source_annotations } = await runSynthesizer(reconciled, cfg.tone)
    const synthEnd = Date.now()
    setState(s => ({
      ...s,
      stage: 'done',
      completedAt: synthEnd,
      agents: { ...s.agents, synthesizer: { status: 'done', startedAt: synthStart, completedAt: synthEnd, resultSummary: 'Draft ready' } },
      result: { draft_update, source_annotations }
    }))

    // Wait 800ms then navigate
    await new Promise(r => setTimeout(r, 800))
    navigate('/report', { state: { draft_update, source_annotations } })
  }, [config, navigate])

  const reset = useCallback(() => {
    setState(initialState)
  }, [])

  return { state, start, reset }
}

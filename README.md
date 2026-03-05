# Pulse

> Built by Hackathon Agents

## What is this?

**Pulse** is a multi-agent enterprise workflow that helps PMs at distributed engineering teams eliminate the Monday stakeholder update ritual by autonomously pulling last week's activity from Jira, Sl

## Solution

Pulse eliminates the Monday status-aggregation ritual entirely. The PM wakes up to a Slack message with a complete draft stakeholder update — what shipped, what's in progress, what's blocked, what's at risk — sourced from all three systems and ready to review and send. The time savings are immediate (45 minutes → 2 minutes of review), but the deeper value is confidence: the update reflects actual activity across Jira, Slack, and GitHub, not just what happened to be in tickets.

---

## Tech Stack

- **Framework**: React 18 + Vite
- **UI**: Tailwind CSS (via @tailwindcss/vite plugin)
- **Router**: react-router-dom v6
- **Additional Dependencies**:
  - `lucide-react` — icon set for agent status indicators, source badges, action buttons
  - `clsx` — conditional className composition for status-driven styling
- **AI/API Strategy**: All agent outputs are pre-computed mock data with simulated async delays via `setTimeout`. The agent run page animates through realistic timing (Jira fetch ~1.2s, Slack fetch ~0.9s, GitHub fetch ~0.8s, Reconciler ~1.5s, Synthesizer ~2.1s). No real API calls made. Mock data includes realistic PM names, ticket IDs, Slack messages, and GitHub PRs.

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
demo/
├── src/
│   ├── components/
│   │   ├── NavBar.jsx              # Top nav with logo, workspace name, history link
│   │   ├── AgentCard.jsx           # Single agent status tile (idle/running/done/error)
│   │   ├── StatusBadge.jsx         # Pill badge: shipped/in-progress/blocked/at-risk
│   │   ├── SourcePanel.jsx         # Expandable source annotations sidebar/drawer
│   │   ├── ReportSection.jsx       # One section of the draft (Shipped, In Progress, etc.)
│   │   ├── DiscrepancyAlert.jsx    # Inline warning card for Jira-vs-Slack conflicts
│   │   └── Button.jsx              # Reusable button with variant + loading state
│   ├── pages/
│   │   ├── SetupPage.jsx           # 5-step config wizard simulating /pulse-setup
│   │   ├── DashboardPage.jsx       # Workspace overview + "Run Now" + last report summary
│   │   ├── AgentRunPage.jsx        # Live pipeline visualization with per-agent progress
│   │   ├── ReportPage.jsx          # Draft review: four sections, sources, approve button
│   │   └── HistoryPage.jsx         # Past reports list with status and posted timestamp
│   ├── data/
│   │   └── mockData.js             # All mock types: config, snapshots, reconciled, draft
│   ├── hooks/
│   │   └── useAgentPipeline.js     # Orchestrates the staged async simulation with state machine
│   ├── utils/
│   │   └── formatters.js           # Date formatting, relative time, truncation helpers
│   ├── App.jsx                     # Router setup + AppContext provider
│   ├── main.jsx                    # Vite entry point
│   └── index.css                   # Tailwind directives + custom scrollbar styles
├── index.html
├── package.json
└── vite.config.js
```

---

*This project was built autonomously by Hackathon Agents — an AI system that discovers problems, designs products, and builds demos without human intervention.*

export const MOCK_CONFIG = {
  jira: { project_key: "FINTECH-CORE", base_url: "acme.atlassian.net" },
  slack: {
    scan_channels: ["#eng-general", "#eng-backend", "#deployments"],
    pm_user_id: "U04XK2MSP",
    stakeholder_channel_id: "C05LEADERSHIP",
  },
  github: { owner: "acme-corp", repo: "fintech-core" },
  schedule: { day: "Monday", time: "08:00", timezone: "America/New_York" },
  tone: "executive-brief",
  team_name: "Fintech Core",
  stakeholder_name: "Marcus Chen",
}

export const MOCK_JIRA_SNAPSHOT = {
  tickets: [
    { id: "FINTECH-841", title: "Auth token refresh race condition on mobile", status: "Done", assignee: "Priya Kapoor", updated_at: "2024-01-19T16:32:00Z", comments: ["merged PR #142", "deployed to prod 4:35 PM"] },
    { id: "FINTECH-847", title: "Rate limiter refactor — sliding window algorithm", status: "In Progress", assignee: "Derek Walsh", updated_at: "2024-01-13T09:10:00Z", comments: [] },
    { id: "FINTECH-839", title: "Kafka consumer lag alerting", status: "In Progress", assignee: "Sam Liu", updated_at: "2024-01-12T14:20:00Z", comments: [] },
    { id: "FINTECH-852", title: "GDPR data deletion endpoint", status: "Blocked", assignee: "Mei Zhang", updated_at: "2024-01-17T09:00:00Z", comments: ["waiting on legal sign-off — compliance review sent Tuesday"] },
    { id: "FINTECH-856", title: "OAuth 2.0 PKCE upgrade for mobile clients", status: "To Do", assignee: "Priya Kapoor", updated_at: "2024-01-15T11:00:00Z", comments: [] },
  ]
}

export const MOCK_SLACK_DIGEST = {
  messages: [
    { author: "priya.kapoor", channel: "#eng-general", timestamp: "2024-01-19T16:35:00Z", text: "shipped the auth token fix — PR #142 merged and deployed to prod", thread_replies: ["nice! monitoring now", "looks clean on my end"] },
    { author: "derek.walsh", channel: "#eng-backend", timestamp: "2024-01-19T11:00:00Z", text: "rate limiter done — waiting for Priya to review before I merge", thread_replies: [] },
    { author: "mei.zhang", channel: "#eng-general", timestamp: "2024-01-17T15:45:00Z", text: "GDPR endpoint is blocked — legal hasn't responded to the compliance review request from Tuesday", thread_replies: ["I'll ping them again", "lmk if you need anything from my end"] },
    { author: "priya.kapoor", channel: "#deployments", timestamp: "2024-01-19T16:38:00Z", text: "fintech-core v2.14.1 deployed to production — auth token fix", thread_replies: [] },
    { author: "derek.walsh", channel: "#eng-backend", timestamp: "2024-01-18T14:20:00Z", text: "rate limiter sliding window implementation is complete, PR up for review", thread_replies: ["on it", "looks good at first glance"] },
  ]
}

export const MOCK_GITHUB_SUMMARY = {
  prs: [
    { number: 142, title: "Fix auth token refresh race condition on mobile", author: "priya.kapoor", state: "merged", merged_at: "2024-01-19T16:32:00Z", review_requested_at: "2024-01-18T10:00:00Z" },
    { number: 145, title: "Rate limiter refactor — sliding window", author: "derek.walsh", state: "open", merged_at: null, review_requested_at: "2024-01-19T11:05:00Z" },
    { number: 138, title: "Kafka consumer lag alerting (WIP)", author: "sam.liu", state: "open", merged_at: null, review_requested_at: null },
    { number: 140, title: "Add OAuth 2.0 PKCE support — draft", author: "priya.kapoor", state: "open", merged_at: null, review_requested_at: null },
  ]
}

export const MOCK_RECONCILED_ACTIVITY = {
  shipped: [
    { item: "Auth token refresh fix (FINTECH-841, PR #142)", source_evidence: ["FINTECH-841 → Done (Jira)", "PR #142 merged Fri 4:32 PM (GitHub)", "'shipped the auth token fix' — @priya.kapoor, #eng-general (Slack)", "fintech-core v2.14.1 deployed — @priya.kapoor, #deployments (Slack)"] }
  ],
  in_progress: [
    { item: "Rate limiter refactor (FINTECH-847, PR #145)", status_note: "Implementation complete, PR #145 open and under review since Friday", source_evidence: ["FINTECH-847 → In Progress (Jira)", "PR #145 open, review requested Fri 11:05 AM (GitHub)", "'rate limiter done — waiting for Priya to review' — @derek.walsh, #eng-backend (Slack)"] }
  ],
  blocked: [
    { item: "GDPR data deletion endpoint (FINTECH-852)", blocker_description: "Blocked on legal compliance review — request sent Tuesday, no response received", source_evidence: ["FINTECH-852 → Blocked (Jira)", "'GDPR endpoint is blocked — legal hasn't responded' — @mei.zhang, #eng-general (Slack)"] }
  ],
  at_risk: [
    { item: "Kafka consumer lag alerting (FINTECH-839)", risk_note: "In Progress for 8 days with no Slack activity, no PR review requested — stale", source_evidence: ["FINTECH-839 → In Progress since Jan 12 (Jira, 8 days)", "No Slack mentions in #eng-general or #eng-backend (Slack)", "PR #138 open with no review requested (GitHub)"] }
  ],
  discrepancies: [
    { description: "Rate limiter completion status unclear", jira_says: "In Progress", slack_says: "Derek says implementation is complete, only waiting for code review" }
  ]
}

export const MOCK_DRAFT_UPDATE = {
  executive_summary: "Strong week for Fintech Core — auth token fix shipped to production; one blocker (GDPR endpoint, legal review) and one stale item (Kafka alerting, 8 days) need attention.",
  sections: {
    shipped: ["Auth token refresh race condition fix (FINTECH-841) — PR #142 merged and deployed to production Friday at 4:32 PM. fintech-core v2.14.1 live."],
    in_progress: ["Rate limiter refactor (FINTECH-847) — implementation complete per Derek, PR #145 open and awaiting code review. Expected to merge early this week."],
    blocked: ["GDPR data deletion endpoint (FINTECH-852) — blocked on legal compliance review. Review request sent Tuesday; no response as of Friday EOD. Mei will follow up."],
    at_risk: ["Kafka consumer lag alerting (FINTECH-839) — ticket has been In Progress for 8 days with no Slack activity and no PR review requested. Recommend sync with Sam to assess status."],
  },
  raw_text: `**Weekly Stakeholder Update — Fintech Core | Week of Jan 13–19**\n\n**Summary**: Strong week for Fintech Core — auth token fix shipped to production; one blocker (GDPR endpoint, legal review) and one stale item (Kafka alerting, 8 days) need attention.\n\n**What Shipped**\n- Auth token refresh race condition fix (FINTECH-841) — PR #142 merged and deployed to production Friday at 4:32 PM. fintech-core v2.14.1 live.\n\n**In Progress**\n- Rate limiter refactor (FINTECH-847) — implementation complete per Derek, PR #145 open and awaiting code review. Expected to merge early this week.\n\n**Blocked**\n- GDPR data deletion endpoint (FINTECH-852) — blocked on legal compliance review. Review request sent Tuesday; no response as of Friday EOD. Mei will follow up.\n\n**At Risk**\n- Kafka consumer lag alerting (FINTECH-839) — ticket has been In Progress for 8 days with no Slack activity and no PR review requested. Recommend sync with Sam to assess status.\n- Note: Rate limiter (FINTECH-847) shows "In Progress" in Jira but Slack indicates implementation is done — status may need updating.`,
}

export const MOCK_SOURCE_ANNOTATIONS = [
  { claim: "Auth token refresh race condition fix shipped Friday", evidence: ["FINTECH-841 → Done (Jira, updated Jan 19 4:32 PM)", "PR #142 merged Jan 19 4:32 PM (GitHub)", "'shipped the auth token fix — PR #142 merged and deployed to prod' — @priya.kapoor, #eng-general, Jan 19 4:35 PM (Slack)", "fintech-core v2.14.1 deployed to production — @priya.kapoor, #deployments, Jan 19 4:38 PM (Slack)"] },
  { claim: "Rate limiter implementation complete, awaiting review", evidence: ["FINTECH-847 → In Progress (Jira)", "PR #145 open, review requested Jan 19 11:05 AM (GitHub)", "'rate limiter done — waiting for Priya to review before I merge' — @derek.walsh, #eng-backend, Jan 19 11:00 AM (Slack)"] },
  { claim: "GDPR endpoint blocked on legal review since Tuesday", evidence: ["FINTECH-852 → Blocked (Jira)", "'GDPR endpoint is blocked — legal hasn't responded to the compliance review request from Tuesday' — @mei.zhang, #eng-general, Jan 17 3:45 PM (Slack)"] },
  { claim: "Kafka consumer lag alerting stale for 8 days", evidence: ["FINTECH-839 → In Progress since Jan 12 (Jira, last updated 8 days ago)", "Zero mentions of FINTECH-839, Kafka, or Sam Liu in #eng-general or #eng-backend (Slack)", "PR #138 open with no review requested (GitHub)"] },
]

export const MOCK_PAST_REPORTS = [
  { id: "report-2024-01-19", generated_at: "2024-01-22T08:00:00Z", posted_at: "2024-01-22T08:07:00Z", stakeholder_channel: "#leadership-updates", summary: "Auth token fix shipped; rate limiter and GDPR blocked in progress", item_counts: { shipped: 1, in_progress: 1, blocked: 1, at_risk: 1 } },
  { id: "report-2024-01-12", generated_at: "2024-01-15T08:00:00Z", posted_at: "2024-01-15T08:12:00Z", stakeholder_channel: "#leadership-updates", summary: "Mobile push notification refactor shipped; 3 items in progress", item_counts: { shipped: 2, in_progress: 3, blocked: 0, at_risk: 1 } },
  { id: "report-2024-01-05", generated_at: "2024-01-08T08:00:00Z", posted_at: null, stakeholder_channel: "#leadership-updates", summary: "Holiday week — minimal activity, 1 item shipped", item_counts: { shipped: 1, in_progress: 2, blocked: 1, at_risk: 0 } },
]

// Simulated async agent calls
export function fetchJiraSnapshot(config, lookbackDays = 7) {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_JIRA_SNAPSHOT), 1200))
}

export function fetchSlackDigest(config, lookbackDays = 7) {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_SLACK_DIGEST), 900))
}

export function fetchGithubSummary(config, lookbackDays = 7) {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_GITHUB_SUMMARY), 800))
}

export function runReconciler(jira, slack, github) {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_RECONCILED_ACTIVITY), 1500))
}

export function runSynthesizer(reconciled, tone) {
  return new Promise(resolve => setTimeout(() => resolve({ draft_update: MOCK_DRAFT_UPDATE, source_annotations: MOCK_SOURCE_ANNOTATIONS }), 2100))
}

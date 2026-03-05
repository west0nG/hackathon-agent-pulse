import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity } from 'lucide-react'
import { useAppContext } from '../App'
import Button from '../components/Button'

const STEPS = [
  {
    title: "What's your Jira project key?",
    subtitle: "We'll scan tickets from this project",
    placeholder: "FINTECH-CORE",
    field: 'jira',
  },
  {
    title: "Which Slack channels should we monitor?",
    subtitle: "Comma-separated, e.g. #eng-general, #deployments",
    placeholder: "#eng-general, #eng-backend",
    field: 'slack_channels',
  },
  {
    title: "What's your GitHub repo?",
    subtitle: "Format: owner/repo",
    placeholder: "acme-corp/fintech-core",
    field: 'github',
  },
  {
    title: "Where should we post stakeholder updates?",
    subtitle: "The Slack channel for your leadership updates",
    placeholder: "#leadership-updates",
    field: 'stakeholder',
  },
  {
    title: "What time should we run?",
    subtitle: "We'll generate your draft before you start work",
    placeholder: "America/New_York",
    field: 'schedule',
  },
]

function StepIndicator({ currentStep, totalSteps }) {
  return (
    <div className="flex items-center gap-2 justify-center mb-8">
      {Array.from({ length: totalSteps }).map((_, i) => {
        let bg
        if (i < currentStep) bg = '#22C55E'
        else if (i === currentStep) bg = '#2563EB'
        else bg = '#334155'
        return (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === currentStep ? 28 : 10,
              height: 10,
              backgroundColor: bg,
            }}
          />
        )
      })}
    </div>
  )
}

function SetupField({ label, subtitle, value, onChange, placeholder, error }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[#F1F5F9] text-sm font-medium">{label}</label>
      {subtitle && <p className="text-[#64748B] text-xs">{subtitle}</p>}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full bg-[#293548] border border-[#334155] text-[#F1F5F9] placeholder-[#64748B] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-colors"
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

export default function SetupPage() {
  const navigate = useNavigate()
  const { setConfig } = useAppContext()

  const [step, setStep] = useState(0)
  const [values, setValues] = useState({
    jira: '',
    slack_channels: '',
    github: '',
    stakeholder: '',
    timezone: '',
    time: '08:00',
  })

  const currentStep = STEPS[step]
  const isLastStep = step === STEPS.length - 1

  function getValue() {
    if (step === 4) return values.timezone
    return values[currentStep.field]
  }

  function isCurrentStepValid() {
    if (step === 4) return values.timezone.trim() !== '' && values.time.trim() !== ''
    return getValue().trim() !== ''
  }

  function handleNext() {
    if (!isCurrentStepValid()) return
    if (isLastStep) {
      handleFinish()
    } else {
      setStep((s) => s + 1)
    }
  }

  function handleBack() {
    if (step > 0) setStep((s) => s - 1)
  }

  function handleFinish() {
    const cfg = {
      jira: {
        project_key: values.jira.trim(),
        base_url: 'acme.atlassian.net',
      },
      slack: {
        scan_channels: values.slack_channels.split(',').map((s) => s.trim()).filter(Boolean),
        pm_user_id: 'U04XK2MSP',
        stakeholder_channel_id: values.stakeholder.trim(),
      },
      github: {
        owner: values.github.split('/')[0] || '',
        repo: values.github.split('/')[1] || '',
      },
      schedule: {
        day: 'Monday',
        time: values.time.trim(),
        timezone: values.timezone.trim(),
      },
      tone: 'executive-brief',
      team_name: 'Fintech Core',
      stakeholder_name: 'Marcus Chen',
    }
    localStorage.setItem('pulse_config', JSON.stringify(cfg))
    setConfig(cfg)
    navigate('/')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleNext()
  }

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col page-enter">
      <div className="flex-1 flex items-start justify-center pt-20 px-4">
        <div className="w-full max-w-lg bg-[#1E293B] border border-[#334155] rounded-2xl p-8">
          {/* Header */}
          <div className="flex flex-col items-center mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
                <Activity size={18} className="text-white" />
              </div>
              <span className="text-[#F1F5F9] text-lg font-bold tracking-tight">Pulse</span>
            </div>
            <h1 className="text-[#F1F5F9] text-2xl font-bold text-center">Let's get you set up</h1>
            <p className="text-[#94A3B8] text-sm text-center mt-1">
              Connect your tools once. Get automated updates every Monday.
            </p>
          </div>

          {/* Step Indicator */}
          <StepIndicator currentStep={step} totalSteps={STEPS.length} />

          {/* Step Content */}
          <div className="mb-8">
            <div className="mb-5">
              <h2 className="text-[#F1F5F9] text-base font-semibold">{currentStep.title}</h2>
              <p className="text-[#94A3B8] text-sm mt-0.5">{currentStep.subtitle}</p>
            </div>

            {step === 4 ? (
              <div className="flex flex-col gap-4">
                <SetupField
                  label="Timezone"
                  value={values.timezone}
                  onChange={(v) => setValues((prev) => ({ ...prev, timezone: v }))}
                  placeholder="America/New_York"
                />
                <SetupField
                  label="Time"
                  value={values.time}
                  onChange={(v) => setValues((prev) => ({ ...prev, time: v }))}
                  placeholder="08:00"
                />
              </div>
            ) : (
              <SetupField
                label={currentStep.title}
                value={values[currentStep.field]}
                onChange={(v) =>
                  setValues((prev) => ({ ...prev, [currentStep.field]: v }))
                }
                placeholder={currentStep.placeholder}
                onKeyDown={handleKeyDown}
              />
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-3">
            <Button
              variant="secondary"
              onClick={handleBack}
              disabled={step === 0}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={!isCurrentStepValid()}
              className="flex-1"
            >
              {isLastStep ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

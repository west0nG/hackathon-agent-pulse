import { CheckCircle, XCircle, Loader2, Circle } from 'lucide-react'
import clsx from 'clsx'
import { formatDuration } from '../utils/formatters'

export default function AgentCard({ name, status, description, resultSummary = null, durationMs = null, accentColor = 'text-blue-400' }) {
  const borders = {
    idle: 'border-[#334155]',
    running: 'border-[#2563EB] shadow-[0_0_16px_rgba(37,99,235,0.4)]',
    done: 'border-[#22C55E]',
    error: 'border-[#EF4444]',
  }

  const icons = {
    idle: <Circle size={20} className="text-[#64748B]" />,
    running: <Loader2 size={20} className={clsx('animate-spin', accentColor)} />,
    done: <CheckCircle size={20} className="text-[#22C55E]" />,
    error: <XCircle size={20} className="text-[#EF4444]" />,
  }

  return (
    <div className={clsx('bg-[#1E293B] border rounded-lg p-5 transition-all duration-300', borders[status])}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex-shrink-0">{icons[status]}</div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-[#F1F5F9]">{name}</h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">{description}</p>
          {status === 'done' && resultSummary && (
            <p className="text-xs text-[#22C55E] mt-1.5 font-medium">{resultSummary}</p>
          )}
          {status === 'done' && durationMs != null && (
            <p className="text-xs text-[#64748B] mt-0.5">{formatDuration(durationMs)}</p>
          )}
        </div>
      </div>
    </div>
  )
}

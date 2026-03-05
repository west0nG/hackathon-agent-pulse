import clsx from 'clsx'

const borderColors = {
  shipped:     'border-l-[#22C55E]',
  'in-progress':'border-l-[#F59E0B]',
  blocked:     'border-l-[#EF4444]',
  'at-risk':   'border-l-red-400',
}

export default function ReportSection({ title, items = [], status, onItemClick }) {
  if (!items.length) return null
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-[#94A3B8] uppercase tracking-wide mb-3">{title}</h3>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div
            key={i}
            onClick={() => onItemClick && onItemClick(item)}
            className={clsx(
              'bg-[#1E293B] border-l-2 rounded-r-xl p-4 cursor-pointer hover:bg-[#293548] transition-colors duration-150',
              borderColors[status]
            )}
          >
            <p className="text-sm text-[#F1F5F9]">{item.item}</p>
            {item.note && <p className="text-xs text-[#94A3B8] mt-1">{item.note}</p>}
            {item.status_note && <p className="text-xs text-[#94A3B8] mt-1">{item.status_note}</p>}
            {item.blocker_description && <p className="text-xs text-[#EF4444] mt-1">{item.blocker_description}</p>}
            {item.risk_note && <p className="text-xs text-amber-400 mt-1">{item.risk_note}</p>}
            {item.source_evidence && item.source_evidence.length > 0 && (
              <p className="text-xs text-[#64748B] mt-1.5">{item.source_evidence.length} source{item.source_evidence.length !== 1 ? 's' : ''}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

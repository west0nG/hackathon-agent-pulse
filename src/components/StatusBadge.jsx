import clsx from 'clsx'

const config = {
  shipped:     { label: 'Shipped',      bg: 'bg-green-500/10',  text: 'text-[#22C55E]',  border: 'border-green-500/20' },
  'in-progress':{ label: 'In Progress', bg: 'bg-amber-500/10',  text: 'text-[#F59E0B]',  border: 'border-amber-500/20' },
  blocked:     { label: 'Blocked',      bg: 'bg-red-500/10',    text: 'text-[#EF4444]',  border: 'border-red-500/20' },
  'at-risk':   { label: 'At Risk',      bg: 'bg-red-900/20',    text: 'text-red-300',    border: 'border-red-800/30' },
}

export default function StatusBadge({ status, size = 'md', count = null }) {
  const c = config[status] || config['in-progress']
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'
  return (
    <span className={clsx('inline-flex items-center gap-1 rounded-full border font-medium', c.bg, c.text, c.border, sizeClass)}>
      {c.label}
      {count != null && <span className="ml-0.5">({count})</span>}
    </span>
  )
}

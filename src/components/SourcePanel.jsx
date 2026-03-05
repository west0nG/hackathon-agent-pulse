import { X } from 'lucide-react'
import clsx from 'clsx'

export default function SourcePanel({ annotations = [], open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />}
      <div className={clsx(
        'fixed top-0 right-0 h-full w-96 z-50 bg-[#1E293B] border-l border-[#334155] shadow-[0_8px_32px_rgba(0,0,0,0.6)] transition-transform duration-300 flex flex-col',
        open ? 'translate-x-0' : 'translate-x-full'
      )}>
        <div className="flex items-center justify-between p-5 border-b border-[#334155]">
          <h2 className="text-sm font-semibold text-[#F1F5F9]">Source Evidence</h2>
          <button onClick={onClose} className="text-[#64748B] hover:text-[#F1F5F9] hover:bg-[#293548] transition-colors duration-150 rounded-md p-1 -mr-1">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {annotations.length === 0 && (
            <p className="text-sm text-[#64748B]">Click an item in the report to see its source evidence.</p>
          )}
          {annotations.map((ann, i) => (
            <div key={i}>
              <p className="text-xs font-semibold text-[#94A3B8] mb-2">{ann.claim}</p>
              <ul className="space-y-1">
                {ann.evidence.map((e, j) => (
                  <li key={j} className="text-xs text-[#F1F5F9] flex gap-2">
                    <span className="text-[#2563EB] flex-shrink-0">•</span>
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

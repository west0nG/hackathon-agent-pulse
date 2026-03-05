import clsx from 'clsx'

export default function Button({ variant = 'primary', size = 'md', loading = false, disabled = false, onClick, children, className = '' }) {
  const base = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0F172A] cursor-pointer'
  const variants = {
    primary: 'bg-[#2563EB] text-white hover:bg-[#1D4ED8] focus:ring-[#2563EB] disabled:opacity-50',
    secondary: 'bg-[#1E293B] text-[#F1F5F9] border border-[#334155] hover:bg-[#293548] focus:ring-[#334155]',
    ghost: 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E293B] focus:ring-[#334155]',
    danger: 'bg-[#EF4444] text-white hover:bg-red-600 focus:ring-[#EF4444] disabled:opacity-50',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2',
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(base, variants[variant], sizes[size], className)}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  )
}

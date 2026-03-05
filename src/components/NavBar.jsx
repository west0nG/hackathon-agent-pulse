import { Link, useLocation } from 'react-router-dom'
import { Activity } from 'lucide-react'
import clsx from 'clsx'

export default function NavBar({ workspaceName = null }) {
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 bg-[#0F172A] border-b border-[#334155] px-8 h-14 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 text-[#F1F5F9] font-semibold text-lg no-underline">
        <Activity className="text-[#2563EB]" size={20} />
        Pulse
      </Link>
      {workspaceName && (
        <span className="text-[#94A3B8] text-sm hidden sm:block">{workspaceName}</span>
      )}
      <div className="flex items-center gap-5">
        <Link
          to="/"
          className={clsx(
            'text-sm no-underline transition-colors duration-150',
            location.pathname === '/'
              ? 'text-[#F1F5F9] border-b-2 border-[#2563EB] pb-0.5'
              : 'text-[#94A3B8] hover:text-[#F1F5F9]'
          )}
        >
          Dashboard
        </Link>
        <Link
          to="/history"
          className={clsx(
            'text-sm no-underline transition-colors duration-150',
            location.pathname === '/history'
              ? 'text-[#F1F5F9] border-b-2 border-[#2563EB] pb-0.5'
              : 'text-[#94A3B8] hover:text-[#F1F5F9]'
          )}
        >
          History
        </Link>
      </div>
    </nav>
  )
}

interface HeaderProps {
  onToggleSidebar?: () => void
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="h-14 sm:h-16 border-b border-slate-200/80 bg-white/90 backdrop-blur-xs px-4 sm:px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Mobile Sidebar Toggle Button */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
          aria-label="Toggle Capabilities Menu"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Soft Circular Logo */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-900 text-slate-100 flex items-center justify-center font-bold text-xs tracking-wider border border-slate-700/80 shadow-sm">
          L
        </div>
        
        {/* Title & Subtitle */}
        <div className="flex items-baseline gap-1.5 sm:gap-2.5">
          <h1 className="text-sm font-semibold text-slate-900 tracking-tight">Ledger AI</h1>
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">
            v1.0
          </span>
          <span className="hidden sm:inline text-slate-300 text-xs">•</span>
          <p className="hidden sm:block text-xs text-slate-500">Minimalist Financial & Expense Assistant</p>
        </div>
      </div>
    </header>
  )
}

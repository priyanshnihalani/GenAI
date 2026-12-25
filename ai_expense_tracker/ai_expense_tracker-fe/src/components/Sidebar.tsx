import type { Capability } from '../types/chat'

const CAPABILITIES: Capability[] = [
  {
    title: 'Log & Track Expenses',
    desc: 'Record single or multiple transactions with date, category, and notes.'
  },
  {
    title: 'Analyze Spending',
    desc: 'Query historical data, filter by categories, or calculate monthly totals.'
  },
  {
    title: 'Data Visualization',
    desc: 'Generate monthly breakdown charts and spending summaries.'
  }
]

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/10 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Navigation */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-72 sm:w-[280px] border-r border-slate-100 bg-slate-50/50 p-4 sm:p-5 
          flex flex-col justify-between shrink-0
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0 shadow-2xl lg:shadow-none' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div>
          <div className="flex items-center justify-between mb-6 px-1">
            <div>
              <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Capabilities
              </h2>
            </div>
            {/* Close Button for Mobile Drawer */}
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-full transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-2">
            {CAPABILITIES.map((cap, i) => (
              <div 
                key={i} 
                className="p-3.5 rounded-2xl border border-transparent hover:border-slate-200 hover:bg-white transition-all cursor-default"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <h3 className="text-[13px] font-medium text-slate-800">{cap.title}</h3>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed pl-3.5">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-100 mt-6">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
            System Info
          </span>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Powered by SQLite & LangGraph. Enter natural queries to query or mutate records.
          </p>
        </div>
      </aside>
    </>
  )
}

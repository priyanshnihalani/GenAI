import type { Message } from "../types/chat"

interface ChatInputProps {
  input?: Message
  setInput: (value: Message) => void
  onSend?: () => void
}

export default function ChatInput({ input, setInput, onSend }: ChatInputProps) {
  return (
    <div className="p-4 sm:p-6 pb-6 sm:pb-8 bg-gradient-to-t from-white via-white to-transparent shrink-0 relative z-10">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex gap-2 bg-slate-50 p-1.5 sm:p-2 rounded-full border border-slate-200/80 shadow-sm focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-900/5 transition-all">
          <input
            type="text"
            value={input?.content || ''}
            onChange={(e) => setInput(
              {
              id: Date.now().toString(),
              role: 'user',
              content: e.target.value as string || '',
              timestamp: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
              })
            })}
            onKeyDown={(e) => e.key === 'Enter' ? onSend() : null}
            placeholder="Message Ledger..."
            className="flex-1 px-4 sm:px-5 py-2 sm:py-2.5 text-sm bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onSend}
            disabled={!input?.content}
            className="px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-100 rounded-full transition-colors cursor-pointer shrink-0"
          >
            Send
          </button>
        </div>
        <div className="flex items-center justify-center px-2 mt-2 sm:mt-3">
          <span className="text-[10px] text-slate-400">
            Press <kbd className="px-1 py-0.5 text-[9px] font-mono bg-slate-100 border border-slate-200 text-slate-500 rounded">Enter</kbd> to submit
          </span>
        </div>
      </div>
    </div>
  )
}

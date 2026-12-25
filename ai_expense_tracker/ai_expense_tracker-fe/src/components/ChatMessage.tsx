import type { Message } from '../types/chat'
import ExpenseChart from './ExpenseChart'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { useState } from 'react'

interface ChatMessageProps {
  message: Message
  onQuickReply?: (text: string) => void
}

export default function ChatMessage({ message, onQuickReply }: ChatMessageProps) {
  const isUser = message.role === 'user'
  const [replied, setReplied] = useState(false)

  const handleAction = (text: string) => {
    if (onQuickReply && !replied) {
      setReplied(true)
      onQuickReply(text)
    }
  }

  return (
    <div className={`flex gap-2.5 sm:gap-3 max-w-3xl mx-auto w-full ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar Badge */}
      <div 
        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full shrink-0 flex items-center justify-center text-[11px] sm:text-xs font-bold border ${
          isUser 
            ? 'bg-slate-900 text-slate-100 border-slate-800 shadow-sm' 
            : 'bg-white text-slate-800 border-slate-200 shadow-sm'
        }`}
      >
        {isUser ? 'U' : 'L'}
      </div>

      {/* Message Content & Header */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-xl w-full`}>
        <div className="flex items-center gap-2 mb-1 px-1">
          <span className="text-xs font-medium text-slate-600">
            {isUser ? 'You' : 'Ledger'}
          </span>
          <span className="text-[10px] text-slate-300">•</span>
          <span className="text-[10px] text-slate-400 font-medium">{message.timestamp}</span>
        </div>

        <div
          className={`text-[15px] leading-relaxed px-5 py-3.5 rounded-[20px] border ${
            isUser
              ? 'bg-slate-900 text-white border-slate-800 rounded-tr-[4px] shadow-sm'
              : 'bg-white text-slate-800 border-slate-200/90 rounded-tl-[4px] shadow-sm'
          }`}
        >
          <ReactMarkdown
            components={{
              p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
              strong: ({node, ...props}) => <strong className="font-semibold" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-2" {...props} />,
              ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-2" {...props} />,
              li: ({node, ...props}) => <li className="mb-1" {...props} />,
              h1: ({node, ...props}) => <h1 className="text-xl font-bold mb-2 mt-4 first:mt-0" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-lg font-bold mb-2 mt-4 first:mt-0" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-base font-bold mb-2 mt-3 first:mt-0" {...props} />,
              table: ({node, ...props}) => <div className="overflow-x-auto my-4"><table className="w-full text-left text-sm border-collapse" {...props} /></div>,
              thead: ({node, ...props}) => <thead className="bg-slate-100/50" {...props} />,
              th: ({node, ...props}) => <th className="px-4 py-2 font-semibold text-slate-700 border-b border-slate-200" {...props} />,
              td: ({node, ...props}) => <td className="px-4 py-2 border-b border-slate-100" {...props} />,
            }}
            remarkPlugins={[remarkGfm]}
          >
            {message.content}
          </ReactMarkdown>
        </div>

        {message.ui && message.ui.type !== 'confirmation' && (
          <div className="w-full mt-2">
            <ExpenseChart type={message.ui.type} data={message.ui.data} />
          </div>
        )}

        {message.ui && message.ui.type === 'confirmation' && onQuickReply && !replied && (
          <div className="w-full mt-3 flex gap-2">
            <button 
              onClick={() => handleAction('yes')}
              className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors"
            >
              Yes, confirm
            </button>
            <button 
              onClick={() => handleAction('no')}
              className="px-4 py-2 bg-white text-slate-700 text-sm font-semibold border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              No, cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

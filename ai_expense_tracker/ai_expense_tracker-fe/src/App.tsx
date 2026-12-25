import { useState, useRef, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ChatMessage from './components/ChatMessage'
import ChatInput from './components/ChatInput'
import type { Message } from './types/chat'
import { fetchEventSource } from '@microsoft/fetch-event-source'


export default function App() {
  const [messages, setMessage] = useState<Message[]>([])
  const [input, setInput] = useState<Message>()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    console.log(messages)
    scrollToBottom()
  }, [messages])


  const handleSubmit = (overrideText?: string | any) => {
    // If overrideText is passed but it's an event object (e.g. from onClick), ignore it
    const actualOverrideText = typeof overrideText === 'string' ? overrideText : undefined;
    const textToSend = actualOverrideText || input?.content;
    if (!textToSend) return;

    // 1. Add the user's message to the chat
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setMessage((prev) => [...prev, userMessage])

    // 2. Clear the input box immediately
    setInput({
      id: Date.now().toString(),
      role: 'user',
      content: '',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    })

    // 3. Fetch the AI's response
    fetchEventSource('http://localhost:3000/chat', {
      onmessage(event) {
        console.log("Received event from server!", event)
        try {
          const data = JSON.parse(event.data)
          setMessage((prev) => {
            const newMessages = [...prev]
            const lastMessageIndex = newMessages.length - 1

            if (newMessages.length > 0 && newMessages[lastMessageIndex].id === data.id) {
              newMessages[lastMessageIndex] = {
                ...newMessages[lastMessageIndex],
                content: newMessages[lastMessageIndex].content + (data.content || ""),
                ui: data.ui || newMessages[lastMessageIndex].ui
              }
            } else {
              // Otherwise it's a new message
              newMessages.push(data)
            }
            return newMessages
          })
        } catch (e) {
          console.error("Failed to parse event data:", e)
        }
      },
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: textToSend,
      }),
      onerror(err) {
        console.error('Connection error:', err)
      }
    })
  }

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-hidden">
      {/* 1. Top Bar Navigation / Header */}
      <Header onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />

      {/* 2. Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden w-full relative">
        {/* Sidebar Capabilities Drawer */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Primary Chat Column */}
        <main className="flex-1 flex flex-col bg-white min-w-0 relative">
          {/* Scrollable Message List */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto px-4 text-center mt-10 sm:mt-20">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-2xl sm:text-3xl mb-6 shadow-sm border border-slate-800">
                  L
                </div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">Ledger AI</h1>
                <p className="text-slate-500 mb-8 max-w-md">Your intelligent expense tracker. Add, manage, and visualize your daily spending seamlessly.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl text-left">
                  <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer">
                    <p className="text-[13px] font-medium text-slate-700">Add an expense</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">"Spent $20 on lunch today"</p>
                  </div>
                  <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer">
                    <p className="text-[13px] font-medium text-slate-700">Generate a chart</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">"Show my expenses for last week"</p>
                  </div>
                  <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer">
                    <p className="text-[13px] font-medium text-slate-700">Update records</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">"Change my lunch expense to $25"</p>
                  </div>
                  <div className="p-4 border border-slate-100 bg-slate-50/50 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer">
                    <p className="text-[13px] font-medium text-slate-700">Get insights</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">"How much did I spend on food?"</p>
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} onQuickReply={(text) => handleSubmit(text)} />
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sticky Centered Input Controls */}
          <div className="shrink-0 w-full">
            <ChatInput input={input} setInput={setInput} onSend={handleSubmit} />
          </div>
        </main>
      </div>
    </div>
  )
}

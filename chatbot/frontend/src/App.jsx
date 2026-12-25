import { useMemo } from 'react'
import { useState, useEffect } from 'react'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [threadId, setThreadId] = useState('')
  const [isLimitReached, setIsLimitReached] = useState(false)
  const [limitMessage, setLimitMessage] = useState('')

  const handleEnter = (e) => {
    if (e.key === 'Enter' && !loading && !isLimitReached) {
      sendMessage()
    }
  }

  const loadingMessages = useMemo(() => [
    "Thinking...",
    "Reasoning...",
    "Connecting the dots...",
    "Searching memory...",
    "Crunching data...",
    "Analyzing context...",
    "Generating response...",
    "Polishing the answer...",
    "Finalizing..."
  ], [])

  const sendMessage = () => {
    const message = input.trim()
    if (!message) return

    setInput('')

    const newMessages = [...messages, { text: message, sender: 'user' }]
    setMessages(newMessages)
    setLoading(true)

    fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message, threadId }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          if (errorData.maxCalls) {
             const error = new Error(errorData.message);
             error.maxCalls = errorData.maxCalls;
             throw error;
          }
          throw new Error(`Sorry!! I'm not able to understand you. Please try again`);
        }
        return res.json();
      })
      .then((data) => {
        setMessages((prev) => [
          ...prev,
          { text: data.message, sender: "bot" },
        ]);
      })
      .catch((err) => {
        if (err.maxCalls) {
          setIsLimitReached(true);
          setLimitMessage(err.message);
        } else {
          setMessages((prev) => [
            ...prev,
            {
              text: err.message,
              sender: "bot",
              error: true,
            },
          ]);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    })
  }, [messages])

  useEffect(() => {
    const threadId = localStorage.getItem("threadId")
    if (threadId) {
      setThreadId(threadId)
    } else {
      const newThreadId = Math.random().toString(36).substring(2, 15)
      setThreadId(newThreadId)
      localStorage.setItem("threadId", newThreadId)
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-neutral-900 text-white relative">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-neutral-900 h-16 border-b border-neutral-800 flex items-center px-8">
        <h1 className="text-xl font-bold">ChatDPT</h1>
      </header>

      {/* Chat Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col pb-32 pt-4">
        {/* Messages */}
        <div className="px-4 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
              <div className={`${msg?.error
                ? 'bg-red-500 text-white'
                : msg.sender === 'user'
                  ? 'bg-neutral-700 text-white'
                  : 'bg-neutral-800 border border-neutral-700 text-white'
                } px-5 py-3 rounded-3xl max-w-[70%] break-words`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        {loading && (
          <p className='font-semibold text-left px-5'>{loadingMessages[Math.floor(Math.random() * loadingMessages.length)]}</p>
        )}
      </main>

      {/* Limit Reached Modal */}
      {isLimitReached && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-neutral-800 p-8 rounded-2xl max-w-sm w-full mx-4 text-center shadow-xl border border-neutral-700">
            <h2 className="text-xl font-bold mb-4 text-white">Limit Reached</h2>
            <p className="text-neutral-300 mb-6">{limitMessage}</p>
            <button 
              onClick={() => setIsLimitReached(false)} 
              className="bg-white cursor-pointer text-black px-6 py-2 rounded-full font-medium hover:bg-neutral-200 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Input fixed at the bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-neutral-900 bg-opacity-95 p-5">
        <div className="max-w-4xl mx-auto flex items-center gap-3 bg-neutral-800 border border-neutral-700 rounded-full p-2 shadow-lg shadow-neutral-900/50">
          <input
            type="text"
            value={isLimitReached ? '' : input}
            onChange={(e) => setInput(isLimitReached ? '' : e.target.value)}
            onKeyPress={handleEnter}
            disabled={loading}
            placeholder={isLimitReached ? "Limit reached..." : "Ask anything..."}
            className="flex-1 bg-transparent px-4 py-2 outline-none text-white placeholder-neutral-400 disabled:opacity-50"
          />
          <button
            onClick={sendMessage}
            disabled={loading || isLimitReached || !input.trim()}
            className="bg-white cursor-pointer text-black px-6 py-2 rounded-full hover:bg-neutral-200 transition font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

export default App

import React, { useState } from 'react';
import { Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { apiService } from '../api/apiService';

interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  decision?: {
    id: string;
    text: string;
    options: { label: string; action: string }[];
  };
}

const Chat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'agent',
      content: 'Hello! I am your supervision agent. How can I assist you today?',
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await apiService.sendMessage(userMsg.content);
      
      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: response.response || 'No response',
      };

      if (response.status === 'waiting_for_approval') {
        let toolName = 'Unknown Action';
        if (response.pending_tools && response.pending_tools.length > 0) {
          toolName = response.pending_tools[0].name;
        }

        agentMsg.decision = {
          id: `dec-${Date.now()}`,
          text: `Approval needed for: ${toolName}`,
          options: [
            { label: 'Approve', action: 'approve' },
            { label: 'Reject', action: 'reject' }
          ]
        };
      }

      setMessages(prev => [...prev, agentMsg]);
      setIsLoading(false);
      
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'agent',
        content: 'Sorry, I encountered an error communicating with the backend.'
      }]);
    }
  };

  const handleDecision = async (messageId: string, decisionId: string, action: string) => {
    // Remove the decision from the message to show it was handled
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        return { ...msg, decision: undefined, content: `${msg.content}\n\n*(You selected: ${action})*` };
      }
      return msg;
    }));

    setIsLoading(true);
    try {
      const response = await apiService.respondToDecision(action);
      
      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: response.response || 'Action processed.',
      };

      if (response.status === 'waiting_for_approval') {
        let toolName = 'Unknown Action';
        if (response.pending_tools && response.pending_tools.length > 0) {
          toolName = response.pending_tools[0].name;
        }

        agentMsg.decision = {
          id: `dec-${Date.now()}`,
          text: `Approval needed for: ${toolName}`,
          options: [
            { label: 'Approve', action: 'approve' },
            { label: 'Reject', action: 'reject' }
          ]
        };
      }

      setMessages(prev => [...prev, agentMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'agent',
        content: 'Sorry, I encountered an error communicating with the backend.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="h-14 flex items-center px-4 border-b border-gray-200">
        <h1 className="font-medium text-sm">Supervision Agent</h1>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:px-48 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-2xl px-4 py-3 rounded-2xl text-sm ${
              msg.role === 'user' ? 'bg-gray-100 text-gray-900' : 'bg-white border border-gray-100 shadow-sm'
            }`}>
              <div className="prose prose-sm prose-gray max-w-none leading-relaxed break-words">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
              
              {/* Decision UI */}
              {msg.decision && (
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <p className="text-xs font-medium text-gray-500 mb-2">{msg.decision.text}</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.decision.options.map(opt => (
                      <button
                        key={opt.action}
                        onClick={() => handleDecision(msg.id, msg.decision!.id, opt.action)}
                        className="px-3 py-1.5 text-xs font-medium bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-2xl px-4 py-3 rounded-2xl text-sm bg-white border border-gray-100 shadow-sm">
              <div className="flex gap-1 items-center h-4">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-100 p-4 lg:px-48 bg-white">
        <div className="relative max-w-3xl mx-auto flex items-end shadow-sm border border-gray-300 rounded-xl bg-white focus-within:ring-1 focus-within:ring-black focus-within:border-black overflow-hidden">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Message supervision agent..."
            className="w-full max-h-32 min-h-[44px] py-3 pl-4 pr-12 resize-none outline-none text-sm bg-transparent"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 bottom-2 p-1.5 text-white bg-black rounded-lg hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
        <div className="text-center mt-2">
          <span className="text-[10px] text-gray-400">Supervision agent can make mistakes. Verify important decisions.</span>
        </div>
      </div>
    </div>
  );
};

export default Chat;

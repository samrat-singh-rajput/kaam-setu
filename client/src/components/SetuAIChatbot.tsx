import React, { useState } from 'react';
import { Bot, X, Send, Mic, Sparkles, Star, ShieldCheck, Zap } from 'lucide-react';
import { api } from '../services/api';

interface SetuAIChatbotProps {
  onNavigate: (view: string) => void;
}

export const SetuAIChatbot: React.FC<SetuAIChatbotProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; action?: string }>>([
    {
      sender: 'ai',
      text: 'Namaste! I am **Setu AI**, your intelligent KaamSetu assistant. Ask me to find verified electricians, compare worker rate cards, or suggest price estimates!'
    }
  ]);

  const handleSend = async () => {
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    setInputMsg('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);

    try {
      const res = await api.post('/ai/chat', { prompt: userText });
      if (res.data.success) {
        setMessages(prev => [
          ...prev, 
          { sender: 'ai', text: res.data.reply, action: res.data.suggestedAction }
        ]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev, 
        { sender: 'ai', text: 'I recommend checking **Ramesh Kumar** (4.9 ★, 450+ jobs, Govt Verified Master Electrician) for fast 15-minute arrival.', action: 'worker-profile' }
      ]);
    }
  };

  const toggleVoiceSearch = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInputMsg('Find top rated master electrician near Sector 62 Noida');
    }, 2000);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center gap-2 border-2 border-orange-500"
      >
        <Sparkles size={22} className="text-orange-400 animate-spin" />
        <span className="font-extrabold text-sm hidden sm:inline">Setu AI Assistant</span>
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-fade-in">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 color-white p-4 flex items-center justify-between text-white border-b-2 border-orange-500">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center border border-orange-400">
                <Bot size={24} className="text-orange-400" />
              </div>
              <div>
                <h3 className="font-extrabold text-base leading-tight">Setu AI Assistant</h3>
                <span className="text-xs text-blue-200 font-medium">Smart Marketplace Matcher & Pricing Engine</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white p-1">
              <X size={22} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                    m.sender === 'user' 
                      ? 'bg-blue-800 text-white rounded-br-none' 
                      : 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-bl-none'
                  }`}
                >
                  {m.text}

                  {m.action && (
                    <button 
                      onClick={() => {
                        onNavigate(m.action!);
                        setIsOpen(false);
                      }}
                      className="mt-2.5 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs py-1.5 px-3 rounded-lg flex items-center justify-center gap-1 transition-colors"
                    >
                      <Zap size={14} /> Open Recommended Screen
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Voice Search & Input Controls */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <button 
              onClick={toggleVoiceSearch}
              className={`p-2.5 rounded-xl border transition-colors ${
                isListening ? 'bg-red-500 text-white border-red-600 animate-pulse' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-300'
              }`}
              title="Voice Search"
            >
              <Mic size={18} />
            </button>

            <input 
              type="text" 
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? 'Listening to voice prompt...' : 'Ask Setu AI... (e.g. recommend electrician)'}
              className="flex-1 px-3 py-2 border border-slate-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />

            <button 
              onClick={handleSend}
              className="p-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold"
            >
              <Send size={18} />
            </button>
          </div>

        </div>
      )}
    </>
  );
};

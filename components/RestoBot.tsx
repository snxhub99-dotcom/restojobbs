
import React, { useState, useRef, useEffect } from 'react';
import { chatWithRestoBot } from '../geminiService';
import { ChatMessage } from '../types';

const RestoBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'bot', text: 'Greetings from Resto Jobs. I am your premium recruitment concierge. How may I assist your establishment today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const botReply = await chatWithRestoBot(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botReply }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="glass w-[350px] h-[500px] flex flex-col shadow-2xl rounded-sm border-gold/30">
          {/* Header */}
          <div className="p-4 border-b border-gold/20 flex justify-between items-center bg-gold/5">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gold rounded-full animate-ping" />
              <span className="font-serif font-bold text-gold tracking-widest">RESTO BOT</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-sm text-sm ${
                  m.role === 'user' 
                  ? 'bg-gold/20 text-gold border border-gold/30' 
                  : 'bg-white/5 text-gray-300'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-3 rounded-sm text-gold animate-pulse">Bot is thinking...</div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gold/20">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about fees, jobs..."
                className="flex-grow bg-black/50 border border-gold/20 p-2 text-white text-sm outline-none focus:border-gold"
              />
              <button 
                onClick={handleSend}
                className="bg-gold p-2 text-black hover:bg-gold-light transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-black border border-gold text-gold p-4 rounded-full shadow-2xl hover:bg-gold hover:text-black transition-all active:scale-95 group"
        >
          <div className="flex items-center space-x-2">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
              RestoBot Concierge
            </span>
          </div>
        </button>
      )}
    </div>
  );
};

export default RestoBot;

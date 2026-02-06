
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { MessageSquare, Send, Bot, User, Loader2, Sparkles, Activity } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am the QA-Nexus Lead Architect. How can I assist you with your automation strategy, framework selection, or logic challenges today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = geminiService.createChat();
    }
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input || loading) return;

    const userMessage = { role: 'user', text: input } as Message;
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const result = await chatRef.current.sendMessageStream({ message: input });
      let modelText = '';
      
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
        modelText += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: modelText };
          return newMessages;
        });
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: 'I apologize, but I encountered a logical break in my reasoning engine. Please rephrase your query.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <Bot size={16} className="text-indigo-600" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Neural Node: Assistant 3.1</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">QA Expert Assistant</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Real-time collaboration with an AI specialist trained on modern testing architectures.</p>
        </div>
        <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100 text-xs font-black uppercase tracking-widest shadow-sm">
          <Activity size={14} className="animate-pulse" /> Live Reasoning
        </div>
      </header>

      <div className="flex-1 bg-white rounded-[3rem] border border-slate-200 shadow-2xl flex flex-col overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 opacity-50"></div>
        
        <div className="flex-1 p-10 overflow-y-auto space-y-10 bg-slate-50/20 custom-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4`}>
              <div className={`flex gap-6 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                  msg.role === 'user' 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-indigo-600 text-white'
                }`}>
                  {msg.role === 'user' ? <User size={22} /> : <Sparkles size={22} />}
                </div>
                <div className={`p-8 rounded-[2rem] shadow-sm text-lg font-medium leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-slate-900 text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                }`}>
                  {msg.text || (
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-indigo-200 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-1.5 h-1.5 bg-indigo-200 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-1.5 h-1.5 bg-indigo-200 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                      <span className="text-xs font-black text-indigo-200 uppercase tracking-widest">Synthesizing response</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>

        <div className="p-8 bg-white border-t border-slate-100">
          <div className="flex gap-4 p-2 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query about framework design, locators, mocking, or CI/CD pipelines..."
              className="flex-1 px-8 py-4 bg-transparent border-none rounded-full outline-none text-lg font-semibold placeholder:text-slate-300"
            />
            <button
              onClick={handleSend}
              disabled={loading || !input}
              className="bg-indigo-600 text-white p-5 rounded-3xl hover:bg-indigo-700 disabled:bg-indigo-300 transition-all active:scale-95 shadow-xl shadow-indigo-600/20"
            >
              <Send size={24} />
            </button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-6">
             <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span> Playwright Expert
             </div>
             <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span> CI/CD Specialist
             </div>
             <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2">
               <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span> Security Auditor
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;

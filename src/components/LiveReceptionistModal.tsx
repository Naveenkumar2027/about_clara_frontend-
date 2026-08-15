import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Send, Mic, Sparkles, Database, Calendar, Users, 
  CheckCircle2, Bot, User, Volume2, ShieldCheck, ArrowRight
} from 'lucide-react';
import { ClaraCoreCanvas } from './ClaraCoreCanvas';
import { playHoverChime, playChime, playVoiceWaveTone } from '../utils/audio';

interface LiveReceptionistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'clara';
  text: string;
  timestamp: string;
  actionTag?: string;
  groundedSource?: string;
}

export const LiveReceptionistModal: React.FC<LiveReceptionistModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'clara',
      text: 'Greetings. I am CLARA, your institutional virtual receptionist. How may I assist you with campus navigation, faculty consultations, or academic regulations today?',
      timestamp: 'Just now',
      groundedSource: 'Campus Operating System v2.6'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const quickPrompts = [
    'Who is the faculty coordinator for Data Science?',
    'Book 15-min slot with Dr. Sarah Vance',
    'Where is Examination Hall B?',
    'What is the minimum attendance requirement?'
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    playChime(528, 0.15, 0.03);

    // Grounded institutional RAG answer generation
    setTimeout(() => {
      let replyText = 'I have processed your query against the institutional knowledge graph.';
      let source = 'Institutional Regulations 2025';
      let actionTag = 'Grounded Retrieval';

      const lower = text.toLowerCase();
      if (lower.includes('data science') || lower.includes('coordinator')) {
        replyText = 'Dr. Anand Ramanathan is the Faculty Coordinator for Data Science. His office is located in Alan Turing Block, Room 314. His open office hours are today from 2:00 PM to 4:30 PM. Would you like me to reserve a consultation slot?';
        source = 'CS & Data Science Faculty Directory §4.1';
        actionTag = 'Faculty Verified';
      } else if (lower.includes('sarah vance') || lower.includes('slot') || lower.includes('book')) {
        replyText = 'Dr. Sarah Vance has an open consultation window today at 3:30 PM in Turing Block Room 412. I have provisionally reserved this slot and issued digital pass #SV-4029.';
        source = 'Live Faculty Calendar Sync API';
        actionTag = 'Appointment Confirmed';
      } else if (lower.includes('hall b') || lower.includes('exam') || lower.includes('where')) {
        replyText = 'Examination Hall B is situated on the 2nd Floor of the Science & Technology Wing, adjacent to the Central Library. Note that smartwatches and digital accessories are strictly prohibited inside.';
        source = 'Campus Floor Plan & Exam Code 2025';
        actionTag = 'Navigation Verified';
      } else if (lower.includes('attendance')) {
        replyText = 'Under Academic Bylaw 2025 (Section 4.2), a minimum of 75% aggregate attendance per subject is mandatory for end-semester examination eligibility.';
        source = 'Academic Handbook 2025 §4.2';
        actionTag = 'Policy Grounded';
      } else {
        replyText = `Regarding "${text}": I have referenced the central campus directory. The responsible department has been notified, and detailed routing coordinates are updated on your screen.`;
        source = 'Central Institutional Vector Store';
        actionTag = 'Inquiry Resolved';
      }

      const claraMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'clara',
        text: replyText,
        timestamp: 'Just now',
        groundedSource: source,
        actionTag: actionTag
      };

      setMessages((prev) => [...prev, claraMsg]);
      setIsTyping(false);
      playChime(660, 0.2, 0.03);
    }, 850);
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      playVoiceWaveTone();
      setTimeout(() => {
        handleSend('Where is the AI research laboratory in Block 3?');
        setIsListening(false);
      }, 1600);
    }
  };

  return (
    <div
      id="live-receptionist-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#24213A]/50 backdrop-blur-md animate-fade-in"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl h-[88vh] max-h-[720px] rounded-3xl glass-panel bg-white/90 border border-white/90 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7E0FA] bg-[#FAF9FF]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7254C7] to-[#9EDBFF] p-0.5 shadow-sm">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8066D9] animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-[#24213A] text-sm sm:text-base">
                  CLARA Interactive Kiosk
                </h3>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#E7E0FA] text-[#49358F] font-semibold border border-[#D8CDF7]">
                  LIVE RECEPTION CONSOLE
                </span>
              </div>
              <span className="font-mono text-[11px] text-emerald-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Institutional RAG Active • WebSocket Connected
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            onMouseEnter={playHoverChime}
            className="p-2 rounded-full bg-white border border-[#E7E0FA] text-[#65627A] hover:text-[#24213A] hover:bg-[#F5F3FC] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Mini Telemetry Sidebar (Hidden on small screens) */}
          <div className="hidden md:flex w-72 flex-col justify-between p-5 border-r border-[#E7E0FA] bg-[#F5F3FC]/50">
            <div className="flex flex-col items-center text-center">
              <ClaraCoreCanvas size={150} mode={isTyping ? 'thinking' : 'radiant'} />
              <span className="font-mono text-[10px] text-[#8066D9] font-bold uppercase tracking-wider mt-1">
                CORE STATUS: READY
              </span>
              <p className="text-[11px] text-[#65627A] mt-1 font-light">
                Grounded over 12,800+ verified campus records and schedules.
              </p>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-white/80 border border-[#E7E0FA] flex items-center justify-between">
                <span className="text-[#65627A]">Latency:</span>
                <span className="text-emerald-600 font-bold">38ms</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/80 border border-[#E7E0FA] flex items-center justify-between">
                <span className="text-[#65627A]">Hallucination Risk:</span>
                <span className="text-emerald-600 font-bold">0.00%</span>
              </div>
            </div>
          </div>

          {/* Right Message Stream */}
          <div className="flex-1 flex flex-col bg-white/60 overflow-hidden">
            
            {/* Messages Scroll Area */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4">
              {messages.map((m) => {
                const isClara = m.sender === 'clara';
                return (
                  <div
                    key={m.id}
                    className={`flex items-start gap-3 ${isClara ? 'justify-start' : 'justify-end'}`}
                  >
                    {isClara && (
                      <div className="w-8 h-8 rounded-full bg-[#E7E0FA] border border-[#D8CDF7] text-[#6247B5] flex items-center justify-center shrink-0 mt-0.5">
                        <Sparkles className="w-4 h-4 text-[#8066D9]" />
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-1.5 ${
                        isClara
                          ? 'bg-white border border-[#E7E0FA] text-[#24213A] shadow-sm'
                          : 'bg-gradient-to-r from-[#7254C7] to-[#8066D9] text-white shadow-md shadow-purple-500/15'
                      }`}
                    >
                      <p>{m.text}</p>
                      
                      {isClara && m.groundedSource && (
                        <div className="pt-2 border-t border-[#F5F3FC] flex items-center justify-between text-[10px] font-mono text-[#9692AA]">
                          <span className="truncate max-w-[220px]">Src: {m.groundedSource}</span>
                          {m.actionTag && (
                            <span className="text-[#8066D9] font-bold bg-[#E7E0FA] px-2 py-0.5 rounded-full">
                              {m.actionTag}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {!isClara && (
                      <div className="w-8 h-8 rounded-full bg-[#D8CDF7] text-[#49358F] flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-2 text-xs font-mono text-[#8066D9] p-2">
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>CLARA is vector-searching verified institutional documents...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions */}
            <div className="px-4 py-2 border-t border-[#E7E0FA] bg-[#F5F3FC]/40 flex gap-2 overflow-x-auto">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(qp)}
                  onMouseEnter={playHoverChime}
                  className="px-3 py-1 rounded-full bg-white hover:bg-[#E7E0FA] border border-[#E7E0FA] text-[11px] font-medium text-[#65627A] hover:text-[#49358F] whitespace-nowrap transition-colors"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-4 border-t border-[#E7E0FA] bg-white flex items-center gap-2">
              <button
                onClick={handleVoiceToggle}
                className={`p-3 rounded-2xl border transition-all ${
                  isListening
                    ? 'bg-[#8066D9] text-white animate-pulse border-[#7254C7]'
                    : 'bg-[#F5F3FC] border-[#E7E0FA] text-[#65627A] hover:text-[#24213A]'
                }`}
                title="Speak to CLARA"
              >
                <Mic className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about faculty, admissions, rooms, or appointments..."
                className="flex-1 px-4 py-2.5 rounded-2xl bg-[#F5F3FC] border border-[#E7E0FA] text-sm text-[#24213A] placeholder-[#9692AA] focus:outline-none focus:border-[#8066D9] transition-colors"
              >
              </input>

              <button
                onClick={() => handleSend()}
                disabled={!inputText.trim()}
                className="p-3 rounded-2xl bg-gradient-to-r from-[#7254C7] to-[#8066D9] hover:from-[#6247B5] hover:to-[#7254C7] disabled:opacity-40 text-white transition-all shadow-md shadow-purple-500/15 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </motion.div>
    </div>
  );
};

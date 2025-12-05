import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Message, Role } from '../types';
import { Bot, User, Download, BookOpen, Feather, Sparkles, ScrollText, Send, ChevronDown, PenTool, GraduationCap } from 'lucide-react';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  onGeneratePdf: () => void;
  onSuggestionClick: (text: string) => void;
}

const SUGGESTIONS = [
  "Edad Media y Renacimiento",
  "Barroco (Siglo de Oro)",
  "Siglo XVIII (Ilustración)",
  "Siglo XIX (Romanticismo/Realismo)",
  "Siglos XX y XXI"
];

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading, onGeneratePdf, onSuggestionClick }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full bg-paper-50 border-l border-stone-200 shadow-2xl relative font-sans">
      {/* Colorful Header with Character */}
      {/* NOTE: Removed overflow-hidden from parent to allow dropdown to show */}
      <div className="relative z-30 bg-gradient-to-r from-rose-950 via-rose-900 to-ink-900 shadow-lg text-white">
        {/* Background Texture Container - This keeps texture contained without clipping dropdowns */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
             <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        
        <div className="relative z-10 px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20 shadow-inner">
                <Feather size={20} className="text-amber-400" />
            </div>
            <div>
                <h2 className="font-serif font-bold text-lg leading-none tracking-wide text-amber-50">LitSpain AI</h2>
                <p className="text-[10px] uppercase tracking-wider text-rose-200 font-medium mt-1 opacity-90">Tutor Socrático</p>
            </div>
            </div>

            <div className="flex items-center gap-3">
                {/* Eras Menu Dropdown */}
                <div className="relative">
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="flex items-center gap-2 text-xs font-bold text-amber-100 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded transition-all border border-white/10 hover:border-white/30 backdrop-blur-sm"
                    >
                        <BookOpen size={14} />
                        <span className="hidden sm:inline">Épocas</span>
                        <ChevronDown size={12} className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isMenuOpen && (
                        <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsMenuOpen(false)}></div>
                        <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-stone-100 overflow-hidden z-50 animate-[fadeIn_0.2s_ease-out]">
                            <div className="py-1">
                                <div className="px-4 py-3 text-[10px] font-bold text-stone-400 uppercase tracking-wider border-b border-stone-100 bg-stone-50">
                                    Selecciona un periodo
                                </div>
                                {SUGGESTIONS.map((s) => (
                                    <button
                                        key={s}
                                        onClick={() => {
                                            onSuggestionClick(s);
                                            setIsMenuOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-3 text-sm text-ink-800 hover:bg-amber-50 hover:text-rose-900 transition-colors flex items-center gap-3 border-b border-stone-50 last:border-0 group"
                                    >
                                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-stone-100 text-stone-500 group-hover:bg-amber-100 group-hover:text-amber-700 flex items-center justify-center text-[10px] font-serif font-bold transition-colors">
                                            {s.includes("XIX") ? "XIX" : s.substring(0, 1)}
                                        </span>
                                        <span className="truncate">{s}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                        </>
                    )}
                </div>

                {messages.length > 0 && (
                <button 
                    onClick={onGeneratePdf}
                    className="group flex items-center gap-2 text-xs font-bold text-rose-900 bg-amber-50 hover:bg-white px-3 py-1.5 rounded shadow-gold transition-all border border-amber-100"
                    title="Descargar resumen de la sesión"
                >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">PDF</span>
                </button>
                )}
            </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto bg-paper-50 relative flex flex-col scrollbar-thin scrollbar-thumb-stone-200 hover:scrollbar-thumb-stone-300 z-0">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>

        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 animate-[fadeIn_0.6s_ease-out]">
            
            <div className="max-w-md w-full bg-white rounded-xl shadow-paper border border-stone-100 overflow-hidden group hover:shadow-2xl transition-all duration-500">
                {/* Decorative Top Bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900"></div>
                
                <div className="p-8 text-center">
                    {/* Character/Avatar Composition */}
                    <div className="relative w-32 h-32 mx-auto mb-6 group-hover:scale-105 transition-transform duration-700 ease-out">
                        {/* Outer decorative ring */}
                        <div className="absolute inset-0 rounded-full border-[3px] border-amber-200 border-dashed animate-[spin_60s_linear_infinite]"></div>
                        <div className="absolute inset-0 rounded-full border border-amber-500/30"></div>
                        
                        {/* Main Circle (Portrait Background) */}
                        <div className="absolute inset-2 rounded-full bg-stone-200 shadow-inner flex items-center justify-center overflow-hidden border border-stone-100">
                             <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Cervantes_J%C3%A1uregui.jpg/440px-Cervantes_J%C3%A1uregui.jpg" 
                                alt="Miguel de Cervantes" 
                                className="w-full h-full object-cover opacity-90 sepia-[.3]"
                             />
                        </div>

                        {/* Floating Tool (Quill) */}
                        <div className="absolute bottom-0 right-0 bg-rose-900 text-amber-50 p-2.5 rounded-full shadow-lg border-4 border-white transform translate-x-1 translate-y-1">
                            <Feather size={20} strokeWidth={2} />
                        </div>
                        
                        {/* Era Badge */}
                        <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm border-2 border-white transform translate-x-2 -translate-y-1">
                            IA
                        </div>
                    </div>

                    <h2 className="font-serif text-3xl font-bold text-ink-900 mb-2">Cervantes AI</h2>
                    <p className="font-serif text-stone-500 italic mb-6 leading-relaxed">
                        "El que lee mucho y anda mucho,<br/>ve mucho y sabe mucho."
                    </p>

                    <div className="space-y-3 text-left mt-8">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="h-px bg-stone-200 flex-1"></div>
                            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Temario</span>
                            <div className="h-px bg-stone-200 flex-1"></div>
                        </div>

                        {SUGGESTIONS.map((s, idx) => (
                            <button
                                key={s}
                                onClick={() => onSuggestionClick(s)}
                                className="w-full flex items-center gap-3 p-3 rounded-lg border border-stone-100 bg-stone-50 hover:bg-white hover:border-amber-300 hover:shadow-md transition-all group/btn"
                            >
                                <div className="w-8 h-8 rounded bg-amber-50 text-amber-600 flex items-center justify-center font-serif font-bold text-sm border border-amber-100 group-hover/btn:bg-amber-500 group-hover/btn:text-white transition-colors">
                                    {idx + 1}
                                </div>
                                <span className="text-sm font-medium text-ink-800 group-hover/btn:text-rose-900">{s}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="bg-stone-50 p-3 text-center border-t border-stone-100">
                   <p className="text-[10px] text-stone-400">Selecciona un tema o escribe en el cuaderno para empezar</p>
                </div>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-8 relative z-10 pb-20">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex w-full ${message.role === Role.USER ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`relative max-w-[90%] md:max-w-[85%] rounded-xl p-5 shadow-sm ${
                    message.role === Role.MODEL 
                        ? 'bg-paper-50 border-l-4 border-l-amber-600 border-y border-r border-stone-200 text-ink-900' 
                        : 'bg-white border border-stone-200 text-ink-800'
                }`}>
                    {/* Role Badge/Icon */}
                    <div className={`absolute -top-3 ${message.role === Role.MODEL ? '-left-3' : '-right-3'} p-1.5 rounded-full border shadow-sm z-10 ${
                        message.role === Role.MODEL ? 'bg-amber-100 border-amber-200 text-rose-900' : 'bg-stone-100 border-stone-200 text-stone-500'
                    }`}>
                        {message.role === Role.MODEL ? <Feather size={14} /> : <User size={14} />}
                    </div>

                    {/* Sender Name */}
                    <div className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${
                        message.role === Role.MODEL ? 'text-amber-700' : 'text-stone-400 text-right'
                    }`}>
                        {message.role === Role.MODEL ? 'Cervantes AI' : 'Estudiante'}
                    </div>

                    {/* Message Body */}
                    <div className={`prose prose-sm max-w-none font-serif leading-relaxed ${
                        message.role === Role.MODEL ? 'prose-headings:text-rose-900 prose-p:text-ink-900' : 'prose-p:text-ink-800'
                    }`}>
                        <ReactMarkdown>{message.text}</ReactMarkdown>
                    </div>

                    {/* Decorative Corner for Tutor */}
                    {message.role === Role.MODEL && (
                        <div className="absolute bottom-0 right-0 w-8 h-8 opacity-5">
                            <Feather className="w-full h-full text-rose-900 transform -rotate-45" />
                        </div>
                    )}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start w-full">
                <div className="bg-paper-50 border-l-4 border-l-amber-600 border-y border-r border-stone-200 p-4 rounded-xl shadow-sm flex items-center gap-3">
                    <div className="animate-spin text-amber-600">
                        <Sparkles size={18} />
                    </div>
                    <span className="text-xs font-bold text-amber-700 uppercase tracking-wider animate-pulse">
                        Consultando la biblioteca...
                    </span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
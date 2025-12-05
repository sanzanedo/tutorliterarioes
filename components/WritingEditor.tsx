import React from 'react';
import { Send, Eraser, PenTool } from 'lucide-react';

interface WritingEditorProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const WritingEditor: React.FC<WritingEditorProps> = ({ value, onChange, onSubmit, isLoading }) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      onSubmit();
    }
  };

  return (
    <div className="flex flex-col h-full relative bg-[#2c1a12]">
      {/* Wood Texture Background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
      
      {/* Toolbar */}
      <div className="h-16 px-6 bg-[#1a0f0a] border-b border-white/5 flex justify-between items-center shadow-2xl z-20 relative">
        <h1 className="font-serif text-xl text-amber-100 font-bold flex items-center gap-3 tracking-wide">
           <div className="p-1.5 bg-white/5 rounded border border-white/10 shadow-inner">
             <PenTool size={16} className="text-amber-500" />
           </div>
           <span className="text-amber-50/90">Cuaderno de Trabajo</span>
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onChange('')}
            className="text-xs font-bold text-stone-500 hover:text-amber-100 flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded hover:bg-white/5"
            title="Borrar todo el contenido"
            disabled={isLoading}
          >
            <Eraser className="w-4 h-4" />
            <span className="hidden sm:inline">Limpiar</span>
          </button>
        </div>
      </div>
      
      {/* Desk Area */}
      <div className="flex-1 overflow-hidden relative flex justify-center p-4 md:p-8 lg:p-10 z-10">
        
        {/* The Book Object */}
        <div className="w-full max-w-4xl h-full flex flex-col relative perspective-1000">
            
            {/* Book Cover / Leather Background */}
            <div className="absolute inset-0 bg-rose-950 rounded-r-xl rounded-l-md shadow-2xl border-t border-b border-r border-rose-900/50">
                {/* Leather Texture */}
                <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] rounded-r-xl rounded-l-md"></div>
                
                {/* Gold Corner Decorations */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-amber-500/40 rounded-tr-xl"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-amber-500/40 rounded-br-xl"></div>
            </div>

            {/* Pages Stack Effect (Left Spine) */}
            <div className="absolute top-2 bottom-2 left-1 w-3 bg-stone-300 rounded-l-sm border-l border-stone-400 opacity-80 shadow-inner"></div>
            <div className="absolute top-2 bottom-2 left-2 w-2 bg-stone-200 rounded-l-sm border-l border-stone-300 opacity-90"></div>

            {/* The Paper Page */}
            <div className="absolute inset-y-3 left-4 right-3 bg-[#fcfaf2] shadow-inner rounded-r-lg flex flex-col overflow-hidden">
                
                {/* Paper Texture & Lines */}
                <div className="absolute inset-0 pointer-events-none opacity-50 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>
                <div className="absolute inset-0 pointer-events-none" 
                     style={{ 
                         backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px)', 
                         backgroundSize: '100% 2rem',
                         marginTop: '2rem'
                     }}>
                </div>
                
                {/* Vertical Margin Line */}
                <div className="absolute top-0 bottom-0 left-16 w-px bg-rose-300/60 pointer-events-none z-10"></div>

                {/* Bookmark */}
                <div className="absolute -top-2 right-12 w-8 h-32 bg-rose-700 shadow-md z-20 rounded-b-lg transform transition-transform duration-300 hover:-translate-y-1 origin-top cursor-pointer flex items-end justify-center pb-2">
                    <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[10px] border-b-[#fcfaf2] mb-[-10px]"></div>
                </div>

                {/* Textarea Area */}
                <div className="flex-1 relative z-10 p-0 overflow-hidden flex flex-col">
                    <textarea
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Escribe aquí tu ensayo..."
                        className="flex-1 w-full pt-10 px-8 md:pl-24 md:pr-12 resize-none outline-none font-serif text-xl text-ink-900/90 leading-[2rem] bg-transparent scrollbar-thin scrollbar-thumb-amber-200/50 hover:scrollbar-thumb-amber-300/80 placeholder-stone-400/50"
                        spellCheck={false}
                        disabled={isLoading}
                        style={{ lineHeight: '2rem' }} // Matches grid lines
                    />
                </div>

                {/* Footer on the page */}
                <div className="h-14 px-8 border-t border-stone-200/50 bg-[#fbf9f0] flex justify-between items-center z-20 relative">
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest pl-10 md:pl-16">
                        Pág. 1 • {value.length} carac.
                    </span>
                    
                    <button
                        onClick={onSubmit}
                        disabled={isLoading || !value.trim()}
                        className={`group flex items-center gap-2 px-5 py-1.5 rounded-full shadow-sm font-bold text-xs uppercase tracking-wide transition-all ${
                        isLoading || !value.trim()
                            ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                            : 'bg-rose-900 text-white hover:bg-rose-800 hover:shadow-md hover:-translate-y-0.5'
                        }`}
                    >
                        {isLoading ? 'Analizando...' : 'Entregar'}
                        <Send className={`w-3 h-3 ${isLoading ? 'hidden' : 'group-hover:translate-x-0.5 transition-transform'}`} />
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WritingEditor;
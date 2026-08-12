import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';

// --- Spinners ---

function Chase() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] mt-[12px]" />
      </motion.div>
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: [-45, 315] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] mt-[12px]" />
      </motion.div>
    </div>
  );
}

function Shy() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] absolute left-[10px]"
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 3, times: [0, 0.8, 1], ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] absolute right-[10px]"
        animate={{ x: [0, -20, 0] }}
        transition={{ duration: 3, times: [0, 0.8, 1], ease: 'easeInOut', repeat: Infinity }}
      />
    </div>
  );
}

function Gravity() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] absolute left-[24px]"
        animate={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{ duration: 2.5, times: [0, 0.4, 0.5, 0.6, 1], ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] absolute right-[24px]"
        animate={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{ duration: 2.5, times: [0, 0.4, 0.5, 0.6, 1], ease: 'easeInOut', repeat: Infinity, delay: 0.45 }}
      />
    </div>
  );
}

function Orbit() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <div className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] absolute" />
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] mt-[10px]" />
      </motion.div>
    </div>
  );
}

function Telepathy() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-10">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
    </div>
  );
}

function Tug() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] absolute left-[15px]"
        animate={{ x: [0, 14, -2, 0], scaleX: [1, 1.4, 0.9, 1], scaleY: [1, 0.75, 1.1, 1] }}
        transition={{ duration: 2.5, times: [0, 0.7, 0.85, 1], ease: 'easeInOut', repeat: Infinity }}
        style={{ originX: 0 }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B] absolute right-[15px]"
        animate={{ x: [0, -14, 2, 0], scaleX: [1, 1.4, 0.9, 1], scaleY: [1, 0.75, 1.1, 1] }}
        transition={{ duration: 2.5, times: [0, 0.7, 0.85, 1], ease: 'easeInOut', repeat: Infinity }}
        style={{ originX: 1 }}
      />
    </div>
  );
}

function Heartbeat() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-[8px]">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ scale: [1, 1.5, 1, 1.5, 1, 1] }}
        transition={{ duration: 1.5, times: [0, 0.1, 0.2, 0.3, 0.4, 1], ease: 'easeOut', repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ scale: [1, 1.5, 1, 1.5, 1, 1] }}
        transition={{ duration: 1.5, times: [0, 0.1, 0.2, 0.3, 0.4, 1], ease: 'easeOut', repeat: Infinity }}
      />
    </div>
  );
}

function Jazz() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-6">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ y: [12, -12, 12] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ y: [-12, 12, -12] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function Relay() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-6">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function Skip() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-8">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'circOut' }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-[#1D1D1B]"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'circOut', delay: 0.15 }}
      />
    </div>
  );
}

// --- Data ---

const ALL_TAGS = ['calm', 'playful', 'rhythmic', 'tension'] as const;
type Tag = typeof ALL_TAGS[number];

type SpinnerDef = {
  name: string;
  description: string;
  tags: Tag[];
  Component: React.ComponentType;
  code: string;
};

const SPINNERS: SpinnerDef[] = [
  { name: 'chase',     description: 'always closing, never catching',    tags: ['rhythmic', 'tension'],  Component: Chase,     code: '// code for chase' },
  { name: 'shy',       description: 'almost, almost — nope',             tags: ['playful', 'calm'],      Component: Shy,       code: '// code for shy' },
  { name: 'gravity',   description: 'what goes up...',                   tags: ['tension', 'rhythmic'],  Component: Gravity,   code: '// code for gravity' },
  { name: 'orbit',     description: 'one anchor, one explorer',          tags: ['calm', 'rhythmic'],     Component: Orbit,     code: '// code for orbit' },
  { name: 'telepathy', description: 'connected without touching',        tags: ['calm'],                 Component: Telepathy, code: '// code for telepathy' },
  { name: 'tug',       description: 'the space between you has weight',  tags: ['tension', 'playful'],   Component: Tug,       code: '// code for tug' },
  { name: 'heartbeat', description: 'lub-dub, pause, repeat',            tags: ['rhythmic', 'tension'],  Component: Heartbeat, code: '// code for heartbeat' },
  { name: 'jazz',      description: 'off-beat but in sync',              tags: ['playful', 'rhythmic'],  Component: Jazz,      code: '// code for jazz' },
  { name: 'relay',     description: 'one fades so the other can shine',  tags: ['rhythmic', 'calm'],     Component: Relay,     code: '// code for relay' },
  { name: 'skip',      description: 'gravity is a suggestion',           tags: ['playful', 'rhythmic'],  Component: Skip,      code: '// code for skip' },
];

export default function VariationRefined() {
  const [activeTag, setActiveTag] = useState<Tag | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = useCallback(async (spinner: SpinnerDef, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(spinner.code);
      setCopied(spinner.name);
      setTimeout(() => setCopied(null), 2000);
    } catch { /* ignore */ }
  }, []);

  const filtered = activeTag ? SPINNERS.filter(s => s.tags.includes(activeTag)) : SPINNERS;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500&family=Geist+Mono:wght@400&display=swap');
        .font-geist { font-family: 'Geist', sans-serif; }
        .font-mono { font-family: 'Geist Mono', monospace; }
        
        /* 1px grid setup */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1px;
          background-color: #EBEBE8;
        }
        @media (min-width: 640px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .gallery-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (min-width: 1280px) {
          .gallery-grid { grid-template-columns: repeat(4, 1fr); }
        }
        @media (min-width: 1536px) {
          .gallery-grid { grid-template-columns: repeat(5, 1fr); }
        }
      `}</style>

      <div className="min-h-[100dvh] bg-[#F7F7F5] font-geist text-[#1D1D1B] selection:bg-[#1D1D1B] selection:text-[#F7F7F5] flex justify-center p-0 md:p-8">
        
        <div className="w-full max-w-[1600px] bg-[#EBEBE8] md:border border-[#EBEBE8] md:rounded-2xl overflow-hidden flex flex-col shadow-sm">
          
          {/* Header Area */}
          <header className="bg-[#F7F7F5] p-6 md:p-10 flex flex-col xl:flex-row xl:items-end justify-between gap-8 border-b border-[#EBEBE8]">
            <div className="max-w-md">
              <h1 className="text-3xl md:text-4xl font-light tracking-tight">two dots</h1>
              <p className="text-[#828280] mt-3 text-sm md:text-base font-light leading-relaxed">
                A collection of beautiful, physics-inspired loading states built with Framer Motion.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTag(null)}
                className={`px-4 py-2 rounded-full text-xs transition-all duration-300 ${
                  activeTag === null 
                    ? 'bg-[#1D1D1B] text-[#F7F7F5] shadow-md' 
                    : 'bg-transparent text-[#828280] hover:bg-[#EBEBE8] hover:text-[#1D1D1B]'
                }`}
              >
                All
              </button>
              {ALL_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`px-4 py-2 rounded-full text-xs capitalize transition-all duration-300 ${
                    activeTag === tag 
                      ? 'bg-[#1D1D1B] text-[#F7F7F5] shadow-md' 
                      : 'bg-transparent text-[#828280] hover:bg-[#EBEBE8] hover:text-[#1D1D1B]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </header>

          {/* Gallery Area */}
          <main className="gallery-grid flex-1">
            <AnimatePresence mode="popLayout">
              {filtered.map((spinner, i) => (
                <motion.div
                  key={spinner.name}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="group relative flex flex-col h-[280px] bg-[#F7F7F5] hover:bg-[#FFFFFF] transition-colors duration-500 cursor-pointer overflow-hidden"
                  onClick={(e) => handleCopy(spinner, e)}
                >
                  
                  {/* Top info */}
                  <div className="absolute top-6 left-6 right-6 z-10">
                    <h3 className="text-base font-medium text-[#1D1D1B] capitalize">{spinner.name}</h3>
                    <p className="text-xs text-[#828280] mt-1 opacity-0 -translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                      {spinner.description}
                    </p>
                  </div>

                  {/* Centered Animation */}
                  <div className="flex-1 flex items-center justify-center">
                    <spinner.Component />
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-6 left-6 z-10 flex gap-2 opacity-0 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out delay-75">
                    {spinner.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest text-[#828280]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Copy Button */}
                  <div className="absolute bottom-6 right-6 z-10">
                    <button 
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-transparent group-hover:bg-[#F0F0EE] text-[#828280] group-hover:text-[#1D1D1B] transition-all duration-300"
                      aria-label="Copy code"
                    >
                      {copied === spinner.name ? (
                        <Check size={16} className="text-[#1D1D1B]" />
                      ) : (
                        <Copy size={16} className="opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 delay-100" />
                      )}
                    </button>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Fill empty grid spots to maintain the blueprint look if needed */}
            {Array.from({ length: Math.max(0, 10 - filtered.length) }).map((_, i) => (
              <motion.div 
                key={`empty-${i}`}
                layout
                className="hidden xl:block h-[280px] bg-[#F7F7F5]" 
              />
            ))}
          </main>
          
        </div>
      </div>
    </>
  );
}

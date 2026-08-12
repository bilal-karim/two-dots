import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Code2, Play, Eye, GitCommit, Crosshair, Sparkles } from 'lucide-react';

const chaseCode = `import { motion } from 'framer-motion';

export default function Chase() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-current mt-[12px]" />
      </motion.div>
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: [-45, 315] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-current mt-[12px]" />
      </motion.div>
    </div>
  );
}`;

function Chase() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-current mt-[12px]" />
      </motion.div>
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: [-45, 315] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-current mt-[12px]" />
      </motion.div>
    </div>
  );
}

const gravityCode = `import { motion } from 'framer-motion';

export default function Gravity() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current absolute left-[24px]"
        animate={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.4, 0.5, 0.6, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
        }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current absolute right-[24px]"
        animate={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.4, 0.5, 0.6, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
          delay: 0.45,
        }}
      />
    </div>
  );
}`;

function Gravity() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current absolute left-[24px]"
        animate={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.4, 0.5, 0.6, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
        }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current absolute right-[24px]"
        animate={{ y: [-28, 20, 0, 20, -28], scaleY: [1, 1, 0.7, 1, 1] }}
        transition={{
          duration: 2.5,
          times: [0, 0.4, 0.5, 0.6, 1],
          ease: 'easeInOut' as const,
          repeat: Infinity,
          delay: 0.45,
        }}
      />
    </div>
  );
}

const wobbleCode = `import { motion } from 'framer-motion';

export default function Wobble() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{
          x: [-14, -16, -12, -15, -13, -14],
          y: [0, -4, 3, -2, 4, 0],
        }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const }}
      />
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{
          x: [14, 12, 16, 13, 15, 14],
          y: [0, 4, -3, 2, -4, 0],
        }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.2 }}
      />
    </div>
  );
}`;

function Wobble() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{
          x: [-14, -16, -12, -15, -13, -14],
          y: [0, -4, 3, -2, 4, 0],
        }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const }}
      />
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{
          x: [14, 12, 16, 13, 15, 14],
          y: [0, 4, -3, 2, -4, 0],
        }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.2 }}
      />
    </div>
  );
}

const orbitCode = `import { motion } from 'framer-motion';

export default function Orbit() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <div className="w-[8px] h-[8px] rounded-full bg-current absolute" />
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-current mt-[10px]" />
      </motion.div>
    </div>
  );
}`;

function Orbit() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <div className="w-[8px] h-[8px] rounded-full bg-current absolute" />
      <motion.div
        className="absolute w-full h-full flex items-start justify-center"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' as const }}
      >
        <div className="w-[8px] h-[8px] rounded-full bg-current mt-[10px]" />
      </motion.div>
    </div>
  );
}

const telepathyCode = `import { motion } from 'framer-motion';

export default function Telepathy() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-10">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current"
        animate={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current"
        animate={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
    </div>
  );
}`;

function Telepathy() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center gap-10">
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current"
        animate={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
      <motion.div
        className="w-[8px] h-[8px] rounded-full bg-current"
        animate={{ scale: [1, 1.8, 1, 1] }}
        transition={{ duration: 2, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
      />
    </div>
  );
}

const magneticCode = `import { motion } from 'framer-motion';

export default function Magnetic() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{ x: [-18, -6, -22, -6, -18] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.3, 0.55, 0.75, 1],
        }}
      />
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{ x: [18, 6, 22, 6, 18] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.3, 0.55, 0.75, 1],
        }}
      />
    </div>
  );
}`;

function Magnetic() {
  return (
    <div className="relative w-[80px] h-[80px] flex items-center justify-center">
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{ x: [-18, -6, -22, -6, -18] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.3, 0.55, 0.75, 1],
        }}
      />
      <motion.div
        className="absolute w-[8px] h-[8px] rounded-full bg-current"
        animate={{ x: [18, 6, 22, 6, 18] }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: [0.25, 0.46, 0.45, 0.94],
          times: [0, 0.3, 0.55, 0.75, 1],
        }}
      />
    </div>
  );
}

const DOTS = [
  { id: 'chase', name: 'CHASE', component: Chase, code: chaseCode, dur: '2.0s', type: 'RHYTHMIC' },
  { id: 'gravity', name: 'GRAVITY', component: Gravity, code: gravityCode, dur: '2.5s', type: 'TENSION' },
  { id: 'wobble', name: 'WOBBLE', component: Wobble, code: wobbleCode, dur: '1.6s', type: 'PLAYFUL' },
  { id: 'orbit', name: 'ORBIT', component: Orbit, code: orbitCode, dur: '3.0s', type: 'CALM' },
  { id: 'telepathy', name: 'TELEPATHY', component: Telepathy, code: telepathyCode, dur: '2.0s', type: 'CALM' },
  { id: 'magnetic', name: 'MAGNETIC', component: Magnetic, code: magneticCode, dur: '2.2s', type: 'TENSION' },
];

export default function DotLab() {
  const [activeId, setActiveId] = useState(DOTS[0].id);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeDot = useMemo(() => DOTS.find(d => d.id === activeId) || DOTS[0], [activeId]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeDot.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // ignore
    }
  };

  useEffect(() => {
    // Reset code view and copy state when changing dots
    setShowCode(false);
    setCopied(false);
  }, [activeId]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] flex flex-col md:flex-row overflow-hidden font-mono selection:bg-[#c6ff00] selection:text-black">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');
        
        .font-mono {
          font-family: 'Space Mono', monospace;
        }

        .lab-grid {
          background-size: 50px 50px;
          background-image: 
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
        }
          
        .lab-vignette {
          background: radial-gradient(circle at center, transparent 0%, #050505 100%);
        }

        .scanline {
          width: 100%;
          height: 100%;
          z-index: 50;
          position: absolute;
          pointer-events: none;
          background: linear-gradient(
            to bottom,
            rgba(255,255,255,0),
            rgba(255,255,255,0) 50%,
            rgba(0,0,0,0.1) 50%,
            rgba(0,0,0,0.1)
          );
          background-size: 100% 4px;
        }
          
        /* Custom scrollbar for code block */
        .code-scroll::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .code-scroll::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        .code-scroll::-webkit-scrollbar-thumb {
          background: #333;
        }
        .code-scroll::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}} />

      {/* SIDEBAR */}
      <div className="w-full md:w-[320px] h-[30vh] md:h-screen bg-[#0a0a0a] border-b md:border-b-0 md:border-r border-[#222] flex flex-col flex-shrink-0 z-10 relative">
        <div className="p-4 md:p-6 border-b border-[#222]">
          <div className="flex items-center gap-3 text-[#c6ff00] mb-2">
            <Sparkles size={20} strokeWidth={1.5} />
            <h1 className="text-lg md:text-xl font-bold tracking-widest uppercase">LAB_ENV</h1>
          </div>
          <div className="text-[10px] md:text-xs text-[#666] tracking-wider uppercase">
            V 2.0.4 // TWO DOTS COMPILER
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4 text-[10px] md:text-xs text-[#555] uppercase tracking-widest font-bold mb-2">
            Available Modules
          </div>
          <div className="flex flex-col">
            {DOTS.map((dot) => {
              const isActive = activeId === dot.id;
              return (
                <button
                  key={dot.id}
                  onClick={() => setActiveId(dot.id)}
                  className={`relative px-4 md:px-6 py-3 md:py-4 text-left group transition-colors duration-200 ${isActive ? 'bg-[#151515]' : 'hover:bg-[#0f0f0f]'}`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#c6ff00]"
                    />
                  )}
                  <div className="flex justify-between items-center">
                    <span className={`text-xs md:text-sm tracking-wider font-bold ${isActive ? 'text-[#c6ff00]' : 'text-[#888] group-hover:text-[#bbb]'}`}>
                      {dot.name}
                    </span>
                    <span className={`text-[10px] md:text-xs ${isActive ? 'text-[#c6ff00]/60' : 'text-[#444]'}`}>
                      {dot.type}
                    </span>
                  </div>
                  <div className="text-[10px] md:text-xs text-[#555] mt-1 flex gap-3">
                    <span>ID: {dot.id}</span>
                    <span>DUR: {dot.dur}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="hidden md:block p-6 border-t border-[#222] bg-[#0a0a0a]">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs text-[#666]">
              <span>STATUS</span>
              <span className="text-[#c6ff00]">ONLINE</span>
            </div>
            <div className="flex justify-between text-xs text-[#666]">
              <span>MEM</span>
              <span>14.2 MB</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN VIEWPORT */}
      <div className="flex-1 relative flex flex-col bg-[#050505] h-[70vh] md:h-screen">
        <div className="scanline" />
        <div className="absolute inset-0 lab-grid" />
        <div className="absolute inset-0 lab-vignette" />

        {/* TOP BAR */}
        <div className="absolute top-0 left-0 right-0 p-4 md:p-6 flex justify-between items-center z-20 pointer-events-none">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="w-2 h-2 rounded-full bg-[#c6ff00] animate-pulse" />
            <div className="text-[10px] md:text-xs text-[#c6ff00] uppercase tracking-widest font-bold">
              RENDERING: {activeDot.name}
            </div>
          </div>
          <div className="text-[10px] md:text-xs text-[#555] flex items-center gap-2">
            <Crosshair size={14} />
            <span className="hidden md:inline">X: 50% Y: 50%</span>
          </div>
        </div>

        {/* CANVAS */}
        <div className="flex-1 flex items-center justify-center relative z-10 p-4">
          <AnimatePresence mode="wait">
            {!showCode ? (
              <motion.div
                key={`canvas-${activeDot.id}`}
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                {/* Crosshairs around the object */}
                <div className="absolute -top-8 md:-top-12 left-1/2 w-px h-6 md:h-8 bg-[#222] -translate-x-1/2" />
                <div className="absolute -bottom-8 md:-bottom-12 left-1/2 w-px h-6 md:h-8 bg-[#222] -translate-x-1/2" />
                <div className="absolute top-1/2 -left-8 md:-left-12 h-px w-6 md:w-8 bg-[#222] -translate-y-1/2" />
                <div className="absolute top-1/2 -right-8 md:-right-12 h-px w-6 md:w-8 bg-[#222] -translate-y-1/2" />
                
                {/* Frame corners */}
                <div className="absolute -top-3 md:-top-4 -left-3 md:-left-4 w-3 md:w-4 h-3 md:h-4 border-t border-l border-[#444]" />
                <div className="absolute -top-3 md:-top-4 -right-3 md:-right-4 w-3 md:w-4 h-3 md:h-4 border-t border-r border-[#444]" />
                <div className="absolute -bottom-3 md:-bottom-4 -left-3 md:-left-4 w-3 md:w-4 h-3 md:h-4 border-b border-l border-[#444]" />
                <div className="absolute -bottom-3 md:-bottom-4 -right-3 md:-right-4 w-3 md:w-4 h-3 md:h-4 border-b border-r border-[#444]" />

                {/* The Dot Component Scaled Up */}
                <div className="transform scale-[2] md:scale-[3.5] text-[#c6ff00]">
                  <activeDot.component />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="code-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-3xl h-[80%] md:h-[60vh] max-h-[600px] bg-[#0a0a0a] border border-[#333] flex flex-col shadow-2xl relative"
              >
                <div className="flex justify-between items-center p-3 md:p-4 border-b border-[#333] bg-[#0f0f0f]">
                  <div className="flex items-center gap-2 text-[10px] md:text-xs text-[#888]">
                    <GitCommit size={14} />
                    <span>{activeDot.id}.tsx</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 text-[10px] md:text-xs bg-[#c6ff00] text-black px-3 md:px-4 py-1.5 md:py-2 hover:bg-[#a6d600] transition-colors"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span className="font-bold">{copied ? 'COPIED' : 'COPY CODE'}</span>
                  </button>
                </div>
                <div className="flex-1 overflow-auto p-4 md:p-6 code-scroll">
                  <pre className="text-[10px] md:text-sm leading-relaxed text-[#ddd]">
                    <code dangerouslySetInnerHTML={{
                      __html: activeDot.code.split('\n').map((line, i) => {
                        const highlighted = line
                          .replace(/import/g, '<span class="text-[#c6ff00]">import</span>')
                          .replace(/from/g, '<span class="text-[#c6ff00]">from</span>')
                          .replace(/export default function/g, '<span class="text-[#c6ff00]">export default function</span>')
                          .replace(/return/g, '<span class="text-[#c6ff00]">return</span>')
                          .replace(/motion\.div/g, '<span class="text-[#00f0ff]">motion.div</span>')
                          .replace(/div/g, '<span class="text-[#00f0ff]">div</span>');
                        return `<div class="flex hover:bg-[#111]">
                          <span class="w-6 md:w-8 flex-shrink-0 text-[#444] select-none text-right pr-2 md:pr-4">${i + 1}</span>
                          <span class="whitespace-pre">${highlighted}</span>
                        </div>`;
                      }).join('')
                    }} />
                  </pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="border-t border-[#222] bg-[#0a0a0a]/80 backdrop-blur-md p-4 md:p-6 flex flex-col sm:flex-row justify-between items-center z-20 gap-4">
          <div className="flex flex-col text-[10px] md:text-sm items-center sm:items-start w-full sm:w-auto">
            <span className="text-[#666]">TARGET</span>
            <span className="text-white font-bold">{activeDot.name} MODULE</span>
          </div>
          
          <div className="flex gap-2 md:gap-4 w-full sm:w-auto">
            <button
              onClick={() => setShowCode(false)}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-2 md:py-3 text-[10px] md:text-sm font-bold transition-all border ${
                !showCode 
                  ? 'border-[#c6ff00] text-[#c6ff00] bg-[#c6ff00]/10' 
                  : 'border-[#333] text-[#888] hover:border-[#555] hover:text-white'
              }`}
            >
              <Eye size={16} />
              PREVIEW
            </button>
            <button
              onClick={() => setShowCode(true)}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-2 md:py-3 text-[10px] md:text-sm font-bold transition-all border ${
                showCode 
                  ? 'border-[#c6ff00] text-[#c6ff00] bg-[#c6ff00]/10' 
                  : 'border-[#333] text-[#888] hover:border-[#555] hover:text-white'
              }`}
            >
              <Code2 size={16} />
              SOURCE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
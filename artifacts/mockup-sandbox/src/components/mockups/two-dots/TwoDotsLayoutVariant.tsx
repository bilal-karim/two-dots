import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Code2, Sparkles, Activity, Minus } from 'lucide-react';
import './TwoDotsLayoutVariant.css';

type Tag = 'calm' | 'playful' | 'rhythmic' | 'tension';

type Spinner = {
  name: string;
  description: string;
  tags: Tag[];
  Component: React.ComponentType;
};

const SPINNERS: Spinner[] = [
  {
    name: 'chase',
    description: 'always closing, never catching',
    tags: ['rhythmic', 'tension'],
    Component: () => (
      <div className="relative w-16 h-16 flex items-center justify-center">
        <motion.div
          className="absolute w-full h-full flex items-start justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 mt-1" />
        </motion.div>
        <motion.div
          className="absolute w-full h-full flex items-start justify-center"
          animate={{ rotate: [-45, 315] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-slate-400 mt-1" />
        </motion.div>
      </div>
    )
  },
  {
    name: 'pulse',
    description: 'in. out. still here.',
    tags: ['calm'],
    Component: () => (
      <div className="flex gap-4 items-center justify-center">
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-900"
          animate={{ scale: [1, 1.6, 1], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-400"
          animate={{ scale: [1.6, 1, 1.6], opacity: [1, 0.3, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    )
  },
  {
    name: 'orbit',
    description: 'one anchor, one explorer',
    tags: ['calm', 'rhythmic'],
    Component: () => (
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-slate-900" />
        <motion.div
          className="absolute w-full h-full flex items-start justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-slate-400 mt-1" />
        </motion.div>
      </div>
    )
  },
  {
    name: 'tug',
    description: 'the space between you has weight',
    tags: ['tension', 'playful'],
    Component: () => (
      <div className="flex gap-2 items-center justify-center">
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-900"
          animate={{ x: [0, -12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'backInOut' }}
        />
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-400"
          animate={{ x: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'backInOut' }}
        />
      </div>
    )
  },
  {
    name: 'relay',
    description: 'one fades so the other can shine',
    tags: ['rhythmic', 'calm'],
    Component: () => (
      <div className="flex gap-4 items-center justify-center">
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-900"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-400"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    )
  },
  {
    name: 'swap',
    description: 'uncertain but together',
    tags: ['playful'],
    Component: () => (
      <div className="relative w-12 h-2.5 flex items-center">
        <motion.div
          className="absolute left-0 w-2.5 h-2.5 rounded-full bg-slate-900"
          animate={{ x: [0, 38, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-0 w-2.5 h-2.5 rounded-full bg-slate-400"
          animate={{ x: [0, -38, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    )
  },
  {
    name: 'gravity',
    description: 'what goes up...',
    tags: ['tension', 'rhythmic'],
    Component: () => (
      <div className="relative w-6 h-16 flex justify-center">
        <motion.div
          className="absolute bottom-0 left-0 w-2.5 h-2.5 rounded-full bg-slate-900"
          animate={{ y: [0, -48, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'circOut' }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-slate-400"
          animate={{ y: [0, -32, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.2, ease: 'circOut' }}
        />
      </div>
    )
  },
  {
    name: 'shy',
    description: 'almost, almost — nope',
    tags: ['playful', 'calm'],
    Component: () => (
      <div className="flex gap-8 items-center justify-center">
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-900"
          animate={{ x: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="w-2.5 h-2.5 rounded-full bg-slate-400"
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
        />
      </div>
    )
  }
];

const ALL_TAGS: Tag[] = ['calm', 'playful', 'rhythmic', 'tension'];

const TagIcon = ({ tag }: { tag: string }) => {
  switch (tag) {
    case 'calm': return <Minus size={14} className="opacity-70" />;
    case 'playful': return <Sparkles size={14} className="opacity-70" />;
    case 'rhythmic': return <Activity size={14} className="opacity-70" />;
    case 'tension': return <Code2 size={14} className="opacity-70" />;
    default: return <div className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />;
  }
};

export default function TwoDotsLayoutVariant() {
  const [activeTag, setActiveTag] = useState<Tag | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = activeTag ? SPINNERS.filter(s => s.tags.includes(activeTag)) : SPINNERS;

  const handleCopy = (name: string) => {
    setCopied(name);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-outfit flex flex-col md:flex-row selection:bg-slate-900 selection:text-white">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-[320px] lg:w-[360px] md:h-screen md:sticky md:top-0 flex flex-col border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50/50">
        
        {/* Sidebar Header */}
        <div className="p-8 pb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center shadow-md">
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
              </div>
            </div>
            <h1 className="text-2xl font-bold tracking-tight lowercase">two dots</h1>
          </div>
          <p className="text-slate-500 font-light text-sm leading-relaxed lowercase pr-4">
            a curated collection of minimal, expressive loading states. beautifully animated with framer motion.
          </p>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 overflow-y-auto no-scrollbar">
          <div className="py-2">
            <div className="px-4 text-xs font-mono tracking-widest text-slate-400 uppercase mb-3 mt-2">Filter by Mood</div>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setActiveTag(null)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                    activeTag === null 
                      ? 'bg-white shadow-sm border border-slate-200/60 text-slate-900 font-medium' 
                      : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-900'
                  }`}
                >
                  <TagIcon tag="all" />
                  <span className="lowercase text-sm">all animations</span>
                  {activeTag === null && (
                    <span className="ml-auto text-xs font-mono bg-slate-100 px-2 py-0.5 rounded-md text-slate-500">
                      {SPINNERS.length}
                    </span>
                  )}
                </button>
              </li>
              
              {ALL_TAGS.map(tag => {
                const isActive = activeTag === tag;
                const count = SPINNERS.filter(s => s.tags.includes(tag)).length;
                return (
                  <li key={tag}>
                    <button
                      onClick={() => setActiveTag(tag)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                        isActive 
                          ? 'bg-white shadow-sm border border-slate-200/60 text-slate-900 font-medium' 
                          : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-900'
                      }`}
                    >
                      <TagIcon tag={tag} />
                      <span className="lowercase text-sm">{tag}</span>
                      {isActive && (
                        <span className="ml-auto text-xs font-mono bg-slate-100 px-2 py-0.5 rounded-md text-slate-500">
                          {count}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-8 mt-auto">
          <div className="h-px w-full bg-slate-200 mb-6" />
          <div className="flex flex-col gap-1 text-xs text-slate-500 font-mono lowercase">
            <span>react &middot; framer motion</span>
            <span>tailwind css</span>
            <span className="mt-4 opacity-60">built by olive+almond</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen bg-white">
        
        {/* Top bar (mobile + desktop stats) */}
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-8 py-5 flex items-center justify-between">
          <div className="text-sm text-slate-500 lowercase">
            showing <strong className="font-semibold text-slate-900">{filtered.length}</strong> {filtered.length === 1 ? 'result' : 'results'}
            {activeTag && <span> for <strong className="text-slate-900">'{activeTag}'</strong></span>}
          </div>
        </div>

        {/* List View Gallery */}
        <div className="flex-1 pb-24">
          <AnimatePresence mode="popLayout">
            {filtered.map((spinner, index) => (
              <motion.div
                layout
                key={spinner.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}
                className="group flex flex-col sm:flex-row sm:items-center gap-6 px-8 py-10 border-b border-slate-100 hover:bg-slate-50/50 transition-colors duration-300"
              >
                {/* Animation Stage */}
                <div className="w-32 h-32 shrink-0 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center relative overflow-hidden group-hover:border-slate-300 group-hover:shadow-md transition-all duration-300">
                  <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:12px_12px] opacity-30" />
                  <spinner.Component />
                </div>

                {/* Info & Tags */}
                <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  
                  <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-slate-900 lowercase">
                      {spinner.name}
                    </h2>
                    <p className="text-slate-500 text-base lowercase max-w-md">
                      {spinner.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {spinner.tags.map(tag => (
                        <span 
                          key={tag} 
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[11px] font-mono uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="shrink-0">
                    <button
                      onClick={() => handleCopy(spinner.name)}
                      className={`
                        relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-xl border font-medium text-sm transition-all duration-300
                        ${copied === spinner.name 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-900 hover:border-slate-900 hover:text-white shadow-sm hover:shadow-md'
                        }
                      `}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copied === spinner.name ? (
                          <motion.div
                            key="check"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="flex items-center gap-2"
                          >
                            <Check size={16} strokeWidth={2.5} />
                            <span>copied!</span>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="copy"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="flex items-center gap-2"
                          >
                            <Copy size={16} strokeWidth={2} />
                            <span>copy code</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
            
            {filtered.length === 0 && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="py-32 flex flex-col items-center justify-center text-center px-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                </div>
                <h3 className="text-xl font-medium text-slate-900 lowercase mb-2">no animations found</h3>
                <p className="text-slate-500 lowercase">try selecting a different mood to see more.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </main>
    </div>
  );
}

import { useCallback, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Check, Code2, Copy, Minus, Sparkles } from 'lucide-react';
import Chase from '@/spinners/chase';
import Shy from '@/spinners/shy';
import Gravity from '@/spinners/gravity';
import Orbit from '@/spinners/orbit';
import Telepathy from '@/spinners/telepathy';
import Tug from '@/spinners/tug';
import Heartbeat from '@/spinners/heartbeat';
import Jazz from '@/spinners/jazz';
import Mirror from '@/spinners/mirror';
import Breathe from '@/spinners/breathe';
import Magnetic from '@/spinners/magnetic';
import Wobble from '@/spinners/wobble';
import Relay from '@/spinners/relay';
import Pendulum from '@/spinners/pendulum';
import Skip from '@/spinners/skip';
import chaseCode from '@/spinners/chase.tsx?raw';
import shyCode from '@/spinners/shy.tsx?raw';
import gravityCode from '@/spinners/gravity.tsx?raw';
import orbitCode from '@/spinners/orbit.tsx?raw';
import telepathyCode from '@/spinners/telepathy.tsx?raw';
import tugCode from '@/spinners/tug.tsx?raw';
import heartbeatCode from '@/spinners/heartbeat.tsx?raw';
import jazzCode from '@/spinners/jazz.tsx?raw';
import mirrorCode from '@/spinners/mirror.tsx?raw';
import breatheCode from '@/spinners/breathe.tsx?raw';
import magneticCode from '@/spinners/magnetic.tsx?raw';
import wobbleCode from '@/spinners/wobble.tsx?raw';
import relayCode from '@/spinners/relay.tsx?raw';
import pendulumCode from '@/spinners/pendulum.tsx?raw';
import skipCode from '@/spinners/skip.tsx?raw';

type Tag = 'calm' | 'playful' | 'rhythmic' | 'tension';
type Spinner = { name: string; description: string; tags: Tag[]; Component: ComponentType };

const SPINNER_CODE: Record<string, string> = {
  chase: chaseCode, shy: shyCode, gravity: gravityCode,
  orbit: orbitCode, telepathy: telepathyCode, tug: tugCode,
  heartbeat: heartbeatCode, jazz: jazzCode, mirror: mirrorCode,
  breathe: breatheCode, magnetic: magneticCode, wobble: wobbleCode,
  relay: relayCode, pendulum: pendulumCode, skip: skipCode,
};

const SPINNERS: Spinner[] = [
  { name: 'chase',     description: 'always closing, never catching',   tags: ['rhythmic', 'tension'],  Component: Chase     },
  { name: 'shy',       description: 'almost, almost — nope',            tags: ['playful', 'calm'],      Component: Shy       },
  { name: 'gravity',   description: 'what goes up...',                  tags: ['tension', 'rhythmic'],  Component: Gravity   },
  { name: 'orbit',     description: 'one anchor, one explorer',         tags: ['calm', 'rhythmic'],     Component: Orbit     },
  { name: 'telepathy', description: 'connected without touching',       tags: ['calm'],                 Component: Telepathy },
  { name: 'tug',       description: 'the space between you has weight', tags: ['tension', 'playful'],   Component: Tug       },
  { name: 'heartbeat', description: 'lub-dub, pause, repeat',           tags: ['rhythmic', 'tension'],  Component: Heartbeat },
  { name: 'jazz',      description: 'off-beat but in sync',             tags: ['playful', 'rhythmic'],  Component: Jazz      },
  { name: 'mirror',    description: 'your move',                        tags: ['calm'],                 Component: Mirror    },
  { name: 'breathe',   description: 'in. out. still here.',             tags: ['calm'],                 Component: Breathe   },
  { name: 'magnetic',  description: 'repel, resist, snap',              tags: ['tension'],              Component: Magnetic  },
  { name: 'wobble',    description: 'uncertain but together',           tags: ['playful'],              Component: Wobble    },
  { name: 'relay',     description: 'one fades so the other can shine', tags: ['rhythmic', 'calm'],     Component: Relay     },
  { name: 'pendulum',  description: 'tick. tock. watching.',            tags: ['rhythmic', 'tension'],  Component: Pendulum  },
  { name: 'skip',      description: 'gravity is a suggestion',          tags: ['playful', 'rhythmic'],  Component: Skip      },
];

const ALL_TAGS: Tag[] = ['calm', 'playful', 'rhythmic', 'tension'];
const ANIMATION_SIZES = [24, 32, 48, 64] as const;
type AnimationSize = (typeof ANIMATION_SIZES)[number];
const LOGO_SPINNERS = SPINNERS.filter(spinner =>
  ['jazz', 'magnetic'].includes(spinner.name),
);

function TagIcon({ tag }: { tag: string }) {
  const cls = 'opacity-60';
  switch (tag) {
    case 'calm':     return <Minus size={14} className={cls} />;
    case 'playful':  return <Sparkles size={14} className={cls} />;
    case 'rhythmic': return <Activity size={14} className={cls} />;
    case 'tension':  return <Code2 size={14} className={cls} />;
    default:         return <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', opacity: 0.6 }} />;
  }
}

// Colours — raw hex so layout never breaks due to Tailwind v4 class detection
const C = {
  sidebarBg: '#0f0f0f',
  mainBg:    '#ffffff',
  border:    'rgba(0,0,0,0.08)',
  borderMid: 'rgba(0,0,0,0.06)',
  ink:       '#0f0f0f',
  muted:     '#5f6368',
  pill:      '#f0f0f0',
  pillText:  '#525252',
  activeNav: '#ffffff',
} as const;

export default function Home() {
  const [activeTag, setActiveTag] = useState<Tag | null>(null);
  const [copied,    setCopied]    = useState<string | null>(null);
  const [animationSize, setAnimationSize] = useState<AnimationSize>(48);
  const [logoSpinner, setLogoSpinner] = useState<Spinner | null>(null);

  const handleCopy = useCallback(async (name: string) => {
    try {
      await navigator.clipboard.writeText(SPINNER_CODE[name]);
      setCopied(name);
      setTimeout(() => setCopied(null), 2000);
    } catch { /* clipboard unavailable */ }
  }, []);

  const filtered = activeTag ? SPINNERS.filter(spinner => spinner.tags.includes(activeTag)) : SPINNERS;
  const stageSize = animationSize * 2;
  const hasActiveFilters = activeTag !== null;
  const clearFilters = () => {
    setActiveTag(null);
  };
  const LogoSpinner = logoSpinner?.Component;
  const playRandomLogoSpinner = () => {
    setLogoSpinner(current => {
      const choices = LOGO_SPINNERS.filter(spinner => spinner.name !== current?.name);
      return choices[Math.floor(Math.random() * choices.length)];
    });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', gap: 8, fontFamily: 'Google Sans', background: '#f4f4f4' }}>

      {/* ─── Sidebar ─── */}
      <aside style={{
        width: 272,
        minWidth: 300,
        height: 'calc(100vh - 16px)',
        position: 'sticky',
        top: 8,
        margin: '8px 0 8px 8px',
        alignSelf: 'flex-start',
        display: 'flex',
        flexDirection: 'column',
        background: C.sidebarBg,
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 16,
        overflow: 'hidden',
      }}>

        {/* Logo + tagline */}
        <div style={{ padding: '32px 24px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            {/* Logo mark */}
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
              boxShadow: '0 2px 8px rgba(0,0,0,0.24)',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
            }}
              onMouseEnter={playRandomLogoSpinner}
              onMouseLeave={() => setLogoSpinner(null)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {LogoSpinner ? (
                  <motion.div
                    key={logoSpinner?.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    style={{ width: 80, height: 80, position: 'absolute' }}
                  >
                    <LogoSpinner />
                  </motion.div>
                ) : (
                  <motion.div
                    key="two-dots"
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    style={{ display: 'flex', alignItems: 'center', gap: 4 }}
                  >
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.ink }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: C.ink }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <span style={{
              fontSize: 20,
              fontWeight: 700,
              color: '#fff',
              fontFamily: 'Google Sans',
              WebkitTextStroke: '0.25px currentColor',
            }}>
              two dots
            </span>
          </div>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.66)', lineHeight: 1.6, fontWeight: 300 }}>
            a curated collection of minimal, expressive loading states.
          </p>
        </div>

        {/* Filter nav */}
        <nav style={{ flex: 1, padding: '0 24px', overflowY: 'auto' }} className="no-scrollbar">
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '8px 0', marginTop: 0 }}>
            choose a feeling
          </div>

          {/* All animations */}
          <NavItem
            active={activeTag === null}
            onClick={() => setActiveTag(null)}
            icon={<div style={{ width: 7, height: 7, borderRadius: '50%', background: 'currentColor', opacity: 0.6 }} />}
            label="all animations"
            count={SPINNERS.length}
          />

          {ALL_TAGS.map(tag => (
            <NavItem
              key={tag}
              active={activeTag === tag}
              onClick={() => setActiveTag(tag)}
              icon={<TagIcon tag={tag} />}
              label={tag}
              count={SPINNERS.filter(spinner => spinner.tags.includes(tag)).length}
            />
          ))}
        </nav>

        {/* Sidebar footer */}
        <div style={{ padding: 24, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.52)' }}>
            <span>react · framer motion · tailwind css</span>
            <span>
              built by{' '}
              <a
                href="https://olive-almond.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.38)', color: 'inherit' }}
              >
                olive+almond
              </a>
            </span>
          </div>
        </div>
      </aside>

      {/* ─── Main ─── */}
      <main
        className="no-scrollbar"
        style={{
          flex: 1,
          minWidth: 0,
          height: 'calc(100vh - 16px)',
          margin: '8px 8px 8px 0',
          display: 'flex',
          flexDirection: 'column',
          background: C.mainBg,
          border: `1px solid ${C.border}`,
          borderRadius: 16,
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
      >

        {/* Sticky top bar */}
        <div style={{
          position: 'sticky', top: 0, zIndex: 10,
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${C.borderMid}`,
          padding: '16px 24px',
          display: 'flex', alignItems: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div
              role="group"
              aria-label="Animation size"
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
            <span style={{ fontSize: 12, color: C.muted }}>size</span>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              padding: 4,
              gap: 4,
              border: `1px solid ${C.border}`,
              borderRadius: 8,
              background: '#fff',
            }}>
              {ANIMATION_SIZES.map(size => {
                const active = animationSize === size;
                return (
                  <motion.button
                    key={size}
                    type="button"
                    aria-label={`${size} by ${size} pixels`}
                    aria-pressed={active}
                    onClick={() => setAnimationSize(size)}
                    initial={false}
                    animate={{ color: active ? '#fff' : C.muted, backgroundColor: 'transparent' }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    style={{
                      minWidth: 32,
                      height: 32,
                      padding: '0 8px',
                      border: 'none',
                      borderRadius: 6,
                      position: 'relative',
                      zIndex: 1,
                      background: 'transparent',
                      fontSize: 12,
                      fontWeight: active ? 600 : 500,
                      fontFamily: 'Google Sans',
                      cursor: 'pointer',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="animation-size-selection"
                        transition={{ type: 'spring', stiffness: 520, damping: 34 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          zIndex: 0,
                          borderRadius: 6,
                          background: C.ink,
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{size}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: C.muted,
                  padding: '4px 0',
                  fontSize: 12,
                  fontFamily: 'Google Sans',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  textUnderlineOffset: 3,
                }}
              >
                clear filters
              </button>
            )}
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, paddingBottom: 64 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((spinner, i) => (
              <motion.div
                layout
                key={spinner.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.18 } }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }}
                data-testid={`card-spinner-${spinner.name}`}
                className="group"
                style={{
                  display: 'flex', alignItems: 'center', gap: 24,
                  padding: '24px 24px',
                  borderBottom: `1px solid ${C.borderMid}`,
                  background: 'transparent',
                  transition: 'background-color 0.14s ease-out',
                  cursor: 'default',
                }}
                onMouseEnter={event => {
                  event.currentTarget.style.backgroundColor = '#fcfcfc';
                }}
                onMouseLeave={event => {
                  event.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {/* Animation stage */}
                <motion.div
                  initial={false}
                  animate={{ width: stageSize, height: stageSize }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  style={{
                    flexShrink: 0,
                  borderRadius: 12,
                  background: '#fff',
                  border: `1px solid ${C.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative', overflow: 'hidden',
                  transition: 'border-color 0.25s, box-shadow 0.25s',
                  }}
                >
                  <motion.div
                    initial={false}
                    animate={{ scale: animationSize / 80 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      width: 80,
                      height: 80,
                      transformOrigin: 'center',
                    }}
                  >
                    <spinner.Component />
                  </motion.div>
                </motion.div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
                  <div>
                    <h2 style={{ fontSize: 16, fontWeight: 600, color: C.ink, textTransform: 'lowercase', margin: 0, fontFamily: 'Google Sans' }}>
                      {spinner.name}
                    </h2>
                    <p style={{ fontSize: 14, color: C.muted, fontWeight: 300, margin: '8px 0 16px', textTransform: 'lowercase' }}>
                      {spinner.description}
                    </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {spinner.tags.map(tag => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setActiveTag(tag)}
                            aria-pressed={activeTag === tag}
                            style={{
                            border: 'none',
                          padding: '4px 8px', borderRadius: 6,
                            background: activeTag === tag ? '#e4e4e4' : C.pill,
                            color: C.pillText,
                          fontSize: 12, fontWeight: 600,
                            fontFamily: 'Google Sans',
                          textTransform: 'lowercase',
                            cursor: 'pointer',
                            transition: 'background 0.16s',
                        }}>
                          {tag}
                          </button>
                      ))}
                    </div>
                  </div>

                  {/* Copy button */}
                  <button
                    type="button"
                    data-testid={`button-copy-${spinner.name}`}
                    onClick={() => handleCopy(spinner.name)}
                    aria-label={`Copy ${spinner.name} component code`}
                    style={{
                      flexShrink: 0,
                      display: 'flex', alignItems: 'center', gap: 8,
                      padding: '8px 16px', borderRadius: 8, border: `1px solid ${C.border}`,
                      background: copied === spinner.name ? '#f0faf4' : '#fff',
                      color: copied === spinner.name ? '#16a34a' : C.ink,
                      borderColor: copied === spinner.name ? 'rgba(22,163,74,0.25)' : C.border,
                      fontSize: 14, fontWeight: 500, fontFamily: 'Google Sans',
                      cursor: 'pointer',
                       transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                    }}
                    onMouseEnter={e => {
                      if (copied !== spinner.name) {
                        (e.currentTarget as HTMLButtonElement).style.background = C.ink;
                        (e.currentTarget as HTMLButtonElement).style.color = '#fff';
                        (e.currentTarget as HTMLButtonElement).style.borderColor = C.ink;
                      }
                    }}
                    onMouseLeave={e => {
                      if (copied !== spinner.name) {
                        (e.currentTarget as HTMLButtonElement).style.background = '#fff';
                        (e.currentTarget as HTMLButtonElement).style.color = C.ink;
                        (e.currentTarget as HTMLButtonElement).style.borderColor = C.border;
                      }
                    }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied === spinner.name ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                        >
                          <Check size={15} strokeWidth={2.5} />
                          copied!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.7, opacity: 0 }}
                          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                        >
                          <Copy size={15} strokeWidth={2} />
                          copy code
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </motion.div>
            ))}

            {filtered.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ padding: '96px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 12, background: C.pill, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#d4d4d4' }} />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 500, color: C.ink, textTransform: 'lowercase', marginBottom: 8 }}>no animations found</h3>
                <p style={{ fontSize: 14, color: C.muted, textTransform: 'lowercase' }}>try selecting a different mood to see more.</p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    style={{
                      marginTop: 16,
                      padding: '8px 16px',
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      background: '#fff',
                      color: C.ink,
                      fontSize: 14,
                      fontWeight: 500,
                      fontFamily: 'Google Sans',
                      cursor: 'pointer',
                    }}
                  >
                    clear filters
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// ─── Nav item sub-component ───────────────────────────────────────────────────

function NavItem({
  active, onClick, icon, label, count,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count?: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={false}
      animate={{
        backgroundColor: active || hovered ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0)',
        color: active ? 'rgba(255,255,255,1)' : hovered ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.58)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 12px', borderRadius: 8, border: 'none',
        fontWeight: 400,
        fontSize: 14, fontFamily: 'Google Sans',
        textTransform: 'lowercase', textAlign: 'left',
        cursor: 'pointer',
        marginBottom: 8,
      }}
    >
      <span style={{
        width: 16,
        height: 16,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {icon}
      </span>
      <span style={{ flex: 1 }}>{label}</span>
      <AnimatePresence initial={false}>
        {count !== undefined && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85, width: 0 }}
            animate={{ opacity: 1, scale: 1, width: 'auto' }}
            exit={{ opacity: 0, scale: 0.85, width: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            style={{
              overflow: 'hidden',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 12,
              fontWeight: 600,
              background: 'rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.82)',
              padding: '4px 8px',
               borderRadius: 4,
            }}
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

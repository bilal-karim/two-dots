import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Bot, Check, ChevronDown, Code2, Copy, LoaderCircle, Minus, Sparkles, X, SlidersHorizontal } from 'lucide-react';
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
type UseCase = 'loading' | 'thinking';
type Spinner = {
  name: string;
  description: string;
  tags: Tag[];
  useCases: UseCase[];
  useCaseNotes: Record<UseCase, string>;
  Component: ComponentType;
};

const SPINNER_CODE: Record<string, string> = {
  chase: chaseCode, shy: shyCode, gravity: gravityCode,
  orbit: orbitCode, telepathy: telepathyCode, tug: tugCode,
  heartbeat: heartbeatCode, jazz: jazzCode, mirror: mirrorCode,
  breathe: breatheCode, magnetic: magneticCode, wobble: wobbleCode,
  relay: relayCode, pendulum: pendulumCode, skip: skipCode,
};

const SPINNERS: Spinner[] = [
  { name: 'chase', description: 'always closing, never catching', tags: ['rhythmic', 'tension'], useCases: ['thinking'], useCaseNotes: { loading: 'refreshing a list while the next result is nearly ready.', thinking: 'an agent is searching several paths before committing.' }, Component: Chase },
  { name: 'shy', description: 'almost, almost — nope', tags: ['playful', 'calm'], useCases: ['loading'], useCaseNotes: { loading: 'a small UI element is waiting for a brief response.', thinking: 'an agent is considering an answer before it speaks.' }, Component: Shy },
  { name: 'gravity', description: 'what goes up...', tags: ['tension', 'rhythmic'], useCases: ['thinking'], useCaseNotes: { loading: 'a result is assembling after a short, visible wait.', thinking: 'an agent is working through a harder, multi-step task.' }, Component: Gravity },
  { name: 'orbit', description: 'one anchor, one explorer', tags: ['calm', 'rhythmic'], useCases: ['loading'], useCaseNotes: { loading: 'background content is syncing without interrupting the flow.', thinking: 'an agent is circling the context for the right next move.' }, Component: Orbit },
  { name: 'telepathy', description: 'connected without touching', tags: ['calm'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'two connected surfaces are catching up in the background.', thinking: 'an agent is connecting signals across your request.' }, Component: Telepathy },
  { name: 'tug', description: 'the space between you has weight', tags: ['tension', 'playful'], useCases: ['thinking'], useCaseNotes: { loading: 'a handoff is in progress between two pieces of work.', thinking: 'an agent is weighing two possible directions.' }, Component: Tug },
  { name: 'heartbeat', description: 'lub-dub, pause, repeat', tags: ['rhythmic', 'tension'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'a live update is arriving in a steady rhythm.', thinking: 'an agent is checking in as it works through the task.' }, Component: Heartbeat },
  { name: 'jazz', description: 'off-beat but in sync', tags: ['playful', 'rhythmic'], useCases: ['thinking'], useCaseNotes: { loading: 'a playful product moment has a short delay.', thinking: 'an agent is exploring ideas with creative energy.' }, Component: Jazz },
  { name: 'mirror', description: 'your move', tags: ['calm'], useCases: ['loading'], useCaseNotes: { loading: 'a response is mirroring a change elsewhere in the interface.', thinking: 'an agent is reflecting on what you just shared.' }, Component: Mirror },
  { name: 'breathe', description: 'in. out. still here.', tags: ['calm'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'a calm wait keeps the interface feeling unhurried.', thinking: 'an agent is pausing to formulate a thoughtful response.' }, Component: Breathe },
  { name: 'magnetic', description: 'repel, resist, snap', tags: ['tension'], useCases: ['thinking'], useCaseNotes: { loading: 'a stronger action is settling into place.', thinking: 'an agent is closing in on a decisive next step.' }, Component: Magnetic },
  { name: 'wobble', description: 'uncertain but together', tags: ['playful'], useCases: ['loading'], useCaseNotes: { loading: 'a lightweight interaction is resolving with personality.', thinking: 'an agent is testing an idea before it settles.' }, Component: Wobble },
  { name: 'relay', description: 'one fades so the other can shine', tags: ['rhythmic', 'calm'], useCases: ['loading', 'thinking'], useCaseNotes: { loading: 'background work is moving smoothly from one step to the next.', thinking: 'an agent is handing work between connected steps.' }, Component: Relay },
  { name: 'pendulum', description: 'tick. tock. watching.', tags: ['rhythmic', 'tension'], useCases: ['thinking'], useCaseNotes: { loading: 'a recurring task is moving through a predictable wait.', thinking: 'an agent is comparing options back and forth.' }, Component: Pendulum },
  { name: 'skip', description: 'gravity is a suggestion', tags: ['playful', 'rhythmic'], useCases: ['loading'], useCaseNotes: { loading: 'a fast, casual update is about to land.', thinking: 'an agent is moving quickly through a simple request.' }, Component: Skip },
];

const ALL_TAGS: Tag[] = ['calm', 'playful', 'rhythmic', 'tension'];
const ANIMATION_SIZES = [24, 32, 48, 64] as const;
type AnimationSize = (typeof ANIMATION_SIZES)[number];
const DEFAULT_ANIMATION_SIZE: AnimationSize = 32;
const LOGO_DOT_SIZE = DEFAULT_ANIMATION_SIZE / 10;
const LOGO_ANIMATION_CANVAS_SIZE = 144;
const LOGO_ANIMATION_SCALE = 0.3;
const LOGO_HOVER_SIZE = 48;
const USE_CASES: Array<{ value: UseCase; label: string }> = [
  { value: 'loading', label: 'loading' },
  { value: 'thinking', label: 'agent thinking' },
];
const LOGO_SPINNERS = SPINNERS;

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

function UseCaseIcon({ useCase }: { useCase: UseCase }) {
  return useCase === 'loading'
    ? <LoaderCircle size={14} className="opacity-60" />
    : <Bot size={14} className="opacity-60" />;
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

const TSX_TOKEN_PATTERN = /\/\*[\s\S]*?\*\/|\/\/.*$|`(?:\\.|[^`])*`|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|<\/?[A-Za-z][\w.:-]*|\b(?:import|from|export|default|function|return|const|let|var|as|type|interface|if|else|for|while|new|async|await)\b|\b(?:true|false|null|undefined|Infinity)\b|\b[A-Za-z_$][\w$]*(?=\s*[:=])|\b\d+(?:\.\d+)?\b/gm;

function tokenColor(token: string) {
  if (token.startsWith('//') || token.startsWith('/*')) return '#75808d';
  if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) return '#a5d6ff';
  if (token.startsWith('<')) return '#7dd3fc';
  if (/^(import|from|export|default|function|return|const|let|var|as|type|interface|if|else|for|while|new|async|await)$/.test(token)) return '#c792ea';
  if (/^(true|false|null|undefined|Infinity)$/.test(token)) return '#ffcb6b';
  if (/^\d/.test(token)) return '#b5cea8';
  return '#9cdcfe';
}

function highlightTsx(source: string): ReactNode[] {
  const highlighted: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of source.matchAll(TSX_TOKEN_PATTERN)) {
    const token = match[0];
    const start = match.index ?? 0;
    if (start > lastIndex) highlighted.push(source.slice(lastIndex, start));
    highlighted.push(
      <span key={`${start}-${token}`} style={{ color: tokenColor(token) }}>
        {token}
      </span>,
    );
    lastIndex = start + token.length;
  }

  if (lastIndex < source.length) highlighted.push(source.slice(lastIndex));
  return highlighted;
}

function NavItem({ active, onClick, icon, label, count }: { active: boolean; onClick: () => void; icon: ReactNode; label: string; count: number }) {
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
      <span style={{
        minWidth: 22,
        height: 22,
        padding: '0 6px',
        borderRadius: 4,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255,255,255,0.08)',
        color: 'rgba(255,255,255,0.72)',
        fontSize: 11,
      }}>
        {count}
      </span>
    </motion.button>
  );
}

export default function Home() {
  const [activeTag, setActiveTag] = useState<Tag | null>(null);
  const [activeUseCase, setActiveUseCase] = useState<UseCase | null>(null);
  const [copied,    setCopied]    = useState<string | null>(null);
  const [animationSize, setAnimationSize] = useState<AnimationSize>(DEFAULT_ANIMATION_SIZE);
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const [logoSpinner, setLogoSpinner] = useState<Spinner | null>(null);
  const [mobileFiltersExpanded, setMobileFiltersExpanded] = useState(false);

  const pillStripRef = useRef<HTMLDivElement>(null);
  const useCaseStripRef = useRef<HTMLDivElement>(null);

  // Scroll the active pill into view whenever activeTag changes (mobile mood strip)
  useEffect(() => {
    const strip = pillStripRef.current;
    if (!strip) return;
    const active = strip.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!active) return;
    const stripLeft = strip.getBoundingClientRect().left;
    const pillLeft  = active.getBoundingClientRect().left;
    const pillRight = pillLeft + active.offsetWidth;
    const stripRight = stripLeft + strip.clientWidth;
    const padding = 16;
    if (pillLeft < stripLeft + padding) {
      strip.scrollBy({ left: pillLeft - stripLeft - padding, behavior: 'smooth' });
    } else if (pillRight > stripRight - padding) {
      strip.scrollBy({ left: pillRight - stripRight + padding, behavior: 'smooth' });
    }
  }, [activeTag]);

  // Scroll the active use-case pill into view whenever activeUseCase changes (mobile expanded strip)
  useEffect(() => {
    const strip = useCaseStripRef.current;
    if (!strip) return;
    const active = strip.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!active) return;
    const stripLeft = strip.getBoundingClientRect().left;
    const pillLeft  = active.getBoundingClientRect().left;
    const pillRight = pillLeft + active.offsetWidth;
    const stripRight = stripLeft + strip.clientWidth;
    const padding = 16;
    if (pillLeft < stripLeft + padding) {
      strip.scrollBy({ left: pillLeft - stripLeft - padding, behavior: 'smooth' });
    } else if (pillRight > stripRight - padding) {
      strip.scrollBy({ left: pillRight - stripRight + padding, behavior: 'smooth' });
    }
  }, [activeUseCase]);

  const handleCopy = useCallback(async (name: string) => {
    try {
      await navigator.clipboard.writeText(SPINNER_CODE[name]);
      setCopied(name);
      setTimeout(() => setCopied(null), 1500);
    } catch { /* clipboard unavailable */ }
  }, []);

  const filtered = SPINNERS.filter(spinner =>
    (!activeTag || spinner.tags.includes(activeTag)) &&
    (!activeUseCase || spinner.useCases.includes(activeUseCase)),
  );
  const stageSize = animationSize * 2;
  const hasActiveFilters = activeTag !== null || activeUseCase !== null;
  const clearFilters = () => {
    setActiveTag(null);
    setActiveUseCase(null);
  };
  const LogoSpinner = logoSpinner?.Component;
  const playRandomLogoSpinner = () => {
    setLogoSpinner(current => {
      const choices = LOGO_SPINNERS.filter(spinner => spinner.name !== current?.name);
      return choices[Math.floor(Math.random() * choices.length)];
    });
  };

  return (
    <div className="two-dots-shell" style={{ minHeight: '100vh', display: 'flex', gap: 8, fontFamily: 'Google Sans', background: '#f4f4f4' }}>

      {/* ─── Sidebar ─── */}
      <aside className="two-dots-sidebar" style={{
        width: 272,
        minWidth: 272,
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
            <motion.div
              initial={false}
              animate={{
                width: LogoSpinner ? LOGO_HOVER_SIZE : 32,
                height: LogoSpinner ? LOGO_HOVER_SIZE : 32,
                borderRadius: LogoSpinner ? 12 : 8,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              aria-label="Preview a random two dots animation"
              tabIndex={0}
              style={{
              width: 32, height: 32, borderRadius: 8,
              background: '#fff', color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
              boxShadow: '0 2px 8px rgba(0,0,0,0.24)',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
            }}
              onMouseEnter={playRandomLogoSpinner}
              onMouseLeave={() => setLogoSpinner(null)}
              onFocus={playRandomLogoSpinner}
              onBlur={() => setLogoSpinner(null)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {LogoSpinner ? (
                  <motion.div
                    key={logoSpinner?.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    style={{
                      width: LOGO_ANIMATION_CANVAS_SIZE,
                      height: LOGO_ANIMATION_CANVAS_SIZE,
                      position: 'absolute',
                      inset: 0,
                      margin: 'auto',
                      transform: `scale(${LOGO_ANIMATION_SCALE})`,
                      transformOrigin: 'center',
                    }}
                  >
                    <div style={{ width: 80, height: 80, position: 'absolute', inset: 0, margin: 'auto' }}>
                      <LogoSpinner />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="two-dots"
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    style={{ display: 'flex', alignItems: 'center', gap: LOGO_DOT_SIZE / 2 }}
                  >
                    <div style={{ width: LOGO_DOT_SIZE, height: LOGO_DOT_SIZE, borderRadius: '50%', background: C.ink }} />
                    <div style={{ width: LOGO_DOT_SIZE, height: LOGO_DOT_SIZE, borderRadius: '50%', background: C.ink }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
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
        <nav
          style={{ flex: 1, padding: '0 24px', overflowY: 'auto' }}
          className="two-dots-sidebar-nav no-scrollbar"
        >
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '8px 0', marginTop: 0 }}>
            choose a feeling
          </div>

          {/* All animations */}
          <NavItem
            active={activeTag === null && activeUseCase === null}
            onClick={clearFilters}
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

          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '20px 0 8px' }}>
            use it for
          </div>
          <NavItem
            active={activeUseCase === null}
            onClick={() => setActiveUseCase(null)}
            icon={<div style={{ width: 7, height: 7, borderRadius: '50%', background: 'currentColor', opacity: 0.6 }} />}
            label="all use cases"
            count={SPINNERS.length}
          />
          {USE_CASES.map(option => (
            <NavItem
              key={option.value}
              active={activeUseCase === option.value}
              onClick={() => setActiveUseCase(option.value)}
              icon={<UseCaseIcon useCase={option.value} />}
              label={option.label}
              count={SPINNERS.filter(spinner => spinner.useCases.includes(option.value)).length}
            />
          ))}

          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '20px 0 8px' }}>
            preview size
          </div>
          <div
            role="group"
            aria-label="Animation size"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              width: '100%',
              gap: 4,
            }}
          >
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
                  animate={{ color: active ? C.ink : 'rgba(255,255,255,0.64)' }}
                  transition={{ duration: 0.12, ease: 'easeOut' }}
                  style={{
                    width: '100%',
                    height: 32,
                    padding: 0,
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
                        background: '#fff',
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{size}</span>
                </motion.button>
              );
            })}
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              style={{
                marginTop: 20,
                border: 'none',
                background: 'transparent',
                color: 'rgba(255,255,255,0.7)',
                padding: 0,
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
        </nav>

        {/* Sidebar footer */}
        <div className="two-dots-sidebar-footer" style={{ padding: 24, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.52)' }}>
            <span>react · framer motion · tailwind css</span>
            <span>
              built by{' '}
              <a
                className="two-dots-footer-link"
                href="https://olive-almond.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.38)', color: 'inherit', transition: 'color 0.15s ease-out, text-decoration-color 0.15s ease-out' }}
              >
                olive+almond
              </a>
            </span>
          </div>
        </div>
      </aside>

      {/* ─── Main ─── */}
      <main
        className="two-dots-gallery no-scrollbar"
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

        {/* Mobile-only unified sticky filters */}
        <div className="two-dots-mobile-filters-container">
          <div className="two-dots-mobile-filters-bar">
            <div ref={pillStripRef} className="two-dots-mobile-moods no-scrollbar">
              {([{ value: null, label: 'all' }, ...ALL_TAGS.map(t => ({ value: t as Tag | null, label: t }))] as { value: Tag | null; label: string }[]).map(({ value, label }) => {
                const active = activeTag === value;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveTag(value)}
                    aria-pressed={active}
                    className="two-dots-mobile-mood-pill"
                    data-active={active}
                  >
                    {label}
                    {value !== null && (
                      <span className="two-dots-mobile-pill-count">
                        {SPINNERS.filter(s => s.tags.includes(value as Tag)).length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="two-dots-mobile-filter-toggle-wrapper">
              <button
                type="button"
                className="two-dots-mobile-filter-btn"
                onClick={() => setMobileFiltersExpanded(!mobileFiltersExpanded)}
                aria-expanded={mobileFiltersExpanded}
                data-active={hasActiveFilters || mobileFiltersExpanded}
              >
                {mobileFiltersExpanded ? <X size={18} /> : <SlidersHorizontal size={18} />}
                {hasActiveFilters && !mobileFiltersExpanded && (
                  <span className="two-dots-mobile-filter-badge" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileFiltersExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                style={{ overflow: 'hidden' }}
              >
                <div className="two-dots-mobile-expanded-filters">
                  <div className="two-dots-mobile-expanded-section">
                    <span className="two-dots-mobile-expanded-label">use it for</span>
                    <div ref={useCaseStripRef} className="two-dots-mobile-usecase-pills no-scrollbar">
                      {([{ value: null, label: 'all use cases' }, ...USE_CASES] as { value: UseCase | null; label: string }[]).map(({ value, label }) => {
                        const active = activeUseCase === value;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setActiveUseCase(value)}
                            aria-pressed={active}
                            className="two-dots-mobile-usecase-pill"
                            data-active={active}
                          >
                            {value !== null && (
                              <span className="two-dots-mobile-usecase-icon">
                                <UseCaseIcon useCase={value} />
                              </span>
                            )}
                            {label}
                            {value !== null && (
                              <span className="two-dots-mobile-pill-count">
                                {SPINNERS.filter(s => s.useCases.includes(value as UseCase)).length}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="two-dots-mobile-expanded-section">
                    <span className="two-dots-mobile-expanded-label">preview size</span>
                    <div className="two-dots-mobile-size-group">
                      {ANIMATION_SIZES.map(size => {
                        const active = animationSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setAnimationSize(size)}
                            aria-pressed={active}
                            className="two-dots-mobile-size-btn"
                            data-active={active}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {hasActiveFilters && (
                    <div className="two-dots-mobile-expanded-footer">
                      <button type="button" onClick={clearFilters} className="two-dots-mobile-clear-btn">
                        clear filters
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* List */}
        <div style={{ flex: 1, paddingBottom: 64 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((spinner, i) => {
              const displayedUseCase = activeUseCase ?? spinner.useCases[0];

              return (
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
                   display: 'block',
                   padding: 24,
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
                <div className="two-dots-row-main" style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  {/* Animation stage */}
                  <motion.div
                    className="two-dots-stage"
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

                  <div className="two-dots-row-info" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
                    <div className="two-dots-row-copy" style={{ minWidth: 0 }}>
                      <div className="two-dots-row-title" style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 10, rowGap: 2 }}>
                        <h2 style={{ fontSize: 16, fontWeight: 600, color: C.ink, textTransform: 'lowercase', margin: 0, fontFamily: 'Google Sans' }}>
                          {spinner.name}
                        </h2>
                        <p style={{ fontSize: 14, color: C.muted, fontWeight: 300, margin: 0, textTransform: 'lowercase' }}>
                          {spinner.description}
                        </p>
                      </div>
                      <p className="two-dots-row-usecase" style={{ fontSize: 12, color: C.muted, lineHeight: 1.5, margin: '3px 0 0', maxWidth: 620 }}>
                        <span style={{ color: C.ink, fontWeight: 600, textTransform: 'lowercase' }}>
                          best for {displayedUseCase === 'loading' ? 'loading' : 'agent thinking'} ·{' '}
                        </span>
                        {spinner.useCaseNotes[displayedUseCase]}
                      </p>
                    </div>

                    <div className="two-dots-row-actions" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button
                        type="button"
                        className="two-dots-action-btn two-dots-code-btn"
                        data-testid={`button-view-code-${spinner.name}`}
                        onClick={() => setExpandedCode(current => current === spinner.name ? null : spinner.name)}
                        aria-expanded={expandedCode === spinner.name}
                        aria-controls={`code-${spinner.name}`}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 6,
                          width: 'auto', height: 36, padding: '0 10px', borderRadius: 8, border: `1px solid ${C.border}`,
                          background: expandedCode === spinner.name ? C.ink : '#fff',
                          color: expandedCode === spinner.name ? '#fff' : C.ink,
                          fontSize: 12, fontWeight: 600, fontFamily: 'Google Sans',
                          cursor: 'pointer',
                          transition: 'background 0.12s ease-out, color 0.12s ease-out, border-color 0.12s ease-out',
                        }}
                      >
                        <Code2 size={14} strokeWidth={2} />
                        <span className="two-dots-view-code-label">view code</span>
                        <ChevronDown
                          className="two-dots-view-code-chevron"
                          size={14}
                          strokeWidth={2}
                          style={{ transform: expandedCode === spinner.name ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.12s ease-out' }}
                        />
                      </button>
                      <button
                        type="button"
                        className="two-dots-action-btn"
                        data-testid={`button-copy-${spinner.name}`}
                        onClick={() => handleCopy(spinner.name)}
                        aria-label={`Copy ${spinner.name} component code`}
                        title={copied === spinner.name ? 'Code copied' : 'Copy code'}
                        style={{
                          width: 36, height: 36, flexShrink: 0,
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          padding: 0, borderRadius: 8, border: `1px solid ${copied === spinner.name ? 'rgba(22,163,74,0.25)' : C.border}`,
                          background: copied === spinner.name ? '#f0faf4' : '#fff',
                          color: copied === spinner.name ? '#16a34a' : C.ink,
                          cursor: 'pointer',
                          transition: 'background 0.12s ease-out, border-color 0.12s ease-out, color 0.12s ease-out',
                        }}
                      >
                        {copied === spinner.name ? <Check size={16} strokeWidth={2.7} /> : <Copy size={15} strokeWidth={2} />}
                      </button>
                    </div>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {expandedCode === spinner.name && (
                    <motion.section
                      id={`code-${spinner.name}`}
                      initial={{ height: 0, opacity: 0, y: -6 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -6 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{
                        marginTop: 20,
                        border: `1px solid ${C.border}`,
                        borderRadius: 10,
                        overflow: 'hidden',
                        background: '#111',
                      }}>
                        <div style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          padding: '10px 12px', borderBottom: '1px solid rgba(255,255,255,0.1)',
                          color: 'rgba(255,255,255,0.6)', fontSize: 12, fontFamily: 'Google Sans',
                        }}>
                          <span>{spinner.name}.tsx</span>
                          <span>React + Framer Motion</span>
                        </div>
                        <pre style={{
                          margin: 0, padding: 16, maxHeight: 300, overflow: 'auto',
                          color: 'rgba(255,255,255,0.9)', fontSize: 12, lineHeight: 1.6,
                          fontFamily: '"Fragment Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace',
                        }}>
                          <code style={{ fontFamily: '"Fragment Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace' }}>
                            {highlightTsx(SPINNER_CODE[spinner.name])}
                          </code>
                        </pre>
                      </div>
                    </motion.section>
                  )}
                </AnimatePresence>
              </motion.div>
              );
            })}
          </AnimatePresence>
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '64px 24px',
                textAlign: 'center',
                color: C.muted,
                fontFamily: 'Google Sans',
              }}
            >
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: C.borderMid, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <SearchIcon />
              </div>
              <p style={{ fontSize: 15, margin: '0 0 4px', color: C.ink, fontWeight: 500 }}>no animations match these filters</p>
              <p style={{ fontSize: 14, margin: '0 0 16px' }}>try clearing some to see more.</p>
              <button
                type="button"
                onClick={clearFilters}
                style={{
                  border: 'none', background: C.ink, color: '#fff',
                  padding: '8px 16px', borderRadius: 20, fontSize: 13, fontWeight: 500, fontFamily: 'Google Sans',
                  cursor: 'pointer',
                }}
              >
                clear filters
              </button>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

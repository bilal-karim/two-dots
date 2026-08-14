import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Bot, Check, ChevronDown, Code2, Copy, LoaderCircle, Minus, Sparkles, X, SlidersHorizontal, Layers } from 'lucide-react';
import { LoaderCodeExport } from '@/components/loader-code-export';
import {
  ALL_TAGS,
  MOMENTS,
  USE_CASES,
  type Moment,
  type MomentId,
  type Tag,
  type UseCase,
} from '@/data/spinners';
import { SPINNER_CODE, SPINNERS } from '@/data/spinner-registry';
import { getLoaderExport, type LoaderExportVariant } from '@/lib/loader-exports';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

const ANIMATION_SIZES = [24, 32, 48, 64] as const;
type AnimationSize = (typeof ANIMATION_SIZES)[number];
const DEFAULT_ANIMATION_SIZE: AnimationSize = 48;
function TagIcon({ tag }: { tag: string }) {
  const cls = '';
  switch (tag) {
    case 'calm':     return <Minus size={14} className={cls} />;
    case 'playful':  return <Sparkles size={14} className={cls} />;
    case 'rhythmic': return <Activity size={14} className={cls} />;
    case 'tension':  return <Code2 size={14} className={cls} />;
    default:         return <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />;
  }
}

function UseCaseIcon({ useCase }: { useCase: UseCase }) {
  return useCase === 'loading'
    ? <LoaderCircle size={14} />
    : <Bot size={14} />;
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

function copyKey(name: string, variant: LoaderExportVariant) {
  return `${name}:${variant}`;
}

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
  const [activeMoment, setActiveMoment] = useState<MomentId | null>(null);
  const [copied,    setCopied]    = useState<string | null>(null);
  const [animationSize, setAnimationSize] = useState<AnimationSize>(DEFAULT_ANIMATION_SIZE);
  const [hoveredSize, setHoveredSize] = useState<AnimationSize | null>(null);
  const [expandedCode, setExpandedCode] = useState<string | null>(null);
  const [exportVariant, setExportVariant] = useState<LoaderExportVariant>('tailwind');
  const [mobileFiltersExpanded, setMobileFiltersExpanded] = useState(false);
  const [focusedSpinner, setFocusedSpinner] = useState<string | null>(null);

  const pillStripRef = useRef<HTMLDivElement>(null);
  const useCaseStripRef = useRef<HTMLDivElement>(null);
  const momentStripRef = useRef<HTMLDivElement>(null);
  const copiedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copiedTimeoutRef.current) clearTimeout(copiedTimeoutRef.current);
  }, []);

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

  // Scroll the active moment pill into view (mobile expanded strip)
  useEffect(() => {
    const strip = momentStripRef.current;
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
  }, [activeMoment]);

  const handleCopy = useCallback(async (
    name: string,
    code: string,
    variant: LoaderExportVariant,
  ) => {
    try {
      await navigator.clipboard.writeText(code);
      const key = copyKey(name, variant);
      if (copiedTimeoutRef.current) clearTimeout(copiedTimeoutRef.current);
      setCopied(key);
      copiedTimeoutRef.current = setTimeout(() => {
        setCopied((current) => current === key ? null : current);
        copiedTimeoutRef.current = null;
      }, 1500);
    } catch { /* clipboard unavailable */ }
  }, []);

  // Derive the set of spinner names included in the active moment
  const momentSpinnerNames = activeMoment
    ? new Set(MOMENTS.find(m => m.id === activeMoment)!.spinners)
    : null;

  const filtered = SPINNERS.filter(spinner =>
    (!activeTag || spinner.tags.includes(activeTag)) &&
    (!activeUseCase || spinner.useCases.includes(activeUseCase)) &&
    (!momentSpinnerNames || momentSpinnerNames.has(spinner.name)),
  );

  // Count spinners per moment respecting the active tag/useCase filters
  const momentCount = (moment: Moment) => {
    const names = new Set(moment.spinners);
    return SPINNERS.filter(s =>
      names.has(s.name) &&
      (!activeTag || s.tags.includes(activeTag)) &&
      (!activeUseCase || s.useCases.includes(activeUseCase)),
    ).length;
  };

  const stageSize = animationSize * 2;
  const hasActiveFilters = activeTag !== null || activeUseCase !== null || activeMoment !== null;
  const clearFilters = () => {
    setActiveTag(null);
    setActiveUseCase(null);
    setActiveMoment(null);
  };

  const activeMomentData = activeMoment ? MOMENTS.find(m => m.id === activeMoment) : null;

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
          <div className="two-dots-brand" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="two-dots-brand-copy" style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <span style={{
                fontSize: 20,
                fontWeight: 700,
                color: '#fff',
                fontFamily: 'Google Sans',
                WebkitTextStroke: '0.25px currentColor',
              }}>
                two dots
              </span>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.66)', lineHeight: 1.35, fontWeight: 300, margin: 0 }}>
                a curated collection of minimal, expressive loading states.
              </p>
            </div>
          </div>
        </div>

        {/* Filter nav */}
        <nav
          style={{ flex: 1, padding: '0 24px', overflowY: 'auto' }}
          className="two-dots-sidebar-nav no-scrollbar"
        >
          {/* Product Moment Collections */}
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '8px 0', marginTop: 0 }}>
            moments
          </div>
          {MOMENTS.map(moment => (
            <NavItem
              key={moment.id}
              active={activeMoment === moment.id}
              onClick={() => {
                setActiveMoment(current => current === moment.id ? null : moment.id);
                setActiveTag(null);
                setActiveUseCase(null);
              }}
              icon={<Layers size={14} />}
              label={moment.label}
              count={moment.spinners.length}
            />
          ))}

          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '20px 0 8px' }}>
            purpose
          </div>
          <NavItem
            active={activeUseCase === null && activeMoment === null}
            onClick={() => setActiveUseCase(null)}
            icon={<div style={{ width: 7, height: 7, borderRadius: '50%', background: 'currentColor' }} />}
            label="all use cases"
            count={SPINNERS.length}
          />
          {USE_CASES.map(option => (
            <NavItem
              key={option.value}
              active={activeUseCase === option.value}
              onClick={() => { setActiveUseCase(option.value); setActiveMoment(null); }}
              icon={<UseCaseIcon useCase={option.value} />}
              label={option.label}
              count={SPINNERS.filter(spinner => spinner.useCases.includes(option.value)).length}
            />
          ))}

          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '20px 0 8px' }}>
            style
          </div>
          <NavItem
            active={activeTag === null && activeUseCase === null && activeMoment === null}
            onClick={clearFilters}
            icon={<div style={{ width: 7, height: 7, borderRadius: '50%', background: 'currentColor' }} />}
            label="all animations"
            count={SPINNERS.length}
          />
          {ALL_TAGS.map(tag => (
            <NavItem
              key={tag}
              active={activeTag === tag}
              onClick={() => { setActiveTag(tag); setActiveMoment(null); }}
              icon={<TagIcon tag={tag} />}
              label={tag}
              count={SPINNERS.filter(spinner => spinner.tags.includes(tag)).length}
            />
          ))}

          <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.52)', padding: '20px 0 8px' }}>
            size
          </div>
          <div
            role="group"
            aria-label="Animation size"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              width: '100%',
              gap: 8,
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
                  data-active={active}
                  className="two-dots-size-btn"
                  onClick={() => setAnimationSize(size)}
                  onHoverStart={() => setHoveredSize(size)}
                  onHoverEnd={() => setHoveredSize(null)}
                  initial={false}
                  animate={{
                    backgroundColor: active || hoveredSize === size ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0)',
                    color: active ? C.ink : hoveredSize === size ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.58)',
                  }}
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
                const active = activeTag === value && activeMoment === null;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => { setActiveTag(value); setActiveMoment(null); }}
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
                  {/* Purpose */}
                  <div className="two-dots-mobile-expanded-section">
                    <span className="two-dots-mobile-expanded-label">purpose</span>
                    <div ref={useCaseStripRef} className="two-dots-mobile-usecase-pills no-scrollbar">
                      {([{ value: null, label: 'all use cases' }, ...USE_CASES] as { value: UseCase | null; label: string }[]).map(({ value, label }) => {
                        const active = activeUseCase === value && activeMoment === null;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => { setActiveUseCase(value); setActiveMoment(null); }}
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

                  {/* Moments */}
                  <div className="two-dots-mobile-expanded-section">
                    <span className="two-dots-mobile-expanded-label">moments</span>
                    <div ref={momentStripRef} className="two-dots-mobile-usecase-pills no-scrollbar">
                      <button
                        type="button"
                        onClick={() => setActiveMoment(null)}
                        aria-pressed={activeMoment === null}
                        className="two-dots-mobile-usecase-pill"
                        data-active={activeMoment === null}
                      >
                        all moments
                      </button>
                      {MOMENTS.map(moment => {
                        const active = activeMoment === moment.id;
                        return (
                          <button
                            key={moment.id}
                            type="button"
                            onClick={() => {
                              setActiveMoment(current => current === moment.id ? null : moment.id);
                              setActiveTag(null);
                              setActiveUseCase(null);
                            }}
                            aria-pressed={active}
                            className="two-dots-mobile-usecase-pill"
                            data-active={active}
                          >
                            <span className="two-dots-mobile-usecase-icon">
                              <Layers size={13} />
                            </span>
                            {moment.label}
                            <span className="two-dots-mobile-pill-count">
                              {moment.spinners.length}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Size */}
                  <div className="two-dots-mobile-expanded-section">
                    <span className="two-dots-mobile-expanded-label">size</span>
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

        {/* Moment context banner */}
        <AnimatePresence>
          {activeMomentData && (
            <motion.div
              key={activeMomentData.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="two-dots-moment-banner"
              style={{
                margin: '16px 24px 0',
                padding: '14px 16px',
                borderRadius: 10,
                background: '#f7f7f7',
                border: `1px solid ${C.border}`,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
              }}
            >
              <span style={{
                flexShrink: 0,
                width: 28,
                height: 28,
                borderRadius: 7,
                background: C.ink,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                marginTop: 1,
              }}>
                <Layers size={14} />
              </span>
              <div style={{ minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: C.ink, textTransform: 'lowercase', lineHeight: 1.3 }}>
                  {activeMomentData.label}
                  <span style={{ fontWeight: 400, color: C.muted, marginLeft: 6 }}>
                    · {filtered.length} loader{filtered.length !== 1 ? 's' : ''}
                  </span>
                </p>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: C.muted, lineHeight: 1.55 }}>
                  {activeMomentData.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMoment(null)}
                aria-label="Clear moment filter"
                style={{
                  flexShrink: 0,
                  width: 24,
                  height: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: 'none',
                  background: 'transparent',
                  color: C.muted,
                  cursor: 'pointer',
                  borderRadius: 6,
                  padding: 0,
                  marginLeft: 'auto',
                }}
              >
                <X size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* List */}
        <div style={{ flex: 1 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((spinner, i) => {
              const displayedUseCase = activeUseCase ?? spinner.useCases[0];
              const source = SPINNER_CODE[spinner.name];
              const exportCode = getLoaderExport(source, exportVariant).code;
              const isCopied = copied === copyKey(spinner.name, exportVariant);

              return (
                <motion.div
                layout
                key={spinner.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.18 } }}
                transition={{ duration: 0.35, delay: i * 0.04, ease: [0.23, 1, 0.32, 1] }}
                data-testid={`card-spinner-${spinner.name}`}
                className="group two-dots-spinner-row"
                style={{
                   display: 'block',
                   padding: 24,
                  borderBottom: `1px solid ${C.borderMid}`,
                  background: 'transparent',
                  transition: 'background-color 0.14s ease-out',
                  cursor: 'default',
                }}
                onMouseEnter={event => {
                  setFocusedSpinner(spinner.name);
                  event.currentTarget.style.backgroundColor = '#fcfcfc';
                }}
                onMouseLeave={event => {
                  setFocusedSpinner(null);
                  event.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div className="two-dots-row-main" style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  {/* Animation stage */}
                  <motion.div
                    className="two-dots-stage"
                    data-spinner-preview={spinner.name}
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
                      <spinner.Component paused={focusedSpinner !== null && focusedSpinner !== spinner.name} />
                    </motion.div>
                  </motion.div>

                  <div className="two-dots-row-info" style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
                    <div className="two-dots-row-copy" style={{ minWidth: 0 }}>
                      <div className="two-dots-row-title" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', columnGap: 10, rowGap: 2 }}>
                        <h2 style={{ fontSize: 16, fontWeight: 600, color: C.ink, textTransform: 'lowercase', margin: 0, fontFamily: 'Google Sans' }}>
                          {spinner.name}
                        </h2>
                        <p className="two-dots-row-description" style={{ fontSize: 14, color: C.muted, fontWeight: 300, margin: 0, textTransform: 'lowercase' }}>
                          {spinner.description}
                        </p>
                      </div>
                      <p className="two-dots-row-usecase" style={{ fontSize: 12, color: C.muted, lineHeight: 1.5, margin: '3px 0 0', maxWidth: 620 }}>
                        <span style={{ color: C.ink, fontWeight: 500, textTransform: 'lowercase' }}>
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
                        data-expanded={expandedCode === spinner.name}
                        onClick={() => setExpandedCode(current => current === spinner.name ? null : spinner.name)}
                        aria-expanded={expandedCode === spinner.name}
                        aria-controls={`code-${spinner.name}`}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 6,
                          width: 'auto', height: 36, padding: '0 10px', borderRadius: 8, border: '1px solid rgba(0,0,0,0.14)',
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
                        className="two-dots-action-btn two-dots-copy-btn"
                        data-testid={`button-copy-${spinner.name}`}
                        data-copied={isCopied}
                        onClick={() => handleCopy(spinner.name, exportCode, exportVariant)}
                        aria-label={`Copy ${spinner.name} ${exportVariant} component code`}
                        title={isCopied ? 'Code copied' : 'Copy code'}
                        style={{
                          width: 36, height: 36, flexShrink: 0,
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          padding: 0, borderRadius: 8, border: `1px solid ${isCopied ? 'rgba(22,163,74,0.35)' : 'rgba(0,0,0,0.14)'}`,
                          background: isCopied ? '#f0faf4' : '#fff',
                          color: isCopied ? '#16a34a' : C.ink,
                          cursor: 'pointer',
                          transition: 'background 0.12s ease-out, border-color 0.12s ease-out, color 0.12s ease-out',
                        }}
                      >
                        {isCopied ? <Check size={16} strokeWidth={2.7} /> : <Copy size={15} strokeWidth={2} />}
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
                      <LoaderCodeExport
                        loaderName={spinner.name}
                        source={source}
                        variant={exportVariant}
                        copied={isCopied}
                        onVariantChange={setExportVariant}
                        onCopy={(code) => handleCopy(spinner.name, code, exportVariant)}
                        renderCode={highlightTsx}
                      />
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

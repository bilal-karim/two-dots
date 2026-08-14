import { Check, Copy } from 'lucide-react';
import type { ReactNode } from 'react';

import {
  getLoaderExport,
  type LoaderExportVariant,
} from '@/lib/loader-exports';

type LoaderCodeExportProps = {
  loaderName: string;
  source: string;
  variant: LoaderExportVariant;
  copied: boolean;
  onVariantChange: (variant: LoaderExportVariant) => void;
  onCopy: (code: string) => void;
  renderCode: (code: string) => ReactNode;
};

const VARIANTS: Array<{ value: LoaderExportVariant; label: string }> = [
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'css', label: 'plain CSS' },
];

export function LoaderCodeExport({
  loaderName,
  source,
  variant,
  copied,
  onVariantChange,
  onCopy,
  renderCode,
}: LoaderCodeExportProps) {
  const exportDetails = getLoaderExport(source, variant);

  return (
    <div style={{
      marginTop: 20,
      border: '1px solid rgba(0,0,0,0.08)',
      borderRadius: 10,
      overflow: 'hidden',
      background: '#111',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '10px 12px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        fontFamily: 'Google Sans',
      }}>
        <span>{loaderName}.tsx</span>
        <span>{exportDetails.label}</span>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: 12,
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.035)',
      }}>
        <div
          role="tablist"
          aria-label={`${loaderName} code format`}
          style={{
            display: 'inline-flex',
            gap: 4,
            padding: 3,
            borderRadius: 8,
            background: 'rgba(255,255,255,0.08)',
          }}
        >
          {VARIANTS.map((option) => {
            const active = option.value === variant;

            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onVariantChange(option.value)}
                style={{
                  height: 28,
                  border: 'none',
                  borderRadius: 6,
                  padding: '0 9px',
                  background: active ? '#fff' : 'transparent',
                  color: active ? '#111' : 'rgba(255,255,255,0.66)',
                  fontFamily: 'Google Sans',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onCopy(exportDetails.code)}
          aria-label={`Copy ${loaderName} ${variant} component code`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            height: 32,
            border: '1px solid rgba(255,255,255,0.16)',
            borderRadius: 7,
            padding: '0 9px',
            background: copied ? 'rgba(34,197,94,0.16)' : 'transparent',
            color: copied ? '#86efac' : '#fff',
            fontFamily: 'Google Sans',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {copied ? <Check size={14} strokeWidth={2.5} /> : <Copy size={13} />}
          {copied ? 'copied' : 'copy component'}
        </button>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        padding: '10px 12px',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.66)',
        fontFamily: 'Google Sans',
        fontSize: 11,
        lineHeight: 1.45,
      }}>
        <span style={{ color: 'rgba(255,255,255,0.45)' }}>requirements</span>
        {exportDetails.requirements.map((requirement) => (
          <span key={requirement}>{requirement}</span>
        ))}
        <span style={{ color: 'rgba(255,255,255,0.45)' }}>
          Includes size, color, className, paused, and reduced-motion support.
        </span>
      </div>

      <pre style={{
        margin: 0,
        padding: 16,
        maxHeight: 340,
        overflow: 'auto',
        color: 'rgba(255,255,255,0.9)',
        fontSize: 12,
        lineHeight: 1.6,
        fontFamily: '"Fragment Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace',
      }}>
        <code style={{ fontFamily: '"Fragment Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace' }}>
          {renderCode(exportDetails.code)}
        </code>
      </pre>
    </div>
  );
}
'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type CopyState = 'idle' | 'copied' | 'error';

interface CopyFieldProps {
  label: string;
  value: string;
  hint?: string;
}

function legacyCopy(value: string) {
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(field);
  if (!copied) throw new Error('Copy command was rejected');
}

export function CopyField({ label, value, hint }: CopyFieldProps) {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        legacyCopy(value);
      }
      setState('copied');
    } catch {
      setState('error');
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2400);
  }

  const statusMessage =
    state === 'copied' ? `${label} copied to clipboard.` : state === 'error' ? 'Copy was blocked. Select the text and copy it manually.' : '';

  return (
    <div className="copy-field">
      <div className="copy-field-head">
        <span className="selector-label">{label}</span>
        {hint ? <span className="copy-field-hint">{hint}</span> : null}
      </div>
      <div className="copy-field-body">
        <code>{value}</code>
        <button
          type="button"
          onClick={handleCopy}
          className={cn('copy-button', state === 'copied' && 'copied', state === 'error' && 'copy-error')}
          aria-label={`Copy ${label}`}
        >
          {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          <span>{state === 'copied' ? 'Copied' : state === 'error' ? 'Copy failed' : 'Copy'}</span>
        </button>
      </div>
      {state === 'error' ? (
        <p className="copy-error-note">Your browser blocked clipboard access. Select the text above and copy it manually.</p>
      ) : null}
      <span className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </span>
    </div>
  );
}

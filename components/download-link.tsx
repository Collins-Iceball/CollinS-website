'use client';

import { Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface DownloadLinkProps {
  href: string;
  label: string;
  statusText: string;
  className?: string;
}

export function DownloadLink({ href, label, statusText, className }: DownloadLinkProps) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  function handleClick() {
    setOpening(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpening(false), 6000);
  }

  return (
    <div className="download-action">
      <a className={cn('button button-gold', className)} href={href} target="_blank" rel="noreferrer" onClick={handleClick}>
        {label} <Download size={16} aria-hidden="true" />
      </a>
      <span className="download-status" role="status" aria-live="polite">
        {opening ? statusText : ''}
      </span>
    </div>
  );
}

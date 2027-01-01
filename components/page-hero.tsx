import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  tone?: 'dark' | 'ink';
  eyebrow: string;
  title: ReactNode;
  description: string;
  aside?: ReactNode;
  asideClassName?: string;
}

export function PageHero({ tone = 'dark', eyebrow, title, description, aside, asideClassName }: PageHeroProps) {
  return (
    <section className={cn('page-hero', tone === 'ink' ? 'section-ink' : 'section-dark')}>
      <div className="container page-hero-grid">
        <Reveal className="page-hero-copy">
          <Link className="back-link" href="/">
            <ArrowLeft size={14} aria-hidden="true" /> Back home
          </Link>
          <span className="eyebrow eyebrow-gold">
            <span className="eyebrow-pulse" /> {eyebrow}
          </span>
          <h1>{title}</h1>
          <p>{description}</p>
        </Reveal>
        {aside ? (
          <Reveal className={cn('page-hero-aside', asideClassName)} delay={180}>
            {aside}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

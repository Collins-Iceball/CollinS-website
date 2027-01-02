import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Cpu, Gauge, GitBranch, Layers3, Sparkles, Terminal, Users, Wifi } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { Reveal } from '@/components/reveal';
import { MissionControl } from '@/components/mission-control';
import { HeroVitals } from '@/components/hero-vitals';
import { SignalStrip } from '@/components/signal-strip';
import { LogoMark } from '@/components/logo-mark';
import { pageMetadata } from '@/lib/seo';
import { releaseInfo } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'CollinS OS — Experience computing differently',
  description:
    'CollinS is an independent Linux project. The ISO is live and running — download it and try it today, and explore a desktop built around freedom, efficiency, flexibility, and personality.',
  path: '/',
});

const pillars = [
  { number: '01', icon: Gauge, title: 'Light on resources', body: 'A focused Linux experience with room left for the things you actually want to do.' },
  { number: '02', icon: Layers3, title: 'Made to feel personal', body: 'A distinctive desktop direction that treats the operating system as part of the experience.' },
  { number: '03', icon: GitBranch, title: 'Open by nature', body: 'A project you can inspect, learn from, contribute to, and make your own.' },
];

const reasons = [
  { icon: Cpu, title: 'A fresh beginning', body: 'Give capable hardware a new reason to stay useful, with a desktop experience designed for clarity.' },
  { icon: Terminal, title: 'Space to explore', body: 'Move between everyday work, tinkering, and deeper system discovery without changing who you are.' },
  { icon: Users, title: 'A project with people behind it', body: 'Follow an independent build in public and help shape what CollinS becomes next.' },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="hero-section">
        <div className="hero-artwork" aria-hidden="true">
          <Image src="/wallpaper_1.png" alt="" fill priority sizes="100vw" className="hero-wallpaper" />
          <div className="hero-shade" />
          <div className="hero-grid" />
        </div>

        <div className="container hero-content">
          <div className="hero-layout">
            <Reveal className="hero-copy">
              <span className="eyebrow eyebrow-gold">
                <span className="eyebrow-pulse" /> The independent Linux experience · Live {releaseInfo.shortVersion}
              </span>
              <h1>
                Meet CollinS.
                <br />
                <em>Experience</em> computing differently.
              </h1>
              <p className="hero-intro">CollinS is an independent Linux project. The ISO is live and running — download it and try it today.</p>
              <p className="hero-sub">
                More than an operating system. A custom Linux experience built around freedom, efficiency, flexibility, and a desktop with its own
                personality.
              </p>
              <div className="hero-actions">
                <Link className="button button-gold" href="/downloads">
                  Download CollinS Live <ArrowDownRight size={17} aria-hidden="true" />
                </Link>
                <Link className="button button-ghost" href="/about">
                  Explore CollinS <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <div className="hero-signal">
                <span className="signal-line" aria-hidden="true" />
                <span>Dream / Create / Achieve more</span>
              </div>
            </Reveal>

            <Reveal className="hero-aside" delay={180} variant="scale">
              <HeroVitals />
            </Reveal>
          </div>
        </div>

        <div className="container hero-bottomline">
          <span>01 / 05</span>
          <span className="scroll-prompt">
            <span className="scroll-wheel" aria-hidden="true" /> Scroll to discover
          </span>
          <span className="hero-location">Released. Independent. Evolving.</span>
        </div>
      </section>

      <SignalStrip />

      <section className="intro-section section-dark">
        <div className="container intro-grid">
          <Reveal>
            <span className="section-index">01 — Introducing CollinS</span>
            <h2>
              A different experience.
              <br />
              <span>A different perspective.</span>
            </h2>
          </Reveal>
          <Reveal className="intro-copy" delay={150}>
            <p className="lead-copy">CollinS is an independently developed, Linux-based operating system with a clear point of view: technology should empower, not get in your way.</p>
            <p>
              It is being shaped as a focused, enjoyable place to work, create, learn, and explore. Not a distribution built to be everything to everyone —
              a considered desktop experience built one decision at a time.
            </p>
            <Link className="text-link" href="/about">
              Discover the vision <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="container pillar-grid">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.number} delay={index * 100} className="pillar">
                <div className="pillar-top">
                  <span>{pillar.number}</span>
                  <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="feature-section section-ink">
        <div className="container feature-grid">
          <Reveal className="feature-copy">
            <span className="section-index section-index-light">02 — The idea</span>
            <h2>
              Less overhead.
              <br />
              <span>More room to do things.</span>
            </h2>
            <p>
              CollinS is being built with an appreciation for the resources inside your machine. The goal is a responsive experience that stays out of the
              way — without losing the details that make a desktop feel like yours.
            </p>
            <div className="metric-line">
              <span className="metric-dot" aria-hidden="true" />
              <span>Focused by design</span>
              <strong>01</strong>
            </div>
          </Reveal>

          <Reveal className="feature-visual" delay={150} variant="scale">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="visual-core">
              <LogoMark className="visual-mark" />
            </div>
            <div className="visual-caption">
              <Sparkles size={16} aria-hidden="true" />
              <span>
                A desktop with
                <br />
                its own personality.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="hardware-section section-paper">
        <div className="container hardware-layout">
          <Reveal className="hardware-copy">
            <span className="section-index">03 — A fresh beginning</span>
            <h2>
              Your computer deserves
              <br />
              <span>a fresh beginning.</span>
            </h2>
            <p>
              CollinS aims to make a modern Linux desktop experience accessible to people with different hardware capabilities, including older computers
              where a thoughtful, efficient system can make a real difference.
            </p>
            <p className="muted-copy">
              Actual compatibility depends on your processor architecture, graphics, drivers, firmware, and the requirements of each build. Verified build
              details and download information are available on the releases page.
            </p>
            <Link className="button button-dark" href="/downloads">
              View the available release <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal className="hardware-diagram" delay={160} variant="fade">
            <div className="diagram-card diagram-card-main">
              <Wifi size={19} aria-hidden="true" />
              <span>
                Connected
                <br />
                <strong>to possibility</strong>
              </span>
              <i aria-hidden="true" />
            </div>
            <div className="diagram-card diagram-card-side">
              <span>
                Flexible by
                <br />
                <strong>nature</strong>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
            <svg className="diagram-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M29.7 31 V 50 H 77 V 66" />
            </svg>
            <div className="diagram-label label-one">Different machines</div>
            <div className="diagram-label label-two">One perspective</div>
          </Reveal>
        </div>
      </section>

      <section className="reasons-section section-dark">
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <span className="section-index section-index-light">04 — Why CollinS</span>
              <h2>
                Built to explore.
                <br />
                <span>Designed to enjoy.</span>
              </h2>
            </div>
            <p>
              Freedom should feel effortless. Whether you are here to get things done or see what your computer can become, CollinS is an invitation to look
              closer.
            </p>
          </Reveal>

          <div className="reason-grid">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Reveal key={reason.title} className="reason-card" delay={index * 110}>
                  <div className="reason-icon">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <span className="reason-number">0{index + 1}</span>
                  <h3>{reason.title}</h3>
                  <p>{reason.body}</p>
                  <ArrowUpRight className="reason-arrow" size={19} aria-hidden="true" />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <MissionControl />

      <section className="cta-section">
        <div className="cta-glow" aria-hidden="true" />
        <div className="container cta-content">
          <Reveal>
            <span className="eyebrow eyebrow-gold">
              <span className="eyebrow-pulse" /> The journey is open
            </span>
            <h2>
              One operating system.
              <br />
              <em>More possibilities.</em>
            </h2>
            <p>
              CollinS is evolving in the open. See where it is going, take part in the conversation, or support the work behind the next chapter.
            </p>
            <div className="hero-actions">
              <Link className="button button-gold" href="/community">
                Join the community <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button-ghost" href="/support">
                Support CollinS <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="cta-mark" aria-hidden="true">
            <LogoMark />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

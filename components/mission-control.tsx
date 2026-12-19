'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Activity, ArrowUpRight, Compass, GitBranch, Radio, Zap } from 'lucide-react';
import { repositoryUrl } from '@/lib/site-config';

const controlViews = [
  {
    id: 'status',
    label: 'Status',
    icon: Activity,
    eyebrow: 'Current state',
    title: 'First public build released.',
    body: 'CollinS is an independent Linux project. CollinS Live 0.8.10.1 for amd64 is publicly available, while development continues.',
    stats: [
      ['Release channel', 'Live'],
      ['Public build', '0.8.10.1 · amd64'],
      ['Project home', 'GitHub'],
    ],
  },
  {
    id: 'focus',
    label: 'Focus',
    icon: Compass,
    eyebrow: 'The direction',
    title: 'Make the experience feel intentional.',
    body: 'The work is guided by a simple perspective: make room for people to use, understand, and shape their computer.',
    stats: [
      ['Principle', 'Less overhead'],
      ['Perspective', 'User freedom'],
      ['Approach', 'Thoughtful progress'],
    ],
  },
  {
    id: 'community',
    label: 'Community',
    icon: Radio,
    eyebrow: 'Open signal',
    title: 'There is a place for your perspective.',
    body: 'GitHub is the official home for source, issues, project updates, and the conversations that help shape what comes next.',
    stats: [
      ['Official source', 'GitHub'],
      ['Ways to help', 'Open'],
      ['Next step', 'Follow along'],
    ],
  },
] as const;

export function MissionControl() {
  const [activeView, setActiveView] = useState<(typeof controlViews)[number]['id']>('status');
  const currentView = controlViews.find((view) => view.id === activeView) ?? controlViews[0];
  const Icon = currentView.icon;

  return (
    <section className="mission-section section-ink" aria-labelledby="mission-control-title">
      <div className="container">
        <div className="mission-header">
          <div>
            <span className="section-index section-index-light">05 — Mission control</span>
            <h2 id="mission-control-title">A clear signal<br /><span>from the project.</span></h2>
          </div>
          <p>See where CollinS stands, what guides the work, and how to stay close to the next chapter.</p>
        </div>
        <div className="mission-console">
          <div className="mission-console-top">
            <div className="console-brand"><span className="console-light" /> COLLIN-S / CONTROL</div>
            <span className="console-time">LIVE PROJECT VIEW</span>
          </div>
          <div className="mission-console-grid">
            <div className="mission-tabs" role="tablist" aria-label="Mission Control views">
              {controlViews.map((view) => {
                const TabIcon = view.icon;
                const isActive = view.id === activeView;
                return <button key={view.id} className={isActive ? 'mission-tab mission-tab-active' : 'mission-tab'} type="button" role="tab" aria-selected={isActive} onClick={() => setActiveView(view.id)}><TabIcon size={17} /><span>{view.label}</span><ArrowUpRight size={14} /></button>;
              })}
              <div className="mission-tabs-footer"><Zap size={15} /><span>Light on resources.<br />Big on possibilities.</span></div>
            </div>
            <div className="mission-readout" role="tabpanel">
              <div className="readout-heading"><div className="readout-icon"><Icon size={22} /></div><div><span className="eyebrow eyebrow-gold">{currentView.eyebrow}</span><h3>{currentView.title}</h3></div></div>
              <p>{currentView.body}</p>
              <div className="readout-stats">{currentView.stats.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
              <Link className="text-link" href={activeView === 'community' ? '/community' : activeView === 'focus' ? '/about' : '/downloads'}>{activeView === 'community' ? 'Join the community' : activeView === 'focus' ? 'Read the vision' : 'View release status'} <ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <div className="mission-console-bottom"><span><GitBranch size={14} /> INDEPENDENT DEVELOPMENT</span><a href={repositoryUrl} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={14} /></a></div>
        </div>
      </div>
    </section>
  );
}

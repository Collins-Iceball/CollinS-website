'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Activity, ArrowUpRight, Compass, GitBranch, Radio, Zap } from 'lucide-react';
import { releaseInfo, repositoryUrl } from '@/lib/site-config';

const controlViews = [
  {
    id: 'status',
    label: 'Status',
    icon: Activity,
    eyebrow: 'Current state',
    title: 'Public build released.',
    body: `CollinS is an independent Linux project. ${releaseInfo.name} ${releaseInfo.version} for ${releaseInfo.architecture} is publicly available, while development continues.`,
    stats: [
      ['Release channel', releaseInfo.statusChannel],
      ['Public build', `${releaseInfo.shortVersion} · ${releaseInfo.architecture}`],
      ['Project home', 'GitHub'],
    ],
    link: { href: '/downloads', label: 'View release status' },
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
    link: { href: '/about', label: 'Read the vision' },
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
    link: { href: '/community', label: 'Join the community' },
  },
] as const;

type ViewId = (typeof controlViews)[number]['id'];

export function MissionControl() {
  const [activeView, setActiveView] = useState<ViewId>('status');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentIndex = controlViews.findIndex((view) => view.id === activeView);
  const currentView = controlViews[currentIndex] ?? controlViews[0];
  const Icon = currentView.icon;

  function selectAt(index: number) {
    const nextIndex = (index + controlViews.length) % controlViews.length;
    setActiveView(controlViews[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  function handleTabKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowDown: currentIndex + 1,
      ArrowRight: currentIndex + 1,
      ArrowUp: currentIndex - 1,
      ArrowLeft: currentIndex - 1,
      Home: 0,
      End: controlViews.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    selectAt(keys[event.key]);
  }

  return (
    <section className="mission-section section-ink" aria-labelledby="mission-control-title">
      <div className="container">
        <div className="mission-header">
          <div>
            <span className="section-index section-index-light">05 — Mission control</span>
            <h2 id="mission-control-title">
              A clear signal
              <br />
              <span>from the project.</span>
            </h2>
          </div>
          <p>See where CollinS stands, what guides the work, and how to stay close to the next chapter.</p>
        </div>

        <div className="mission-console">
          <div className="mission-console-top">
            <div className="console-brand">
              <span className="console-light" /> COLLIN-S / CONTROL
            </div>
            <span className="console-time">LIVE PROJECT VIEW</span>
          </div>

          <div className="mission-console-grid">
            <div className="mission-tabs" role="tablist" aria-label="Mission Control views" aria-orientation="vertical" onKeyDown={handleTabKeys}>
              {controlViews.map((view, index) => {
                const TabIcon = view.icon;
                const isActive = view.id === activeView;
                return (
                  <button
                    key={view.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    id={`mission-tab-${view.id}`}
                    className={isActive ? 'mission-tab mission-tab-active' : 'mission-tab'}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="mission-readout"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveView(view.id)}
                  >
                    <TabIcon size={17} aria-hidden="true" />
                    <span>{view.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                );
              })}
              <div className="mission-tabs-footer">
                <Zap size={15} aria-hidden="true" />
                <span>
                  Light on resources.
                  <br />
                  Big on possibilities.
                </span>
              </div>
            </div>

            <div
              className="mission-readout"
              id="mission-readout"
              role="tabpanel"
              aria-labelledby={`mission-tab-${currentView.id}`}
              tabIndex={0}
            >
              <div className="readout-body" key={activeView}>
                <div className="readout-heading">
                  <div className="readout-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="eyebrow eyebrow-gold">{currentView.eyebrow}</span>
                    <h3>{currentView.title}</h3>
                  </div>
                </div>
                <p>{currentView.body}</p>
                <div className="readout-stats">
                  {currentView.stats.map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
                <Link className="text-link" href={currentView.link.href}>
                  {currentView.link.label} <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mission-console-bottom">
            <span>
              <GitBranch size={14} aria-hidden="true" /> INDEPENDENT DEVELOPMENT
            </span>
            <a href={repositoryUrl} target="_blank" rel="noreferrer">
              Open repository <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

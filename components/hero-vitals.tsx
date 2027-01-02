import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { releaseInfo } from '@/lib/site-config';

const bars = [34, 58, 44, 76, 52, 88, 64, 96, 58, 74, 46, 82, 54, 68, 42, 90, 62, 78, 50, 70, 44, 84, 56, 92, 48, 72, 40, 66, 58, 80, 46, 64];

const facts = [
  ['Build', releaseInfo.shortVersion],
  ['Arch', releaseInfo.architecture],
  ['ISO size', releaseInfo.fileSize],
  ['Channel', releaseInfo.statusChannel],
] as const;

export function HeroVitals() {
  return (
    <aside className="vitals" aria-label="Current CollinS release status">
      <div className="vitals-head">
        <span className="vitals-brand">
          <span className="console-light" />
          COLLIN-S / RELEASE VITALS
        </span>
        <span className="vitals-live">
          <span className="status-pulse" />
          Live
        </span>
      </div>

      <div className="vitals-status">
        <div>
          <span className="vitals-label">Release channel</span>
          <strong className="vitals-channel">{releaseInfo.statusChannel}</strong>
        </div>
        <span className="vitals-badge">
          <Check size={13} aria-hidden="true" />
          {releaseInfo.buildStatus}
        </span>
      </div>

      <div className="vitals-signal" aria-hidden="true">
        {bars.map((height, index) => (
          <span
            key={index}
            style={{
              height: `${height}%`,
              animationDelay: `${(index % 9) * 0.14}s`,
              animationDuration: `${1.5 + (index % 5) * 0.24}s`,
            }}
          />
        ))}
      </div>

      <dl className="vitals-grid">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="vitals-foot">
        <Link className="vitals-link" href="/downloads">
          Get the live image <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <span className="vitals-note">Independent · Linux-based</span>
      </div>
    </aside>
  );
}

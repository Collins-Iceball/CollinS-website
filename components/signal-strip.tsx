import { releaseInfo } from '@/lib/site-config';

const signals = [
  `${releaseInfo.name} ${releaseInfo.version}`,
  releaseInfo.architecture,
  `${releaseInfo.fileSize} ISO`,
  `${releaseInfo.statusChannel} channel`,
  releaseInfo.buildStatus,
  'Independent by design',
  'Linux-based',
];

export function SignalStrip() {
  return (
    <div className="signal-strip" aria-hidden="true">
      <div className="signal-track">
        {[0, 1].map((copy) => (
          <div className="signal-group" key={copy}>
            {signals.map((signal) => (
              <span className="signal-item" key={signal}>
                <span className="signal-gem" />
                {signal}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

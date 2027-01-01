import { Download } from 'lucide-react';
import { releaseInfo } from '@/lib/site-config';

export function ReleaseSeal() {
  const ringText = `COLLINS LIVE ${releaseInfo.shortVersion.toUpperCase()} · ${releaseInfo.architecture.toUpperCase()} · ${releaseInfo.statusChannel.toUpperCase()} · LIVE PUBLIC BUILD · `;

  return (
    <div className="seal" aria-hidden="true">
      <svg className="seal-ring" viewBox="0 0 200 200" focusable="false">
        <defs>
          <path id="seal-path" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeOpacity="0.16" />
        <circle cx="100" cy="100" r="63" fill="none" stroke="currentColor" strokeOpacity="0.26" strokeDasharray="2 7" />
        <text>
          <textPath href="#seal-path" startOffset="0" textLength="488" lengthAdjust="spacing">
            {ringText}
          </textPath>
        </text>
      </svg>
      <div className="seal-core">
        <Download size={21} aria-hidden="true" />
        <strong>CollinS</strong>
        <span>OS ({releaseInfo.build})</span>
      </div>
    </div>
  );
}

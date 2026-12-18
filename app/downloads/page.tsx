import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, Download, FileText, Github, HardDrive, Info, ShieldCheck, Terminal } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { Reveal } from '@/components/reveal';
import { projectStatus, repositoryUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Downloads',
  description: 'Follow the CollinS OS release channel and prepare for the first verified public build.',
};

const installSteps = [
  ['01', 'Download the ISO', 'When the first CollinS image is published, download it from the official project release.'],
  ['02', 'Verify the checksum', 'Compare the published SHA-256 value with your downloaded file when checksums are available.'],
  ['03', 'Create a bootable USB', 'Use a trusted image-writing tool to prepare a USB drive. Back up anything important first.'],
  ['04', 'Boot and explore', 'Start your computer from the USB and follow the on-screen installation guidance for the verified build.'],
];

export default function DownloadsPage() {
  return <SiteShell>
    <section className="page-hero section-dark">
      <div className="container page-hero-grid"><Reveal><Link className="back-link" href="/"><ArrowLeft size={15} /> Back home</Link><span className="eyebrow eyebrow-gold"><span className="eyebrow-pulse" /> Download centre</span><h1>The next build<br /><em>starts here.</em></h1><p>Follow CollinS as it moves toward its first public release. No mystery buttons, no made-up versions — only information we can stand behind.</p></Reveal><Reveal className="page-hero-stamp" delay={180}><div className="stamp-ring"><span>CollinS</span><strong>OS</strong></div><span>Release status</span></Reveal></div>
    </section>

    <section className="release-section section-paper"><div className="container release-layout"><Reveal className="release-status-panel"><div className="status-top"><span className="status-pulse" />{projectStatus.label}<span className="status-code">STATUS / 00</span></div><div className="status-icon"><Download size={28} /></div><h2>{projectStatus.title}</h2><p>{projectStatus.description}</p><a className="button button-dark" href={repositoryUrl} target="_blank" rel="noreferrer">Follow on GitHub <Github size={16} /></a></Reveal><Reveal className="release-details" delay={140}><span className="section-index">Current release channel</span><h3>Development</h3><p className="release-note">There is no published stable or beta ISO verified in the official repository yet. Once an image is ready, this space will carry the version, release date, file size, architecture, checksums, and mirror links.</p><div className="release-facts"><div><span>Version</span><strong>Not published</strong></div><div><span>Architecture</span><strong>To be announced</strong></div><div><span>SHA-256</span><strong>Not available</strong></div></div><div className="release-note-box"><Info size={17} /><span>Downloads will appear here only when they are published by the CollinS project.</span></div></Reveal></div></section>

    <section className="install-section section-dark"><div className="container"><Reveal className="section-heading-row"><div><span className="section-index section-index-light">01 — Installation path</span><h2>When the image<br /><span>is ready.</span></h2></div><p>A simple, considered path from a verified download to a fresh start. Always back up important files before changing your operating system.</p></Reveal><div className="install-grid">{installSteps.map(([number, title, body], index) => <Reveal key={number} className="install-step" delay={index * 90}><span className="install-number">{number}</span><div className="install-icon">{index === 0 ? <Download size={18} /> : index === 1 ? <ShieldCheck size={18} /> : index === 2 ? <HardDrive size={18} /> : <Terminal size={18} />}</div><h3>{title}</h3><p>{body}</p></Reveal>)}</div><div className="backup-warning"><ShieldCheck size={18} /><div><strong>Before you install</strong><span>Back up important files. Installing an operating system can change or erase data on the target drive.</span></div></div></div></section>

    <section className="release-notes-section section-paper"><div className="container notes-layout"><Reveal><span className="section-index">02 — What to expect</span><h2>Specifics,<br /><span>when they are real.</span></h2></Reveal><Reveal className="notes-list" delay={150}><div className="notes-row"><FileText size={20} /><div><strong>Release notes</strong><span>Published with the first official build.</span></div><Check size={18} className="notes-check" /></div><div className="notes-row"><ShieldCheck size={20} /><div><strong>Checksums</strong><span>Available when an official ISO is released.</span></div><Check size={18} className="notes-check" /></div><div className="notes-row"><Github size={20} /><div><strong>Source and progress</strong><span>Always available in the official repository.</span></div><a href={repositoryUrl} target="_blank" rel="noreferrer" aria-label="Open repository"><ArrowUpRight size={18} /></a></div></Reveal></div></section>
  </SiteShell>;
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, Download, FileText, Github, HardDrive, Info, ShieldCheck, Terminal } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { Reveal } from '@/components/reveal';
import { projectStatus, releaseInfo, repositoryUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Downloads',
  description: 'Download the available CollinS Live 0.8.10.1 amd64 image and prepare it safely for a test boot.'
};

const installSteps = [
  ['01', 'Download the live ISO', 'Get CollinS Live 0.8.10.1 for amd64 from the supplied Internet Archive download.'],
  ['02', 'Verify the checksum', 'Download the supplied SHA-256 file and compare it with your downloaded ISO before booting.'],
  ['03', 'Create a bootable USB', 'Use a trusted image-writing tool to prepare a USB drive. Back up anything important first.'],
  ['04', 'Boot and explore', 'Start your computer from the USB and follow the on-screen installation guidance for the verified build.'],
];

export default function DownloadsPage() {
  return <SiteShell>
    <section className="page-hero section-dark">
      <div className="container page-hero-grid"><Reveal><Link className="back-link" href="/"><ArrowLeft size={15} /> Back home</Link><span className="eyebrow eyebrow-gold"><span className="eyebrow-pulse" /> Download centre</span><h1>Your next boot<br /><em>starts here.</em></h1><p>CollinS Live 0.8.10.1 is available as an amd64 image. Download it, prepare a bootable USB, and explore the current experience with care.</p></Reveal><Reveal className="page-hero-stamp" delay={180}><div className="stamp-ring"><span>CollinS</span><strong>OS</strong></div><span>Release status</span></Reveal></div>
    </section>

    <section className="release-section section-paper"><div className="container release-layout"><Reveal className="release-status-panel"><div className="status-top"><span className="status-pulse" />{projectStatus.label}<span className="status-code">IMAGE / 0.8.10.1</span></div><div className="status-icon"><Download size={28} /></div><h2>{projectStatus.title}</h2><p>{projectStatus.description}</p><div className="release-actions"><a className="button button-gold" href={releaseInfo.downloadUrl} target="_blank" rel="noreferrer">Download live image <Download size={16} /></a><a className="text-link" href={repositoryUrl} target="_blank" rel="noreferrer">Follow the project <Github size={15} /></a></div></Reveal><Reveal className="release-details" delay={140}><span className="section-index">Available release channel</span><h3>{releaseInfo.name} {releaseInfo.version}</h3><p className="release-note">The current CollinS image is a live amd64 build hosted on the supplied Internet Archive mirror. It is the available way to explore the project today; check the details below before writing it to a USB drive.</p><div className="release-facts"><div><span>Version</span><strong>{releaseInfo.version}</strong></div><div><span>Architecture</span><strong>{releaseInfo.architecture}</strong></div><div><span>File size</span><strong>{releaseInfo.fileSize}</strong></div><div><span>SHA-256</span><a className="fact-link" href={releaseInfo.checksumUrl} target="_blank" rel="noreferrer">Download <ArrowUpRight size={12} /></a></div></div><div className="release-note-box"><Info size={17} /><span>SHA-256 verification is available alongside the ISO. Hosted on {releaseInfo.host}. <a className="fact-link" href={releaseInfo.checksumUrl} target="_blank" rel="noreferrer">Download checksum</a></span></div></Reveal></div></section>

    <section className="install-section section-dark"><div className="container"><Reveal className="section-heading-row"><div><span className="section-index section-index-light">01 — Installation path</span><h2>Take it for<br /><span>a test boot.</span></h2></div><p>A simple, considered path from a live image to a fresh start. Always back up important files before changing your operating system.</p></Reveal><div className="install-grid">{installSteps.map(([number, title, body], index) => <Reveal key={number} className="install-step" delay={index * 90}><span className="install-number">{number}</span><div className="install-icon">{index === 0 ? <Download size={18} /> : index === 1 ? <ShieldCheck size={18} /> : index === 2 ? <HardDrive size={18} /> : <Terminal size={18} />}</div><h3>{title}</h3><p>{body}</p></Reveal>)}</div><div className="backup-warning"><ShieldCheck size={18} /><div><strong>Before you install</strong><span>Back up important files. Installing an operating system can change or erase data on the target drive.</span></div></div></div></section>

    <section className="release-notes-section section-paper"><div className="container notes-layout"><Reveal><span className="section-index">02 — What to expect</span><h2>Specifics,<br /><span>when they are real.</span></h2></Reveal><Reveal className="notes-list" delay={150}><div className="notes-row"><FileText size={20} /><div><strong>Live image</strong><span>{releaseInfo.name} {releaseInfo.version} for {releaseInfo.architecture}.</span></div><Check size={18} className="notes-check" /></div><div className="notes-row"><ShieldCheck size={20} /><div><strong>Checksum</strong><span>SHA-256 file available alongside the ISO.</span></div><a className="fact-link" href={releaseInfo.checksumUrl} target="_blank" rel="noreferrer">Download <ArrowUpRight size={14} /></a><Check size={18} className="notes-check" /></div><div className="notes-row"><Github size={20} /><div><strong>Source and progress</strong><span>Follow the project in the official repository.</span></div><a href={repositoryUrl} target="_blank" rel="noreferrer" aria-label="Open repository"><ArrowUpRight size={18} /></a></div></Reveal></div></section>
  </SiteShell>;
}

import { ArrowUpRight, Check, Download, FileText, Github, HardDrive, Info, ShieldCheck, Terminal } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { Reveal } from '@/components/reveal';
import { PageHero } from '@/components/page-hero';
import { ReleaseSeal } from '@/components/release-seal';
import { CopyField } from '@/components/copy-field';
import { DownloadLink } from '@/components/download-link';
import { pageMetadata } from '@/lib/seo';
import { projectStatus, releaseInfo, repositoryUrl } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Downloads',
  description: `Download the available ${releaseInfo.name} ${releaseInfo.version} amd64 image and prepare it safely for a test boot.`,
  path: '/downloads',
});

const installSteps = [
  ['01', 'Download the live ISO', `Get ${releaseInfo.name} ${releaseInfo.version} for ${releaseInfo.architecture} from the supplied download link.`],
  ['02', 'Verify the checksum', 'Download the supplied SHA-256 file and compare it with your downloaded ISO before booting.'],
  ['03', 'Create a bootable USB', 'Use a trusted image-writing tool to prepare a USB drive. Back up anything important first.'],
  ['04', 'Boot and explore', 'Start your computer from the USB and follow the on-screen installation guidance for the verified build.'],
];

const installIcons = [Download, ShieldCheck, HardDrive, Terminal];

export default function DownloadsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Download centre"
        title={
          <>
            Your next boot
            <br />
            <em>starts here.</em>
          </>
        }
        description={`${releaseInfo.name} ${releaseInfo.version} is available as an ${releaseInfo.architecture} image. Download it, prepare a bootable USB, and explore the current experience with care.`}
        aside={
          <div className="page-hero-stamp">
            <ReleaseSeal />
            <span>Release status · {releaseInfo.statusChannel}</span>
          </div>
        }
      />

      <section className="release-section section-paper">
        <div className="container release-layout">
          <Reveal className="release-status-panel">
            <div className="status-top">
              <span className="status-pulse" aria-hidden="true" />
              {projectStatus.label}
              <span className="status-code">IMAGE / {releaseInfo.version}</span>
            </div>
            <div className="status-icon">
              <Download size={28} aria-hidden="true" />
            </div>
            <h2>{projectStatus.title}</h2>
            <p>{projectStatus.description}</p>
            <div className="release-actions">
              <DownloadLink
                href={releaseInfo.downloadUrl}
                label="Download live image"
                statusText="The live image is opening in a new tab. Follow its progress in your browser downloads."
              />
              <a className="text-link" href={releaseInfo.archiveUrl} target="_blank" rel="noreferrer">
                Release page on Internet Archive <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="release-details" delay={140}>
            <span className="section-index">Available release channel</span>
            <h3>
              {releaseInfo.name} {releaseInfo.version}
            </h3>
            <p className="release-note">
              The current CollinS image is a live amd64 build available to explore today. Check the details below before writing it to a USB drive.
            </p>
            <div className="release-facts">
              <div>
                <span>Version</span>
                <strong>{releaseInfo.version}</strong>
              </div>
              <div>
                <span>Architecture</span>
                <strong>{releaseInfo.architecture}</strong>
              </div>
              <div>
                <span>File size</span>
                <strong>{releaseInfo.fileSize}</strong>
              </div>
              <div>
                <span>SHA-256</span>
                <a className="fact-link" href={releaseInfo.checksumUrl} target="_blank" rel="noreferrer">
                  Download <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="release-note-box">
              <Info size={17} aria-hidden="true" />
              <span>
                SHA-256 verification is available alongside the ISO.{' '}
                <a className="fact-link" href={releaseInfo.checksumUrl} target="_blank" rel="noreferrer">
                  Download checksum
                </a>
              </span>
            </div>
            <CopyField
              label="Verify the download"
              hint="Run in your downloads folder"
              value={`sha256sum ${releaseInfo.fileName}`}
            />
          </Reveal>
        </div>
      </section>

      <section className="install-section section-dark">
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <span className="section-index section-index-light">01 — Installation path</span>
              <h2>
                Take it for
                <br />
                <span>a test boot.</span>
              </h2>
            </div>
            <p>A simple, considered path from a live image to a fresh start. Always back up important files before changing your operating system.</p>
          </Reveal>

          <div className="install-grid">
            {installSteps.map(([number, title, body], index) => {
              const Icon = installIcons[index] ?? Download;
              return (
                <Reveal key={number} className="install-step" delay={index * 90}>
                  <span className="install-number">{number}</span>
                  <div className="install-icon">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="backup-warning" delay={120}>
            <ShieldCheck size={18} aria-hidden="true" />
            <div>
              <strong>Before you install</strong>
              <span>Back up important files. Installing an operating system can change or erase data on the target drive.</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="release-notes-section section-paper">
        <div className="container notes-layout">
          <Reveal>
            <span className="section-index">02 — What to expect</span>
            <h2>
              Specifics,
              <br />
              <span>when they are real.</span>
            </h2>
          </Reveal>

          <Reveal className="notes-list" delay={150}>
            <div className="notes-row">
              <FileText size={20} aria-hidden="true" />
              <div>
                <strong>Live image</strong>
                <span>
                  {releaseInfo.name} {releaseInfo.version} for {releaseInfo.architecture}.
                </span>
              </div>
              <Check size={18} className="notes-check" aria-hidden="true" />
            </div>
            <div className="notes-row">
              <ShieldCheck size={20} aria-hidden="true" />
              <div>
                <strong>Checksum</strong>
                <span>SHA-256 file available alongside the ISO.</span>
              </div>
              <a className="fact-link" href={releaseInfo.checksumUrl} target="_blank" rel="noreferrer">
                Download <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="notes-row">
              <Github size={20} aria-hidden="true" />
              <div>
                <strong>Source and progress</strong>
                <span>Follow the project in the official repository.</span>
              </div>
              <a href={repositoryUrl} target="_blank" rel="noreferrer" aria-label="Open the CollinS repository">
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}

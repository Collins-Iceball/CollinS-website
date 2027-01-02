import Link from 'next/link';
import { ArrowUpRight, Heart, ShieldCheck } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { Reveal } from '@/components/reveal';
import { PageHero } from '@/components/page-hero';
import { DonationPanel } from '@/components/donation-panel';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Support CollinS',
  description: 'Support independent CollinS OS development with a verified cryptocurrency donation address.',
  path: '/support',
});

export default function SupportPage() {
  return (
    <SiteShell>
      <PageHero
        tone="ink"
        eyebrow="Support CollinS"
        title={
          <>
            Help build the
            <br />
            <em>future of CollinS.</em>
          </>
        }
        description="Independent development takes dedication, creativity, and resources. Every contribution helps keep the work moving forward."
        aside={
          <div className="support-heart">
            <Heart size={27} aria-hidden="true" />
            <span>
              Support
              <br />
              independence
            </span>
          </div>
        }
      />

      <section className="donation-section section-paper">
        <div className="container donation-intro">
          <Reveal>
            <span className="section-index">01 — Make a contribution</span>
            <h2>
              Choose your path
              <br />
              <span>with confidence.</span>
            </h2>
          </Reveal>
          <Reveal className="donation-intro-copy" delay={150}>
            <p>Use the selector below to choose a cryptocurrency and network. The address and QR code always update together.</p>
            <div className="trust-note">
              <ShieldCheck size={18} aria-hidden="true" />
              <span>Address data is kept in one place and shown exactly as configured.</span>
            </div>
          </Reveal>
        </div>
        <div className="container">
          <Reveal delay={100}>
            <DonationPanel />
          </Reveal>
        </div>
      </section>

      <section className="support-details section-dark">
        <div className="container support-details-grid">
          <Reveal>
            <span className="section-index section-index-light">02 — A careful send</span>
            <h2>
              Verify twice.
              <br />
              <span>Send once.</span>
            </h2>
          </Reveal>
          <Reveal className="support-details-copy" delay={150}>
            <p className="lead-copy">
              Cryptocurrency transactions are generally irreversible. A wrong asset or network can send funds somewhere they cannot be recovered.
            </p>
            <p>
              Always compare the full destination address and network in your wallet with the details shown here before confirming. This page provides
              donation addresses; it does not process, receive, or confirm transactions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="thank-you-section section-gold">
        <div className="container thank-you-layout">
          <Reveal>
            <span className="section-index section-index-dark">03 — Thank you</span>
            <h2>
              Every contribution
              <br />
              <span>moves us forward.</span>
            </h2>
          </Reveal>
          <Reveal className="thank-you-copy" delay={130}>
            <p>
              Your support helps sustain the time, care, and curiosity behind an independent operating system. Whether you contribute funds, feedback, or a
              few minutes of attention, it matters.
            </p>
            <Link className="text-link text-link-dark" href="/community">
              Find another way to help <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}

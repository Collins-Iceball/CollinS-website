import { ArrowUpRight, Bug, Code2, FileText, Github, HeartHandshake, MessageCircle, Palette, UsersRound } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { Reveal } from '@/components/reveal';
import { PageHero } from '@/components/page-hero';
import { XIcon } from '@/components/x-icon';
import { pageMetadata } from '@/lib/seo';
import { repositoryUrl, xUrl } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Community',
  description: 'Follow CollinS OS in the open, contribute to the project, and help shape its next chapter.',
  path: '/community',
});

const contributionPaths = [
  { icon: Code2, title: 'Build', body: 'Explore the source, improve the experience, and help turn ideas into working software.' },
  { icon: Bug, title: 'Test', body: 'Try the project, report what you find, and make the next version more dependable.' },
  { icon: FileText, title: 'Explain', body: 'Improve documentation and make the project easier for the next person to discover.' },
  { icon: Palette, title: 'Shape', body: 'Bring perspective on visual design, interaction, and the feeling of the desktop.' },
];

export default function CommunityPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Community"
        title={
          <>
            Make the next
            <br />
            <em>chapter together.</em>
          </>
        }
        description="CollinS is being shaped in the open. Follow the work, share perspective, and help an independent project become more useful for more people."
        aside={
          <div className="community-orbit">
            <div className="community-orbit-ring">
              <UsersRound size={26} aria-hidden="true" />
            </div>
            <span>Open by nature</span>
          </div>
        }
      />

      <section className="community-start section-paper">
        <div className="container community-start-grid">
          <Reveal>
            <span className="section-index">01 — Join the journey</span>
            <h2>
              There is a place
              <br />
              <span>for your perspective.</span>
            </h2>
          </Reveal>
          <Reveal className="community-start-copy" delay={150}>
            <p className="lead-copy">
              You do not need to be a kernel expert to be useful here. Good projects get better when more kinds of people can see them clearly.
            </p>
            <p>
              Follow the repository for source code and project updates. Open an issue when something feels off, suggest a better direction, or simply tell
              us what would make the experience more welcoming.
            </p>
            <div className="community-actions">
              <a className="button button-dark" href={repositoryUrl} target="_blank" rel="noreferrer">
                <Github size={17} aria-hidden="true" /> Visit CollinS on GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href={xUrl} target="_blank" rel="noreferrer">
                Follow @collins_X64 on X <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="contribute-section section-ink">
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <span className="section-index section-index-light">02 — Ways to contribute</span>
              <h2>
                Small signals.
                <br />
                <span>Real momentum.</span>
              </h2>
            </div>
            <p>Code is one way to contribute. Testing, documentation, design, feedback, and community care all move an independent project forward.</p>
          </Reveal>

          <div className="contribution-grid">
            {contributionPaths.map((path, index) => {
              const Icon = path.icon;
              return (
                <Reveal key={path.title} className="contribution-card" delay={index * 90}>
                  <div className="contribution-top">
                    <Icon size={21} aria-hidden="true" />
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{path.title}</h3>
                  <p>{path.body}</p>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="channels-section section-paper">
        <div className="container channels-layout">
          <Reveal>
            <span className="section-index">03 — Stay connected</span>
            <h2>
              Keep the signal
              <br />
              <span>close.</span>
            </h2>
            <p>Only verified project channels belong here. GitHub is the official home for the CollinS conversation, and X carries quick updates from the project.</p>
          </Reveal>
          <Reveal className="channels-panel" delay={140}>
            <div className="channel-primary">
              <div className="channel-icon">
                <Github size={24} aria-hidden="true" />
              </div>
              <div>
                <span>Official source</span>
                <strong>CollinS on GitHub</strong>
                <p>Source, issues, project updates, and the clearest path to contribute.</p>
              </div>
              <a href={repositoryUrl} target="_blank" rel="noreferrer" aria-label="Open the CollinS GitHub repository">
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
            <div className="channel-primary">
              <div className="channel-icon">
                <XIcon size={21} />
              </div>
              <div>
                <span>Project updates</span>
                <strong>@collins_X64 on X</strong>
                <p>Build progress, release notes, and short posts from the CollinS project.</p>
              </div>
              <a href={xUrl} target="_blank" rel="noreferrer" aria-label="Follow CollinS on X">
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="community-cta section-dark">
        <div className="container community-cta-inner">
          <Reveal>
            <MessageCircle size={25} aria-hidden="true" />
            <h2>Have an idea worth sharing?</h2>
            <p>Open a conversation in the project repository. The next useful detail might start with you.</p>
            <a className="button button-gold" href={`${repositoryUrl}/issues`} target="_blank" rel="noreferrer">
              Start a discussion <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
          <HeartHandshake className="community-cta-mark" size={160} strokeWidth={0.5} aria-hidden="true" />
        </div>
      </section>
    </SiteShell>
  );
}

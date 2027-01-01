import Link from 'next/link';
import { ArrowUpRight, Compass, Feather, Focus, Heart, Lightbulb, LockKeyhole, Sparkles } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { Reveal } from '@/components/reveal';
import { PageHero } from '@/components/page-hero';
import { MissionControl } from '@/components/mission-control';
import { pageMetadata } from '@/lib/seo';
import { releaseInfo, repositoryUrl } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'About CollinS',
  description: 'Discover the vision, values, and independent development journey behind CollinS OS.',
  path: '/about',
});

const values = [
  { icon: Feather, title: 'Efficiency', body: 'Use resources with intention. Keep the experience responsive, direct, and respectful of the machine underneath.' },
  { icon: LockKeyhole, title: 'Freedom', body: 'Linux gives people the room to understand, adapt, and choose what their computer becomes.' },
  { icon: Heart, title: 'Accessibility', body: 'A modern desktop should feel inviting to curious newcomers and experienced users alike.' },
  { icon: Focus, title: 'Craft', body: 'The small decisions matter: how a surface feels, how a task flows, and what is left out.' },
  { icon: Lightbulb, title: 'Innovation', body: 'Try new directions without losing sight of usefulness, clarity, or the people using them.' },
  { icon: Compass, title: 'Momentum', body: 'Keep learning in public, ship thoughtfully, and let the project grow through real feedback.' },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        tone="ink"
        eyebrow="About CollinS"
        title={
          <>
            Built with a different
            <br />
            <em>vision of computing.</em>
          </>
        }
        description="CollinS began with a simple belief: your operating system should help you feel more capable, not more managed."
        aside={
          <div className="hero-quote">
            <Sparkles size={20} aria-hidden="true" />
            <p>&ldquo;Technology should empower, not get in your way.&rdquo;</p>
            <span>— The CollinS perspective</span>
          </div>
        }
      />

      <section className="story-section section-paper">
        <div className="container story-layout">
          <Reveal className="story-lead">
            <span className="section-index">01 — The story</span>
            <h2>
              Make room for
              <br />
              <span>possibility.</span>
            </h2>
          </Reveal>
          <Reveal className="story-copy" delay={150}>
            <p className="lead-copy">
              CollinS is an independent Linux project shaped around the idea that an operating system can be both capable and personal.
            </p>
            <p>
              CollinS is actively developed, and its latest public build, {releaseInfo.name} {releaseInfo.version} for {releaseInfo.architecture}, is now available. The project is being built with a
              clear eye on the experience of using a computer: the rhythm of opening an app, the confidence of finding your way around, the freedom to look
              under the hood when you want to.
            </p>
            <p>There are no inflated promises here. Just a direction, a visual language, and the patience to make something worth returning to.</p>
            <Link className="text-link" href="/community">
              See the project in the open <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="values-section section-dark">
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <span className="section-index section-index-light">02 — Our philosophy</span>
              <h2>
                The values behind
                <br />
                <span>the interface.</span>
              </h2>
            </div>
            <p>Every choice starts with the same question: does this give people more clarity, more control, or more room to explore?</p>
          </Reveal>

          <div className="values-grid">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} className="value-item" delay={index * 70}>
                  <div className="value-header">
                    <span>0{index + 1}</span>
                    <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="audience-section section-paper">
        <div className="container audience-layout">
          <Reveal>
            <span className="section-index">03 — Who is CollinS for?</span>
            <h2>
              For the curious,
              <br />
              <span>by design.</span>
            </h2>
            <p>For people who want to use their computer as a tool, a playground, or a place to learn.</p>
          </Reveal>
          <Reveal className="audience-list" delay={140}>
            <div>
              <span>01</span>
              <strong>Everyday users</strong>
              <p>A focused place for the work, communication, and small rituals that fill a day.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Developers &amp; makers</strong>
              <p>A system that invites you to understand more and build your own path.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Explorers</strong>
              <p>For Linux enthusiasts, students, creators, and anyone curious about what comes next.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="timeline-section section-dark">
        <div className="container timeline-layout">
          <Reveal>
            <span className="section-index section-index-light">04 — Development journey</span>
            <h2>
              Progress over
              <br />
              <span>pretence.</span>
            </h2>
            <p className="timeline-intro">
              The official repository is the source of truth for CollinS. This timeline tracks the public release and the work that continues after it.
            </p>
            <a className="button button-gold" href={repositoryUrl} target="_blank" rel="noreferrer">
              Open the repository <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal className="timeline-list" delay={140}>
            <div className="timeline-item timeline-item-active">
              <span>RELEASED</span>
              <div>
                <strong>
                  {releaseInfo.name} {releaseInfo.version}
                </strong>
                <p>The current public amd64 build is available to download from the release page.</p>
              </div>
            </div>
            <div className="timeline-item">
              <span>ONGOING</span>
              <div>
                <strong>Building in the open</strong>
                <p>Development, testing, documentation, and improvements continue with each update.</p>
              </div>
            </div>
            <div className="timeline-item">
              <span>ALONG THE WAY</span>
              <div>
                <strong>Keep shaping the experience</strong>
                <p>Feedback, testing, and thoughtful iteration are part of the journey.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <MissionControl />
    </SiteShell>
  );
}

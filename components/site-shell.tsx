'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Menu, X } from 'lucide-react';
import { navItems, releaseInfo, repositoryUrl, socialLinks } from '@/lib/site-config';
import { cn } from '@/lib/utils';
import { LogoMark } from '@/components/logo-mark';
import { ScrollProgress } from '@/components/scroll-progress';

function LogoLockup() {
  return (
    <span className="logo-lockup">
      <LogoMark priority />
      <span className="logo-wordmark">
        Collin<span>S</span>
      </span>
    </span>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 18);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />

      <header
        className={cn(
          'site-header',
          isHome && 'site-header-home',
          scrolled && 'site-header-scrolled',
          menuOpen && 'site-header-open',
        )}
      >
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="CollinS OS home" onClick={() => setMenuOpen(false)}>
            <LogoLockup />
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn('nav-link', active && 'nav-link-active')}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <a className="header-github" href={repositoryUrl} target="_blank" rel="noreferrer">
              <Github size={15} aria-hidden="true" />
              <span>Repository</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div id="mobile-navigation" className={cn('mobile-nav', menuOpen && 'mobile-nav-open')} aria-hidden={!menuOpen}>
          <div className="mobile-nav-panel">
            <nav className="container mobile-nav-inner" aria-label="Mobile navigation">
              {navItems.map((item, index) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn('mobile-nav-link', active && 'mobile-nav-link-active')}
                    aria-current={active ? 'page' : undefined}
                    style={{ '--i': index } as React.CSSProperties}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="mobile-nav-index">0{index + 1}</span>
                    <span className="mobile-nav-label">{item.label}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                );
              })}
              <div className="mobile-nav-foot" style={{ '--i': navItems.length } as React.CSSProperties}>
                <a className="button button-ghost" href={repositoryUrl} target="_blank" rel="noreferrer">
                  <Github size={16} aria-hidden="true" /> View source on GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <p className="mobile-nav-status">
                  <span className="status-pulse" /> {releaseInfo.name} {releaseInfo.shortVersion} · {releaseInfo.architecture}
                </p>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-enter" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="CollinS OS home">
              <LogoLockup />
            </Link>
            <p>
              A different experience.
              <br />
              A different perspective.
            </p>
            <span className="footer-chip">
              <span className="status-pulse" /> {releaseInfo.name} {releaseInfo.shortVersion} · {releaseInfo.architecture}
            </span>
          </div>
          <div className="footer-links">
            <div>
              <p className="footer-label">Explore</p>
              {navItems.slice(1, 4).map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div>
              <p className="footer-label">Connect</p>
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
              <Link href="/support">Support the project</Link>
            </div>
          </div>
          <div className="footer-callout">
            <span className="eyebrow">Independent by design</span>
            <p>Built to explore. Designed to enjoy.</p>
            <Link className="text-link" href="/about">
              Read the story <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} CollinS OS</span>
          <span>Linux-based. Independently developed.</span>
        </div>
      </footer>
    </div>
  );
}

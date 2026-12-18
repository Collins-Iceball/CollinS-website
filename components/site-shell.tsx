'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Github, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navItems, repositoryUrl, socialLinks } from '@/lib/site-config';
import { cn } from '@/lib/utils';

function LogoLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className={cn('logo-lockup', compact && 'logo-lockup-compact')}>
      <Image src="/Logo.png" alt="CollinS OS logo" width={compact ? 36 : 44} height={compact ? 36 : 44} priority />
      {!compact && <span className="logo-wordmark">Collin<span>S</span></span>}
    </span>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === '/';

  return (
    <div className="site-frame">
      <header className={cn('site-header', isHome && 'site-header-home')}>
        <div className="container header-inner">
          <Link href="/" aria-label="CollinS OS home" onClick={() => setMenuOpen(false)}>
            <LogoLockup />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} className={cn('nav-link', pathname === item.href && 'nav-link-active')} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <a className="header-github" href={repositoryUrl} target="_blank" rel="noreferrer">
              <Github size={16} />
              <span>Repository</span>
              <ArrowUpRight size={14} />
            </a>
            <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
              <span className="sr-only">Toggle menu</span>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div id="mobile-navigation" className={cn('mobile-nav', menuOpen && 'mobile-nav-open')}>
          <nav className="container mobile-nav-inner" aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <Link key={item.href} className={cn('mobile-nav-link', pathname === item.href && 'mobile-nav-link-active')} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>
                {item.label}
              </Link>
            ))}
            <a className="mobile-repository" href={repositoryUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
              <Github size={17} /> View source on GitHub <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>
      <main className="page-enter">{children}</main>
      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="CollinS OS home"><LogoLockup /></Link>
            <p>A different experience.<br />A different perspective.</p>
          </div>
          <div className="footer-links">
            <div>
              <p className="footer-label">Explore</p>
              {navItems.slice(1, 4).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            </div>
            <div>
              <p className="footer-label">Connect</p>
              {socialLinks.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label} <ArrowUpRight size={13} /></a>)}
              <Link href="/support">Support the project</Link>
            </div>
          </div>
          <div className="footer-callout">
            <span className="eyebrow">Independent by design</span>
            <p>Built to explore. Designed to enjoy.</p>
            <Link className="text-link" href="/about">Read the story <ArrowUpRight size={15} /></Link>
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

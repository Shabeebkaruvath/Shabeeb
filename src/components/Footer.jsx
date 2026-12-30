import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { PROFILE, SOCIALS } from '../data/portfolio';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full px-3 sm:px-6 pt-6 pb-28 md:pb-8 text-on-surface">
      <div className="max-w-5xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] bg-surface-container/80 backdrop-blur-xl border border-outline-variant/30 shadow-[0_8px_32px_rgba(0,0,0,0.06)] p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Brand & status pill */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-display font-bold text-xs tracking-wider shadow-sm">
                {PROFILE.shortName}
              </span>
              <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-on-surface">
                {PROFILE.fullName}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/75 border border-outline-variant/25 text-xs sm:text-sm text-on-surface-variant">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
              </span>
              <span>
                {PROFILE.location} · {PROFILE.availability}
              </span>
            </div>
          </div>

          {/* Segmented pill quick links */}
          <nav
            aria-label="Footer navigation"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-surface-container-lowest/70 border border-outline-variant/25 self-start lg:self-center"
          >
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/projects', label: 'Projects' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="m3-focus px-4 py-2 rounded-full text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-on-surface/5 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] active:scale-95 no-underline"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* M3 Expressive tonal social icon pills */}
          <div className="flex items-center gap-2">
            {SOCIALS.map(({ id, label, href }) => {
              const Icon = ICON_MAP[id];
              return (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="m3-focus w-10 h-10 rounded-full bg-surface-container-highest/60 border border-outline-variant/25 text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] active:scale-90 no-underline"
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.9} aria-hidden="true" />
                </a>
              );
            })}
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="m3-focus w-10 h-10 rounded-full bg-surface-container-highest/60 border border-outline-variant/25 text-on-surface-variant hover:bg-secondary-container hover:text-on-secondary-container flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] active:scale-90 no-underline"
            >
              <Mail className="w-[18px] h-[18px]" strokeWidth={1.9} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom metadata bar */}
        <div className="mt-8 pt-5 border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-surface-variant">
          <p className="m-0">© {currentYear} {PROFILE.fullName}. All rights reserved.</p>
          <p className="m-0 px-3 py-1 rounded-full bg-surface-container-lowest/60 border border-outline-variant/20 font-mono">
            Built with React · Material 3 · Vite PWA
          </p>
        </div>
      </div>
    </footer>
  );
}
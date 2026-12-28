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
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/60 text-on-surface pb-24 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Brand & status */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center font-display font-bold text-xs">
                {PROFILE.shortName}
              </span>
              <span className="font-display font-semibold text-base text-on-surface">
                {PROFILE.fullName}
              </span>
            </div>
            <p className="text-sm text-on-surface-variant flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-success inline-block shrink-0"
                aria-hidden="true"
              />
              <span>
                {PROFILE.location} · {PROFILE.availability}
              </span>
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/projects', label: 'Projects' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="m3-state m3-focus px-3.5 py-2 rounded-full text-sm font-medium text-on-surface-variant hover:text-on-surface no-underline"
              >
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          {/* M3 tonal social icon buttons */}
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
                  className="m3-state m3-focus w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors no-underline"
                >
                  <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              );
            })}
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="m3-state m3-focus w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors no-underline"
            >
              <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-on-surface-variant">
          <p className="m-0">© {currentYear} {PROFILE.fullName}. All rights reserved.</p>
          <p className="m-0 font-mono">Built with React · Material 3 · Vite PWA</p>
        </div>
      </div>
    </footer>
  );
}

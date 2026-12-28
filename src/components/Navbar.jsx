import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, User, FolderKanban, Mail, Sun, Moon, Download } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { usePWAInstall } from '../hooks/usePWAInstall';

const NAV_ITEMS = [
  { to: '/', label: 'Home', Icon: Home, end: true },
  { to: '/about', label: 'About', Icon: User },
  { to: '/projects', label: 'Projects', Icon: FolderKanban },
  { to: '/contact', label: 'Contact', Icon: Mail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { canInstall, promptInstall } = usePWAInstall();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* ── M3 TOP APP BAR (Desktop & Mobile compact header) ── */}
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-250 ${
          scrolled
            ? 'bg-surface-container/95 backdrop-blur-md border-b border-outline-variant/60'
            : 'bg-surface'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand identity */}
          <NavLink
            to="/"
            className="m3-focus flex items-center gap-3 rounded-full pr-2 shrink-0 no-underline"
          >
            <span
              className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center font-display font-bold text-sm tracking-tight"
              aria-hidden="true"
            >
              SK
            </span>
            <span className="font-display font-semibold text-base sm:text-lg tracking-tight text-on-surface">
              Shabeeb
            </span>
          </NavLink>

          {/* Desktop M3 segmented pill navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-surface-container-low border border-outline-variant/50"
          >
            {NAV_ITEMS.map((item) => {
              const NavIcon = item.Icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `m3-state m3-focus inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 no-underline ${
                      isActive
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <NavIcon
                        className="w-4 h-4 shrink-0"
                        strokeWidth={isActive ? 2.25 : 1.75}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Trailing M3 icon actions */}
          <div className="flex items-center gap-2 shrink-0">
            {canInstall && (
              <button
                type="button"
                onClick={promptInstall}
                className="m3-state m3-focus inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-primary-container text-on-primary-container text-sm font-medium cursor-pointer transition-colors"
                aria-label="Install app"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="m3-state m3-focus w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface bg-surface-container-low border border-outline-variant/50 cursor-pointer transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── M3 NAVIGATION BAR (Mobile bottom bar with active pill indicator) ── */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container border-t border-outline-variant/50 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-20">
          {NAV_ITEMS.map((item) => {
            const NavIcon = item.Icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="m3-focus flex flex-col items-center justify-center gap-1 no-underline group"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`w-16 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
                        isActive
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'text-on-surface-variant group-hover:bg-on-surface/5'
                      }`}
                    >
                      <NavIcon
                        className="w-5 h-5"
                        strokeWidth={isActive ? 2.25 : 1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      className={`text-xs tracking-wide transition-colors ${
                        isActive
                          ? 'font-semibold text-on-surface'
                          : 'font-medium text-on-surface-variant'
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
}

import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  User,
  FolderKanban,
  Mail,
  Sun,
  Moon,
  Download,
} from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { usePWAInstall } from "../hooks/usePWAInstall";

const NAV_ITEMS = [
  { to: "/", label: "Home", Icon: Home, end: true },
  { to: "/about", label: "About", Icon: User },
  { to: "/projects", label: "Projects", Icon: FolderKanban },
  { to: "/contact", label: "Contact", Icon: Mail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { canInstall, promptInstall } = usePWAInstall();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── M3 EXPRESSIVE FLOATING PILL HEADER (Desktop & Mobile top bar) ── */}
      <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-5xl mx-auto h-14 sm:h-16 px-2 sm:px-2.5 flex items-center justify-between gap-3 rounded-full transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
            scrolled
              ? "bg-surface-container-high/85 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-outline-variant/40"
              : "bg-surface-container/75 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-outline-variant/25"
          }`}
        >
          {/* Brand identity capsule */}
          <NavLink
            to="/"
            className="m3-focus group flex items-center gap-2.5 pl-1 pr-3.5 py-1 rounded-full shrink-0 no-underline transition-all duration-200 hover:bg-on-surface/5 active:scale-95"
          >
            <span className="font-display font-bold text-[15px] sm:text-base tracking-[-0.02em] text-on-surface leading-none">
              Shabeeb
            </span>
          </NavLink>

          {/* Desktop M3 Expressive segmented pill navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-surface-container-lowest/70 border border-outline-variant/30"
          >
            {NAV_ITEMS.map((item) => {
              const NavIcon = item.Icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `m3-focus inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] active:scale-95 no-underline ${
                      isActive
                        ? "bg-secondary-container text-on-secondary-container font-semibold shadow-sm"
                        : "text-on-surface-variant font-medium hover:text-on-surface hover:bg-on-surface/5"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <NavIcon
                        className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                          isActive ? "scale-105" : ""
                        }`}
                        strokeWidth={isActive ? 2.4 : 1.75}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Trailing M3 tonal action pills */}
          <div className="flex items-center gap-1.5 shrink-0 pr-0.5">
            {canInstall && (
              <button
                type="button"
                onClick={promptInstall}
                className="m3-focus inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-primary text-on-primary text-sm font-medium cursor-pointer shadow-sm transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-110 active:scale-95"
                aria-label="Install app"
              >
                <Download
                  className="w-4 h-4"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="m3-focus w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface bg-surface-container-highest/60 hover:bg-secondary-container hover:text-on-secondary-container border border-outline-variant/25 cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] active:scale-90"
            >
              {theme === "dark" ? (
                <Sun
                  className="w-[18px] h-[18px] transition-transform duration-300 hover:rotate-45"
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  className="w-[18px] h-[18px] transition-transform duration-300 hover:-rotate-12"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── M3 EXPRESSIVE FLOATING DOCK (Mobile bottom pill bar) ── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pointer-events-none">
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto max-w-sm mx-auto h-[72px] px-2 bg-surface-container-high/90 backdrop-blur-2xl rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.18)] border border-outline-variant/35 flex items-center justify-around"
        >
          {NAV_ITEMS.map((item) => {
            const NavIcon = item.Icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className="m3-focus flex-1 h-full flex flex-col items-center justify-center gap-0.5 no-underline group active:scale-95 transition-transform duration-150"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`h-8 rounded-full flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                        isActive
                          ? "w-14 bg-secondary-container text-on-secondary-container shadow-sm"
                          : "w-10 text-on-surface-variant group-hover:bg-on-surface/5"
                      }`}
                    >
                      <NavIcon
                        className="w-5 h-5"
                        strokeWidth={isActive ? 2.4 : 1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      className={`text-[11px] leading-tight tracking-wide transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-on-surface"
                          : "font-medium text-on-surface-variant"
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </>
  );
}

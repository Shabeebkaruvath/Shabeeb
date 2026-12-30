import React, { useState } from 'react';
import {
  Check,
  Code2,
  BrainCircuit,
  ExternalLink,
  FolderKanban,
  Github,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

const FILTERS = ['All', 'Web', 'ML'];

function ProjectCard({ project }) {
  const isML = project.category === 'ML';
  const FallbackIcon = isML ? BrainCircuit : Code2;

  return (
    <article className="group rounded-[2rem] bg-surface-container/80 backdrop-blur-lg border border-outline-variant/30 overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-container-high hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-0.5">
      {/* Preview Media */}
      <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container-highest relative">
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div
            className={`w-full h-full flex flex-col items-center justify-center gap-3 ${
              isML
                ? 'bg-tertiary-container/45 text-on-tertiary-container'
                : 'bg-primary-container/45 text-on-primary-container'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center shadow-sm ${
                isML ? 'bg-tertiary-container' : 'bg-primary-container'
              }`}
            >
              <FallbackIcon className="w-7 h-7" strokeWidth={2} aria-hidden="true" />
            </div>
            <span className="text-xs font-semibold tracking-wider uppercase opacity-80">
              {isML ? 'Machine Learning Model' : 'Web Application'}
            </span>
          </div>
        )}

        {/* Floating frosted corner pills */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-surface-container-lowest/90 backdrop-blur-xl text-on-surface border border-outline-variant/35 shadow-sm">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-success-container/95 backdrop-blur-xl text-on-success-container border border-success/15 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
            {project.status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div className="space-y-1.5">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container-lowest/70 border border-outline-variant/20 text-[11px] font-mono text-on-surface-variant">
            {project.year}
          </span>
          <h2 className="font-display text-xl font-bold text-on-surface leading-snug tracking-tight m-0 pt-0.5">
            {project.title}
          </h2>
        </div>

        <p className="text-sm text-on-surface-variant leading-relaxed flex-1 m-0">
          {project.desc}
        </p>

        <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
          {project.stack.map((tag) => (
            <li
              key={tag}
              className="px-3 py-1 rounded-full bg-surface-container-highest/70 border border-outline-variant/20 text-on-surface-variant text-xs font-medium"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="pt-2 flex flex-wrap gap-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="m3-focus inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-on-primary text-sm font-medium shadow-sm transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-110 active:scale-95 no-underline"
            >
              <ExternalLink className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              <span>Live preview</span>
              <span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="m3-focus inline-flex items-center gap-2 h-10 px-5 rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant/20 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-95 active:scale-95 no-underline"
          >
            <Github className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>Source code</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            <span className="sr-only"> for {project.title} (opens GitHub in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const webCount = PROJECTS.filter((p) => p.category === 'Web').length;
  const mlCount = PROJECTS.filter((p) => p.category === 'ML').length;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-8 pb-8 space-y-6 sm:space-y-8">
      {/* ── M3 EXPRESSIVE PAGE HEADER ── */}
      <section className="m3-enter relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-surface-container/80 backdrop-blur-xl border border-outline-variant/30 shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-6 sm:p-10 space-y-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-container/45 blur-3xl"
        />

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container/90 text-on-primary-container border border-primary/15 text-xs font-semibold">
            <FolderKanban className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
            <span>Portfolio archive</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-on-surface m-0">
            My projects
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed m-0">
            A curated collection of React applications, API integrations, and machine learning
            models shipped over the past few years.
          </p>
        </div>

        <dl className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 m-0">
          <div className="rounded-[1.5rem] bg-surface-container-lowest/75 border border-outline-variant/25 p-4 sm:p-5">
            <dt className="text-xs font-medium text-on-surface-variant">Total shipped</dt>
            <dd className="m-0 mt-1 font-display text-2xl font-bold text-primary tracking-tight">
              {String(PROJECTS.length).padStart(2, '0')} builds
            </dd>
          </div>
          <div className="rounded-[1.5rem] bg-surface-container-lowest/75 border border-outline-variant/25 p-4 sm:p-5">
            <dt className="text-xs font-medium text-on-surface-variant">Web applications</dt>
            <dd className="m-0 mt-1 font-display text-2xl font-bold text-on-surface tracking-tight">
              {String(webCount).padStart(2, '0')} React apps
            </dd>
          </div>
          <div className="rounded-[1.5rem] bg-surface-container-lowest/75 border border-outline-variant/25 p-4 sm:p-5">
            <dt className="text-xs font-medium text-on-surface-variant">Machine learning</dt>
            <dd className="m-0 mt-1 font-display text-2xl font-bold text-on-surface tracking-tight">
              {String(mlCount).padStart(2, '0')} Python models
            </dd>
          </div>
        </dl>
      </section>

      {/* ── M3 SEGMENTED PILL FILTER BAR ── */}
      <div className="m3-enter m3-delay-1 flex items-center">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-surface-container/80 backdrop-blur-lg border border-outline-variant/30 shadow-sm"
        >
          {FILTERS.map((filter) => {
            const selected = activeFilter === filter;
            const count =
              filter === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === filter).length;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveFilter(filter)}
                className={`m3-focus inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-sm transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] active:scale-95 cursor-pointer ${
                  selected
                    ? 'bg-secondary-container text-on-secondary-container font-semibold shadow-sm'
                    : 'bg-transparent text-on-surface-variant font-medium hover:text-on-surface hover:bg-on-surface/5'
                }`}
              >
                {selected && <Check className="w-4 h-4 shrink-0" strokeWidth={2.4} aria-hidden="true" />}
                <span>{filter}</span>
                <span className="text-xs opacity-70 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── PROJECT CARDS GRID ── */}
      <div className="m3-enter m3-delay-2 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
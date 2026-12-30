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
    <article className="rounded-[28px] bg-surface-container-low border border-outline-variant/50 overflow-hidden flex flex-col transition-all duration-200 hover:m3-elevation-2 hover:border-outline-variant">
      {/* Preview Media */}
      <div className="aspect-[16/10] w-full overflow-hidden bg-surface-container-high relative">
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`w-full h-full flex flex-col items-center justify-center gap-3 ${
              isML
                ? 'bg-tertiary-container/50 text-on-tertiary-container'
                : 'bg-primary-container/50 text-on-primary-container'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                isML ? 'bg-tertiary-container' : 'bg-primary-container'
              }`}
            >
              <FallbackIcon className="w-7 h-7" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium tracking-wide uppercase opacity-80">
              {isML ? 'Machine Learning Model' : 'Web Application'}
            </span>
          </div>
        )}

        {/* Corner floating badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-surface-container-lowest/90 backdrop-blur-md text-on-surface border border-outline-variant/50">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-success-container/95 backdrop-blur-md text-on-success-container">
            <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
            {project.status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-on-surface-variant m-0">{project.year}</p>
          <h2 className="text-xl font-bold text-on-surface leading-snug m-0">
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
              className="px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface-variant text-xs font-medium"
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
              className="m3-state m3-focus inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container text-sm font-medium no-underline"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Live preview</span>
              <span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="m3-state m3-focus inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium no-underline"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>View source code</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10">
      {/* ── M3 PAGE HEADER ── */}
      <section className="m3-enter rounded-[32px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-10 space-y-8">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-medium">
            <FolderKanban className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Portfolio archive</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-on-surface m-0">
            My projects
          </h1>
          <p className="text-base text-on-surface-variant m-0">
            A curated collection of React applications, API integrations, and machine learning
            models shipped over the past few years.
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 m-0">
          <div className="rounded-[20px] bg-surface-container p-4 sm:p-5">
            <dt className="text-xs font-medium text-on-surface-variant">Total shipped</dt>
            <dd className="m-0 mt-1 font-display text-2xl font-bold text-primary">
              0{PROJECTS.length} builds
            </dd>
          </div>
          <div className="rounded-[20px] bg-surface-container p-4 sm:p-5">
            <dt className="text-xs font-medium text-on-surface-variant">Web applications</dt>
            <dd className="m-0 mt-1 font-display text-2xl font-bold text-on-surface">
              0{webCount} React apps
            </dd>
          </div>
          <div className="rounded-[20px] bg-surface-container p-4 sm:p-5">
            <dt className="text-xs font-medium text-on-surface-variant">Machine learning</dt>
            <dd className="m-0 mt-1 font-display text-2xl font-bold text-on-surface">
              0{mlCount} Python models
            </dd>
          </div>
        </dl>
      </section>

      {/* ── M3 FILTER CHIPS ── */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="m3-enter m3-delay-1 flex flex-wrap items-center gap-2"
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
              className={`m3-state m3-focus inline-flex items-center gap-2 h-9 px-4 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                selected
                  ? 'bg-secondary-container text-on-secondary-container border-transparent'
                  : 'bg-surface text-on-surface-variant border-outline-variant hover:text-on-surface'
              }`}
            >
              {selected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
              <span>{filter}</span>
              <span className="text-xs opacity-70 tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {/* ── PROJECT CARDS GRID ── */}
      <div className="m3-enter m3-delay-2 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="m3-enter rounded-[32px] bg-surface-container-low border border-outline-variant/50 p-8 sm:p-12 text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-primary-container text-on-primary-container flex items-center justify-center">
          <Compass className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="font-display text-6xl sm:text-7xl font-bold text-primary tracking-tight m-0 leading-none">
            404
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface m-0">
            Page not found
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md mx-auto m-0 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved. Head back
            home to explore the portfolio.
          </p>
        </div>

        <div className="pt-2">
          <Link
            to="/"
            className="m3-state m3-focus inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-medium text-sm sm:text-base no-underline m3-elevation-1"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

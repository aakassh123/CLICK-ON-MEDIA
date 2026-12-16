import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import Logo from './Logo';

export default function NotFoundPage({ onBackToHome }) {
  return (
    <div className="min-h-screen bg-white text-[var(--text-dark)] flex flex-col">
      <header className="border-b border-slate-200/80 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="/" onClick={(e) => { e.preventDefault(); onBackToHome(''); }} aria-label="Medion Digital Media Home">
            <Logo size="md" />
          </a>
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); onBackToHome(''); }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#102D65] hover:text-[#F07813] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg text-center space-y-5">
          <span className="inline-block px-3.5 py-1 rounded-full bg-orange-50 text-[#F07813] font-heading font-bold text-xs uppercase tracking-widest border border-orange-200">
            404 Error
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102D65] font-heading">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The page you are looking for does not exist or may have been moved. Explore our digital services in Gorakhpur from the homepage.
          </p>
          <div className="pt-2">
            <a
              href="/"
              onClick={(e) => { e.preventDefault(); onBackToHome(''); }}
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <Home className="w-4 h-4" />
              <span>Return to Homepage</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

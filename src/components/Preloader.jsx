import React, { useEffect, useState } from 'react';

/**
 * Lightweight brand logo preloader.
 * Displays only during initial load, fades out smoothly, and unmounts within <= 1.92s.
 * Decorative only (aria-hidden) and non-blocking so SEO, LCP, and layout remain unaffected.
 */
export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initialPreloader = document.getElementById('initial-preloader');
    if (initialPreloader) {
      initialPreloader.remove();
    }

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(false);
      return;
    }

    let fadeTimer = null;
    let unmountTimer = null;
    let settled = false;
    const mountTime = Date.now();
    const MIN_VISIBLE_MS = 850;
    const MAX_BEFORE_FADE_MS = 1500;
    const FADE_DURATION_MS = 420;

    const triggerFadeOut = () => {
      if (settled) return;
      settled = true;
      setIsFadingOut(true);
      unmountTimer = window.setTimeout(() => {
        setIsVisible(false);
      }, FADE_DURATION_MS);
    };

    const handleLoad = () => {
      const elapsed = Date.now() - mountTime;
      const waitMs = Math.max(0, MIN_VISIBLE_MS - elapsed);
      fadeTimer = window.setTimeout(triggerFadeOut, waitMs);
    };

    // Hard cap ensures preloader always clears within 2 seconds max
    const maxCapTimer = window.setTimeout(triggerFadeOut, MAX_BEFORE_FADE_MS);

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad, { once: true });
    }

    return () => {
      window.removeEventListener('load', handleLoad);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
      window.clearTimeout(maxCapTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      role="presentation"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white/98 backdrop-blur-sm transition-all duration-[420ms] ease-out ${
        isFadingOut
          ? 'opacity-0 scale-[1.02] pointer-events-none'
          : 'opacity-100 scale-100 pointer-events-auto'
      }`}
    >
      <div className="relative flex flex-col items-center justify-center px-6">
        {/* Soft brand glow aura */}
        <div className="preloader-glow absolute -inset-6 rounded-full pointer-events-none" />

        {/* Existing website logo with fade-in + subtle scale */}
        <div className="preloader-logo relative z-10 flex items-center justify-center">
          <picture>
            <source srcSet="/medion-logo-trans.webp" type="image/webp" />
            <img
              src="/medion-logo-trans.png"
              alt=""
              width="666"
              height="216"
              className="w-44 sm:w-56 md:w-64 h-auto object-contain select-none"
              loading="eager"
              decoding="sync"
            />
          </picture>
        </div>

        {/* Subtle brand accent bar */}
        <div className="relative z-10 mt-5 w-28 sm:w-36 h-[2.5px] rounded-full bg-slate-100 overflow-hidden">
          <div className="preloader-bar h-full rounded-full bg-gradient-to-r from-[#102D65] via-[#F07813] to-[#E9A52E]" />
        </div>
      </div>
    </div>
  );
}

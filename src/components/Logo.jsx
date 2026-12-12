import React from 'react';

/**
 * Medion Digital Media Pvt. Ltd. — Official Brand Logo Component
 * Renders the authentic official Medion brand logo asset without distortion or modification.
 * Uses root-relative paths so the logo loads reliably across all routes.
 */
export default function Logo({ 
  variant = 'light', 
  className = '', 
  showTagline = true, 
  iconOnly = false,
  size = 'md' 
}) {
  // Responsive sizing map tuned for crisp readability of "Digital Media Pvt. Ltd"
  const sizeMap = {
    sm: {
      icon: 'w-7 h-7 sm:w-8 sm:h-8',
      logo: 'h-8 sm:h-10 md:h-11 max-w-[165px] sm:max-w-[210px] md:max-w-none',
    },
    md: {
      icon: 'w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10',
      logo: 'h-9 sm:h-11 lg:h-[52px] max-w-[175px] sm:max-w-[220px] lg:max-w-none',
    },
    lg: {
      icon: 'w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14',
      logo: 'h-12 sm:h-14 md:h-16 max-w-[240px] sm:max-w-none',
    }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  // 1. Icon Only View (Authentic Medion Emblem)
  if (iconOnly) {
    return (
      <div className={`relative inline-flex items-center justify-center flex-shrink-0 select-none group ${className}`}>
        <div className="absolute inset-0 bg-[#102D65]/15 rounded-full blur-md group-hover:bg-[#F07813]/25 transition-all duration-300" />
        <img
          src="/medion-icon.png"
          alt="Medion Digital Media Pvt. Ltd."
          width="80"
          height="80"
          className={`${currentSize.icon} flex-shrink-0 object-contain filter drop-shadow-[0_2px_8px_rgba(16,45,101,0.2)] group-hover:scale-105 transition-all duration-300 relative z-10`}
        />
      </div>
    );
  }

  // 2. Official Brand Lockup
  // Uses the untouched authentic transparent PNG asset; on dark backgrounds places it inside a crisp white corporate plaque so navy & orange brand contrast stays 100% intact.
  if (variant === 'dark') {
    return (
      <div className={`inline-flex items-center flex-shrink-0 px-3.5 py-1.5 rounded-xl bg-white shadow-md border border-white/20 select-none cursor-pointer group transition-transform duration-300 hover:scale-[1.01] ${className}`}>
        <picture>
          <source srcSet="/medion-logo-trans.webp" type="image/webp" />
          <img
            src="/medion-logo-trans.png"
            alt="Medion Digital Media Pvt. Ltd. - Digital Agency in Uttar Pradesh"
            width="1022"
            height="283"
            className={`${currentSize.logo} w-auto flex-shrink-0 object-contain`}
            loading="eager"
            decoding="sync"
          />
        </picture>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center flex-shrink-0 select-none cursor-pointer group transition-transform duration-300 hover:scale-[1.01] ${className}`}>
      <picture>
        <source srcSet="/medion-logo-trans.webp" type="image/webp" />
        <img
          src="/medion-logo-trans.png"
          alt="Medion Digital Media Pvt. Ltd. - Digital Agency in Gorakhpur"
          width="666"
          height="216"
          className={`${currentSize.logo} w-auto flex-shrink-0 object-contain`}
          loading="eager"
          decoding="sync"
        />
      </picture>
    </div>
  );
}

import React, { useRef } from 'react';
import RevealHeading from './RevealHeading';
import {
  ArrowRight,
  Zap,
  FolderCheck,
  Users,
  Award,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Star,
  MessageCircle
} from 'lucide-react';

export default function Hero({ onOpenQuote, onOpenVideo, onSelectService }) {
  const sectionRef = useRef(null);

  const stats = [
    { value: '150+', label: 'Projects Delivered', icon: FolderCheck },
    { value: '80+', label: 'Happy Clients', icon: Users },
    { value: '5+', label: 'Years Experience', icon: Award },
    { value: '98%', label: 'Client Satisfaction', icon: TrendingUp },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-24 pb-14 md:pt-32 md:pb-18 lg:pt-36 lg:pb-24 overflow-hidden bg-transparent"
      style={{ contain: 'layout paint' }}
    >

      {/* GlobalScrollVideo provides the cinematic full-bleed scroll-driven video canvas behind Hero and all sections */}

      {/* ========================================================================= */}
      {/* 2. HERO FOREGROUND CONTENT: PREMIUM WHITE HIGH-CONTRAST READABILITY        */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Column: Headline, Copy, Action CTAs & Proof Stats */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7 text-left">

            {/* Pill Tag with Medion Brand Colors & Gorakhpur Regional Authority */}
            <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#102D65]/20 text-[11px] xs:text-xs sm:text-sm font-semibold text-[#102D65] shadow-xs">
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#F07813]/15 flex items-center justify-center text-[#F07813] flex-shrink-0">
                <Zap className="w-3 sm:w-3.5 h-3 sm:h-3.5 fill-[#F07813]" />
              </span>
              <span className="font-heading font-semibold tracking-wide hidden xs:inline">
                #1 Digital Marketing Agency &amp; Web Development in Gorakhpur
              </span>
              <span className="font-heading font-semibold tracking-wide xs:hidden">
                #1 Digital &amp; Web Agency in Gorakhpur
              </span>
            </div>

            {/* Main Single H1 with Strong Navy Hierarchy & Selective Orange Highlight */}
            <RevealHeading tag="h1" immediate={true} className="text-[26px] xs:text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#102D65] tracking-tight leading-[1.14] font-heading">
              Website Development &amp; Digital Marketing Agency in{' '}
              <span className="text-[#F07813]">
                Gorakhpur.
              </span>
            </RevealHeading>

            {/* Subtitle with High-Contrast Legibility & Immediate Paint */}
            <RevealHeading tag="p" immediate={true} className="text-sm sm:text-base md:text-lg text-[#17233B] font-semibold leading-relaxed max-w-2xl drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              Medion Digital Media Pvt. Ltd. delivers website designing in Gorakhpur, e-commerce websites, custom software development, SEO, social media marketing, Instagram management &amp; video editing services for local shops, hotels, hospitals, schools &amp; brands.
            </RevealHeading>

            {/* Action Buttons: Primary Orange + WhatsApp Direct Chat */}
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3 sm:gap-4 pt-1">
              <button
                onClick={onOpenQuote}
                className="btn-primary text-xs sm:text-base !py-3 sm:!py-3.5 !px-6 sm:!px-8 group justify-center"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="https://wa.me/918303534063?text=Hi%20Medion%20Digital%20Media,%20I%20would%20like%20to%20discuss%20a%20digital%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 min-h-[44px] rounded-full bg-white hover:bg-[#25D366] text-[#102D65] hover:text-white border-2 border-[#25D366]/70 hover:border-[#25D366] font-heading font-bold text-xs sm:text-base shadow-sm hover:shadow-[0_8px_24px_rgba(37,211,102,0.3)] transition-all duration-300 hover:-translate-y-0.5 group cursor-pointer"
                aria-label="Chat on WhatsApp with Medion Digital Media"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:text-white fill-[#25D366]/15 group-hover:fill-white/20 transition-colors flex-shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Metrics & Proof Stats (Clean White Frosted Card with Mobile Precision) */}
            <div className="pt-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 p-3.5 sm:p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#102D65]/10 shadow-xl">
                {stats.map((stat, idx) => {
                  const IconComponent = stat.icon;
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center gap-2">
                        <IconComponent className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#F07813] flex-shrink-0" />
                        <span className="text-xl xs:text-2xl sm:text-3xl font-extrabold text-[#102D65] tracking-tight font-heading">
                          {stat.value}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-[13px] font-medium text-[#64748B]">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Premium Futuristic Showcase Card */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center pt-6 lg:pt-0">

            {/* Subtle Brand Platform Glow under Showcase */}
            <div
              className="absolute -bottom-8 w-3/4 h-24 bg-gradient-to-r from-[#102D65]/25 via-[#F07813]/25 to-[#E9A52E]/20 rounded-full blur-2xl pointer-events-none"
              style={{ transform: 'translateZ(0)' }}
            />

            {/* 3D Modern Glass Showcase Chassis */}
            <div className="relative w-full max-w-[280px] xs:max-w-[330px] sm:max-w-[370px] lg:max-w-[390px] xl:max-w-[420px] aspect-[796/1024] mx-auto transition-transform duration-500 hover:scale-[1.01]">

              {/* Outer Premium White Glass Chassis */}
              <div className="relative w-full h-full rounded-[30px] sm:rounded-[38px] p-2 sm:p-2.5 bg-white/95 backdrop-blur-2xl border border-[#102D65]/12 shadow-[0_25px_65px_-15px_rgba(16,45,101,0.18)] flex flex-col justify-between overflow-hidden group">

                {/* Screen Showcase Container */}
                <div
                  onClick={onOpenQuote}
                  className="relative w-full h-full rounded-[24px] sm:rounded-[30px] overflow-hidden bg-white flex items-center justify-center cursor-pointer shadow-inner"
                >
                  <picture className="w-full h-full block">
                    <source srcSet="/hero-hand-showcase.webp" type="image/webp" />
                    <img
                      src="/hero-hand-showcase.jpg"
                      alt="Medion Digital Media Pvt. Ltd. Gorakhpur - Website Development, Software Development, SEO, Instagram Management and Video Editing Services"
                      className="w-full h-full object-cover object-center filter brightness-102 contrast-102 transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      width="597"
                      height="800"
                    />
                  </picture>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

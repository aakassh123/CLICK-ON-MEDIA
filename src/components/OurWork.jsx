import React, { useState, useMemo } from 'react';
import RevealHeading from './RevealHeading';
import { toWebpUrl, applyImageFallback } from '../utils/seo';
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Globe,
  Film,
  Code2,
  Palette,
  Share2,
  CheckCircle2,
  MessageCircle,
  Phone,
  Layers,
  ChevronRight,
  Volume2,
  VolumeX,
  Instagram
} from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PROJECTS_DATA } from '../data/projectsData';

const CATEGORY_ICONS = {
  'all': Sparkles,
  'websites': Globe,
  'video-editing': Film,
  'software': Code2,
  'graphic-design': Palette,
  'social-media': Share2
};

export default function OurWork({ onSelectProject, onOpenPortfolio }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [unmutedVideos, setUnmutedVideos] = useState({});

  const allProjects = useMemo(() => Object.values(PROJECTS_DATA), []);

  // Diverse premier flagship projects for the front page overview
  const featuredFlagships = useMemo(() => [
    PROJECTS_DATA['hotel-adalat'],         // 1. Websites / Hospitality: Hotel Adalat & Restaurant
    PROJECTS_DATA['agastya-yoga'],         // 2. Websites / Global: Agastya Yoga Goa (Best TTC School)
    PROJECTS_DATA['new-spaces-interior'],  // 3. Websites / Design: New Spaces Interior
  ].filter(Boolean), []);

  // Filter projects based on activeCategory
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return allProjects;
    }
    return allProjects.filter((p) => p.categoryKey === activeCategory);
  }, [activeCategory, allProjects]);

  // Front page displays 3 featured works
  const displayedProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return featuredFlagships;
    }
    return filteredProjects.slice(0, 3);
  }, [activeCategory, featuredFlagships, filteredProjects]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
  };

  return (
    <section
      id="work"
      className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-[#F7F8FC]/80 to-white border-t border-slate-200/60 text-[#17233B] overflow-hidden"
    >
      {/* Background Soft Glow Accents */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#102D65]/5 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-[#F07813]/5 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full relative z-10">

        {/* ===================================================================== */}
        {/* 1. SECTION HEADER (Attractive, High-Impact & Mobile-Optimized)        */}
        {/* ===================================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-3 sm:space-y-4 relative">

          {/* Ambient glow behind heading */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl h-28 bg-gradient-to-r from-[#102D65]/10 via-[#E9A52E]/10 to-[#F07813]/10 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#102D65]/20 text-xs sm:text-sm font-semibold text-[#102D65] shadow-[0_4px_20px_rgba(16,45,101,0.06)] mb-1 sm:mb-2 transition-transform hover:scale-105">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F07813] shadow-[0_0_8px_rgba(240,120,19,0.7)] animate-pulse flex-shrink-0" />
            <span className="text-[#F07813] uppercase tracking-wider text-[11px] sm:text-xs font-heading font-extrabold whitespace-nowrap">
              Featured Portfolio
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-[#17233B] font-bold text-[11px] sm:text-xs flex items-center gap-1.5 whitespace-nowrap">
              <Sparkles className="w-3.5 h-3.5 text-[#E9A52E] flex-shrink-0" />
              <span>Real Client Results &amp; Growth</span>
            </span>
          </div>

          {/* Main Attractive Responsive Heading */}
          <RevealHeading tag="h2" delay={100} direction="up" blur={true} className="text-[28px] xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#102D65] tracking-tight leading-[1.14] font-heading px-1">
            Projects Delivered Across{' '}
            <span className="text-[#F07813]">
              Gorakhpur &amp; India
            </span>
          </RevealHeading>

          {/* Subtitle */}
          <p className="text-xs xs:text-sm sm:text-base text-[#64748B] font-medium leading-relaxed max-w-2xl mx-auto px-2 sm:px-0">
            Explore website design, hotel booking portals, custom billing software, hospital systems, Instagram reels, and SEO case studies built by Medion Digital Media Pvt. Ltd.
          </p>

          {/* Refined Navy-to-Orange Accent Line */}
          <div className="w-24 sm:w-36 h-1 bg-gradient-to-r from-[#102D65] via-[#F07813] to-[#E9A52E] rounded-full mx-auto mt-3.5 shadow-xs" />
        </div>

        {/* ===================================================================== */}
        {/* 2. MODERN CATEGORY FILTER TABS (Responsive Horizontal Scroll)         */}
        {/* ===================================================================== */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-2.5 px-2 touch-pan-x overscroll-x-contain">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Sparkles;
              const isActive = activeCategory === cat.id;

              // Count for this category
              const count = cat.id === 'all'
                ? allProjects.length
                : allProjects.filter(p => p.categoryKey === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-heading font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 flex-shrink-0 min-h-[42px] ${isActive
                      ? 'bg-[#102D65] text-white shadow-md ring-2 ring-[#F07813]/60 scale-[1.02]'
                      : 'bg-white hover:bg-[#F7F8FC] text-[#17233B] hover:text-[#102D65] border border-slate-200/90 shadow-2xs'
                    }`}
                >
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 ${isActive ? 'text-[var(--brand-orange)]' : 'text-slate-400'}`} />
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span className="sm:hidden">{cat.shortLabel}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 3. BEAUTIFUL IMAGE-BASED PROJECT CARDS GRID (3 Flagship Projects)     */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {displayedProjects.map((project) => {
            const Icon = CATEGORY_ICONS[project.categoryKey] || Globe;
            const isSoftware = project.categoryKey === 'software';
            const hasPlayableVideo = Boolean(
              project.videoUrl &&
                (project.categoryKey === 'video-editing' || project.categoryKey === 'social-media')
            );
            return (
              <div
                key={project.id}
                onClick={isSoftware ? undefined : () => onSelectProject && onSelectProject(project)}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 bg-white transition-all duration-300 flex flex-col justify-between ${
                  isSoftware
                    ? 'cursor-default'
                    : 'hover:border-[var(--brand-orange)]/60 hover:ring-2 hover:ring-[var(--brand-orange)]/30 hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer'
                }`}
              >
                {/* 1. TOP SECTION: High-Resolution Media (Video for Reels & Social Media Reels, Image otherwise) */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 rounded-t-2xl sm:rounded-t-3xl">
                  {hasPlayableVideo ? (
                    <>
                      <video
                        src={project.videoUrl}
                        poster={project.image}
                        autoPlay
                        loop
                        muted={!unmutedVideos[project.id]}
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover object-center"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUnmutedVideos((prev) => ({
                            ...prev,
                            [project.id]: !prev[project.id]
                          }));
                        }}
                        title={unmutedVideos[project.id] ? 'Mute video' : 'Unmute video'}
                        aria-label={unmutedVideos[project.id] ? 'Mute video' : 'Unmute video'}
                        className="absolute bottom-2.5 right-2.5 z-30 w-8 h-8 rounded-full bg-black/70 hover:bg-[#F07813] text-white flex items-center justify-center backdrop-blur-md border border-white/25 transition-colors cursor-pointer"
                      >
                        {unmutedVideos[project.id] ? (
                          <Volume2 className="w-4 h-4" />
                        ) : (
                          <VolumeX className="w-4 h-4" />
                        )}
                      </button>
                    </>
                  ) : (
                    <picture className="w-full h-full block">
                      <source srcSet={toWebpUrl(project.image)} type="image/webp" />
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.categoryLabel} by Medion Digital Media Pvt. Ltd. Gorakhpur`}
                        onError={(e) => applyImageFallback(e, '/services/service-web-dev.jpg')}
                        className={`w-full h-full object-cover object-center ${isSoftware ? '' : 'group-hover:scale-106 transition-transform duration-700 ease-out'}`}
                        loading="lazy"
                        decoding="async"
                        width="800"
                        height="500"
                      />
                    </picture>
                  )}

                  {/* Subtle Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-black/10 pointer-events-none" />

                  {/* Top-Left Category Badge */}
                  <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10">
                    <span className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-heading font-extrabold uppercase tracking-wide bg-white/95 backdrop-blur-md text-[#102D65] shadow-sm flex items-center gap-1.5">
                      <Icon className="w-3 h-3 text-[#F07813] flex-shrink-0" />
                      <span className="truncate max-w-[120px] xs:max-w-[150px]">{project.category}</span>
                    </span>
                  </div>

                  {/* Top-Right Metric Pill */}
                  <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-heading font-extrabold bg-[#102D65]/92 backdrop-blur-md text-white border border-[#E9A52E]/40 shadow-sm flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-[#E9A52E] flex-shrink-0" />
                      <span className="truncate max-w-[110px] xs:max-w-[130px]">{project.metrics}</span>
                    </span>
                  </div>

                  {/* Bottom Strip on Image: Client & Number */}
                  <div className={`absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between text-[11px] text-white ${hasPlayableVideo ? 'pr-10' : ''}`}>
                    <span className="font-mono text-[#E9A52E] font-bold uppercase tracking-wider text-[10px] sm:text-[11px] truncate max-w-[75%]">
                      Client: {project.client}
                    </span>
                    <span className="font-mono font-bold text-slate-300 text-[10px] flex-shrink-0">
                      #{project.number}
                    </span>
                  </div>

                  {/* Hover Overlay Button (Hidden on non-clickable Software cards) */}
                  {!isSoftware && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs z-20">
                      <div className="px-4 py-2 rounded-full bg-[var(--brand-orange)] text-white text-xs font-heading font-bold flex items-center gap-2 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <span>View Dedicated Case Study</span>
                        <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. MIDDLE SECTION: Content, Title, Description & Tags */}
                <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between space-y-3">
                  <div>
                    {/* Subtitle / Type */}
                    <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[var(--brand-orange)] uppercase tracking-wider block">
                      {project.categoryLabel}
                    </span>

                    {/* Main Title */}
                    <h3 className="text-base sm:text-lg font-heading font-extrabold text-[#102D65] group-hover:text-[#F07813] transition-colors leading-snug mt-1">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#64748B] font-normal leading-relaxed line-clamp-2 mt-1.5">
                      {project.summary || project.description}
                    </p>
                  </div>

                  {/* Tags Strip */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200/70"
                        >
                          ✓ {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono text-slate-400">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Direct Social / Website Links */}
                  {project.socialUrl && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
                      <a
                        href={project.socialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white text-[10px] font-heading font-bold shadow-2xs hover:opacity-90 transition-opacity"
                      >
                        <Instagram className="w-3 h-3" />
                        <span>Social Page</span>
                      </a>
                      {project.liveUrl && project.liveUrl !== project.socialUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F3F6FB] hover:bg-[#102D65] text-[#102D65] hover:text-white border border-[#102D65]/20 text-[10px] font-heading font-bold transition-colors"
                        >
                          <Globe className="w-3 h-3" />
                          <span>Website</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* 3. BOTTOM SECTION: Action Bar */}
                <div className="px-4 sm:px-5 py-3 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                    <span>Verified Result</span>
                  </span>

                  {isSoftware ? (
                    <span className="text-[11px] font-heading font-semibold text-slate-400">
                      Enterprise Software
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded-lg bg-white hover:bg-blue-50 text-slate-600 hover:text-[var(--primary-blue)] border border-slate-200/80 transition-all shadow-2xs"
                          title={project.liveUrl === project.socialUrl ? `Open ${project.title} social media page` : `Visit ${project.title} live website`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={`/projects/${project.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          onSelectProject && onSelectProject(project);
                        }}
                        className="font-heading font-bold text-xs text-[var(--brand-orange)] group-hover:translate-x-1 transition-transform flex items-center gap-1"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                      </a>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

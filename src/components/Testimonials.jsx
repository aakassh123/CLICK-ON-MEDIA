import React, { useState } from 'react';
import RevealHeading from './RevealHeading';
import { applyImageFallback } from '../utils/seo';
import { Star, ShieldCheck, Quote, ChevronLeft, ChevronRight, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Testimonials({ onOpenQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      id: 1,
      name: 'Adalat Restaurant',
      role: 'Handi Specialist & Dining',
      company: 'Adalat Restaurant Gorakhpur',
      category: 'Hospitality & Dining',
      metric: 'Direct Table Bookings & IG Growth',
      metricDetail: 'adalatrestaurant.com + Viral Reels',
      rating: 5,
      content: 'Medion Digital Media built our official website and handles our Instagram food reels & page management. Local food lovers now discover our Handi dishes online and book tables directly without middleman hassles.',
      avatar: '/projects/thumb-adalat-restaurant.jpg',
      verified: true
    },
    {
      id: 2,
      name: 'Shri Ganga Furniture',
      role: 'Showroom & Custom Interiors',
      company: 'Shri Ganga Furniture, Mohaddipur',
      category: 'Retail & Furniture',
      metric: 'High-Impact Promo Reels',
      metricDetail: 'Showroom Walkthrough & Ad Videos',
      rating: 5,
      content: 'Their on-site showroom shoot and crisp promotional video edits showcased our furniture craftsmanship in the best light. Customer inquiries from Instagram reels and local Google searches have grown steadily.',
      avatar: '/projects/thumb-shri-ganga-furniture.jpg',
      verified: true
    },
    {
      id: 3,
      name: 'Usha G Automobile (TVS)',
      role: 'Authorized TVS Dealership',
      company: 'Usha G TVS Showroom',
      category: 'Automobile Dealership',
      metric: 'Authorized TVS Digital Presence',
      metricDetail: 'Showroom Reels & Bike Launch Promos',
      rating: 5,
      content: 'From customer delivery reels to festive offer graphics and social media handling, Medion Digital Media keeps our TVS showroom active online and drives consistent test-ride and booking inquiries.',
      avatar: '/projects/thumb-usha-tvs.jpg',
      verified: true
    },
    {
      id: 4,
      name: 'Agastya Yoga Goa',
      role: 'International TTC School',
      company: 'Agastya Yoga Village, Goa',
      category: 'Wellness & Global EdTech',
      metric: 'Global Student Inquiries',
      metricDetail: 'agastyayoga.com • SEO & Course Portal',
      rating: 5,
      content: 'Medion Digital Media designed and engineered our high-speed yoga teacher training portal with clean course architecture and global SEO. International students now find our Goa TTC programs effortlessly.',
      avatar: '/projects/thumb-agastya-yoga.jpg',
      verified: true
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="pt-14 sm:pt-18 lg:pt-20 pb-4 sm:pb-6 bg-transparent text-slate-800 relative overflow-hidden border-t border-slate-200/60">

      {/* Background Lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[var(--primary-blue)]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--brand-orange)]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#102D65]/20 text-xs font-semibold text-[#102D65] shadow-xs">
              <Star className="w-3.5 h-3.5 fill-[#E9A52E] text-[#E9A52E]" />
              <span className="text-[#F07813] uppercase tracking-wider text-[11px] font-bold">Verified Client Reviews</span>
              <span className="text-[#64748B]">• 4.9/5 Overall Rating</span>
            </div>

            <RevealHeading tag="h2" delay={120} direction="up" blur={true} className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#102D65] tracking-tight leading-tight font-heading">
              Real Businesses.{' '}
              <span className="text-[#F07813]">
                Measurable Growth.
              </span>
            </RevealHeading>

            <p className="text-sm sm:text-base text-[#17233B] font-semibold leading-relaxed drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              Read how ambitious founders and marketing leaders scaled revenue, dominated search rankings, and crushed their CAC targets with Medion Digital Media Pvt. Ltd.
            </p>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              onClick={handlePrev}
              title="Previous Review"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#F07813] hover:text-white border border-slate-200 text-[#102D65] flex items-center justify-center shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              title="Next Review"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#F07813] hover:text-white border border-slate-200 text-[#102D65] flex items-center justify-center shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Reviews Grid Cards (Yes Madam Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={rev.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between cursor-pointer border ${isActive
                  ? 'bg-white/95 backdrop-blur-2xl border-[var(--brand-orange)]/60 shadow-xl ring-2 ring-[var(--brand-orange)]/30 -translate-y-1'
                  : 'bg-white/80 backdrop-blur-md border-slate-200/90 shadow-sm hover:border-slate-300 hover:shadow-md'
                  }`}
              >
                <div className="space-y-4">
                  {/* Top Row: Stars + Category */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[var(--amber)] text-[var(--amber)]" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                      {rev.category}
                    </span>
                  </div>

                  {/* Measurable Impact Badge */}
                  <div className="p-3 rounded-2xl bg-[#F7F8FC] border border-[#102D65]/12 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-black text-[#102D65] font-heading">
                      <TrendingUp className="w-3.5 h-3.5 text-[#F07813]" />
                      <span>{rev.metric}</span>
                    </div>
                    <span className="text-[10px] text-[#64748B] font-medium block">
                      {rev.metricDetail}
                    </span>
                  </div>

                  {/* Review Quote */}
                  <p className="text-xs text-[#17233B] leading-relaxed font-normal">
                    "{rev.content}"
                  </p>
                </div>

                {/* Reviewer Profile */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={`${rev.name} - ${rev.company} Review for Medion Digital Media`}
                    onError={(e) => applyImageFallback(e, '/medion-icon.png')}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    loading="lazy"
                    decoding="async"
                    width="40"
                    height="40"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-bold text-slate-900 truncate font-heading">{rev.name}</span>
                      {rev.verified && (
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" title="Verified Client" />
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500 block truncate">{rev.role}, {rev.company}</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Section Bottom Trust Callout */}
        <div className="mt-8 sm:mt-10 mb-2 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl sm:rounded-full bg-white border border-slate-200/90 shadow-sm text-xs font-semibold text-[#17233B]">
            <span className="flex items-center gap-1 text-emerald-600 font-bold">
              <CheckCircle2 className="w-4 h-4" /> 150+ Verified Client Engagements
            </span>
            <span className="text-slate-300">|</span>
            <span className="flex items-center gap-1 text-[#102D65] font-bold">
              <span className="text-[#E9A52E]">★</span> 4.9/5 Average Satisfaction Rating
            </span>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => onOpenQuote && onOpenQuote('Client Testimonials')}
              className="text-[#F07813] hover:underline font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Join Them Today</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}


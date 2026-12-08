import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Users,
  Clapperboard,
  Globe,
  ShieldCheck,
  Send,
  Loader2,
  AlertCircle,
  Sparkles,
  Megaphone
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileQuickBar from './MobileQuickBar';
import RevealHeading from './RevealHeading';
import {
  PR_HERO_DATA,
  PR_SERVICES,
  PR_WHY_CHOOSE,
  PR_PORTFOLIO_CATEGORIES,
  PR_PORTFOLIO_ITEMS
} from '../data/prManagementData';
import { submitEnquiry } from '../services/apiService';
import { toWebpUrl, applyImageFallback } from '../utils/seo';

const WHY_ICONS = {
  'media-team': Users,
  'content-production': Clapperboard,
  'digital-support': Globe,
  'transparent-communication': ShieldCheck
};

export default function PRManagementPage({
  onBackToHome,
  onOpenQuote,
  onSelectService,
  onOpenPortfolio,
  onOpenPRManagement
}) {
  const [activePortfolioCat, setActivePortfolioCat] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    organization: '',
    serviceFocus: 'Media & Press Relations',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const filteredPortfolio = useMemo(() => {
    if (activePortfolioCat === 'All') return PR_PORTFOLIO_ITEMS;
    return PR_PORTFOLIO_ITEMS.filter((item) => item.category === activePortfolioCat);
  }, [activePortfolioCat]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappDirectUrl = `https://wa.me/918303534063?text=${encodeURIComponent(
    `Hi Medion Digital Media Pvt. Ltd., I would like to discuss Political PR & Media Management (${formData.serviceFocus || 'Services'}).`
  )}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const result = await submitEnquiry({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      company: formData.organization,
      services: [`PR Management - ${formData.serviceFocus}`],
      budget: 'Custom PR Retainer',
      timeline: 'Immediate',
      message: formData.message
    });

    setIsSubmitting(false);

    if (result.success) {
      setReferenceId(result.referenceId || '');
      setSubmitted(true);
    } else {
      setSubmitError(
        result.error ||
          'Direct submission failed. Please connect with our team via WhatsApp or Phone.'
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[var(--text-dark)] font-sans selection:bg-[var(--brand-orange)] selection:text-white">
      {/* Sticky Website Navbar */}
      <Navbar
        onOpenQuote={() => onOpenQuote && onOpenQuote('Political PR & Media Management')}
        onSelectService={onSelectService}
        onOpenPortfolio={onOpenPortfolio}
        onOpenPRManagement={onOpenPRManagement}
        onNavigateHome={onBackToHome}
        isPRManagementActive={true}
      />

      <main className="flex-grow">
        {/* ================================================================= */}
        {/* 1. HERO SECTION                                                   */}
        {/* ================================================================= */}
        <section
          id="pr-hero"
          className="relative pt-24 pb-14 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 bg-gradient-to-b from-[#F7F8FC] via-white to-[#F7F8FC]/60 border-b border-slate-200/80 overflow-hidden"
        >
          <div className="absolute top-12 left-10 w-80 h-80 bg-[#102D65]/6 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-8 right-10 w-80 h-80 bg-[#F07813]/8 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white border border-[#102D65]/20 text-[11px] xs:text-xs sm:text-sm font-semibold text-[#102D65] shadow-xs">
                  <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#F07813]/15 flex items-center justify-center text-[#F07813] flex-shrink-0">
                    <Megaphone className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                  </span>
                  <span className="font-heading font-semibold tracking-wide">
                    {PR_HERO_DATA.badge}
                  </span>
                </div>

                <RevealHeading
                  tag="h1"
                  immediate={true}
                  className="text-[28px] xs:text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#102D65] tracking-tight leading-[1.12] font-heading"
                >
                  {PR_HERO_DATA.headingPrefix}{' '}
                  <span className="text-[#F07813]">
                    {PR_HERO_DATA.headingHighlight}
                  </span>
                </RevealHeading>

                <p className="text-base sm:text-lg md:text-xl font-heading font-bold text-[#102D65]/90 leading-snug max-w-2xl">
                  {PR_HERO_DATA.subheading}
                </p>

                <p className="text-sm sm:text-base text-[#64748B] font-medium leading-relaxed max-w-2xl">
                  {PR_HERO_DATA.description}
                </p>

                <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3 sm:gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pr-services')}
                    className="btn-primary text-xs sm:text-base !py-3 sm:!py-3.5 !px-6 sm:!px-8 group justify-center"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('pr-contact')}
                    className="btn-secondary text-xs sm:text-base !py-3 sm:!py-3.5 !px-6 sm:!px-8 justify-center"
                  >
                    <span>Contact Us</span>
                  </button>
                </div>
              </div>

              {/* Right Image Card */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="w-full max-w-lg rounded-3xl p-2 sm:p-3 bg-white border border-[#102D65]/12 shadow-[0_24px_60px_-15px_rgba(16,45,101,0.18)] overflow-hidden group">
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100">
                    <picture className="w-full h-full block">
                      <source srcSet={toWebpUrl(PR_HERO_DATA.heroImage)} type="image/webp" />
                      <img
                        src={PR_HERO_DATA.heroImage}
                        alt={PR_HERO_DATA.heroImageAlt}
                        onError={(e) => applyImageFallback(e, '/services/service-digital-marketing.jpg')}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                        width="800"
                        height="600"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102D65]/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. OUR SERVICES (8 IMAGE-BASED CARDS)                             */}
        {/* ================================================================= */}
        <section
          id="pr-services"
          className="py-14 sm:py-18 lg:py-22 bg-white border-b border-slate-200/70 relative"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F8FC] border border-[#102D65]/15 text-xs font-semibold text-[#102D65]">
                <Sparkles className="w-3.5 h-3.5 text-[#F07813]" />
                <span className="text-[#F07813] uppercase tracking-wider font-bold text-[11px]">
                  Our Services
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#102D65] tracking-tight font-heading">
                PR &amp; Media Services for{' '}
                <span className="text-[#F07813]">Public Representatives</span>
              </h2>

              <p className="text-sm sm:text-base text-[#64748B] font-medium leading-relaxed">
                Structured public relations, field event coverage, press coordination, and digital communication tailored for political offices and leaders.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {PR_SERVICES.map((srv) => (
                <article
                  key={srv.id}
                  className="card-theme overflow-hidden flex flex-col justify-between bg-white group"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F8FC] border-b border-slate-100">
                      <picture className="w-full h-full block">
                        <source srcSet={toWebpUrl(srv.image)} type="image/webp" />
                        <img
                          src={srv.image}
                          alt={srv.imageAlt}
                          onError={(e) => applyImageFallback(e, '/services/service-social-media.jpg')}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                          width="640"
                          height="400"
                        />
                      </picture>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="text-base sm:text-lg font-heading font-extrabold text-[#102D65] group-hover:text-[#F07813] transition-colors leading-snug">
                        {srv.title}
                      </h3>

                      <ul className="space-y-2">
                        {srv.points.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-[13px] text-[#64748B] font-medium leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F07813] flex-shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. WHY CHOOSE OUR COMPANY? (4 SIMPLE POINTS)                      */}
        {/* ================================================================= */}
        <section
          id="pr-why-choose"
          className="py-14 sm:py-18 lg:py-20 bg-[#F7F8FC] border-b border-slate-200/70"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#102D65] tracking-tight font-heading">
                Why Choose <span className="text-[#F07813]">Our Company?</span>
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] font-medium">
                Consistent, dependable media support built around organized communication and clean execution.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {PR_WHY_CHOOSE.map((item) => {
                const Icon = WHY_ICONS[item.id] || ShieldCheck;
                return (
                  <div
                    key={item.id}
                    className="card-theme p-6 flex flex-col justify-between bg-white"
                  >
                    <div className="space-y-3">
                      <div className="w-11 h-11 rounded-xl bg-[#102D65]/8 text-[#102D65] flex items-center justify-center border border-[#102D65]/15">
                        <Icon className="w-5 h-5 text-[#F07813]" />
                      </div>
                      <h3 className="text-base sm:text-lg font-heading font-extrabold text-[#102D65]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. OUR WORK / PORTFOLIO                                           */}
        {/* ================================================================= */}
        <section
          id="pr-portfolio"
          className="py-14 sm:py-18 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F8FC] border border-[#102D65]/15 text-xs font-semibold text-[#102D65]">
                <span className="w-2 h-2 rounded-full bg-[#E9A52E]" />
                <span className="text-[#102D65] uppercase tracking-wider font-bold text-[11px]">
                  Portfolio &amp; Sample Showcase
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#102D65] tracking-tight font-heading">
                Our Work &amp; <span className="text-[#F07813]">PR Showcase</span>
              </h2>

              <p className="text-sm sm:text-base text-[#64748B] font-medium">
                Sample layouts representing our deliverables across Media Coverage, Event Photography, Video Production, Social Media Designs, and Press Releases.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
              {PR_PORTFOLIO_CATEGORIES.map((cat) => {
                const isActive = activePortfolioCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActivePortfolioCat(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all whitespace-nowrap flex-shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#102D65] text-white shadow-sm ring-2 ring-[#F07813]/60'
                        : 'bg-[#F7F8FC] hover:bg-slate-100 text-[#17233B] border border-slate-200/90'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPortfolio.map((item) => (
                <article
                  key={item.id}
                  className="card-theme overflow-hidden bg-white flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <picture className="w-full h-full block">
                        <source srcSet={toWebpUrl(item.image)} type="image/webp" />
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          onError={(e) => applyImageFallback(e, '/services/service-web-dev.jpg')}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                          width="800"
                          height="500"
                        />
                      </picture>
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-heading font-extrabold uppercase tracking-wider text-[#102D65] shadow-xs">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <span className="text-[11px] font-mono font-bold text-[#F07813] uppercase tracking-wider block">
                        {item.subtitle}
                      </span>
                      <h3 className="text-base sm:text-lg font-heading font-extrabold text-[#102D65] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. CONTACT SECTION                                                */}
        {/* ================================================================= */}
        <section
          id="pr-contact"
          className="py-14 sm:py-20 bg-[#F7F8FC] relative"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Heading & Verified Contact Details */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#102D65]/15 text-xs font-semibold text-[#102D65]">
                    <span className="w-2 h-2 rounded-full bg-[#F07813]" />
                    <span className="uppercase tracking-wider font-bold text-[11px] text-[#102D65]">
                      Connect With Medion
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black text-[#102D65] tracking-tight font-heading">
                    LET&apos;S WORK{' '}
                    <span className="text-[#F07813]">TOGETHER</span>
                  </h2>

                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-medium">
                    Looking for professional Political PR and Media Management Services? Connect with our team to discuss your requirements.
                  </p>
                </div>

                {/* Verified Contact Cards */}
                <div className="space-y-3">
                  <a
                    href="tel:+918303534063"
                    className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#F07813]/50 shadow-2xs flex items-center gap-3.5 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#102D65]/8 text-[#102D65] flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-[#F07813]" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                        Contact Number
                      </span>
                      <span className="text-sm font-heading font-bold text-[#102D65]">
                        +91 83035 34063 / +91 79053 82491
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:info@clickonmedia.in"
                    className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#F07813]/50 shadow-2xs flex items-center gap-3.5 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#102D65]/8 text-[#102D65] flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-[#F07813]" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                        Business Email
                      </span>
                      <span className="text-sm font-heading font-bold text-[#102D65]">
                        info@clickonmedia.in
                      </span>
                    </div>
                  </a>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#102D65]/8 text-[#102D65] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-[#F07813]" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                        Office Address
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#17233B] leading-relaxed block">
                        Near Adalat Restaurant, Pipal Dada, Shri Ganga Tiraha, Mohaddipur, Gorakhpur, Uttar Pradesh 273008
                      </span>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-heading font-bold text-sm shadow-md transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp Us: +91 83035 34063</span>
                </a>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl p-6 sm:p-8">
                  {submitted ? (
                    <div className="py-10 text-center space-y-4">
                      <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      {referenceId && (
                        <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-bold">
                          Reference ID: {referenceId}
                        </span>
                      )}
                      <h3 className="text-2xl font-heading font-extrabold text-[#102D65]">
                        Inquiry Received
                      </h3>
                      <p className="text-sm text-[#64748B] max-w-md mx-auto">
                        Thank you, <span className="font-semibold text-[#102D65]">{formData.name}</span>. Our PR &amp; Media Management team will review your requirements and contact you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: '',
                            phone: '',
                            email: '',
                            organization: '',
                            serviceFocus: 'Media & Press Relations',
                            message: ''
                          });
                        }}
                        className="btn-primary text-xs !px-6"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="pb-2 border-b border-slate-100">
                        <h3 className="text-lg sm:text-xl font-heading font-extrabold text-[#102D65]">
                          Discuss Your PR &amp; Media Requirements
                        </h3>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          Fill in your details and our team will get in touch with a clear plan.
                        </p>
                      </div>

                      {submitError && (
                        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1.5">
                          <div className="flex items-center gap-1.5 font-bold">
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            <span>Submission Notice</span>
                          </div>
                          <p>{submitError}</p>
                          <a
                            href={whatsappDirectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-emerald-700 underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Send via WhatsApp instead &rarr;</span>
                          </a>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your name or representative name"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98XXXXXXXX"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="office@example.com"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                            Office / Constituency / Organization
                          </label>
                          <input
                            type="text"
                            value={formData.organization}
                            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                            placeholder="Office or Organization name"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                          Primary Service Requirement
                        </label>
                        <select
                          value={formData.serviceFocus}
                          onChange={(e) => setFormData({ ...formData, serviceFocus: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white font-medium transition-colors"
                        >
                          {PR_SERVICES.map((srv) => (
                            <option key={srv.id} value={srv.title}>
                              {srv.title}
                            </option>
                          ))}
                          <option value="Complete PR & Media Management">
                            Complete PR &amp; Media Management
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                          Requirements &amp; Notes
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Share details about media coverage, social media management, event shoots, or digital support..."
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white transition-colors resize-y"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full justify-center text-sm !py-3.5 font-heading font-bold shadow-md disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting Request...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Submit PR Inquiry</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Reused Official Footer */}
      <Footer
        onOpenQuote={() => onOpenQuote && onOpenQuote('Political PR & Media Management')}
        onSelectService={onSelectService}
        onOpenPortfolio={onOpenPortfolio}
      />

      {/* Mobile Bottom Quick Bar */}
      <MobileQuickBar
        onOpenQuote={() => onOpenQuote && onOpenQuote('Political PR & Media Management')}
      />
    </div>
  );
}

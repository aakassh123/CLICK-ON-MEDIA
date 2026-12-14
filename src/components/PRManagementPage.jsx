import React, { useState, useEffect } from 'react';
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
  Megaphone,
  FileText,
  Download,
  ExternalLink,
  X
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileQuickBar from './MobileQuickBar';
import RevealHeading from './RevealHeading';
import {
  PR_HERO_DATA,
  PR_SERVICES,
  PR_WHY_CHOOSE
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
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    organization: '',
    serviceFocus: PR_SERVICES[0].title,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [submitError, setSubmitError] = useState(null);
  const [showPackageModal, setShowPackageModal] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!showPackageModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowPackageModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPackageModal]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireService = (title) => {
    setFormData((prev) => ({ ...prev, serviceFocus: title }));
    scrollToSection('pr-contact');
  };

  const whatsappDirectUrl = `https://wa.me/918303534063?text=${encodeURIComponent(
    `नमस्ते मेडियन डिजिटल मीडिया प्रा. लि., मुझे पॉलिटिकल पीआर एवं मीडिया मैनेजमेंट (${formData.serviceFocus || 'सेवाओं'}) के बारे में जानकारी चाहिए।`
  )}`;

  const buildPRWhatsAppUrl = () => {
    const lines = [
      'नमस्ते मेडियन डिजिटल मीडिया प्रा. लि., मुझे पॉलिटिकल पीआर एवं मीडिया मैनेजमेंट के बारे में जानकारी चाहिए।',
      `नाम: ${formData.name || 'Not provided'}`,
      `फोन / WhatsApp: ${formData.phone || 'Not provided'}`,
      `ईमेल: ${formData.email || 'Not provided'}`,
      `कार्यालय / क्षेत्र / संस्था: ${formData.organization || 'Not provided'}`,
      `मुख्य सेवा: ${formData.serviceFocus || 'Political PR Management'}`,
      `आवश्यकता और विवरण: ${formData.message || 'Not specified'}`
    ];
    return `https://wa.me/918303534063?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    const whatsappUrl = buildPRWhatsAppUrl();
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = whatsappUrl;
    }

    setIsSubmitting(true);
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

    setReferenceId(result?.referenceId || '');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-white text-[var(--text-dark)] font-sans selection:bg-[var(--brand-orange)] selection:text-white">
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

                <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 sm:gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('pr-services')}
                    className="btn-primary text-xs sm:text-base !py-3 sm:!py-3.5 !px-6 sm:!px-8 group justify-center"
                  >
                    <span>हमारी सेवाएं देखें</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('pr-contact')}
                    className="btn-secondary text-xs sm:text-base !py-3 sm:!py-3.5 !px-6 sm:!px-8 justify-center"
                  >
                    <span>संपर्क करें</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowPackageModal(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#102D65]/25 bg-white hover:bg-[#102D65] text-[#102D65] hover:text-white font-heading font-bold text-xs sm:text-base py-3 sm:py-3.5 px-5 sm:px-7 shadow-sm transition-all cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View PR Package</span>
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
        {/* 2. OUR SERVICES (8 SPLIT CARDS - IMAGE ONE SIDE, CONTENT OTHER)   */}
        {/* ================================================================= */}
        <section
          id="pr-services"
          className="py-14 sm:py-18 lg:py-22 bg-white border-b border-slate-200/70 relative"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-14">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F8FC] border border-[#102D65]/15 text-xs font-semibold text-[#102D65]">
                <Sparkles className="w-3.5 h-3.5 text-[#F07813]" />
                <span className="text-[#F07813] tracking-wide font-bold text-xs">
                  हमारी सेवाएं
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#102D65] tracking-tight font-heading leading-tight">
                जनप्रतिनिधियों के लिए संपूर्ण{' '}
                <span className="text-[#F07813]">पीआर और मीडिया सेवाएं</span>
              </h2>

              <p className="text-sm sm:text-base text-[#64748B] font-medium leading-relaxed">
                मीडिया तालमेल, कार्यक्रम कवरेज, सोशल मीडिया और डिजिटल प्रचार की सभी सेवाएं आसान और व्यवस्थित तरीके से।
              </p>
            </div>

            <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
              {PR_SERVICES.map((srv, index) => {
                const serviceNum = String(index + 1).padStart(2, '0');
                const isEven = index % 2 === 1;
                const cardBgClass = isEven ? 'bg-[#FFF7EE]' : 'bg-[#F2F6FC]';
                const cardBorderClass = isEven
                  ? 'border-[#F07813]/20 hover:border-[#F07813]/45'
                  : 'border-[#102D65]/12 hover:border-[#102D65]/30';
                const cornerBgClass = isEven ? 'bg-[#FFF7EE]' : 'bg-[#F2F6FC]';

                return (
                  <article
                    key={srv.id}
                    className={`w-full lg:w-[88%] xl:w-[82%] ${
                      isEven ? 'lg:ml-auto' : 'lg:mr-auto'
                    } rounded-3xl border ${cardBorderClass} ${cardBgClass} shadow-[0_14px_40px_-14px_rgba(16,45,101,0.12)] hover:shadow-[0_22px_50px_-14px_rgba(16,45,101,0.2)] transition-all duration-300 overflow-hidden group`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                      {/* Content Side (Heading + 4 Bullet Points + Pill CTA) */}
                      <div
                        className={`order-2 ${
                          isEven ? 'md:order-2' : 'md:order-1'
                        } md:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-5`}
                      >
                        <div className="space-y-3.5">
                          {/* Small Top Brand / Service Tag Row */}
                          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-heading font-bold text-[#102D65]/80">
                            <span className="grid grid-cols-2 gap-0.5 flex-shrink-0" aria-hidden="true">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#102D65]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F07813]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E9A52E]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#102D65]" />
                            </span>
                            <span>
                              {serviceNum} • {srv.tag}
                            </span>
                          </div>

                          {/* Bold Heading & Short Line */}
                          <div className="space-y-2">
                            <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#102D65] leading-tight">
                              {srv.title}
                            </h3>
                            <p className="text-sm sm:text-[15px] text-[#475569] font-medium leading-relaxed">
                              {srv.summary}
                            </p>
                          </div>

                          {/* 4 Clear Bullet Points */}
                          <ul className="space-y-2.5 pt-1">
                            {srv.points.map((point, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#17233B] font-semibold leading-snug"
                              >
                                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#F07813] flex-shrink-0 mt-0.5" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Pill CTA Button */}
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => handleEnquireService(srv.title)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-[#102D65] text-[#102D65] hover:bg-[#102D65] hover:text-white font-heading font-bold text-xs sm:text-sm shadow-xs transition-all duration-200 cursor-pointer group/btn"
                          >
                            <span>जानकारी लें</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                          </button>
                        </div>
                      </div>

                      {/* Image Side (Big Curved Organic Cutout Photo Frame) */}
                      <div
                        className={`order-1 ${
                          isEven ? 'md:order-1' : 'md:order-2'
                        } md:col-span-6 p-3 sm:p-4 lg:p-5 h-full flex items-stretch`}
                      >
                        <div className="relative w-full aspect-[16/10] md:aspect-auto md:min-h-[340px] rounded-[24px] sm:rounded-[30px] overflow-hidden bg-slate-200 shadow-md">
                          <picture className="w-full h-full block">
                            <source srcSet={toWebpUrl(srv.image)} type="image/webp" />
                            <img
                              src={srv.image}
                              alt={srv.imageAlt}
                              onError={(e) => applyImageFallback(e, '/services/service-social-media.jpg')}
                              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                              loading="lazy"
                              decoding="async"
                              width="900"
                              height="620"
                            />
                          </picture>

                          {/* Subtle organic cutout corner badge matching card background */}
                          <div
                            className={`flex items-center gap-1.5 absolute bottom-0 ${
                              isEven
                                ? 'right-0 rounded-tl-[22px]'
                                : 'left-0 rounded-tr-[22px]'
                            } ${cornerBgClass} px-4 pt-2.5 pb-1.5 text-[11px] font-heading font-extrabold text-[#102D65]`}
                          >
                            <span className="w-2 h-2 rounded-full bg-[#F07813]" />
                            <span>सेवा {serviceNum} / {String(PR_SERVICES.length).padStart(2, '0')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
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
                हमारी कंपनी को <span className="text-[#F07813]">क्यों चुनें?</span>
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] font-medium">
                स्पष्ट कार्ययोजना, समय पर डिलीवरी और भरोसेमंद मीडिया सहयोग।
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
        {/* 4. CONTACT SECTION                                                */}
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
                    <span className="tracking-wide font-bold text-xs text-[#102D65]">
                      मेडियन से जुड़ें
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-black text-[#102D65] tracking-tight font-heading">
                    आइए साथ मिलकर{' '}
                    <span className="text-[#F07813]">काम करें</span>
                  </h2>

                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-medium">
                    क्या आप अपने कार्यालय या जन-संपर्क के लिए प्रोफेशनल पॉलिटिकल पीआर और मीडिया मैनेजमेंट सेवाएं चाहते हैं? आज ही हमारी टीम से बात करें।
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
                      <span className="text-xs font-bold text-[#64748B] block">
                        संपर्क नंबर
                      </span>
                      <span className="text-sm font-heading font-bold text-[#102D65]">
                        +91 83035 34063 / +91 79053 82491
                      </span>
                    </div>
                  </a>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#F07813]/50 shadow-2xs flex items-start gap-3.5 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-[#102D65]/8 text-[#102D65] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Mail className="w-4 h-4 text-[#F07813]" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-xs font-bold text-[#64748B] block">
                        बिज़नेस ईमेल
                      </span>
                      <a href="mailto:info@mediondigitalmedia.com" className="block text-sm font-heading font-bold text-[#102D65] hover:text-[#F07813] transition-colors">
                        info@mediondigitalmedia.com
                      </a>
                      <a href="mailto:support@mediondigitalmedia.com" className="block text-xs font-heading font-semibold text-[#475569] hover:text-[#F07813] transition-colors">
                        support@mediondigitalmedia.com
                      </a>
                      <a href="mailto:mediondigitalmedia@gmail.com" className="block text-xs font-heading font-semibold text-[#64748B] hover:text-[#F07813] transition-colors">
                        mediondigitalmedia@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#102D65]/8 text-[#102D65] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-[#F07813]" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#64748B] block">
                        कार्यालय का पता
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#17233B] leading-relaxed block">
                        अदालत रेस्टोरेंट के पास, पीपल डाड़ा, श्री गंगा तिराहा, मोहद्दीपुर, गोरखपुर, उत्तर प्रदेश 273008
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
                  <span>WhatsApp पर बात करें: +91 83035 34063</span>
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
                          रेफरेंस आईडी: {referenceId}
                        </span>
                      )}
                      <h3 className="text-2xl font-heading font-extrabold text-[#102D65]">
                        आपकी जानकारी मिल गई है
                      </h3>
                      <p className="text-sm text-[#64748B] max-w-md mx-auto">
                        धन्यवाद, <span className="font-semibold text-[#102D65]">{formData.name}</span> जी। हमारी पीआर एवं मीडिया टीम आपकी आवश्यकता देखकर जल्द ही आपसे संपर्क करेगी।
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
                            serviceFocus: PR_SERVICES[0].title,
                            message: ''
                          });
                        }}
                        className="btn-primary text-xs !px-6"
                      >
                        नई पूछताछ भेजें
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="pb-2 border-b border-slate-100">
                        <h3 className="text-lg sm:text-xl font-heading font-extrabold text-[#102D65]">
                          अपनी पीआर और मीडिया आवश्यकता बताएं
                        </h3>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          नीचे अपनी जानकारी भरें, हमारी टीम जल्द ही आपसे संपर्क करेगी।
                        </p>
                      </div>

                      {submitError && (
                        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1.5">
                          <div className="flex items-center gap-1.5 font-bold">
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            <span>सबमिशन सूचना</span>
                          </div>
                          <p>{submitError}</p>
                          <a
                            href={whatsappDirectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-emerald-700 underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>इसके बजाय WhatsApp से भेजें &rarr;</span>
                          </a>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                            पूरा नाम *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="अपना या प्रतिनिधि का नाम लिखें"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                            फोन / WhatsApp नंबर *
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
                            ईमेल पता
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
                            कार्यालय / क्षेत्र / संस्था का नाम
                          </label>
                          <input
                            type="text"
                            value={formData.organization}
                            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                            placeholder="कार्यालय या क्षेत्र का नाम"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F7F8FC] text-sm text-[#17233B] focus:outline-none focus:border-[#102D65] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                          मुख्य सेवा चुनें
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
                          <option value="संपूर्ण पीआर एवं मीडिया मैनेजमेंट">
                            संपूर्ण पीआर एवं मीडिया मैनेजमेंट
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-heading font-bold text-[#102D65] mb-1">
                          आवश्यकता और विवरण
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="मीडिया कवरेज, सोशल मीडिया, वीडियो शूट या वेबसाइट से जुड़ी अपनी आवश्यकता लिखें..."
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
                            <span>भेजा जा रहा है...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>जानकारी भेजें</span>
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

      {/* View PR Package PDF Modal */}
      {showPackageModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setShowPackageModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pr-package-modal-title"
        >
          <div
            className="w-full max-w-5xl rounded-2xl sm:rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#102D65]/10 text-[#102D65] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h2
                    id="pr-package-modal-title"
                    className="text-base sm:text-lg font-heading font-extrabold text-[#102D65]"
                  >
                    View PR Package
                  </h2>
                  <p className="text-[11px] sm:text-xs text-slate-500">
                    Political PR Management &amp; Consultancy — Complete Package Details
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/pr-package.pdf"
                  download="Medion-PR-Package.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#F07813] hover:bg-[#d9670c] text-white text-xs sm:text-sm font-heading font-bold shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
                <a
                  href="/pr-package.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-white hover:bg-slate-100 text-[#102D65] border border-slate-300 text-xs sm:text-sm font-heading font-bold transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Full</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowPackageModal(false)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-full bg-white hover:bg-slate-200 border border-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PR Package Brochure Viewer Body (Works on all Desktop & Mobile browsers without iframe blocking) */}
            <div className="flex-1 overflow-y-auto bg-slate-200/80 p-3 sm:p-6 space-y-6">
              {/* Page 1 */}
              <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg border border-slate-200 p-5 sm:p-10 text-slate-800 space-y-5">
                <div className="text-center space-y-2">
                  <img
                    src="/medion-logo-trans.png"
                    alt="Medion Digital Media Pvt. Ltd."
                    className="h-12 sm:h-16 w-auto mx-auto object-contain"
                  />
                  <h3 className="text-base sm:text-xl font-extrabold text-[#102D65] font-heading">
                    Medion Digital Media Private Limited
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-[#102D65]/80">
                    (मीडियन डिजिटल मीडिया प्राइवेट लिमिटेड)
                  </p>
                </div>

                <div className="bg-[#102D65] text-white text-center py-3 sm:py-4 px-4 rounded-lg border-b-4 border-[#F07813]">
                  <div className="text-sm sm:text-lg font-extrabold font-heading">
                    Political PR Management &amp; Consultancy
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white/90 mt-0.5">
                    (पॉलिटिकल पीआर मैनेजमेंट एंड कंसल्टेंसी)
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  किसी भी नेता या जनप्रतिनिधि के काम और मैसेज को लोगों तक अच्छे तरीके से पहुँचाने के लिए हमारा पूरा पैकेज।
                </p>

                <h4 className="text-sm sm:text-base font-extrabold text-[#C25E00] font-heading">
                  What You Get in Our Package (हमारे पैकेज में आपको क्या मिलेगा)
                </h4>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="pb-3 border-b border-slate-200 space-y-1">
                    <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">1</span>
                      <span>Personal Cameraman (पर्सनल कैमरामैन)</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      एक कैमरामैन सुबह से शाम तक आपके साथ रहेगा। आपकी चौपाल, सराहनीय काम, उद्घाटन, प्रोग्राम और बाकी सभी एक्टिविटी की वीडियोग्राफ़ी करेगा और अच्छे-अच्छे क्लिप्स तैयार करेगा।
                    </p>
                  </div>

                  <div className="pb-3 border-b border-slate-200 space-y-1">
                    <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">2</span>
                      <span>Poster Designing (पोस्टर डिज़ाइनिंग)</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      आपके सराहनीय कामों, चौपाल, प्रोग्राम और उद्घाटन के पोस्टर बनाए जाएँगे। पिछले पाँच सालों में आपके फ़ंड से जो काम हुए हैं, उनके बारे में भी बताया जाएगा कि किन लोगों को फ़ायदा मिला और क्या-क्या बना।
                    </p>
                  </div>

                  <div className="pb-3 border-b border-slate-200 space-y-1">
                    <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">3</span>
                      <span>Special Social Media Manager (स्पेशल सोशल मीडिया मैनेजर)</span>
                    </div>
                    <p className="text-slate-700">आपके लिए खास तौर पर एक इन-हाउस सोशल मीडिया मैनेजर रखा जाएगा, जो:</p>
                    <ul className="list-disc pl-5 text-slate-700 space-y-0.5">
                      <li>आपके वीडियो, पोस्टर, डिज़ाइन और कंटेंट स्ट्रैटेजी का पूरा मैनेजमेंट करेगा।</li>
                      <li>इंस्टाग्राम, फ़ेसबुक, यूट्यूब और व्हाट्सएप पर समय पर सही पोस्टिंग का ध्यान रखेगा।</li>
                      <li>ऐड्स चलाएगा।</li>
                    </ul>
                  </div>

                  <div className="pb-3 border-b border-slate-200 space-y-1">
                    <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">4</span>
                      <span>Video Editing Team (वीडियो एडिटिंग टीम)</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      आपके लिए खास तौर पर 2 से 3 वीडियो एडिटर होंगे, जो कैमरामैन के वीडियो में से सबसे अच्छे क्लिप्स चुनकर सिनेमैटिक और दूसरे शानदार वीडियो बनाएँगे, जैसे समाज सेवा करते हुए, कहीं जाते हुए या किसी प्रोग्राम में हिस्सा लेते हुए।
                    </p>
                  </div>

                  <div className="pb-3 border-b border-slate-200 space-y-1">
                    <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">5</span>
                      <span>Podcast (पॉडकास्ट)</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      हम अपने चैनल पर आपका पॉडकास्ट करेंगे। इसमें आपकी ज़िंदगी की कहानी होगी: आपकी मेहनत और संघर्ष, आप नीचे से ऊपर इस मुकाम तक कैसे पहुँचे, आपकी पढ़ाई-लिखाई और रोज़ का रूटीन।
                    </p>
                  </div>

                  <div className="pb-3 border-b border-slate-200 space-y-1">
                    <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">6</span>
                      <span>Newspaper Advertisement (न्यूज़पेपर ऐड)</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      हमारे वीकली न्यूज़पेपर में हर हफ़्ते एक बार, यानी महीने में 4 बार, आपकी फ़ोटो के साथ ऐड छपेगा।
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">7</span>
                      <span>Scripting &amp; Content Writer (स्क्रिप्टिंग और कंटेंट राइटर)</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      आपके लिए एक स्पेशल कंटेंट राइटर होगा। चौपाल या किसी प्रोग्राम में क्या बोलना है और कैसे बोलना है, यह पहले से तैयार करके दिया जाएगा। आप चाहें तो अपने हिसाब से भी बोल सकते हैं।
                    </p>
                  </div>
                </div>
              </div>

              {/* Page 2 */}
              <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg border border-slate-200 p-5 sm:p-10 text-slate-800 space-y-5 text-xs sm:text-sm">
                <div className="pb-3 border-b border-slate-200 space-y-1">
                  <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">8</span>
                    <span>Strategy Analyst (स्ट्रैटेजी एनालिस्ट)</span>
                  </div>
                  <p className="text-slate-700">एक स्ट्रैटेजी एनालिस्ट आपको बताएगा:</p>
                  <ul className="list-disc pl-5 text-slate-700 space-y-0.5">
                    <li>आपके इलाके में कहाँ-कहाँ सभा करनी चाहिए।</li>
                    <li>कौन-सा एरिया कमज़ोर है और कौन-सा मज़बूत।</li>
                    <li>उसी हिसाब से ऐड, पोस्टर और चौपाल का प्लान।</li>
                    <li>वहाँ की मेन समस्याएँ क्या हैं, और इस बार जीतने पर सबसे पहले किन पर काम करना है।</li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <div className="font-extrabold text-[#C25E00] flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#F07813] text-white text-[11px] inline-flex items-center justify-center">9</span>
                    <span>WhatsApp Bulk Messaging (व्हाट्सएप बल्क मैसेजिंग)</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    आपको API टूल वाला सॉफ़्टवेयर मिलेगा, जो हमारे यहाँ से चलेगा। इससे आप अपनी रील्स, पोस्टर, योजनाएँ या कोई भी मैसेज सीधे अपने इलाके के लोगों के व्हाट्सएप पर भेज सकेंगे।
                  </p>
                  <p className="font-bold text-slate-900 pt-1">ये सारी सुविधाएँ आपको इस पैकेज में मिलेंगी।</p>
                </div>

                <div className="rounded-xl bg-orange-50/80 border border-orange-200 p-4 space-y-1.5">
                  <div className="font-extrabold text-[#C25E00]">Payment Terms (पेमेंट की शर्तें)</div>
                  <ul className="list-disc pl-5 text-slate-800 space-y-0.5 font-semibold">
                    <li>60% एडवांस पेमेंट।</li>
                    <li>बाकी 40% पेमेंट इलेक्शन से 1 महीना पहले।</li>
                  </ul>
                </div>

                <div className="rounded-xl bg-[#102D65] text-white p-4 sm:p-5 space-y-1.5">
                  <div className="font-extrabold text-white text-sm sm:text-base">Contact Us (संपर्क करें)</div>
                  <p className="text-white/90 leading-relaxed">
                    1st Floor, Adalat Restaurant, Pipal Dada Shri Ganga Tiraha, Near RKBK Car Showroom, Mohaddipur, Gorakhpur, Uttar Pradesh – 273008
                  </p>
                  <p className="font-bold text-white">Phone: 7905382491</p>
                </div>
              </div>
            </div>

            {/* Mobile Helper Bar */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-600">
              <span>PDF cleanly view karne ke liye scroll karein ya Download button dabayein.</span>
              <a
                href="/pr-package.pdf"
                download="Medion-PR-Package.pdf"
                className="font-bold text-[#F07813] hover:underline inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Medion-PR-Package.pdf</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

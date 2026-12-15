import React, { useState } from 'react';
import RevealHeading from './RevealHeading';
import { 
  MapPin, 
  Navigation, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  Star, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  ArrowRight,
  Globe2,
  TrendingUp,
  Award,
  Video,
  ExternalLink,
  Clock
} from 'lucide-react';

export default function LocalAuthoritySection({ onOpenQuote }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const localFaqs = [
    {
      q: 'Which digital services does Medion Digital Media Pvt. Ltd. provide in Gorakhpur?',
      a: 'Medion Digital Media Pvt. Ltd. in Mohaddipur, Gorakhpur offers website development, e-commerce websites, custom software and billing POS development, hotel and school ERP software, SEO and Google Business Profile optimization, social media and Instagram page management, Google and Meta ads, graphic design, WhatsApp Business API marketing, and professional video and reels editing.'
    },
    {
      q: 'How does Medion Digital Media help Gorakhpur businesses rank on Google Search and Google Maps?',
      a: 'We combine technical on-page SEO, fast mobile-first website architecture, structured schema markup, local keyword targeting, and Google Business Profile optimization so shops, hotels, hospitals, schools, and real estate brands across Mohaddipur, Golghar, Taramandal, Medical Road, Basharatpur, Betiahata, Rustampur, GIDA, and Shahpur capture high-intent local search traffic.'
    },
    {
      q: 'Does Medion Digital Media build billing software, hotel software, and business websites in Gorakhpur?',
      a: 'Yes. Our Gorakhpur engineering team develops custom business websites, e-commerce stores, hotel booking websites, billing and GST POS systems, hotel management software, and school or clinic management software with 100% client source code ownership and transparent milestone pricing.'
    },
    {
      q: 'Do you offer on-site video shoots, promotional ads, and Instagram reels editing in Gorakhpur?',
      a: 'Yes. Our Gorakhpur production team handles on-location shoots, 9:16 Instagram Reels editing, business advertisement video editing, and Instagram or Facebook page management for retail showrooms, restaurants, cafes, clinics, hotels, and real estate businesses.'
    },
    {
      q: 'Where is the Medion Digital Media Pvt. Ltd. head office located in Gorakhpur?',
      a: 'Our office is located at Near Adalat Restaurant, Pipal Dada, Shri Ganga Tiraha, Near RKBK Car Showroom, Mohaddipur, Gorakhpur, Uttar Pradesh 273008. Open Monday to Saturday from 9:00 AM to 8:00 PM. Call +91 83035 34063 or email info@mediondigitalmedia.com or support@mediondigitalmedia.com.'
    }
  ];

  const localAreas = [
    'Mohaddipur',
    'Golghar',
    'Taramandal',
    'Medical Road',
    'Basharatpur',
    'Betiahata',
    'Rustampur',
    'GIDA',
    'Shahpur',
    'Civil Lines',
    'Rapti Nagar',
    'Transport Nagar'
  ];

  const regionalDistricts = [
    'Gorakhpur',
    'Lucknow',
    'Varanasi',
    'Ayodhya',
    'Prayagraj',
    'Deoria',
    'Kushinagar',
    'Basti',
    'Maharajganj',
    'Siddharthnagar'
  ];

  return (
    <section 
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-transparent text-slate-800 relative overflow-hidden border-t border-slate-200/60"
    >
      {/* Anchor for backward compatibility with local SEO routes */}
      <div id="local-seo-hub" className="absolute -top-28" />
      {/* Background Soft Ambient Light */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[var(--primary-blue)]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--brand-orange)]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ===================================================================== */}
        {/* 1. SECTION HEADER (Clear Gorakhpur & UP Positioning)                  */}
        {/* ===================================================================== */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#102D65]/20 text-xs font-semibold text-[#102D65] shadow-xs">
            <MapPin className="w-4 h-4 text-[#F07813]" />
            <span className="text-[#F07813] uppercase tracking-wider text-[11px] font-bold">Gorakhpur Headquarters</span>
            <span className="text-[#64748B]">• Serving All of Uttar Pradesh</span>
          </div>

          <RevealHeading tag="h2" delay={120} direction="up" blur={true} className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#102D65] tracking-tight leading-tight font-heading">
            Gorakhpur&apos;s Trusted Digital Agency &amp;{' '}
            <span className="text-[#F07813]">
              Technology Partner
            </span>
          </RevealHeading>

          <RevealHeading tag="p" delay={220} direction="up" className="text-sm sm:text-base text-[#17233B] font-semibold leading-relaxed drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
            Based in Mohaddipur, Gorakhpur, Medion Digital Media Pvt. Ltd. builds fast websites, billing &amp; business software, Google Maps SEO, and social media campaigns for local shops, hotels, hospitals, schools, real estate firms &amp; manufacturers across Uttar Pradesh.
          </RevealHeading>
        </div>

        {/* ===================================================================== */}
        {/* 2. OFFICIAL OFFICE LOCATION & LIVE INTERACTIVE GOOGLE MAP             */}
        {/* ===================================================================== */}
        <div className="rounded-3xl sm:rounded-[36px] bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-xl overflow-hidden mb-10 sm:mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Left: Office Details, Contact, Hours & Directions (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between space-y-6 border-b lg:border-b-0 lg:border-r border-slate-200/90 bg-gradient-to-b from-white via-slate-50/40 to-white">
              
              <div className="space-y-4">
                
                {/* Verified Badge */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--primary-blue)]/10 text-[var(--primary-blue)] text-xs font-mono font-bold">
                    <MapPin className="w-3.5 h-3.5 text-[var(--brand-orange)]" />
                    <span>OFFICIAL HEADQUARTERS</span>
                  </div>

                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=26.7483214,83.4117146" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 hover:bg-amber-100 transition-colors"
                  >
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>4.9 / 5 on Google Maps</span>
                  </a>
                </div>

                {/* Office Title */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-heading font-black text-[#102D65] tracking-tight">
                    Visit Our Gorakhpur Office
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-medium">
                    Medion Digital Media Pvt. Ltd. — Digital Media &amp; Technology Agency
                  </p>
                </div>

                {/* Physical Address */}
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-3.5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 text-[var(--brand-orange)] flex items-center justify-center flex-shrink-0 mt-0.5 border border-orange-200/60">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-heading font-bold text-slate-900">Registered Office Address</div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                        Near Adalat Restaurant, Pipal Dada, Shri Ganga Tiraha, Near RKBK Car Showroom, Mohaddipur, Gorakhpur, Uttar Pradesh 273008
                      </p>
                      <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1.5 font-medium">
                        <span>📍 Landmark: Opposite Adalat Restaurant • Near Shri Ganga Tiraha • Near RKBK Car Showroom</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#102D65] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#102D65]/15">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-heading font-bold text-slate-900">Head Office in Lucknow</div>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                        First Floor, Police Chowki, B/MIG-19, Kanpur Road Sec-L, LDA Colony Bangla Bazar, Ashiyana, Lucknow, Uttar Pradesh 226012
                      </p>
                    </div>
                  </div>
                </div>

                {/* Working Hours with Live Active Status */}
                <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    <span className="font-heading font-bold text-emerald-900">Open for In-Person Consultation</span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-emerald-800">Mon–Sat: 9AM–8PM</span>
                </div>

                {/* Direct Connect Options */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href="tel:+918303534063"
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 text-slate-800 flex items-center gap-2 transition-all font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--brand-orange)] flex-shrink-0" />
                    <span className="truncate">+91 83035 34063</span>
                  </a>

                  <a
                    href="https://wa.me/918303534063?text=Hi%20Medion%20Digital%20Media,%20I%20would%20like%20to%20visit%20your%20Gorakhpur%20office%20for%20a%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-800 flex items-center gap-2 transition-all font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span className="truncate">Chat on WhatsApp</span>
                  </a>
                </div>

              </div>

              {/* Primary Direction Action Button */}
              <div className="pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=26.7483214,83.4117146"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-3 !px-5 text-xs sm:text-sm font-heading font-extrabold w-full justify-center flex items-center gap-2 shadow-md hover:shadow-lg transition-all group cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                  <span>Open in Google Maps / Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>

            </div>

            {/* Right: Embedded Live Interactive Google Map (7 cols) */}
            <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[420px] lg:min-h-[480px] bg-slate-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3562.8763586223145!2d83.4117146!3d26.748321399999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399145efb5fc4fd3%3A0x3f4a91b1afdfcc00!2sClick%20On%20Media%20-Digital%20Marketing%20Agency!5e0!3m2!1sen!2sin!4v1795093822629!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '360px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Medion Digital Media Pvt. Ltd. Office Location Map"
                className="w-full h-full min-h-[360px] sm:min-h-[420px] lg:min-h-[480px]"
              />

              {/* Floating Verified Badge on Map */}
              <div className="absolute top-3 left-3 pointer-events-none hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 text-xs font-heading font-bold text-slate-800 shadow-md">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Verified Business Location</span>
              </div>
            </div>

          </div>
        </div>

        {/* ===================================================================== */}
        {/* 3. LOCALITIES & REGIONAL EXPANSION CARDS                              */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          
          {/* Card 1: Local Micro-Localities Covered */}
          <div className="rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/90 p-6 sm:p-7 shadow-lg flex flex-col justify-between space-y-4 hover:shadow-xl transition-shadow">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-[var(--brand-orange)]/10 text-[var(--brand-orange)] flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-[var(--brand-orange)]" />
              </div>
              <h3 className="text-lg sm:text-xl font-heading font-extrabold text-[#102D65]">
                Gorakhpur Localities Served
              </h3>
              <p className="text-xs text-slate-500">
                Active client partnerships &amp; localized Google search rankings in:
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {localAreas.map((area, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/70"
                  >
                    📍 {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>Dedicated Local Field Strategists &amp; On-Site Production</span>
            </div>
          </div>

          {/* Card 2: Regional Uttar Pradesh Footprint */}
          <div className="rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/90 p-6 sm:p-7 shadow-lg flex flex-col justify-between space-y-4 hover:shadow-xl transition-shadow">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#102D65] to-[#F07813] text-white flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-heading font-extrabold text-[#102D65]">
                Pan-UP Regional Scale
              </h3>
              <p className="text-xs text-slate-500">
                Engineering digital dominance for businesses across Uttar Pradesh:
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {regionalDistricts.map((district, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-orange-50 text-[var(--brand-orange)] border border-orange-200/60"
                  >
                    ⚡ {district}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-bold text-[#102D65]">150+ UP Projects Delivered</span>
              <span className="flex items-center text-[#E9A52E] font-bold">
                <Star className="w-3.5 h-3.5 fill-[#E9A52E]" /> 4.9/5 Rating
              </span>
            </div>
          </div>

        </div>

        {/* ===================================================================== */}
        {/* 3. INTERACTIVE LOCAL SEO FAQS ACCORDION (Rich Google Snippet Boost)   */}
        {/* ===================================================================== */}
        <div className="rounded-3xl sm:rounded-[36px] bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-xl p-6 sm:p-10">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/90 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#102D65] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#F07813]" />
                <span>Frequently Asked Questions</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-[#102D65]">
                Questions About Digital Growth in Gorakhpur
              </h3>
            </div>

            <button
              onClick={() => onOpenQuote && onOpenQuote('Local SEO Strategy')}
              className="btn-secondary !py-2.5 !px-5 text-xs font-bold font-heading self-start md:self-auto"
            >
              Ask Our Experts
            </button>
          </div>

          <div className="space-y-3">
            {localFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen 
                      ? 'bg-slate-50/90 border-[var(--primary-blue)]/40 shadow-xs' 
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-heading font-bold text-[#102D65] leading-snug">
                      {faq.q}
                    </span>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform ${
                      isOpen ? 'bg-[var(--brand-orange)] text-white rotate-180' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/50 pt-3 animate-in fade-in-50 duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Support Callout on Bottom */}
          <div className="mt-8 pt-6 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>Looking for urgent assistance? Speak directly with our founders today.</span>
            </div>
            <div className="flex items-center gap-3">
              <a 
                href="tel:+918303534063"
                className="flex items-center gap-1.5 font-mono font-bold text-[#102D65] hover:text-[#F07813] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F07813]" />
                <span>+91 83035 34063</span>
              </a>
              <span className="text-slate-300">•</span>
              <a 
                href="https://wa.me/918303534063"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

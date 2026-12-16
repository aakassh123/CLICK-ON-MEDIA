import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Volume2, VolumeX, X, Play } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import OurWork from './components/OurWork';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

// Yes Madam Inspired High-Converting Sections
import TransparencyComparison from './components/TransparencyComparison';
import ClientVideoShowcase from './components/ClientVideoShowcase';
import Testimonials from './components/Testimonials';
import MobileQuickBar from './components/MobileQuickBar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import GlobalScrollVideo from './components/GlobalScrollVideo';
import LocalAuthoritySection from './components/LocalAuthoritySection';

// Lazy Loaded Secondary Full-Page Views (Code Split to Reduce Initial Bundle Size)
const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage'));
const ServiceTypeDetailPage = lazy(() => import('./components/ServiceTypeDetailPage'));
const ProjectDetailPage = lazy(() => import('./components/ProjectDetailPage'));
const QuotePage = lazy(() => import('./components/QuotePage'));
const PortfolioPage = lazy(() => import('./components/PortfolioPage'));
const PRManagementPage = lazy(() => import('./components/PRManagementPage'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

import { applyRouteSEO, SERVICE_CANONICAL_MAP } from './utils/seo';

// Lazy Loaded Interactive Overlays
const ConsultationModal = lazy(() => import('./components/ConsultationModal'));
const VideoModal = lazy(() => import('./components/VideoModal'));
import RobotCursor from './components/RobotCursor';
import Preloader from './components/Preloader';

export default function App() {
  const [isQuotePage, setIsQuotePage] = useState(false);
  const [isPortfolioPage, setIsPortfolioPage] = useState(false);
  const [isPRManagementPage, setIsPRManagementPage] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);
  const [portfolioCategoryFilter, setPortfolioCategoryFilter] = useState('all');
  const [portfolioReturnView, setPortfolioReturnView] = useState('home');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [initialTypeId, setInitialTypeId] = useState(null);
  const [selectedTypeRoute, setSelectedTypeRoute] = useState(null); // { serviceId, typeId }
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [preselectedQuoteService, setPreselectedQuoteService] = useState('');

  // Synchronize clean URL pathnames + hash anchors with dedicated pages, SEO metadata & browser back/forward history
  useEffect(() => {
    const handleRouteChange = () => {
      const pathname = window.location.pathname.replace(/\/$/, '') || '/';
      const hash = window.location.hash || '';
      const search = window.location.search || '';

      // 1. Quote Page
      if (pathname === '/quote' || hash === '#quote') {
        setIsQuotePage(true);
        setIsPortfolioPage(false);
        setIsPRManagementPage(false);
        setSelectedServiceId(null);
        setInitialTypeId(null);
        setSelectedTypeRoute(null);
        setSelectedProjectId(null);
        applyRouteSEO('quote');
        return;
      }

      // 1.5 Dedicated PR Management Page
      if (pathname === '/pr-management' || hash === '#pr-management') {
        setIsPRManagementPage(true);
        setIsQuotePage(false);
        setIsPortfolioPage(false);
        setSelectedServiceId(null);
        setInitialTypeId(null);
        setSelectedTypeRoute(null);
        setSelectedProjectId(null);
        applyRouteSEO('pr-management');
        return;
      }

      // 2. Portfolio Page (with optional ?cat= query or #portfolio?cat=)
      if (pathname === '/portfolio' || hash === '#portfolio' || hash.startsWith('#portfolio')) {
        setIsPortfolioPage(true);
        setIsQuotePage(false);
        setIsPRManagementPage(false);
        setSelectedServiceId(null);
        setInitialTypeId(null);
        setSelectedTypeRoute(null);
        setSelectedProjectId(null);

        const params = new URLSearchParams(search || hash.split('?')[1] || '');
        const cat = params.get('cat') || 'all';
        setPortfolioCategoryFilter(cat);
        applyRouteSEO('portfolio');
        return;
      }

      // 3. Service Type Sub-category Detail: /services/:serviceId/:typeId
      if (pathname.startsWith('/services/') || hash.startsWith('#service-type/') || hash.startsWith('#type/')) {
        let raw = '';
        if (pathname.startsWith('/services/')) {
          raw = pathname.replace('/services/', '');
        } else if (hash.startsWith('#service-type/')) {
          raw = hash.replace('#service-type/', '');
        } else {
          raw = hash.replace('#type/', '');
        }

        const parts = raw.split('/');
        if (parts.length >= 2 && parts[1]) {
          const [sId, tId] = parts;
          setSelectedServiceId(sId);
          setInitialTypeId(tId);
          setSelectedTypeRoute(null);
          setSelectedProjectId(null);
          setIsQuotePage(false);
          setIsPortfolioPage(false);
          setIsPRManagementPage(false);
          applyRouteSEO(`type/${sId}/${tId}`);
          return;
        } else if (parts.length === 1 && parts[0]) {
          const sId = parts[0];
          setSelectedServiceId(sId);
          setInitialTypeId(null);
          setSelectedTypeRoute(null);
          setSelectedProjectId(null);
          setIsQuotePage(false);
          setIsPortfolioPage(false);
          setIsPRManagementPage(false);
          applyRouteSEO(`service/${sId}`);
          return;
        }
      }

      // 4. Legacy Hash Service: #service/:id
      if (hash.startsWith('#service/')) {
        const sId = hash.replace('#service/', '');
        setSelectedServiceId(sId);
        setInitialTypeId(null);
        setSelectedTypeRoute(null);
        setSelectedProjectId(null);
        setIsQuotePage(false);
        setIsPortfolioPage(false);
        setIsPRManagementPage(false);
        applyRouteSEO(`service/${sId}`);
        return;
      }

      // 5. Case Study / Project Detail: /projects/:id or #project/:id
      if (pathname.startsWith('/projects/') || hash.startsWith('#project/')) {
        const pId = pathname.startsWith('/projects/') ? pathname.replace('/projects/', '') : hash.replace('#project/', '');
        setSelectedProjectId(pId);
        setSelectedServiceId(null);
        setInitialTypeId(null);
        setSelectedTypeRoute(null);
        setIsQuotePage(false);
        setIsPortfolioPage(false);
        setIsPRManagementPage(false);
        applyRouteSEO(`project/${pId}`);
        return;
      }

      // 6. Homepage & Section Anchors vs 404
      setIsQuotePage(false);
      setIsPortfolioPage(false);
      setIsPRManagementPage(false);
      setSelectedServiceId(null);
      setInitialTypeId(null);
      setSelectedTypeRoute(null);
      setSelectedProjectId(null);

      if (pathname !== '/' && pathname !== '/index.html') {
        setIsNotFound(true);
        document.title = 'Page Not Found | Medion Digital Media';
        return;
      }

      setIsNotFound(false);
      applyRouteSEO(hash || 'default');

      // If an anchor was targeted on home, scroll to it smoothly
      if (hash && hash !== '#home') {
        const targetEl = document.querySelector(hash);
        if (targetEl) {
          setTimeout(() => {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        }
      }
    };

    handleRouteChange();
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  const handleOpenPortfolio = (category = 'all') => {
    setIsQuotePage(false);
    setIsPRManagementPage(false);
    setSelectedServiceId(null);
    setInitialTypeId(null);
    setSelectedTypeRoute(null);
    setSelectedProjectId(null);
    setPortfolioCategoryFilter(category || 'all');
    setIsPortfolioPage(true);
    const targetUrl = category && category !== 'all' ? `/portfolio?cat=${encodeURIComponent(category)}` : '/portfolio';
    window.history.pushState(null, '', targetUrl);
    window.scrollTo({ top: 0, behavior: 'instant' });
    applyRouteSEO('portfolio');
  };

  const handleOpenPRManagement = () => {
    setIsQuotePage(false);
    setIsPortfolioPage(false);
    setSelectedServiceId(null);
    setInitialTypeId(null);
    setSelectedTypeRoute(null);
    setSelectedProjectId(null);
    setIsPRManagementPage(true);
    window.history.pushState(null, '', '/pr-management');
    window.scrollTo({ top: 0, behavior: 'instant' });
    applyRouteSEO('pr-management');
  };

  const handleOpenQuote = (serviceName = '') => {
    setPreselectedQuoteService(serviceName);
    setSelectedServiceId(null);
    setInitialTypeId(null);
    setSelectedTypeRoute(null);
    setSelectedProjectId(null);
    setIsPortfolioPage(false);
    setIsPRManagementPage(false);
    setIsQuotePage(true);
    window.history.pushState(null, '', '/quote');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    applyRouteSEO('quote');
  };

  const handleSelectService = (id) => {
    const canonicalId = SERVICE_CANONICAL_MAP[id] || id;
    setIsQuotePage(false);
    setIsPortfolioPage(false);
    setIsPRManagementPage(false);
    setSelectedProjectId(null);
    setSelectedTypeRoute(null);
    setInitialTypeId(null);
    setSelectedServiceId(canonicalId);
    window.history.pushState(null, '', `/services/${canonicalId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    applyRouteSEO(`service/${canonicalId}`);
  };

  const handleSelectType = (serviceId, typeId) => {
    const canonicalSId = SERVICE_CANONICAL_MAP[serviceId] || serviceId;
    setIsQuotePage(false);
    setIsPortfolioPage(false);
    setIsPRManagementPage(false);
    setSelectedProjectId(null);
    setSelectedTypeRoute(null);
    setSelectedServiceId(canonicalSId);
    setInitialTypeId(typeId);
    window.history.pushState(null, '', `/services/${canonicalSId}/${typeId}`);
    applyRouteSEO(`type/${canonicalSId}/${typeId}`);
  };

  const handleBackToService = (serviceId) => {
    setSelectedTypeRoute(null);
    handleSelectService(serviceId);
  };

  const handleSelectProject = (project) => {
    const id = typeof project === 'string' ? project : project?.id;
    if (!id) return;
    setIsQuotePage(false);
    setIsPortfolioPage(false);
    setIsPRManagementPage(false);
    setSelectedServiceId(null);
    setInitialTypeId(null);
    setSelectedTypeRoute(null);
    setSelectedProjectId(id);
    window.history.pushState(null, '', `/projects/${id}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
    applyRouteSEO(`project/${id}`);
  };

  const handleBackToHome = (targetHash = '') => {
    setIsQuotePage(false);
    setIsPortfolioPage(false);
    setIsPRManagementPage(false);
    setSelectedServiceId(null);
    setInitialTypeId(null);
    setSelectedTypeRoute(null);
    setSelectedProjectId(null);
    setPortfolioReturnView('home');
    const cleanHash = typeof targetHash === 'string' && targetHash.startsWith('#') ? targetHash : '';
    window.history.pushState(null, '', cleanHash ? `/${cleanHash}` : '/');
    applyRouteSEO('default');
    if (cleanHash && cleanHash !== '#home') {
      setTimeout(() => {
        const el = document.querySelector(cleanHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToWork = () => {
    setIsQuotePage(false);
    setIsPortfolioPage(false);
    setSelectedProjectId(null);
    setSelectedServiceId(null);
    setInitialTypeId(null);
    setSelectedTypeRoute(null);
    setPortfolioReturnView('home');
    window.history.pushState(null, '', '/');
    applyRouteSEO('default');
    setTimeout(() => {
      const el = document.getElementById('work');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const handleBackFromProject = () => {
    if (portfolioReturnView === 'portfolio') {
      handleOpenPortfolio(portfolioCategoryFilter || 'all');
    } else {
      handleBackToWork();
    }
  };

  return (
    <div className="w-full overflow-x-clip bg-white text-[var(--text-dark)] font-sans selection:bg-[var(--brand-orange)] selection:text-white relative m-0 p-0">



      {/* --------------------------------------------------------------------- */}
      {/* MASTER VIEW ROUTING: DEDICATED PAGES VS MAIN HOMEPAGE                 */}
      {/* --------------------------------------------------------------------- */}
      <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-[var(--primary-blue)] border-t-[var(--brand-orange)] animate-spin" /></div>}>
        {isQuotePage ? (
          /* Dedicated Full-Page "Start Your Project / Get a Quote" Experience */
          <QuotePage
            onBack={() => handleBackToHome('')}
            preselectedService={preselectedQuoteService}
          />
        ) : isPRManagementPage ? (
          /* Dedicated Full-Page Political PR & Media Management Hub */
          <PRManagementPage
            onBackToHome={handleBackToHome}
            onOpenQuote={handleOpenQuote}
            onSelectService={handleSelectService}
            onOpenPortfolio={handleOpenPortfolio}
            onOpenPRManagement={handleOpenPRManagement}
          />
        ) : selectedTypeRoute ? (
          /* Dedicated Full-Page Service Type Detail Page */
          <ServiceTypeDetailPage
            serviceId={selectedTypeRoute.serviceId}
            typeId={selectedTypeRoute.typeId}
            onBackToService={handleBackToService}
            onBackToAllServices={handleBackToHome}
            onSelectType={handleSelectType}
            onOpenQuote={(serviceTitle) => handleOpenQuote(serviceTitle)}
          />
        ) : selectedServiceId ? (
          /* Dedicated Full-Page Service Detail Hub */
          <ServiceDetailPage
            serviceId={selectedServiceId}
            initialTypeId={initialTypeId}
            onBack={handleBackToHome}
            onSelectService={handleSelectService}
            onSelectType={handleSelectType}
            onOpenQuoteWithService={(serviceTitle) => handleOpenQuote(serviceTitle)}
          />
        ) : isPortfolioPage ? (
          /* Dedicated Full-Page Portfolio & Verified Work Archive */
          <PortfolioPage
            initialCategory={portfolioCategoryFilter}
            onBack={handleBackToHome}
            onSelectProject={(project) => {
              setPortfolioReturnView('portfolio');
              handleSelectProject(project);
            }}
            onOpenQuote={(serviceTitle) => handleOpenQuote(serviceTitle)}
          />
        ) : selectedProjectId ? (
          /* Dedicated Full-Page Case Study Hub (No Modals) */
          <ProjectDetailPage
            projectId={selectedProjectId}
            onBack={handleBackFromProject}
            onOpenQuote={(serviceTitle) => handleOpenQuote(serviceTitle)}
            onSelectProject={handleSelectProject}
          />
        ) : isNotFound ? (
          <NotFoundPage onBackToHome={() => { setIsNotFound(false); handleBackToHome(''); }} />
        ) : (
          /* Complete Main Website */
          <>
            {/* Top Sticky Navigation */}
            <Navbar
              onOpenQuote={() => handleOpenQuote('')}
              onSelectService={handleSelectService}
              onOpenPortfolio={handleOpenPortfolio}
              onOpenPRManagement={handleOpenPRManagement}
              onNavigateHome={handleBackToHome}
              isPRManagementActive={false}
            />

            <main className="flex-grow m-0 p-0 relative">
              {/* Cinematic Scroll-Driven Office Collaboration Video Canvas */}
              <GlobalScrollVideo isVideoModalOpen={isVideoOpen} />

              {/* 1. Hero Section with 3D Showcase & Category Access Hub */}
              <Hero
                onOpenQuote={() => handleOpenQuote('')}
                onOpenVideo={() => setIsVideoOpen(true)}
                onSelectService={handleSelectService}
              />

              {/* 2. Client Logos / "Trusted by growing brands" Section */}
              <ClientLogos />

              {/* 3. "Our Services" Grid with Smart Glass Cards & Bundled Growth Combos */}
              <Services
                onSelectService={handleSelectService}
                onOpenQuote={handleOpenQuote}
              />

              {/* 3.5 Client Video Showcase: Real Stories & Video Proof */}
              <ClientVideoShowcase
                onOpenQuote={handleOpenQuote}
              />

              {/* 4. Yes Madam Inspired: Total Transparency vs Agency Bloat Comparison */}
              <TransparencyComparison
                onOpenQuote={handleOpenQuote}
              />

              {/* 5. "Our Work" Filterable Break & Reveal Showcase */}
              <OurWork
                onSelectProject={handleSelectProject}
                onOpenPortfolio={handleOpenPortfolio}
              />

              {/* 7. Yes Madam Inspired: Verified Client Testimonials & Social Proof */}
              <Testimonials
                onOpenQuote={handleOpenQuote}
              />

              {/* 8. "About Medion Digital Media" Story & Leadership Section */}
              <AboutUs
                onOpenConsultation={() => setIsConsultationOpen(true)}
              />

              {/* 9. Gorakhpur & UP Local SEO Authority & FAQ Hub */}
              <LocalAuthoritySection
                onOpenQuote={handleOpenQuote}
              />

              {/* 10. Bottom High-Conversion CTA Banner */}
              <CtaBanner
                onOpenConsultation={() => setIsConsultationOpen(true)}
              />
            </main>

            {/* 10. Comprehensive Authoritative Footer */}
            <Footer
              onOpenQuote={() => handleOpenQuote('')}
              onSelectService={handleSelectService}
              onOpenPortfolio={handleOpenPortfolio}
            />

            {/* 11. Mobile Sticky Action Bar (Yes Madam Mobile Web Standard) */}
            <MobileQuickBar
              onOpenQuote={handleOpenQuote}
            />
          </>
        )}
      </Suspense>

      {/* Interactive Global Overlays (Loaded on Demand) */}
      <Suspense fallback={null}>
        {isConsultationOpen && (
          <ConsultationModal
            isOpen={isConsultationOpen}
            onClose={() => setIsConsultationOpen(false)}
          />
        )}

        {isVideoOpen && (
          <VideoModal
            isOpen={isVideoOpen}
            onClose={() => setIsVideoOpen(false)}
            onOpenQuote={() => handleOpenQuote('')}
          />
        )}
      </Suspense>

      {/* Interactive Desktop/Tablet Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Interactive Cursor Robot Companion */}
      <RobotCursor />

      {/* Lightweight Brand Logo Preloader (Auto-clears within <= 2s) */}
      <Preloader />

    </div>
  );
}

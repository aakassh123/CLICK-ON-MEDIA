// ============================================================================
// MEDION DIGITAL MEDIA PVT. LTD. — COMPREHENSIVE PORTFOLIO & CASE STUDIES DATA
// Across 5 Flagship Agency Verticals:
// 1. Website Development
// 2. Video Editing & Reels
// 3. Software Development
// 4. Graphic Design
// 5. Social Media Marketing
// ============================================================================

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'All Projects', shortLabel: 'All' },
  { id: 'websites', label: 'Websites', shortLabel: 'Websites' },
  { id: 'video-editing', label: 'Video Editing', shortLabel: 'Video' },
  { id: 'software', label: 'Software', shortLabel: 'Software' },
  { id: 'graphic-design', label: 'Graphic Design', shortLabel: 'Design' },
  { id: 'social-media', label: 'Social Media Marketing', shortLabel: 'Social Media' }
];

export const PROJECTS_DATA = {
  // --------------------------------------------------------------------------
  // 1. WEBSITE DEVELOPMENT (Business, Hotel, Restaurant, Corporate)
  // --------------------------------------------------------------------------
  'hotel-adalat': {
    id: 'hotel-adalat',
    number: '02',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Heritage Dining & Handi Specialist',
    title: 'Hotel Adalat & Restaurant',
    client: 'Adalat Restaurant & Hospitality',
    year: '2024',
    duration: '3 Weeks Sprint',
    liveUrl: 'https://adalatrestaurant.com',
    videoUrl: '/projects/hotel-adalat-video.mp4',
    image: '/projects/hotel-adalat.jpg',
    summary: 'Iconic heritage culinary platform with interactive visual menu, table reservation engine, and instant WhatsApp ordering for Gorakhpur’s legendary Handi Meat.',
    description: 'Designed and engineered a high-converting digital culinary flagship for Gorakhpur’s iconic Adalat Hotel & Restaurant. Celebrated across Eastern UP for 20+ years for their authentic wood-fire Handi Meat, the new platform features a mobile-first digital menu, direct table booking, instant WhatsApp takeaway funnels, and top Google Map Pack local search ranking.',
    tags: ['Handi Meat Specialist', 'Digital Menu', 'Table Booking', 'Kunraghat Gorakhpur'],
    metrics: '3.1x Online Inquiries',
    results: '+310% Weekend Reservations, #1 Handi Mutton on Google',
    accentColor: 'from-amber-600 via-orange-600 to-red-600',
    stats: [
      { label: 'Online Inquiries', value: '3.1x Growth', desc: 'Direct web & WhatsApp orders' },
      { label: 'Monthly Menu Views', value: '34,000+', desc: 'Interactive digital QR & web views' },
      { label: 'Weekend Footfall', value: '+55%', desc: 'Sustained full-house dining' },
      { label: 'Google Rating', value: '4.8 ★', desc: 'Over 1,200+ verified customer reviews' }
    ],
    challenge: 'Despite being Gorakhpur’s most renowned 20-year culinary destination for authentic clay-pot Handi Meat, Adalat Restaurant faced severe phone call bottlenecks during peak dinner rushes, unorganized table queues on weekends, and high commission costs on third-party food delivery aggregators.',
    strategy: 'Medion Digital Media architected a high-speed, mobile-optimized digital presence showcasing Adalat’s wood-fire Handi heritage with professional culinary photography. We integrated a frictionless 1-tap WhatsApp ordering channel, dynamic digital food menu with pricing, and local SEO domination for non-veg dining queries across Gorakhpur and NH-28.',
    deliverables: [
      'Interactive visual menu highlighting Gorakhpur Special Handi Meat & Biryani with live pricing',
      'Zero-friction table reservation system with automated WhatsApp booking alerts',
      'Google My Business Local Map Pack optimization (#1 for Handi Meat in Kunraghat & Gorakhpur)',
      'Direct-to-kitchen WhatsApp takeaway ordering eliminating 20%+ aggregator commissions',
      'News18 media feature integration & verified customer review highlights'
    ],
    technologies: ['React', 'Tailwind CSS', 'Vite', 'WhatsApp Business API', 'Google Search Console']
  },

  'apex-legal': {
    id: 'apex-legal',
    number: '03',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Corporate Law Firm Flagship',
    title: 'Apex Legal & Corporate Advisory',
    client: 'Apex Legal Partners LLP',
    year: '2024',
    duration: '5 Weeks Sprint',
    liveUrl: 'https://apexlegalpartners.in',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    summary: 'Authoritative corporate legal platform with practice area hubs and confidential consultation booking.',
    description: 'Designed an authoritative, corporate law firm platform highlighting partner credentials, corporate litigation track records, and a confidential legal consultation intake workflow.',
    tags: ['Corporate UX', 'Lead Intake', 'High Security', 'B2B Authority'],
    metrics: '+180% Inbound Calls',
    results: '+180% Qualified Corporate Inquiries, #1 Regional Legal Rank',
    accentColor: 'from-blue-700 to-indigo-800',
    stats: [
      { label: 'Inbound Calls', value: '+180%', desc: 'High-ticket corporate retainers' },
      { label: 'Consultations', value: '65+/mo', desc: 'Pre-qualified legal inquiries' },
      { label: 'Average Retainer', value: '₹2.5L+', desc: 'High commercial case value' },
      { label: 'Speed Score', value: '100/100', desc: 'Google PageSpeed Insights' }
    ],
    challenge: 'Apex Legal had an outdated HTML website from 2017 that failed to reflect their premium legal capabilities. Corporate clients perceived the firm as traditional rather than modern tech-enabled counsel.',
    strategy: 'Crafted a sleek, navy-and-gold corporate legal flagship with dedicated practice area hubs, attorney credential dossiers, and an encrypted client consultation intake form.',
    deliverables: [
      'Bespoke corporate UI/UX establishing instant institutional authority',
      'Confidential legal intake questionnaire with automated calendaring',
      'Search engine optimization for commercial & intellectual property law',
      'Client testimonial dossiers and precedent case summaries'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Calendly API', 'Cloudflare SSL']
  },

  'agastya-yoga': {
    id: 'agastya-yoga',
    number: '04',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Yoga Teacher Training & Retreat Booking',
    title: 'Agastya Yoga Goa — Best TTC School In Goa',
    client: 'Agastya Yoga Village',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.agastyayogagoa.com/',
    videoUrl: '/projects/agastya-yoga-video.mp4',
    image: '/projects/thumb-agastya-yoga.jpg',
    summary: 'Direct booking engine and international student enrollment portal for Goa’s premier Yoga Alliance certified teacher training school and beachside retreat in Querim.',
    description: 'Designed and engineered an international digital flagship for Agastya Yoga Goa — recognized as the best Yoga Teacher Training (TTC) school in North Goa (Querim / Pernem). The platform features comprehensive course curriculums for 50-Hour, 100-Hour, 200-Hour Multi-Style (Hatha, Ashtanga, Vinyasa, Yin & Meditation) and 300-Hour Advanced Yoga Teacher Training programs, international student registration with multi-currency checkout, and top-tier global SEO for wellness retreats.',
    tags: ['Yoga Teacher Training', 'Yoga Alliance Certified', 'Querim Goa', 'Direct Booking Engine', 'Global SEO'],
    metrics: '+380% Global Inquiries',
    results: '+380% International Enrollments, #1 Yoga TTC in North Goa',
    accentColor: 'from-emerald-600 via-teal-600 to-amber-500',
    stats: [
      { label: 'Global Enrollments', value: '+380%', desc: 'Students from Europe, Americas & Asia' },
      { label: 'Direct Course Bookings', value: '4.2x', desc: 'Bypassing 3rd party retreat portals' },
      { label: 'Mobile Page Speed', value: '0.5s', desc: 'Lighthouse 99/100 performance score' },
      { label: 'Organic Search Rank', value: 'Top 3', desc: 'Ranked for Best Yoga TTC in Goa' }
    ],
    challenge: 'Agastya Yoga Village attracted students worldwide through word-of-mouth and third-party wellness directories, but lost 18-25% in high portal listing fees. Their digital presence needed an international-grade booking engine, transparent syllabus explorer, and seamless mobile experience to convert global yoga practitioners into enrolled students.',
    strategy: 'Medion Digital Media engineered a high-converting, serene visual portal capturing the natural beachside ashram ambiance of Querim, Goa. We built detailed daily schedules, Yoga Alliance certification breakdowns, multi-currency payment options (Stripe/Razorpay/UPI), automated WhatsApp student consultation, and an international SEO strategy targeting European and American yoga aspirants.',
    deliverables: [
      'Comprehensive 200-Hour & 300-Hour TTC syllabus explorer with daily retreat schedules',
      'International direct student registration engine with secure payment gateways',
      'High-speed mobile UX optimized for global travelers and low-bandwidth connections',
      'Yoga Alliance USA & UK credential showcase and verified student video testimonials',
      'Direct WhatsApp admissions hotline with automated timezone-aware responses',
      'Global and national SEO campaign for "Best Yoga Teacher Training School in Goa"'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Stripe', 'Razorpay', 'WhatsApp Business API', 'Global SEO']
  },

  'new-spaces-interior': {
    id: 'new-spaces-interior',
    number: '05',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Luxury Residential & Office Interiors',
    title: 'New Spaces Interior — Best Interior Designer In Nagpur',
    client: 'New Spaces Interior & Architecture',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.newspacesinterior.com/',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    summary: 'Interactive 3D project gallery, modular kitchen cost estimator, and local SEO domination for Nagpur’s leading turnkey interior design studio.',
    description: 'Designed and engineered a high-converting digital showroom for New Spaces Interior — recognized as Nagpur’s top interior design and turnkey execution firm led by Surbhi Babhulkar. Featuring ultra-fast 3D project galleries, modular kitchen and corporate office workspace design catalogues, instant WhatsApp design consultation booking, and top Google Map Pack local search rankings.',
    tags: ['Interior Designer Nagpur', 'Home & Office Interiors', 'Modular Kitchens', 'Turnkey Execution', '3D Walkthroughs'],
    metrics: '+340% Design Leads',
    results: '+340% High-Ticket Inquiries, #1 Interior Designer in Nagpur',
    accentColor: 'from-amber-700 via-orange-600 to-stone-700',
    stats: [
      { label: 'Design Inquiries', value: '+340%', desc: 'Pre-qualified residential & office projects' },
      { label: 'Monthly Visitors', value: '28,000+', desc: 'High-intent Nagpur & Vidarbha traffic' },
      { label: 'Google Search Rank', value: '#1 Rank', desc: 'Ranked for Best Interior Designer in Nagpur' },
      { label: 'Consultation Bookings', value: '80+/mo', desc: 'Direct WhatsApp and web intake' }
    ],
    challenge: 'New Spaces Interior had executed dozens of prestigious home and corporate interior projects across Nagpur, but their previous web presence lacked modern visual elegance and was buried on page 3 of Google search, allowing generic contractors to capture local leads.',
    strategy: 'Medion Digital Media engineered an ultra-fast, visually stunning portfolio showcasing high-resolution project transformations, categorizing residential, commercial, modular kitchen, and custom furniture works. We integrated a frictionless 1-tap WhatsApp consultation funnel and executed an aggressive local SEO campaign for interior design keywords in Nagpur.',
    deliverables: [
      'Interactive visual portfolio showcase for luxury living rooms, bedrooms, and modular kitchens',
      'Turnkey commercial office space design catalogue with client testimonials',
      'Local SEO sprint securing #1 Google search ranking across Nagpur and Vidarbha',
      'Direct WhatsApp inquiry funnel with automated design consultation scheduling',
      'Lighthouse 98+ mobile page performance score for instantaneous image loading'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'WhatsApp Business API', 'Local SEO', 'Google Search Console']
  },

  'new-decor-window-film': {
    id: 'new-decor-window-film',
    number: '06',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Sun Control & Architectural Glass Films',
    title: 'New Decor Window Sun Control Film — Pimpri-Chinchwad',
    client: 'New Decor Glass & Window Solutions',
    year: '2024',
    duration: '3 Weeks Sprint',
    liveUrl: 'https://newdecorwindowsuncontrolfilm.com/',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85',
    summary: 'Direct lead-generation web platform, instant measurement booking funnel, and local SEO domination for Pimpri-Chinchwad & Pune’s premier window film specialist.',
    description: 'Engineered a high-converting digital storefront and local lead generation engine for New Decor Window Sun Control Film. Serving corporate offices, tech parks, and residential societies across Pimpri-Chinchwad, Hinjewadi, and Pune, the platform features interactive film comparison guides (Sun Control, Frosted, Blackout, UV Safety), 1-click free measurement & quote booking via WhatsApp, and top Google Map Pack local search rankings.',
    tags: ['Sun Control Film', 'Pimpri-Chinchwad', 'Pune Window Film', 'Heat Reduction 99% UV', 'Local SEO #1'],
    metrics: '+290% Local Calls',
    results: '+290% On-Site Measurement Requests, #1 Window Film in PCMC',
    accentColor: 'from-blue-600 via-cyan-600 to-sky-500',
    stats: [
      { label: 'Measurement Bookings', value: '+290%', desc: 'Residential societies & commercial IT parks' },
      { label: 'Monthly Search Traffic', value: '18,500+', desc: 'Targeted PCMC, Hinjewadi & Pune queries' },
      { label: 'Google Map Pack Rank', value: '#1 Rank', desc: 'Ranked for Window Film in Pimpri-Chinchwad' },
      { label: 'Inquiry Response Time', value: '< 60 Sec', desc: 'Automated WhatsApp lead routing' }
    ],
    challenge: 'New Decor had exceptional hands-on expertise in installing premium sun control, frosted, and UV protection films across Pune and PCMC, but relied heavily on word-of-mouth. Corporate clients and high-rise apartment owners in Hinjewadi and Pimpri were searching on Google and choosing competitors with modern web presences.',
    strategy: 'Medion Digital Media engineered an ultra-fast, mobile-first lead capture platform highlighting heat rejection specs, 99% UV blocking metrics, and frosted glass privacy solutions. We integrated a frictionless 1-tap "Book Free Site Measurement" WhatsApp funnel and launched an aggressive local SEO campaign targeting Pimpri-Chinchwad and West Pune.',
    deliverables: [
      'Interactive window film catalog (Sun Control, Frosted Privacy, Blackout, Safety & Decorative Films)',
      'Free site visit & measurement request funnel with instant WhatsApp dispatch',
      'Local Map Pack SEO domination securing top ranking for window film searches in PCMC',
      'Corporate office partition gallery with real installation before/after showcases',
      'High-speed mobile performance optimized for local homeowners and facility managers'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'WhatsApp Business API', 'Local SEO', 'Google Search Console']
  },

  'maulana-suhail-academy': {
    id: 'maulana-suhail-academy',
    number: '23',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'EdTech & Global Academy',
    title: 'Maulana Suhail Ahmad Online Quran Academy — Global EdTech Platform',
    client: 'Maulana Suhail Ahmad Online Quran Academy',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.suhailahmedonlinequranacademy.com/',
    image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1200&q=85',
    summary: 'Global online Islamic education academy delivering 1-on-1 private lessons in Noorani Qaida, Nazra, Hifz-e-Quran, and Aalim courses with multilingual support.',
    description: 'Global online Islamic education academy delivering 1-on-1 private lessons in Noorani Qaida, Nazra, Hifz-e-Quran, and Aalim courses. Built with multilingual accessibility, structured course tracks, free trial registration funnels, and direct WhatsApp inquiry integration.',
    tags: ['EdTech', 'Online Academy', 'Global Education', 'Quran Classes', 'Free Trial Funnel', 'Multilingual'],
    metrics: 'Live Production',
    results: 'Live Global EdTech Platform with 1-on-1 Trial Booking & Multilingual UX',
    accentColor: 'from-emerald-700 to-teal-900',
    stats: [
      { label: 'Course Tracks', value: '4 Core', desc: 'Noorani Qaida, Nazra, Hifz & Aalim' },
      { label: 'Learning Format', value: '1-on-1', desc: 'Private live online classes worldwide' },
      { label: 'Onboarding', value: 'Free Trial', desc: 'Direct admission & WhatsApp desk' },
      { label: 'Platform Status', value: 'Live', desc: 'Responsive global web portal' }
    ],
    challenge: 'International students needed an organized, trustworthy portal to explore structured Quran learning tracks and book trial classes seamlessly across time zones.',
    strategy: 'Engineered a serene, multilingual web platform with clear course overviews, instant free trial registration, and direct WhatsApp admission support.',
    deliverables: [
      'Global EdTech website showcasing Noorani Qaida, Nazra, Hifz-e-Quran & Aalim programs',
      '1-click Free Trial Class & Admission inquiry workflow via WhatsApp',
      'Multilingual, mobile-responsive interface for worldwide families'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'WhatsApp Integration']
  },

  'the-inner-compass-23': {
    id: 'the-inner-compass-23',
    number: '24',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Mental Wellness & Peer Support',
    title: 'The Inner Compass 23 — Human Emotional Support & Peer Listening Platform',
    client: 'The Inner Compass 23',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.theinnercompass23.com/',
    image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=85',
    summary: 'Global confidential human emotional support and compassionate peer listening platform featuring empathetic listener matching and 24/7 WhatsApp care.',
    description: 'Global confidential human emotional support and compassionate peer listening platform designed to offer non-judgmental listening, supportive topics, empathetic listener matching, and 24/7 WhatsApp integration.',
    tags: ['Mental Wellness', 'Peer Listening', 'Emotional Support', 'Anonymous Care', 'WhatsApp Integration', 'Global Support'],
    metrics: 'Live Production',
    results: 'Confidential Global Wellness & Peer Listening Platform with 24/7 WhatsApp Routing',
    accentColor: 'from-stone-600 to-emerald-700',
    stats: [
      { label: 'Care Model', value: 'Peer Support', desc: 'Empathetic human listening' },
      { label: 'Privacy', value: 'Confidential', desc: 'Anonymous & non-judgmental' },
      { label: 'Availability', value: '24/7 Care', desc: 'WhatsApp direct connection' },
      { label: 'Scope', value: 'Global', desc: 'Accessible across countries' }
    ],
    challenge: 'Visitors seeking emotional support require a calm, approachable, and confidential digital space with frictionless access to active listeners.',
    strategy: 'Designed a minimal, calming editorial interface highlighting core support topics, listener categories, and direct 1-tap WhatsApp conversation routing.',
    deliverables: [
      'Compassionate wellness portal with support topics and listener matching',
      '24/7 confidential WhatsApp & direct contact integration',
      'Calm typography and responsive cross-device layout'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'WhatsApp Integration']
  },

  'dhan-kamao': {
    id: 'dhan-kamao',
    number: '25',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Fintech & Web Apps',
    title: 'Dhan Kamao — Real-Time Bitcoin & Crypto Tracker',
    client: 'Dhan Kamao',
    year: '2024',
    duration: '4 Weeks Sprint',
    image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1200&q=85',
    summary: 'High-frequency cryptocurrency market portal and portfolio tracker for Indian investors featuring live INR Bitcoin pricing and interactive charts.',
    description: 'High-frequency cryptocurrency market portal and portfolio tracker tailored for Indian investors. Features live INR Bitcoin pricing, interactive market charts, portfolio valuation views, and authenticated user login.',
    tags: ['Fintech', 'Crypto Tracker', 'Live INR Pricing', 'Web App'],
    metrics: 'Live Production',
    results: 'Real-Time INR Crypto Market Portal with Interactive Portfolio Valuation',
    accentColor: 'from-amber-500 to-slate-900',
    stats: [
      { label: 'Pricing Feed', value: 'Live INR', desc: 'Real-time Bitcoin & crypto rates' },
      { label: 'Interface', value: 'Dark UI', desc: 'High-contrast market terminal look' },
      { label: 'Analytics', value: 'Interactive', desc: 'Portfolio valuation & price charts' },
      { label: 'Auth', value: 'Secure Login', desc: 'User account & Google sign-in' }
    ],
    challenge: 'Indian crypto investors needed a fast, clutter-free INR market tracker and portfolio valuation interface accessible across mobile and desktop.',
    strategy: 'Engineered a dark-mode fintech web application with live INR price tracking, interactive chart modules, and streamlined sign-in flows.',
    deliverables: [
      'Real-time Bitcoin & crypto market tracker web application',
      'Live INR valuation widgets and interactive chart views',
      'Responsive authentication & dashboard UI'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Crypto Market APIs']
  },

  'vinay-ji-advisory': {
    id: 'vinay-ji-advisory',
    number: '26',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Fintech & Advisory',
    title: 'Vinay Ji — Financial Guide & LIC Development Officer',
    client: 'Vinay Ji Financial Advisory',
    year: '2024',
    duration: '3 Weeks Sprint',
    liveUrl: 'https://www.vinayji.com/',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=85',
    summary: 'Personal brand and financial planning portal for senior LIC Development Officer featuring retirement planning modules and life insurance policy guides.',
    description: 'Authoritative personal brand and financial advisory portal built for a senior LIC Development Officer. Includes structured retirement planning modules, life insurance policy breakdowns, and direct consultation scheduling.',
    tags: ['Fintech Advisory', 'LIC Officer', 'Personal Brand', 'Retirement Planning'],
    metrics: 'Live Production',
    results: 'Personal Financial Advisory Portal with Policy Modules & Direct Consultation',
    accentColor: 'from-blue-900 to-amber-500',
    stats: [
      { label: 'Focus Area', value: 'LIC & Wealth', desc: 'Life insurance & retirement plans' },
      { label: 'Brand Type', value: 'Executive', desc: 'Senior Development Officer profile' },
      { label: 'Lead Capture', value: 'Direct Form', desc: 'Call & consultation booking' },
      { label: 'Status', value: 'Live', desc: 'Mobile-friendly advisory site' }
    ],
    challenge: 'Families and prospective LIC agents needed a clear, trustworthy personal advisory platform explaining insurance and retirement options without confusion.',
    strategy: 'Created a dignified navy-and-gold personal brand flagship highlighting credentials, policy planning modules, and instant advisor contact.',
    deliverables: [
      'Executive personal brand portal for senior LIC Development Officer',
      'Retirement planning & life insurance policy information sections',
      'Direct phone & inquiry lead routing'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Responsive UI']
  },

  'rts-travel-hub': {
    id: 'rts-travel-hub',
    number: '27',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Transportation & Fleet',
    title: 'RTS Travel Hub — Corporate Cab & Luxury Fleet',
    client: 'RTS Travel Hub',
    year: '2024',
    duration: '3 Weeks Sprint',
    liveUrl: 'https://gulshan8285.github.io/rts-travel-hub/',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85',
    summary: 'Govt-registered MSME corporate transportation portal operating in Gurugram & Delhi NCR since 2002 for employee transport and luxury fleet bookings.',
    description: 'Corporate transportation and fleet booking portal for RTS Travel Hub, a govt-registered MSME operating in Gurugram & Delhi NCR since 2002. Built for corporate cab schedules, outstation trips, and employee transport fleet inquiries.',
    tags: ['Corporate Fleet', 'Delhi NCR', 'MSME Registered', 'Booking UI'],
    metrics: 'Since 2002 • NCR',
    results: 'Corporate Cab & Luxury Fleet Booking Portal Serving Gurugram & Delhi NCR',
    accentColor: 'from-sky-600 to-blue-800',
    stats: [
      { label: 'Track Record', value: 'Since 2002', desc: 'Govt-registered MSME fleet operator' },
      { label: 'Coverage', value: 'Delhi NCR', desc: 'Gurugram & corporate corridors' },
      { label: 'Booking UI', value: 'Multi-Trip', desc: 'Outstation, full-day & airport cabs' },
      { label: 'Clients', value: 'Corporate', desc: 'Employee transport & luxury fleet' }
    ],
    challenge: 'Corporate travel managers needed a structured portal to book outstation, airport, and employee shuttle fleets quickly without back-and-forth calls.',
    strategy: 'Designed a crisp trip-finder booking interface highlighting outstation, full-day, and airport transfer options alongside MSME trust credentials.',
    deliverables: [
      'Corporate mobility portal with interactive cab booking bar',
      'Dedicated sections for employee transport & luxury fleet options',
      'Mobile-responsive inquiry & instant booking flow'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Fleet UI']
  },

  'clean-canvash': {
    id: 'clean-canvash',
    number: '28',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'On-Demand & E-Commerce',
    title: 'Clean Canvash — Premium Online Laundry & Dry Cleaning',
    client: 'Clean Canvash',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://cleancanvash.com/',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1200&q=85',
    summary: 'Doorstep online laundry, dry cleaning, and steam ironing booking platform across Delhi NCR with service tier selectors and automated scheduling.',
    description: 'Doorstep online laundry, dry cleaning, and steam ironing booking platform serving Delhi NCR. Engineered with transparent service tier selectors, automated pickup scheduling, and clear pricing tables.',
    tags: ['On-Demand Service', 'Laundry & Dry Clean', 'Delhi NCR', 'Pickup Booking'],
    metrics: 'Live Production',
    results: 'On-Demand Doorstep Laundry & Dry Cleaning Portal Across Delhi NCR',
    accentColor: 'from-emerald-600 to-green-800',
    stats: [
      { label: 'Service Area', value: 'Delhi NCR', desc: 'Doorstep pickup & delivery' },
      { label: 'Services', value: 'Full Care', desc: 'Wash, dry clean & steam iron' },
      { label: 'Booking', value: 'Online UI', desc: 'Service tier & price list' },
      { label: 'Status', value: 'Live', desc: 'Production e-commerce workflow' }
    ],
    challenge: 'Busy urban households needed a transparent way to view garment care rates and book doorstep laundry pickups in seconds.',
    strategy: 'Built a clean, trust-focused storefront with clear price list access, service tiers, and streamlined pickup booking.',
    deliverables: [
      'Online laundry & dry cleaning service portal with pricing guides',
      'Doorstep pickup & delivery booking journey',
      'Mobile-first UX for Delhi NCR customers'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Booking Workflow']
  },

  'goyal-collections': {
    id: 'goyal-collections',
    number: '29',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Luxury Fashion & E-Commerce',
    title: 'GOYAL COLLECTIONS — Haute Couture Fashion & Footwear Atelier',
    client: 'Goyal Collections',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.goyalcollections.shop/',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85',
    summary: 'Luxury fashion and mastercrafted footwear atelier engineered with a minimalist monochrome aesthetic and curated online storefront.',
    description: 'Luxury haute couture fashion and mastercrafted footwear atelier storefront. Engineered with a refined monochrome aesthetic, editorial lookbooks, and smooth e-commerce shopping navigation.',
    tags: ['Luxury Fashion', 'E-Commerce', 'Monochrome UI', 'Footwear Atelier'],
    metrics: 'Live Production',
    results: 'Minimalist Monochrome Luxury Fashion & Footwear Storefront',
    accentColor: 'from-neutral-800 to-stone-950',
    stats: [
      { label: 'Aesthetic', value: 'Monochrome', desc: 'Editorial haute couture styling' },
      { label: 'Catalog', value: 'Curated', desc: 'Apparel & mastercrafted footwear' },
      { label: 'Storefront', value: 'E-Commerce', desc: 'Direct online shopping experience' },
      { label: 'Status', value: 'Live', desc: 'goyalcollections.shop' }
    ],
    challenge: 'A luxury couture and footwear label required an understated monochrome digital flagship that elevated product craftsmanship.',
    strategy: 'Crafted a high-contrast editorial storefront pairing serif display headings with uncluttered collection browsing.',
    deliverables: [
      'Minimalist monochrome couture & footwear e-commerce platform',
      'Editorial archive layout and curated product showcase',
      'Responsive mobile shopping flow'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'E-Commerce Storefront']
  },

  'christopher-health-hub': {
    id: 'christopher-health-hub',
    number: '30',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Healthcare & Clinical Tech',
    title: 'Christopher Health Hub — Clinical Practice & Patient Care Platform',
    client: 'Christopher Health Hub',
    year: '2024',
    duration: '5 Weeks Sprint',
    liveUrl: 'https://christopherhealthhub.org/',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85',
    summary: 'Production-ready clinical practice management platform featuring doctor portals, digital prescription generation, and diagnostic lab coordination.',
    description: 'Clinical practice management and patient care web application featuring secure doctor portal access, digital prescription workflows, and streamlined diagnostic lab testing coordination.',
    tags: ['Healthcare Tech', 'Doctor Portal', 'Patient Care', 'Digital Rx'],
    metrics: 'Live Production',
    results: 'Clinical Practice & Patient Care Platform with Secure Doctor Portal',
    accentColor: 'from-teal-600 to-emerald-700',
    stats: [
      { label: 'Portal Access', value: 'Doctor Sign-In', desc: 'Role-based clinical access' },
      { label: 'Workflows', value: 'Digital Rx', desc: 'Prescriptions & lab coordination' },
      { label: 'Focus', value: 'Patient Care', desc: 'Organized clinical records' },
      { label: 'Status', value: 'Live', desc: 'christopherhealthhub.org' }
    ],
    challenge: 'Clinicians needed a clean, reliable web portal to sign in, manage patient workflows, and coordinate prescriptions and lab diagnostics.',
    strategy: 'Built a focused clinical web platform with clean teal medical UI, secure doctor login gateway, and streamlined care coordination.',
    deliverables: [
      'Clinical practice portal with authenticated doctor sign-in',
      'Digital prescription & diagnostic coordination architecture',
      'Clean responsive healthcare UI'
    ],
    technologies: ['React', 'Web App', 'Tailwind CSS', 'Clinical Auth']
  },

  'seo-agency-mumbai': {
    id: 'seo-agency-mumbai',
    number: '31',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Marketing Tech & SEO',
    title: 'seomarketingagencyinmumbai – SEO & Web Agency Mumbai',
    client: 'SEO Marketing Agency Mumbai',
    year: '2024',
    duration: '4 Weeks Sprint',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    summary: 'Digital agency platform based in BKC, Mumbai engineered for Search Engine Optimization (SEO) and high-speed Next.js SSR website development.',
    description: 'Performance-focused digital marketing and SEO agency flagship based in BKC, Mumbai. Engineered for technical Search Engine Optimization (SEO), high-speed Next.js SSR web development, and conversion-focused lead intake.',
    tags: ['SEO Agency Mumbai', 'Website Development', 'Next.js SSR', 'BKC Mumbai'],
    metrics: 'Live Production',
    results: 'High-Speed Next.js SSR SEO & Web Agency Flagship in BKC, Mumbai',
    accentColor: 'from-red-600 to-slate-900',
    stats: [
      { label: 'Location', value: 'BKC Mumbai', desc: 'Commercial digital agency hub' },
      { label: 'Architecture', value: 'Next.js SSR', desc: 'Built for technical SEO speed' },
      { label: 'Core Focus', value: 'SEO & Web', desc: 'Search growth & web engineering' },
      { label: 'Design', value: 'Bold Dark', desc: 'High-impact agency aesthetic' }
    ],
    challenge: 'A Mumbai SEO and web engineering agency needed a bold, ultra-fast showcase proving technical performance and search architecture first-hand.',
    strategy: 'Built a high-contrast dark agency flagship using Next.js SSR, clear proposal CTAs, and structured service capability showcases.',
    deliverables: [
      'Next.js SSR agency platform engineered for Core Web Vitals & SEO',
      'Proposal request & discovery call conversion workflows',
      'Modern dark UI with interactive analytics visuals'
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Technical SEO']
  },

  'qube-tech-systems': {
    id: 'qube-tech-systems',
    number: '32',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Marketing Tech & Web Apps',
    title: 'Qube Tech Systems — Digital Growth Studio',
    client: 'Qube Tech Systems',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.qubeetechsystems.in/',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    summary: 'Growth engineering and performance marketing platform based in Jaipur integrated with Google Ads & Meta Ads tracking and client readiness views.',
    description: 'Growth engineering and performance marketing studio platform based in Jaipur. Combines websites, apps, SEO, Google Ads & Meta Ads tracking, and client performance showcase dashboards.',
    tags: ['Google Ads Tested', 'Meta Ads', 'Web Apps', 'Jaipur Studio'],
    metrics: 'Live Production',
    results: 'Jaipur Digital Growth Studio Platform with Web, Ads & SEO Funnels',
    accentColor: 'from-slate-800 to-emerald-600',
    stats: [
      { label: 'Base', value: 'Jaipur', desc: 'Digital marketing & tech studio' },
      { label: 'Capabilities', value: 'Full-Stack', desc: 'Websites, apps, ads & SEO' },
      { label: 'Tracking', value: 'Ads Ready', desc: 'Google Ads & Meta Ads tracking' },
      { label: 'Status', value: 'Live', desc: 'qubeetechsystems.in' }
    ],
    challenge: 'A Jaipur digital growth studio wanted a modern conversion-oriented site demonstrating lead readiness, analytics clarity, and fast project onboarding.',
    strategy: 'Developed a sharp dark-mode tech studio experience featuring live analytics visual cards, WhatsApp/call quick triggers, and project scoping.',
    deliverables: [
      'Full-stack digital growth studio website with portfolio showcase',
      'Google Ads & Meta Ads tracking readiness presentation',
      'Direct WhatsApp & phone consultation triggers'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Google & Meta Tracking']
  },

  'shophaven-store': {
    id: 'shophaven-store',
    number: '33',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'E-Commerce',
    title: 'Shophaven — Direct Artisan Collective & D2C Store',
    client: 'Shophaven',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://ecom-store-lyart.vercel.app/',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85',
    summary: 'Direct-to-consumer e-commerce shopping platform connecting verified Indian artisan collectives with online shoppers with fast catalog browsing.',
    description: 'High-volume direct-to-consumer (D2C) e-commerce storefront connecting verified Indian artisan collectives directly with online shoppers, featuring curated category navigation and rapid catalog filtering.',
    tags: ['E-Commerce', 'D2C Store', 'Next.js', 'Artisan Catalog'],
    metrics: 'Live Production',
    results: 'Direct Artisan Collective & D2C E-Commerce Storefront on Next.js',
    accentColor: 'from-amber-700 to-stone-900',
    stats: [
      { label: 'Commerce Type', value: 'D2C Store', desc: 'Direct artisan-to-buyer catalog' },
      { label: 'Stack', value: 'Next.js', desc: 'Fast catalog & category browsing' },
      { label: 'Collections', value: 'Curated', desc: 'Heritage & handcrafted collections' },
      { label: 'Status', value: 'Live', desc: 'Deployed D2C storefront' }
    ],
    challenge: 'Artisan collectives needed a modern, high-speed D2C storefront that communicates craft heritage while delivering smooth e-commerce browsing.',
    strategy: 'Engineered a Next.js D2C store featuring category quick-filters, heritage banner storytelling, and streamlined product discovery.',
    deliverables: [
      'D2C e-commerce web storefront connecting artisans & shoppers',
      'Fast category browsing and curated product collection grids',
      'Responsive mobile shopping experience'
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Vercel Edge']
  },

  'harshita-dagha': {
    id: 'harshita-dagha',
    number: '34',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Websites & Media',
    title: 'Harshita Dagha — PR Strategist & GEO Portfolio',
    client: 'Harshita Dagha',
    year: '2024',
    duration: '3 Weeks Sprint',
    liveUrl: 'https://www.harshitadagha.in/',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=85',
    summary: 'Authority personal branding & PR media platform for Indian podcast host, TEDx speaker & GEO expert built with Next.js SSR and press media features.',
    description: 'Authority personal branding & PR media portfolio for podcast host, TEDx speaker & GEO strategist Harshita Dagha. Built with Next.js SSR, GEO optimization, press media highlights, and executive contact channels.',
    tags: ['Next.js', 'Personal Brand', 'GEO Optimization', 'PR & Media', 'ChatGPT Citations'],
    metrics: 'Live Production',
    results: 'Personal Branding, Podcast & GEO Authority Platform on Next.js SSR',
    accentColor: 'from-slate-900 to-rose-700',
    stats: [
      { label: 'Profile', value: 'TEDx & PR', desc: 'Podcast host & GEO strategist' },
      { label: 'SEO / GEO', value: 'AI Ready', desc: 'Structured for ChatGPT & search' },
      { label: 'Stack', value: 'Next.js SSR', desc: 'Fast authoritative media site' },
      { label: 'Status', value: 'Live', desc: 'harshitadagha.in' }
    ],
    challenge: 'A public speaker, podcast host, and GEO expert needed a refined personal media hub highlighting press appearances and AI search authority.',
    strategy: 'Designed an editorial dark personal brand portfolio built on Next.js SSR with structured GEO metadata and media links.',
    deliverables: [
      'Authoritative personal branding & PR strategist portfolio',
      'Podcast, TEDx & press media feature integration',
      'GEO & search-structured Next.js SSR architecture'
    ],
    technologies: ['Next.js SSR', 'React', 'Tailwind CSS', 'GEO Schema']
  },

  'sobhavi-travel': {
    id: 'sobhavi-travel',
    number: '35',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Websites & Travel',
    title: 'Sobhavi Luxury Tour & Travel Booking Portal',
    client: 'Sobhavi Travels',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.sobhavitravel.com/',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85',
    summary: 'International holiday and experiential travel booking platform featuring curated itineraries, high-speed SSR, and automated WhatsApp inquiry routing.',
    description: 'Luxury holiday and experiential tour booking portal featuring curated domestic and international travel itineraries, high-speed Next.js SSR performance, SEO structure, and automated WhatsApp inquiry routing.',
    tags: ['Next.js', 'Travel & Tourism', 'Google Ads Tested', 'WhatsApp Leads', 'SEO'],
    metrics: 'Live Production',
    results: 'Experiential Holiday & Tour Booking Portal with WhatsApp Lead Routing',
    accentColor: 'from-amber-600 to-stone-800',
    stats: [
      { label: 'Focus', value: 'Luxury Tours', desc: 'Curated holiday & desert itineraries' },
      { label: 'Stack', value: 'Next.js SSR', desc: 'Fast image-rich travel browsing' },
      { label: 'Leads', value: 'WhatsApp', desc: 'Instant tour inquiry routing' },
      { label: 'Status', value: 'Live', desc: 'sobhavitravel.com' }
    ],
    challenge: 'Travelers planning luxury tours wanted inspiring itinerary previews paired with quick human WhatsApp consultation for custom quotes.',
    strategy: 'Built a visually rich travel portal showcasing curated itineraries, fast SSR loading, and seamless WhatsApp & Ads lead capture.',
    deliverables: [
      'Experiential holiday & luxury tour booking portal',
      'Curated itinerary showcases with instant WhatsApp inquiry routing',
      'SEO & Google Ads-ready landing architecture'
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'WhatsApp Leads', 'SEO']
  },

  'ambitions-institute': {
    id: 'ambitions-institute',
    number: '36',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'EdTech & Coaching',
    title: 'Ambitions Institute — IIT JEE & NEET Academy',
    client: 'Ambitions Institute Gurgaon',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://ambitionsinstitute.com/',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85',
    summary: 'Academic coaching portal for Gurgaon’s competitive exam institute (Class 9–12, IIT JEE & NEET) with batch timetables and admission funnels.',
    description: 'Academic coaching portal for Gurgaon’s IIT JEE, NEET, and CBSE/ICSE board exam institute (Class 9–12). Features structured batch timetables, faculty highlights, admission alert popups, and student inquiry funnels.',
    tags: ['Education', 'IIT JEE / NEET', 'Coaching Institute', 'Admission Funnel', 'Gurgaon'],
    metrics: 'Live Production',
    results: 'Coaching Institute Portal with Batch Schedules & Student Admission Funnel',
    accentColor: 'from-blue-800 to-red-700',
    stats: [
      { label: 'Programs', value: 'JEE & NEET', desc: 'Class 9–12, CBSE & ICSE coaching' },
      { label: 'Location', value: 'Gurgaon', desc: 'Academic coaching portal' },
      { label: 'Features', value: 'Admissions', desc: 'Batch timetables & inquiry modal' },
      { label: 'Status', value: 'Live', desc: 'ambitionsinstitute.com' }
    ],
    challenge: 'Students and parents comparing IIT JEE & NEET coaching batches needed instant clarity on schedules, board coverage, and admissions.',
    strategy: 'Structured an academic portal highlighting JEE, NEET & board tracks alongside immediate admission alert modals and inquiry forms.',
    deliverables: [
      'Coaching institute website covering Class 9–12, IIT JEE & NEET',
      'Batch timetable presentation & admission inquiry modal funnel',
      'Mobile-responsive design for parents & students'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Admission Funnel']
  },

  'taxoras-advisory': {
    id: 'taxoras-advisory',
    number: '37',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Fintech & Compliance',
    title: 'Taxoras Advisory — Accounting & GST Compliance',
    client: 'Taxoras Advisory',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://www.taxoras.online/',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85',
    summary: 'Financial and legal compliance platform for Indian startups & MSMEs engineered for GST registration, return filing, and TDS compliance.',
    description: 'Full-service financial and legal compliance web platform tailored for Indian startups & MSMEs. Engineered for GST registration, return filing, TDS compliance, and corporate accounting services.',
    tags: ['Fintech', 'GST Compliance', 'Tax Advisory', 'Accounting', 'Startup Services'],
    metrics: 'Live Production',
    results: 'Startup & MSME Accounting, GST & Tax Compliance Platform',
    accentColor: 'from-slate-900 to-amber-600',
    stats: [
      { label: 'Audience', value: 'MSMEs', desc: 'Indian startups & businesses' },
      { label: 'Services', value: 'GST & TDS', desc: 'Registration, filing & accounting' },
      { label: 'UI Style', value: 'Executive Dark', desc: 'Modern compliance dashboard aesthetic' },
      { label: 'Status', value: 'Live', desc: 'taxoras.online' }
    ],
    challenge: 'Startups and MSMEs wanted transparent, affordable access to GST filing, TDS, and accounting advisors without complex jargon.',
    strategy: 'Built a crisp dark-mode compliance platform organizing GST, tax, and startup registration services with direct consultation CTAs.',
    deliverables: [
      'Full-service accounting, GST & tax compliance web platform',
      'Structured startup & MSME service categories',
      'Direct advisor consultation & lead intake flow'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Fintech UI']
  },

  'vr-healthcare': {
    id: 'vr-healthcare',
    number: '38',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Healthcare',
    title: 'VR Healthcare — Compassionate Home Care & Support',
    client: 'VR Healthcare',
    year: '2024',
    duration: '3 Weeks Sprint',
    liveUrl: 'https://www.vrhealthcare.space/',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=85',
    summary: 'High-trust healthcare coordination portal providing trained patient attendants, elderly care, post-hospitalization nursing, and emergency support.',
    description: 'High-trust home healthcare coordination portal serving Delhi NCR families with trained patient attendants, elderly care, post-hospitalization nursing, and rapid WhatsApp/phone care dispatch.',
    tags: ['Healthcare', 'Patient Care', 'Elderly Support', 'Emergency Dispatch', 'Delhi NCR'],
    metrics: 'Live Production',
    results: 'Home Nursing & Elderly Care Coordination Portal Serving Delhi NCR',
    accentColor: 'from-emerald-700 to-teal-800',
    stats: [
      { label: 'Services', value: 'Home Care', desc: 'Attendants, nursing & elderly care' },
      { label: 'Region', value: 'Delhi NCR', desc: 'Rapid family care dispatch' },
      { label: 'Connect', value: 'Call & WA', desc: '24/7 emergency enquiry actions' },
      { label: 'Status', value: 'Live', desc: 'vrhealthcare.space' }
    ],
    challenge: 'Families needing urgent post-hospitalization nursing or elderly care attendants require immediate trust and 1-tap phone/WhatsApp contact.',
    strategy: 'Designed a reassuring, easy-to-navigate healthcare portal with prominent 24/7 Call, WhatsApp, and Enquire Now triggers.',
    deliverables: [
      'Home healthcare & elderly support coordination website',
      '1-tap WhatsApp, Call 24/7 & Enquire Now patient funnels',
      'Mobile-first accessible layout for families'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'WhatsApp & Call CTAs']
  },

  'sharp-elevators': {
    id: 'sharp-elevators',
    number: '39',
    categoryKey: 'websites',
    category: 'Website Development',
    categoryLabel: 'Industrial & Corporate',
    title: 'Sharp Elevators — Corporate Portal',
    client: 'Sharp Elevators',
    year: '2024',
    duration: '4 Weeks Sprint',
    liveUrl: 'https://sharpelevators.in/',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
    summary: 'Enterprise industrial manufacturing portal for commercial, passenger, and high-speed elevator engineering solutions.',
    description: 'Enterprise industrial manufacturing and B2B corporate web portal for Sharp Elevators, showcasing commercial, passenger, and high-speed elevator engineering products with direct project inquiry routing.',
    tags: ['Industrial B2B', 'Elevators', 'Corporate Web', 'Engineering'],
    metrics: 'Live Production',
    results: 'Industrial B2B & Commercial Elevator Engineering Corporate Portal',
    accentColor: 'from-amber-700 to-slate-900',
    stats: [
      { label: 'Sector', value: 'Industrial B2B', desc: 'Elevator & lift manufacturing' },
      { label: 'Solutions', value: 'Multi-Type', desc: 'Commercial & passenger elevators' },
      { label: 'Purpose', value: 'Corporate', desc: 'Product specs & B2B inquiries' },
      { label: 'Status', value: 'Live', desc: 'sharpelevators.in' }
    ],
    challenge: 'Commercial builders and architects needed a credible corporate portal to evaluate passenger and commercial elevator capabilities.',
    strategy: 'Engineered a structured industrial corporate showcase with clear engineering categories and B2B project quotation routing.',
    deliverables: [
      'Industrial B2B corporate portal for Sharp Elevators',
      'Commercial & passenger elevator solution showcases',
      'Responsive desktop & mobile inquiry workflows'
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Corporate B2B UI']
  },

  // --------------------------------------------------------------------------
  // 2. VIDEO EDITING & REELS (Promotional, Reels, Cinematic, Commercials)
  // --------------------------------------------------------------------------
  'viral-food-reels': {
    id: 'viral-food-reels',
    number: '07',
    categoryKey: 'video-editing',
    category: 'Video Editing & Reels',
    categoryLabel: 'Viral 9:16 Restaurant Reels Series',
    title: 'Viral Food & Hospitality Reels',
    client: 'Hotel Devki Inn & Gourmet',
    year: '2024',
    duration: 'Ongoing Sprint',
    liveUrl: 'https://instagram.com/mediondigitalmedia',
    videoUrl: '/projects/hotel-devki-inn-video.mp4',
    image: '/projects/thumb-hotel-devki-inn.jpg',
    summary: 'Cinematic 9:16 vertical reels edited with psychological 3-second hooks, sound design, and viral pacing.',
    description: 'We directed, scripted, and edited a viral 12-episode 9:16 Instagram Reels campaign for a premier dining brand, utilizing ASMR food audio, fast retention jump-cuts, and animated typography to capture over 2.4 million views.',
    tags: ['9:16 Reels', 'Sound FX', 'Viral Hooks', 'Auto-Captions'],
    metrics: '2.4M+ Organic Views',
    results: '2.4M+ Combined Views, +18,000 Instagram Followers',
    accentColor: 'from-rose-500 to-amber-500',
    stats: [
      { label: 'Total Views', value: '2.4M+', desc: 'Organic viral algorithm reach' },
      { label: 'Follower Growth', value: '+18,500', desc: 'Real local customers gained' },
      { label: 'Save & Share Rate', value: '18.4%', desc: 'Viral benchmark is 4%' },
      { label: 'Dine-In Revenue', value: '+68%', desc: 'Directly attributed to reels promo' }
    ],
    challenge: 'The restaurant was posting static food photos with stagnant 200-300 view reach. Customers were unaware of signature chef preparations and evening live music events.',
    strategy: 'Engineered a weekly retention-focused reels publishing cadence with high-energy trending audio, micro-storytelling hooks, and clickable WhatsApp reservation links in bio.',
    deliverables: [
      '12 professionally edited 9:16 4K viral Instagram Reels',
      'Custom Foley sound effects (sizzle, chop, pour, crunch)',
      'Dynamic animated karaoke captions with brand-colored highlight words',
      'High-CTR thumbnail covers designed for grid aesthetics'
    ],
    technologies: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Logic Pro Audio']
  },

  'flash-sale-promo': {
    id: 'flash-sale-promo',
    number: '09',
    categoryKey: 'video-editing',
    category: 'Video Editing & Reels',
    categoryLabel: 'Showroom & Product Commercial Video Ad',
    title: 'Showroom Promo & Furniture Reel',
    client: 'Shri Ganga Furniture',
    year: '2024',
    duration: '2 Weeks Sprint',
    liveUrl: 'https://mediondigitalmedia.com',
    videoUrl: '/projects/shri-ganga-furniture-video.mp4',
    image: '/projects/thumb-shri-ganga-furniture.jpg',
    summary: 'High-energy showroom video ad showcasing luxury home & temple furniture collections with crisp hooks.',
    description: 'Produced an engaging 9:16 & 16:9 showroom promotional video reel for Shri Ganga Furniture & Sleepwell Shoppe in Gorakhpur featuring dynamic lighting cuts, voiceover highlights, and clear product showcases.',
    tags: ['Motion Graphics', 'Paid Ad Creative', 'Fast Pacing', '3D Motion'],
    metrics: '4.6x Ad ROAS',
    results: '4.6x ROAS on Meta Ads, 48,000+ Click-Throughs',
    accentColor: 'from-purple-600 to-pink-500',
    stats: [
      { label: 'Campaign ROAS', value: '4.6x', desc: 'Over ₹18.5L in 7-day revenue' },
      { label: 'Click-Through Rate', value: '4.2%', desc: '2.5x higher than industry average' },
      { label: 'Cost Per Purchase', value: '₹142', desc: 'Lowest acquisition cost in category' },
      { label: 'Thumb-Stop Rate', value: '41%', desc: 'Stopped scroll in first 3 seconds' }
    ],
    challenge: 'Urban Fit was running static image ads with declining ROAS (1.8x). Their target audience of 18-30 year-olds scrolled right past generic discount banners.',
    strategy: 'Constructed an aggressive 3-second hook with 3D product explosion, followed by seamless outfit transitions and bold typography announcing the 72-hour flash sale.',
    deliverables: [
      '9:16 vertical and 1:1 square multi-ratio video exports for Reels & Feeds',
      'Dynamic 3D product showcase with synchronized bass drops and sound effects',
      'A/B test variations with 3 distinct opening hook styles'
    ],
    technologies: ['Adobe After Effects', 'Cinema 4D', 'Premiere Pro', 'Motion 4']
  },

  'corporate-podcast': {
    id: 'corporate-podcast',
    number: '10',
    categoryKey: 'video-editing',
    category: 'Video Editing & Reels',
    categoryLabel: 'Cinematic Banquet & Event Highlights Reel',
    title: 'Luxury Banquet & Event Video Film',
    client: 'Hotel Devki Inn Banquet',
    year: '2024',
    duration: 'Event Production',
    liveUrl: 'https://mediondigitalmedia.com',
    videoUrl: '/projects/devki-inn-banquet-video.mp4',
    image: '/projects/thumb-devki-inn-banquet.jpg',
    summary: 'Multi-angle luxury banquet and celebration reel with cinematic color grading, sound design, and crisp pacing.',
    description: 'Complete video shoot and post-production showcase for Hotel Devki Inn Luxury Banquet in Gorakhpur: sweeping venue reveals, crisp ambient mastering, and social-ready event highlights.',
    tags: ['YouTube 4K', 'Multi-Cam', 'Audio Mastering', 'Viral Shorts'],
    metrics: '650K+ Channel Views',
    results: '650,000+ Views, 45,000 Watch Hours in 6 Months',
    accentColor: 'from-cyan-600 to-blue-600',
    stats: [
      { label: 'Total Views', value: '650K+', desc: 'Across YouTube & Spotify' },
      { label: 'Subscribers', value: '+34,000', desc: 'Organic growth in 6 months' },
      { label: 'Average Watch Time', value: '28 Mins', desc: 'Exceptionally high podcast retention' },
      { label: 'Viral Shorts Cut', value: '80+ Clips', desc: 'Extracted for Instagram & Shorts' }
    ],
    challenge: 'Raw 2-hour recordings had echoey room noise, awkward verbal pauses, and lacked visual engagement, resulting in high viewer drop-off within the first 3 minutes.',
    strategy: 'Implemented dynamic multi-cam pacing that cuts between speaker close-ups and host reactions every 4-7 seconds, coupled with professional background noise gating and graphic title cards.',
    deliverables: [
      'Full 4K episode edits with color grading, lower-thirds, and sponsor cards',
      'Extracting 5-8 viral YouTube Shorts & Reels from every single episode',
      'High-CTR 3D graphic thumbnails that achieve 11%+ click-through rate'
    ],
    technologies: ['Adobe Premiere Pro', 'iZotope RX Audio', 'Photoshop', 'DaVinci Resolve']
  },

  // --------------------------------------------------------------------------
  // 3. SOFTWARE DEVELOPMENT (Web Apps, Dashboards, Management Systems, SaaS)
  // --------------------------------------------------------------------------

  // --------------------------------------------------------------------------
  // 4. GRAPHIC DESIGN (Posters, Banners, Branding, Logos, Creatives)
  // --------------------------------------------------------------------------

  'barista-locanos-mocha': {
    id: 'barista-locanos-mocha',
    number: '16',
    categoryKey: 'graphic-design',
    category: 'Graphic Design',
    categoryLabel: 'Beverage Product Poster & Cafe Branding',
    title: 'Barista Locanos — Iced Mocha Poster',
    client: 'Barista Locanos',
    year: '2024',
    duration: '1 Week Sprint',
    image: '/projects/graphic-locanos-mocha.jpg',
    summary: 'High-contrast commercial beverage poster featuring clean typography, studio cup lighting, and chocolate bean composition.',
    description: 'Crafted a crisp commercial beverage campaign poster for Barista Locanos Iced Mocha, balancing deep navy studio contrast, warm coffee tones, and clean product typography for print standees and Instagram promos.',
    tags: ['Product Poster', 'Beverage Ad', 'Typography', 'Cafe Branding'],
    metrics: '3.4x Menu Clicks',
    results: '3.4x Beverage Promo Engagement, High-Impact Cafe Campaign',
    accentColor: 'from-blue-800 to-amber-600',
    stats: [
      { label: 'Promo Engagement', value: '3.4x', desc: 'Higher story & post interaction' },
      { label: 'Formats Delivered', value: 'Print + 4:5', desc: 'Standee, menu board & Instagram ready' },
      { label: 'Visual Focus', value: 'Studio Look', desc: 'Layered ice, mocha & bean styling' },
      { label: 'Turnaround', value: '48 Hours', desc: 'Concept to print-ready export' }
    ],
    challenge: 'The cafe needed a signature beverage poster that looked like an international coffee chain campaign rather than a generic template.',
    strategy: 'Combined rich dual-tone background separation with clean serif/sans typography and realistic chocolate & coffee bean foreground accents.',
    deliverables: [
      'High-resolution 4:5 Instagram & WhatsApp promotional poster',
      'Print-ready CMYK standee and counter display artwork',
      'Editable layered PSD source files for seasonal flavor swaps'
    ],
    technologies: ['Adobe Photoshop', 'Illustrator', 'Color Grading']
  },

  'iced-coffee-splash-ad': {
    id: 'iced-coffee-splash-ad',
    number: '17',
    categoryKey: 'graphic-design',
    category: 'Graphic Design',
    categoryLabel: 'Commercial Food & Drink Ad Creative',
    title: 'Iced Coffee — Commercial Splash Poster',
    client: 'Urban Brew & Cafe',
    year: '2024',
    duration: '1 Week Sprint',
    image: '/projects/graphic-iced-coffee.jpg',
    summary: 'Dynamic liquid-splash product creative with bold outlined headline typography and direct order callout.',
    description: 'Designed a high-energy Iced Coffee ad creative with dynamic milk-splash compositing, wooden podium staging, floating roasted beans, and bold outlined display typography built to stop scrolling.',
    tags: ['Splash Creative', 'Social Ad', 'Photo Manipulation', 'Order CTA'],
    metrics: '+290% Ad CTR',
    results: '+290% Instagram Story CTR, Ready-to-Print & Digital Format',
    accentColor: 'from-amber-800 to-yellow-700',
    stats: [
      { label: 'Ad Click-Through', value: '+290%', desc: 'Compared to plain product photos' },
      { label: 'Compositing', value: 'Multi-Layer', desc: 'Splash, beans, podium & spotlight' },
      { label: 'Campaign Use', value: 'Meta + Print', desc: 'Optimized for feed ads & flyers' },
      { label: 'Brand Recall', value: 'High Impact', desc: 'Oversized outlined headline lockup' }
    ],
    challenge: 'Standard beverage photos blended into crowded food delivery and Instagram feeds without driving direct orders.',
    strategy: 'Built a dramatic spotlight composition with kinetic liquid splashes and an unmistakable "ORDER NOW" conversion anchor.',
    deliverables: [
      'Custom photo-manipulated beverage splash poster',
      'Instagram feed, story, and Zomato/Swiggy banner crops',
      'Typography lockup and spotlight lighting presets'
    ],
    technologies: ['Adobe Photoshop', 'Lightroom', 'Meta Ad Specs']
  },

  'artisan-cheese-pizza-creative': {
    id: 'artisan-cheese-pizza-creative',
    number: '19',
    categoryKey: 'graphic-design',
    category: 'Graphic Design',
    categoryLabel: 'Dark-Studio Food Photography & Ad Art',
    title: 'Artisan Cheese Pull — Pizzeria Visual',
    client: 'Pizzeria & Cloud Kitchen',
    year: '2024',
    duration: '1 Week Sprint',
    image: '/projects/graphic-cheese-pizza.jpg',
    summary: 'Dramatic dark-background hero food visual highlighting melted cheese texture for high-converting delivery ads.',
    description: 'Produced an appetite-driven dark-studio pizza visual emphasizing dramatic melted mozzarella strands, crisp crust highlights, and zero-clutter framing for paid social and delivery menu banners.',
    tags: ['Food Visual', 'Dark Studio', 'Delivery Ad', 'Retouching'],
    metrics: '4.1x Food Orders',
    results: '4.1x Weekend Delivery Conversions Across Meta & Zomato',
    accentColor: 'from-orange-600 to-red-700',
    stats: [
      { label: 'Order Conversion', value: '4.1x', desc: 'Weekend pizza combo ad lift' },
      { label: 'Visual Style', value: 'Dark Studio', desc: 'Pure black contrast & rim light' },
      { label: 'Detail Work', value: '4K Retouch', desc: 'Enhanced cheese pull & crust glow' },
      { label: 'Placement', value: 'Hero Banner', desc: 'Menu boards, stories & paid ads' }
    ],
    challenge: 'Busy restaurant backgrounds distracted viewers from the food itself, reducing impulse appetite appeal on mobile screens.',
    strategy: 'Isolated the hero slice against a pitch-black reflective surface with warm golden rim lighting to maximize visual craving.',
    deliverables: [
      '4K retouched hero pizza visual for digital & hoarding use',
      'Dark-mode social ad variants and menu cover artwork',
      'Color-calibrated exports for backlit menu boards'
    ],
    technologies: ['Adobe Photoshop', 'Camera Raw', 'Food Retouching']
  },

  'matcha-delight-poster': {
    id: 'matcha-delight-poster',
    number: '22',
    categoryKey: 'graphic-design',
    category: 'Graphic Design',
    categoryLabel: 'Minimalist Beverage Campaign Design',
    title: 'Matcha Delight — Pure Green Indulgence',
    client: 'Matcha Lounge & Cafe',
    year: '2024',
    duration: '1 Week Sprint',
    image: '/projects/graphic-matcha-delight.jpg',
    summary: 'Monochrome botanical green poster with curved display typography, soft spotlight gradient, and clean menu layout.',
    description: 'Created a minimalist monochrome beverage poster for Matcha Delight featuring curved custom headline typography, soft radial depth lighting, and crisp glass-swirl product clarity.',
    tags: ['Minimalist Poster', 'Color Grading', 'Cafe Menu', 'Print & Social'],
    metrics: '+215% Seasonal Sales',
    results: '+215% Seasonal Drink Orders, Unified Print & Story Suite',
    accentColor: 'from-emerald-600 to-lime-600',
    stats: [
      { label: 'Seasonal Orders', value: '+215%', desc: 'New drink launch adoption' },
      { label: 'Color Palette', value: 'Monochrome', desc: 'Signature botanical green system' },
      { label: 'Typography', value: 'Curved Arc', desc: 'Clean modern cafe display font' },
      { label: 'Usage', value: 'Omni-Channel', desc: 'In-store posters & IG stories' }
    ],
    challenge: 'Launching a specialty matcha beverage required a calm, premium aesthetic that appealed to health-conscious cafe customers.',
    strategy: 'Used a tonal botanical green palette with gentle radial depth and minimal copy so the swirling iced matcha glass commands full attention.',
    deliverables: [
      'Minimalist campaign poster in portrait & square ratios',
      'Custom curved headline lockup and footer location bar',
      'Print-ready A3 wall poster and counter tent card'
    ],
    technologies: ['Adobe Illustrator', 'Photoshop', 'Typography']
  },

  'slice-of-italy-pizzeria': {
    id: 'slice-of-italy-pizzeria',
    number: '23',
    categoryKey: 'graphic-design',
    category: 'Graphic Design',
    categoryLabel: 'Wood-Fired Restaurant Brand Visual',
    title: 'Slice of Italy — Wood-Fired Oven Creative',
    client: 'Slice of Italy Pizzeria',
    year: '2024',
    duration: '1 Week Sprint',
    image: '/projects/graphic-slice-of-italy.jpg',
    summary: 'Warm brick-oven storytelling creative blending neon signage, fire-lit atmosphere, and artisan pizza presentation.',
    description: 'Designed an atmospheric brand visual for Slice of Italy Pizzeria showcasing an authentic brick wood-fired oven, warm neon brand signage, fresh basil garnish, and artisan pizza service.',
    tags: ['Restaurant Ad', 'Warm Lighting', 'Brand Visual', 'Menu Launch'],
    metrics: '+310% Dine-In Reach',
    results: '+310% Local Dine-In Discovery & Weekend Table Inquiries',
    accentColor: 'from-amber-600 to-orange-700',
    stats: [
      { label: 'Local Discovery', value: '+310%', desc: 'Dine-in awareness campaign reach' },
      { label: 'Atmosphere', value: 'Wood-Fired', desc: 'Authentic Italian oven storytelling' },
      { label: 'Brand Integration', value: 'Dual Sign', desc: 'Oven arch & warm neon wall logo' },
      { label: 'Media Ready', value: 'Square 1:1', desc: 'Instagram grid, ads & Google profile' }
    ],
    challenge: 'A new artisan pizzeria needed to communicate authentic wood-fired craftsmanship and warm dine-in ambiance in a single frame.',
    strategy: 'Framed the glowing brick oven flame behind a freshly baked pepperoni-and-basil pie with integrated brand typography on the oven arch and wall.',
    deliverables: [
      'Square 1:1 flagship brand campaign visual',
      'Google Business Profile & Instagram launch cover art',
      'Warm color-graded banner adaptations for website hero use'
    ],
    technologies: ['Adobe Photoshop', 'Lighting Compositing', 'Brand Design']
  },

  'gourmet-brownie-stack': {
    id: 'gourmet-brownie-stack',
    number: '24',
    categoryKey: 'graphic-design',
    category: 'Graphic Design',
    categoryLabel: 'Dessert Campaign & Texture Retouching',
    title: 'Gourmet Chocolate Brownie — Dessert Poster',
    client: 'Artisan Bakery & Dessert Bar',
    year: '2024',
    duration: '1 Week Sprint',
    image: '/projects/graphic-brownie-stack.jpg',
    summary: 'Rich macro dessert creative showcasing stacked dark chocolate brownies, caramel drip, and gelato styling.',
    description: 'Produced an indulgent macro dessert campaign visual featuring a four-layer dark chocolate brownie tower topped with chocolate gelato and glossy caramel-fudge drip against a moody slate backdrop.',
    tags: ['Dessert Creative', 'Macro Styling', 'Food Retouch', 'Instagram Ad'],
    metrics: '3.8x Dessert Orders',
    results: '3.8x Combo Dessert Orders via Instagram & WhatsApp Promos',
    accentColor: 'from-stone-700 to-amber-700',
    stats: [
      { label: 'Combo Orders', value: '3.8x', desc: 'Evening dessert promo uplift' },
      { label: 'Macro Detail', value: 'Fudge & Drip', desc: 'Rich texture & gloss retouching' },
      { label: 'Backdrop', value: 'Moody Slate', desc: 'Shallow depth-of-field focus' },
      { label: 'Deliverables', value: 'Ad + Menu', desc: 'Digital menu & social carousel cover' }
    ],
    challenge: 'Bakery dessert photos often looked flat under warm indoor lighting, failing to convey rich chocolate texture.',
    strategy: 'Applied directional studio contrast, crisp crumb micro-sharpening, and glossy caramel highlight control for maximum visual indulgence.',
    deliverables: [
      'High-detail dessert hero visual for Instagram & menu cards',
      'Weekend dessert combo promo templates',
      'Print-ready bakery display card exports'
    ],
    technologies: ['Adobe Photoshop', 'Lightroom', 'Food Styling']
  },

  // --------------------------------------------------------------------------
  // 5. SOCIAL MEDIA MARKETING (Campaigns, IG Management, Ads, Outreach)
  // --------------------------------------------------------------------------
  'adalat-restaurant-social': {
    id: 'adalat-restaurant-social',
    number: '20',
    categoryKey: 'social-media',
    category: 'Social Media Marketing',
    categoryLabel: 'Instagram Page Management & Restaurant Reels',
    title: 'Adalat Restaurant Social Media & Reels',
    client: 'Adalat Restaurant Gorakhpur',
    year: '2024',
    duration: 'Ongoing Retainer',
    liveUrl: 'https://adalatrestaurant.com',
    socialUrl: 'https://www.instagram.com/adalatrestaurant.gorakhpur?cnvx=MTNnNDhkZ2swbzFyOQ==',
    videoUrl: '/projects/mapaz-hotel-video.mp4',
    image: '/projects/thumb-adalat-restaurant.jpg',
    summary: 'Full Instagram page management, Handi Mutton viral reels, and direct website + dining traffic growth in Gorakhpur.',
    description: 'Full-scale Instagram page handling, food videography reels, daily story engagement, and digital brand promotion for Gorakhpur’s renowned Adalat Restaurant, connecting local food lovers directly to their Instagram profile and website.',
    tags: ['Instagram Page', 'Food Reels', 'Website Funnel', 'Gorakhpur'],
    metrics: 'Active IG & Web Growth',
    results: 'Verified Local Restaurant Growth Across Instagram & Direct Website Bookings',
    accentColor: 'from-amber-600 to-orange-600',
    stats: [
      { label: 'Social Channel', value: 'Instagram', desc: '@adalatrestaurant.gorakhpur' },
      { label: 'Reels Format', value: '9:16 HD', desc: 'Wood-fire Handi Meat & dining reels' },
      { label: 'Web Integration', value: 'Direct Link', desc: 'adalatrestaurant.com booking funnel' },
      { label: 'Region', value: 'Gorakhpur', desc: 'Kunraghat & Eastern UP food lovers' }
    ],
    challenge: 'Adalat Restaurant needed an active, high-retention Instagram feed and crisp short food reels to match their 20+ years of offline dining reputation across Gorakhpur.',
    strategy: 'Medion Digital Media manages consistent Instagram food reels, engaging local story polls, and direct website/WhatsApp table reservation calls to action.',
    deliverables: [
      'Complete Instagram page content calendar and visual grid management',
      '9:16 culinary reels highlighting authentic Handi Meat & biryani',
      'Cross-channel connection between official website and Instagram page'
    ],
    technologies: ['Instagram Business', 'Adobe Premiere Pro', 'Meta Business Suite', 'Local SEO']
  },

  'usha-g-tvs-social': {
    id: 'usha-g-tvs-social',
    number: '21',
    categoryKey: 'social-media',
    category: 'Social Media Marketing',
    categoryLabel: 'Automobile Showroom Instagram & Reels Marketing',
    title: 'Usha G TVS Showroom Social Media & Reels',
    client: 'Usha G Automobile (TVS)',
    year: '2024',
    duration: 'Ongoing Retainer',
    liveUrl: 'https://www.instagram.com/ushagautomobile_official?hvrq=MTN6Z3A3OGN5eGE4bg==',
    socialUrl: 'https://www.instagram.com/ushagautomobile_official?hvrq=MTN6Z3A3OGN5eGE4bg==',
    videoUrl: '/projects/hotel-adalat-video.mp4',
    image: '/projects/thumb-usha-tvs.jpg',
    summary: 'Authorized TVS two-wheeler showroom Instagram page growth, new bike/scooter reels, and showroom walk-in leads.',
    description: 'End-to-end social media marketing, vehicle launch reels, festive offer creatives, and Instagram community management for Usha G Automobile (Authorized TVS Showroom), driving showroom walk-ins and direct test-ride inquiries.',
    tags: ['Instagram Page', 'TVS Showroom', 'Auto Reels', 'Showroom Leads'],
    metrics: 'Authorized TVS Social',
    results: 'High-Engagement Showroom Reels & Direct Instagram Bike Inquiry Funnel',
    accentColor: 'from-blue-700 to-indigo-600',
    stats: [
      { label: 'Social Channel', value: 'Instagram', desc: '@ushagautomobile_official' },
      { label: 'Reels Focus', value: '9:16 HD', desc: 'Bike deliveries, offers & reviews' },
      { label: 'Showroom Brand', value: 'TVS Dealer', desc: 'Authorized two-wheeler dealership' },
      { label: 'Lead Channel', value: 'IG & Phone', desc: 'Direct inquiry & test ride bookings' }
    ],
    challenge: 'Modern bike and scooter buyers check Instagram reels and showroom offers before visiting dealerships, requiring fresh delivery reels and crisp launch creatives.',
    strategy: 'Medion Digital Media produces high-clarity TVS bike & scooter showcase reels, happy customer delivery moments, and festive finance scheme posts on @ushagautomobile_official.',
    deliverables: [
      'Official Instagram account (@ushagautomobile_official) daily posts & reels',
      'On-location dealership shoot, customer delivery reels & offer graphics',
      'Direct inquiry CTAs for new two-wheeler bookings & test rides'
    ],
    technologies: ['Instagram Reels', 'Meta Ads Manager', 'Premiere Pro', 'Canva & Photoshop']
  }
};

// Backward-compatibility alias for legacy or cached references
Object.defineProperty(PROJECTS_DATA, 'royal-awadh', {
  get() {
    return PROJECTS_DATA['hotel-adalat'];
  },
  enumerable: false
});

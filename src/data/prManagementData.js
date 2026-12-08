/**
 * Political PR & Media Management Data
 * Easy-to-update data store for services, strengths, and portfolio showcase placeholders.
 */

export const PR_HERO_DATA = {
  badge: 'Medion Digital Media Pvt. Ltd. • Political PR & Media Wing',
  headingPrefix: 'POLITICAL PR &',
  headingHighlight: 'MEDIA MANAGEMENT',
  subheading:
    'Professional Public Relations, Media Coverage and Digital Communication Services for Politicians and Public Representatives.',
  description:
    'We help political representatives and public offices manage their media presence, communicate their work, document public activities and maintain a professional digital presence.',
  heroImage: '/pr-management/pr-hero.jpg',
  heroImageAlt:
    'Political press conference and media management team briefing covered by journalists and cameras'
};

export const PR_SERVICES = [
  {
    id: 'media-press-relations',
    title: 'Media & Press Relations',
    image: '/pr-management/service-media-press.jpg',
    imageAlt: 'Press conference microphones and journalists during media briefing',
    points: [
      'Press Release Writing',
      'Media Coordination',
      'Press Conference Management',
      'News Media Communication'
    ]
  },
  {
    id: 'social-media-management',
    title: 'Social Media Management',
    image: '/pr-management/service-social-media.jpg',
    imageAlt: 'Digital media team managing Facebook, Instagram, reels, and YouTube schedules',
    points: [
      'Facebook & Instagram Management',
      'Social Media Post Designing',
      'Reels and Short Video Creation',
      'YouTube Channel Management'
    ]
  },
  {
    id: 'video-production-photography',
    title: 'Video Production & Photography',
    image: '/pr-management/service-video-photo.jpg',
    imageAlt: 'Videographer and photographer documenting a public meeting and speech',
    points: [
      'Public Meeting Coverage',
      'Political Event Photography',
      'Speech Recording',
      'Professional Video Editing'
    ]
  },
  {
    id: 'public-relations',
    title: 'Public Relations',
    image: '/pr-management/service-public-relations.jpg',
    imageAlt: 'Public representative interacting with citizens at a community meeting',
    points: [
      'Public Communication',
      'Public Meeting Coordination',
      'Public Grievance Communication',
      'Community Event Documentation'
    ]
  },
  {
    id: 'event-campaign-documentation',
    title: 'Event & Campaign Documentation',
    image: '/pr-management/service-event-rally.jpg',
    imageAlt: 'Public rally and stage address covered with photography and videography',
    points: [
      'Rally Coverage',
      'Public Meeting Coverage',
      'Event Highlights',
      'Photography and Videography'
    ]
  },
  {
    id: 'content-communication',
    title: 'Content & Communication',
    image: '/pr-management/service-content-writing.jpg',
    imageAlt: 'Editorial desk preparing official speeches, press notes, and statements',
    points: [
      'Speech Writing',
      'Press Notes',
      'Official Statements',
      'Website Content Writing'
    ]
  },
  {
    id: 'media-monitoring-reporting',
    title: 'Media Monitoring & Reporting',
    image: '/pr-management/service-media-monitoring.jpg',
    imageAlt: 'Media monitoring workstation displaying news coverage and social analytics charts',
    points: [
      'News Monitoring',
      'Media Coverage Reports',
      'Social Media Analytics',
      'Public Feedback Reports'
    ]
  },
  {
    id: 'digital-presence-management',
    title: 'Digital Presence Management',
    image: '/pr-management/service-digital-presence.jpg',
    imageAlt: 'Official public representative website and search visibility dashboard',
    points: [
      'Official Website Management',
      'Search Engine Optimization (SEO)',
      'Online Reputation Management',
      'Digital Content Management'
    ]
  }
];

export const PR_WHY_CHOOSE = [
  {
    id: 'media-team',
    title: 'Professional Media Team',
    description:
      'Dedicated coordinators, writers, designers, and camera crew experienced in structured public office workflows.'
  },
  {
    id: 'content-production',
    title: 'Creative Content Production',
    description:
      'Consistent social posts, speech notes, official highlights, photography, and edited short-form videos.'
  },
  {
    id: 'digital-support',
    title: 'Complete Digital Media Support',
    description:
      'Unified handling of press coordination, social platforms, official websites, SEO, and online monitoring.'
  },
  {
    id: 'transparent-communication',
    title: 'Transparent Communication',
    description:
      'Clear schedules, organized deliverables, and straightforward reporting with direct coordination.'
  }
];

export const PR_PORTFOLIO_CATEGORIES = [
  'All',
  'Media Coverage',
  'Event Photography',
  'Video Production',
  'Social Media Designs',
  'Press Releases'
];

/**
 * Sample Portfolio Showcase Layout
 * Update image, title, summary, and format below whenever adding live client work.
 */
export const PR_PORTFOLIO_ITEMS = [
  {
    id: 'sample-media-coverage',
    category: 'Media Coverage',
    title: 'Regional Press Briefing & Media Coordination',
    subtitle: 'Sample Layout • Media Relations',
    summary: 'Organized print and digital news outreach with structured press kits and media desk follow-ups.',
    image: '/pr-management/service-media-press.jpg',
    imageAlt: 'Sample layout for press briefing and regional news media coverage'
  },
  {
    id: 'sample-event-photography',
    category: 'Event Photography',
    title: 'Constituency Outreach & Public Meeting Album',
    subtitle: 'Sample Layout • Event Documentation',
    summary: 'On-ground photography capturing citizen interactions, community meetings, and stage highlights.',
    image: '/pr-management/service-public-relations.jpg',
    imageAlt: 'Sample layout for public meeting and community outreach photography'
  },
  {
    id: 'sample-video-production',
    category: 'Video Production',
    title: 'Public Address & Vertical Reels Highlight',
    subtitle: 'Sample Layout • Multi-Cam & Reels Edit',
    summary: 'Crisp speech recordings and vertical social video highlights formatted for Instagram, Facebook, and YouTube.',
    image: '/pr-management/service-video-photo.jpg',
    imageAlt: 'Sample layout for speech recording and political event video production'
  },
  {
    id: 'sample-social-designs',
    category: 'Social Media Designs',
    title: 'Official Social Feed & Initiative Graphics Kit',
    subtitle: 'Sample Layout • Visual Communication',
    summary: 'Clean Hindi and English announcement posts, milestone carousels, and daily schedule graphics.',
    image: '/pr-management/service-social-media.jpg',
    imageAlt: 'Sample layout for political social media post designs and digital campaigns'
  },
  {
    id: 'sample-press-releases',
    category: 'Press Releases',
    title: 'Official Statements & Media Press Note Dossier',
    subtitle: 'Sample Layout • Editorial & Press Notes',
    summary: 'Well-structured press notes, policy summaries, and official remarks formatted for print and digital journalists.',
    image: '/pr-management/service-content-writing.jpg',
    imageAlt: 'Sample layout for official press release writing and speech documentation'
  },
  {
    id: 'sample-rally-highlights',
    category: 'Event Photography',
    title: 'Public Rally & Townhall Highlight Reel Cover',
    subtitle: 'Sample Layout • Campaign Coverage',
    summary: 'Full-day rally documentation combining wide venue stills, stage coverage, and rapid evening social uploads.',
    image: '/pr-management/service-event-rally.jpg',
    imageAlt: 'Sample layout for political rally and townhall campaign coverage'
  }
];

export const SITE = {
  name: 'Shivam Jain',
  firstName: 'Shivam',
  initials: 'SJ',
  heroWordmark: 'portfolio',
  roleLabel: 'Creative Designer',
  tagline: 'Turning Ideas Into Creative Visuals.',
  subtitle: 'Video Editor | Image Editor | Creative Designer',
  instagramHandle: '@shiv4m.ig',
  instagramUrl: 'https://www.instagram.com/shiv4m.ig/',
  email: 'work.shiv4mm@gmail.com',
  mailtoUrl: 'mailto:work.shiv4mm@gmail.com',
  year: 2026,
  lastUpdated: 'December 24, 2026',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/#home' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'tools', label: 'Tools', href: '/#tools' },
  { id: 'services', label: 'Services', href: '/#services' },
  { id: 'work', label: 'My Work', href: '/#work' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
] as const;

export interface ServiceItem {
  id: 'video-editing' | 'image-editing' | 'business-posters' | 'youtube-thumbnails';
  title: string;
  shortTitle: string;
  summary: string;
  details: string[];
  emailSubject: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    shortTitle: 'Video\nEditing',
    summary:
      'Clean cuts, smooth transitions, rhythmic pacing, captions, and visual polish for short-form reels and video content.',
    details: [
      'Reels, shorts, and social video edits',
      'Clean cuts, pacing, and transitions',
      'On-screen text, captions, and basic motion polish',
      'Ready-to-post vertical or widescreen exports',
    ],
    emailSubject: 'Video Editing Inquiry — Shivam Jain',
  },
  {
    id: 'image-editing',
    title: 'Image Editing',
    shortTitle: 'Image\nEditing',
    summary:
      'Balanced color adjustments, clean composition, background cleanup, and eye-catching edits for photos and social visuals.',
    details: [
      'Color, lighting, and tone adjustments',
      'Clean cutouts, framing, and composition',
      'Text overlays and graphic enhancements',
      'Crisp exports for social media and print',
    ],
    emailSubject: 'Image Editing Inquiry — Shivam Jain',
  },
  {
    id: 'business-posters',
    title: 'Business & Shop Posters',
    shortTitle: 'Business &\nShop Posters',
    summary:
      'Clear, promotional poster layouts designed to help local shops, offers, and small businesses stand out online and offline.',
    details: [
      'Shop promotions, offers, and announcement posters',
      'Festival and seasonal campaign graphics',
      'Clear typography and balanced visual hierarchy',
      'Formats suited for WhatsApp, Instagram, or print',
    ],
    emailSubject: 'Business / Shop Poster Inquiry — Shivam Jain',
  },
  {
    id: 'youtube-thumbnails',
    title: 'YouTube Thumbnails',
    shortTitle: 'YouTube\nThumbnails',
    summary:
      'Bold, readable thumbnails with strong focal contrast and clean visual storytelling built to catch attention at small sizes.',
    details: [
      'High-contrast layouts that read cleanly on mobile',
      'Focused subject framing and crisp headlines',
      'Visual themes matched to the video topic',
      'Standard 16:9 high-resolution delivery',
    ],
    emailSubject: 'YouTube Thumbnail Inquiry — Shivam Jain',
  },
];

export interface ToolItem {
  id: 'capcut' | 'canva' | 'adobe-express';
  name: string;
  category: string;
  description: string;
}

export const TOOLS: ToolItem[] = [
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'Video Editing',
    description: 'Cutting, pacing, transitions, captions, and smooth short-form edits.',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Graphic Layout',
    description: 'Promotional posters, social graphics, clean typography, and quick visual layouts.',
  },
  {
    id: 'adobe-express',
    name: 'Adobe Express',
    category: 'Creative Design',
    description: 'Layered image edits, thumbnails, templates, and crisp visual finishing.',
  },
];

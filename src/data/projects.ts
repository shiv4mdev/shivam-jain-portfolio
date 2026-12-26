export type ProjectCategory =
  | 'video-editing'
  | 'image-editing'
  | 'business-posters'
  | 'youtube-thumbnails';

export interface PortfolioProject {
  /** Unique slug/id for React keys and modal state */
  id: string;
  /** Short project title shown below the frame */
  title: string;
  /** Category used by the filter tabs */
  category: ProjectCategory;
  /** 'image' renders <img>, 'video' renders <video> */
  mediaType: 'image' | 'video';
  /** Path inside /public (e.g. '/projects/sample-poster.jpg') or external URL */
  src: string;
  /** Optional poster frame image shown before a video plays */
  poster?: string;
  /** Short, honest description of what was created */
  description: string;
  /** Optional tools used (e.g. ['Canva', 'Adobe Express']) */
  tools?: string[];
  /** Optional year or month label */
  date?: string;
}

export const PROJECT_CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'video-editing', label: 'Video Editing' },
  { id: 'image-editing', label: 'Image Editing' },
  { id: 'business-posters', label: 'Posters' },
  { id: 'youtube-thumbnails', label: 'Thumbnails' },
];

/**
 * Gallery showcase frames displayed while no projects are uploaded yet.
 * These are category placeholders — NOT fake projects or client work.
 */
export const GALLERY_PLACEHOLDERS: {
  id: ProjectCategory;
  label: string;
  hint: string;
  aspectLabel: string;
}[] = [
  {
    id: 'video-editing',
    label: 'Video Editing',
    hint: 'Reels, cuts & motion edits will appear here.',
    aspectLabel: 'Video Slot',
  },
  {
    id: 'image-editing',
    label: 'Image Editing',
    hint: 'Retouched visuals & creative edits will appear here.',
    aspectLabel: 'Image Slot',
  },
  {
    id: 'business-posters',
    label: 'Business & Shop Posters',
    hint: 'Promotional shop & offer posters will appear here.',
    aspectLabel: 'Poster Slot',
  },
  {
    id: 'youtube-thumbnails',
    label: 'YouTube Thumbnails',
    hint: 'High-contrast video thumbnails will appear here.',
    aspectLabel: 'Thumbnail Slot',
  },
];

/**
 * Add your real images and videos here whenever you're ready!
 *
 * Steps:
 * 1. Drop your image or video file into `public/projects/` (e.g. `public/projects/shop-offer.jpg`).
 * 2. Uncomment and edit an entry below:
 *
 * {
 *   id: 'shop-offer-poster',
 *   title: 'Local Shop Offer Poster',
 *   category: 'business-posters',
 *   mediaType: 'image',
 *   src: '/projects/shop-offer.jpg',
 *   description: 'Promotional poster created in Canva for a seasonal offer.',
 *   tools: ['Canva'],
 *   date: '2026',
 * }
 *
 * The gallery grid, category filters, and lightbox viewer will activate automatically!
 */
export const PROJECTS: PortfolioProject[] = [];

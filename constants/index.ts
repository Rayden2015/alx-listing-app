// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.example.com';

// UI Text Constants
export const APP_TITLE = 'ALX Listing App';
export const APP_DESCRIPTION = 'Find and book unique properties around the world';

// Button Text
export const BUTTON_LABELS = {
  BOOK_NOW: 'Book Now',
  VIEW_DETAILS: 'View Details',
  LEARN_MORE: 'Learn More',
  CONTACT_HOST: 'Contact Host',
};

// Navigation Links
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Listings', href: '/listings' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

// Property Types
export const PROPERTY_TYPES = [
  'Apartment',
  'House',
  'Villa',
  'Cottage',
  'Cabin',
  'Studio',
];

// Filter Options
export const PRICE_RANGES = [
  { label: 'Under $100', min: 0, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: '$200 - $500', min: 200, max: 500 },
  { label: 'Over $500', min: 500, max: Infinity },
];


import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

// ============================================================================
// REACT-18 SAFE INLINE SVG ICON COMPONENTS (ZERO EXTERNAL VERSION MISMATCH)
// ============================================================================

const makeIcon = (paths) => ({ className = 'w-4 h-4', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {paths}
  </svg>
);

const AlertCircle = makeIcon(<><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></>);
const AlertTriangle = makeIcon(<><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>);
const ArrowDown = makeIcon(<><line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" /></>);
const ArrowRight = makeIcon(<><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>);
const ArrowUp = makeIcon(<><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></>);
const Award = makeIcon(<><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></>);
const BarChart3 = makeIcon(<><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></>);
const BedDouble = makeIcon(<><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" /><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" /><path d="M12 4v6" /><path d="M2 18h20" /></>);
const Bike = makeIcon(<><circle cx="18.5" cy="17.5" r="3.5" /><circle cx="5.5" cy="17.5" r="3.5" /><circle cx="15" cy="5" r="1" /><path d="M12 17.5V14l-3-3 4-3 2 3h2" /></>);
const BookOpen = makeIcon(<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>);
const Bus = makeIcon(<><path d="M8 6v6" /><path d="M15 6v6" /><path d="M2 12h19.6" /><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /><circle cx="7" cy="18" r="2" /><path d="M9 18h5" /><circle cx="16" cy="18" r="2" /></>);
const Calendar = makeIcon(<><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>);
const Car = makeIcon(<><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" /></>);
const Check = makeIcon(<polyline points="20 6 9 17 4 12" />);
const CheckCircle2 = makeIcon(<><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>);
const Clock = makeIcon(<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>);
const Cloud = makeIcon(<><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" /></>);
const Compass = makeIcon(<><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></>);
const Copy = makeIcon(<><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>);
const Download = makeIcon(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></>);
const Edit3 = makeIcon(<><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></>);
const ExternalLink = makeIcon(<><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>);
const Eye = makeIcon(<><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>);
const Footprints = makeIcon(<><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" /><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" /></>);
const HomeIcon = makeIcon(<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>);
const Link2 = makeIcon(<><path d="M9 17H7A5 5 0 0 1 7 7h2" /><path d="M15 7h2a5 5 0 1 1 0 10h-2" /><line x1="8" y1="12" x2="16" y2="12" /></>);
const LocateFixed = makeIcon(<><line x1="2" y1="12" x2="5" y2="12" /><line x1="19" y1="12" x2="22" y2="12" /><line x1="12" y1="2" x2="12" y2="5" /><line x1="12" y1="19" x2="12" y2="22" /><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /></>);
const Lock = makeIcon(<><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>);
const LogIn = makeIcon(<><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" /></>);
const Mail = makeIcon(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>);
const MapIcon = makeIcon(<><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" /></>);
const MapPin = makeIcon(<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>);
const Phone = makeIcon(<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />);
const PieChart = makeIcon(<><path d="M21.21 15.89A10 10 0 1 1 8 2.83" /><path d="M22 12A10 10 0 0 0 12 2v10z" /></>);
const Plane = makeIcon(<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />);
const Plus = makeIcon(<><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>);
const Receipt = makeIcon(<><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 17.5v-11" /></>);
const RefreshCw = makeIcon(<><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>);
const RotateCcw = makeIcon(<><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></>);
const Share2 = makeIcon(<><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></>);
const ShoppingBag = makeIcon(<><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></>);
const SlidersHorizontal = makeIcon(<><line x1="21" y1="4" x2="14" y2="4" /><line x1="10" y1="4" x2="3" y2="4" /><line x1="21" y1="12" x2="12" y2="12" /><line x1="8" y1="12" x2="3" y2="12" /><line x1="21" y1="20" x2="16" y2="20" /><line x1="12" y1="20" x2="3" y2="20" /><line x1="14" y1="2" x2="14" y2="6" /><line x1="8" y1="10" x2="8" y2="14" /><line x1="16" y1="18" x2="16" y2="22" /></>);
const Sparkles = makeIcon(<><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></>);
const Tag = makeIcon(<><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" /><path d="M7 7h.01" /></>);
const Ticket = makeIcon(<><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M13 5v2" /><path d="M13 17v2" /><path d="M13 11v2" /></>);
const Train = makeIcon(<><rect x="4" y="3" width="16" height="16" rx="2" /><path d="M4 11h16" /><path d="M12 3v8" /><path d="m8 19-2 3" /><path d="m18 22-2-3" /><path d="M8 15h.01" /><path d="M16 15h.01" /></>);
const Trash2 = makeIcon(<><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></>);
const Undo2 = makeIcon(<><path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" /></>);
const Unlock = makeIcon(<><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" /></>);
const Upload = makeIcon(<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></>);
const UserMinus = makeIcon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="22" y1="11" x2="16" y2="11" /></>);
const Users = makeIcon(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>);
const Utensils = makeIcon(<><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></>);
const Wallet = makeIcon(<><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></>);
const X = makeIcon(<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>);

// ============================================================================
// CONSTANTS & DETERMINISTIC HELPERS
// ============================================================================

const AVATAR_PRESETS = [
  { id: 'av1', emoji: '🎒', label: 'Backpacker', bg: 'bg-indigo-600' },
  { id: 'av2', emoji: '🧭', label: 'Navigator', bg: 'bg-teal-600' },
  { id: 'av3', emoji: '📸', label: 'Explorer', bg: 'bg-emerald-600' },
  { id: 'av4', emoji: '🏍️', label: 'Rider', bg: 'bg-amber-600' },
  { id: 'av5', emoji: '🍜', label: 'Foodie', bg: 'bg-rose-600' },
  { id: 'av6', emoji: '⛰️', label: 'Hiker', bg: 'bg-sky-600' },
  { id: 'av7', emoji: '🎧', label: 'Vibe', bg: 'bg-purple-600' },
  { id: 'av8', emoji: '👑', label: 'Captain', bg: 'bg-slate-800' },
];

const TRAVEL_MODES = [
  { id: 'train', label: 'Train', icon: Train },
  { id: 'cab', label: 'Car / Cab', icon: Car },
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'flight', label: 'Flight', icon: Plane },
  { id: 'bike', label: 'Bike / 2W', icon: Bike },
  { id: 'walking', label: 'Walking', icon: Footprints },
];

const EXPENSE_CATEGORIES = [
  { id: 'stay', label: 'Stay', icon: BedDouble, color: 'bg-indigo-600', pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/80' },
  { id: 'food', label: 'Food', icon: Utensils, color: 'bg-emerald-600', pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/80' },
  { id: 'transport', label: 'Transport', icon: Car, color: 'bg-amber-500', pill: 'bg-amber-50 text-amber-800 border-amber-200/80' },
  { id: 'activities', label: 'Activities', icon: Compass, color: 'bg-purple-600', pill: 'bg-purple-50 text-purple-700 border-purple-200/80' },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag, color: 'bg-rose-500', pill: 'bg-rose-50 text-rose-700 border-rose-200/80' },
  { id: 'other', label: 'Other', icon: Tag, color: 'bg-slate-600', pill: 'bg-slate-100 text-slate-700 border-slate-200/80' },
];

const CITY_GUIDES = {
  delhi: {
    travelEstimate: 'Origin Hub • Metro & Rail Gateway (NDLS)',
    spots: [
      { name: 'India Gate & Kartavya Path', tag: 'Monument', pricePerPerson: 0, priceLabel: 'Free' },
      { name: 'Humayun’s Tomb', tag: 'UNESCO Heritage', pricePerPerson: 40, priceLabel: '₹40 / person' },
      { name: 'Qutub Minar Complex', tag: 'Architecture', pricePerPerson: 40, priceLabel: '₹40 / person' },
    ],
    activities: [
      { name: 'Old Delhi Heritage Rickshaw & Food Walk', duration: '3 hrs', pricePerPerson: 850 },
      { name: 'Red Fort Sound & Light Show', duration: '1.5 hrs', pricePerPerson: 150 },
    ],
  },
  jaipur: {
    travelEstimate: '~4.5 hrs (280 km from Delhi via Shatabdi / Vande Bharat)',
    spots: [
      { name: 'Amer Fort & Sheesh Mahal', tag: 'Hilltop Fort', pricePerPerson: 100, priceLabel: '₹100 / person' },
      { name: 'Hawa Mahal (Palace of Winds)', tag: 'Landmark', pricePerPerson: 50, priceLabel: '₹50 / person' },
      { name: 'Nahargarh Fort Sunset Point', tag: 'Viewpoint', pricePerPerson: 50, priceLabel: '₹50 / person' },
    ],
    activities: [
      { name: 'Amer Fort Gypsy Jeep Ride & Guided Tour', duration: '2.5 hrs', pricePerPerson: 550 },
      { name: 'Chokhi Dhani Cultural Village & Royal Thali', duration: '4 hrs', pricePerPerson: 800 },
      { name: 'Hot Air Balloon Sunrise Flight', duration: '1 hr', pricePerPerson: 12000 },
    ],
  },
  ajmer: {
    travelEstimate: '~2 hrs (135 km from Jaipur via NH48 Cab)',
    spots: [
      { name: 'Ajmer Sharif Dargah', tag: 'Spiritual', pricePerPerson: 0, priceLabel: 'Free' },
      { name: 'Ana Sagar Lake Promenade', tag: 'Lakefront', pricePerPerson: 0, priceLabel: 'Free' },
      { name: 'Adhai Din Ka Jhonpra', tag: 'Heritage', pricePerPerson: 25, priceLabel: '₹25 / person' },
    ],
    activities: [
      { name: 'Ana Sagar Lake Boating', duration: '45 mins', pricePerPerson: 250 },
      { name: 'Taragarh Hill Fort Sunset Trek', duration: '2 hrs', pricePerPerson: 300 },
    ],
  },
  pushkar: {
    travelEstimate: '~35 mins (15 km from Ajmer across Nag Pahar)',
    spots: [
      { name: 'Pushkar Sacred Lake & 52 Ghats', tag: 'Ghats', pricePerPerson: 0, priceLabel: 'Free' },
      { name: 'Jagatpita Brahma Mandir', tag: 'Temple', pricePerPerson: 0, priceLabel: 'Free' },
      { name: 'Savitri Mata Hilltop Temple', tag: 'Viewpoint', pricePerPerson: 0, priceLabel: 'Free' },
    ],
    activities: [
      { name: 'Thar Dunes Sunset Camel Safari & Folk Music', duration: '2.5 hrs', pricePerPerson: 750 },
      { name: 'Savitri Temple Cable Car Ropeway', duration: '30 mins', pricePerPerson: 170 },
      { name: 'ATV Quad Biking in Sand Dunes', duration: '45 mins', pricePerPerson: 900 },
    ],
  },
  udaipur: {
    travelEstimate: '~5.5 hrs (275 km from Pushkar via Volvo Bus)',
    spots: [
      { name: 'Udaipur City Palace Museum', tag: 'Royal Palace', pricePerPerson: 350, priceLabel: '₹350 / person' },
      { name: 'Saheliyon-ki-Bari Gardens', tag: 'Gardens', pricePerPerson: 30, priceLabel: '₹30 / person' },
      { name: 'Bagore Ki Haveli Waterfront', tag: 'Heritage', pricePerPerson: 100, priceLabel: '₹100 / person' },
    ],
    activities: [
      { name: 'Lake Pichola Sunset Boat Ride', duration: '1 hr', pricePerPerson: 500 },
      { name: 'Karni Mata Ropeway Cable Car', duration: '45 mins', pricePerPerson: 160 },
      { name: 'Bagore Ki Haveli Folk Dance Show', duration: '1 hr', pricePerPerson: 150 },
    ],
  },
  bengaluru: {
    travelEstimate: 'Origin Hub • Highway Gateway',
    spots: [
      { name: 'Cubbon Park & Library', tag: 'Nature', pricePerPerson: 0, priceLabel: 'Free' },
      { name: 'Lalbagh Botanical Glasshouse', tag: 'Botanical', pricePerPerson: 30, priceLabel: '₹30 / person' },
      { name: 'Bangalore Palace', tag: 'Architecture', pricePerPerson: 240, priceLabel: '₹240 / person' },
    ],
    activities: [
      { name: 'Nandi Hills Sunrise Cycling Ride', duration: '4 hrs', pricePerPerson: 650 },
      { name: 'VV Puram Food Street Tasting', duration: '2 hrs', pricePerPerson: 500 },
    ],
  },
  madikeri: {
    travelEstimate: '~5.5 hrs (255 km scenic drive from Bengaluru)',
    spots: [
      { name: 'Abbey Falls Coffee Estate Trail', tag: 'Waterfall', pricePerPerson: 30, priceLabel: '₹30 / person' },
      { name: 'Raja’s Seat Sunset Garden', tag: 'Viewpoint', pricePerPerson: 20, priceLabel: '₹20 / person' },
      { name: 'Madikeri Fort & Museum', tag: 'Heritage', pricePerPerson: 0, priceLabel: 'Free' },
    ],
    activities: [
      { name: 'Guided Arabica Coffee Plantation Walk', duration: '1.5 hrs', pricePerPerson: 300 },
      { name: 'Dubare River Rafting & Elephant Camp', duration: '3 hrs', pricePerPerson: 850 },
    ],
  },
  virajpet: {
    travelEstimate: '~50 mins (32 km estate ride from Madikeri)',
    spots: [
      { name: 'Chelavara Falls', tag: 'Waterfall', pricePerPerson: 20, priceLabel: '₹20 / person' },
      { name: 'Kabbe Hills Mist Viewpoint', tag: 'Hills', pricePerPerson: 0, priceLabel: 'Free' },
    ],
    activities: [
      { name: 'Tadiandamol Peak Guided Trek', duration: '5 hrs', pricePerPerson: 600 },
      { name: 'Coorg Off-Road 4x4 Jeep Safari', duration: '2 hrs', pricePerPerson: 950 },
    ],
  },
};

const getStopLocalGuide = (cityName) => {
  const clean = (cityName || 'Destination').trim();
  const key = clean.toLowerCase();
  if (CITY_GUIDES[key]) return CITY_GUIDES[key];
  return {
    travelEstimate: 'Flexible transit leg • Confirm departure window with group',
    spots: [
      { name: `${clean} Central Heritage Square`, tag: 'Landmark', pricePerPerson: 50, priceLabel: '₹50 / person' },
      { name: `${clean} Scenic Sunset Viewpoint`, tag: 'Viewpoint', pricePerPerson: 0, priceLabel: 'Free' },
    ],
    activities: [
      { name: `${clean} Guided Walking & Food Tour`, duration: '2.5 hrs', pricePerPerson: 600 },
      { name: 'Local Sightseeing Excursion', duration: '2 hrs', pricePerPerson: 750 },
    ],
  };
};

const NEARBY_CATEGORIES = [
  { id: 'attractions', label: 'Top Places', query: 'tourist attractions' },
  { id: 'activities', label: 'Activities', query: 'things to do outdoor activities' },
  { id: 'food', label: 'Local Food', query: 'popular restaurants cafes' },
  { id: 'stays', label: 'Stays', query: 'hotels resorts' },
];

const CITY_COORDS = [
  { key: 'delhi', label: 'New Delhi', lat: 28.6139, lng: 77.209 },
  { key: 'jaipur', label: 'Jaipur', lat: 26.9124, lng: 75.7873 },
  { key: 'ajmer', label: 'Ajmer', lat: 26.4499, lng: 74.6399 },
  { key: 'pushkar', label: 'Pushkar', lat: 26.4897, lng: 74.5511 },
  { key: 'udaipur', label: 'Udaipur', lat: 24.5854, lng: 73.7125 },
  { key: 'bengaluru', label: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
  { key: 'madikeri', label: 'Madikeri (Coorg)', lat: 12.4244, lng: 75.7382 },
  { key: 'virajpet', label: 'Virajpet (Coorg)', lat: 12.1945, lng: 75.8041 },
];

const getLiveNearbyRecommendations = (lat, lng) => {
  let closest = null;
  let minDist = Infinity;
  CITY_COORDS.forEach((c) => {
    const dLat = (c.lat - lat) * 111;
    const dLng = (c.lng - lng) * 111 * Math.cos((lat * Math.PI) / 180);
    const dist = Math.sqrt(dLat * dLat + dLng * dLng);
    if (dist < minDist) {
      minDist = dist;
      closest = c;
    }
  });

  if (closest && minDist <= 120) {
    const guide = getStopLocalGuide(closest.key);
    return {
      areaLabel: `${closest.label} Area`,
      spots: guide.spots.map((s, idx) => ({ ...s, distance: `${(0.9 + idx * 1.4).toFixed(1)} km away` })),
      activities: guide.activities.map((a, idx) => ({ ...a, distance: `${(1.2 + idx * 1.8).toFixed(1)} km away` })),
    };
  }

  return {
    areaLabel: `Near ${lat.toFixed(3)}, ${lng.toFixed(3)}`,
    spots: [
      { name: 'Nearby Landmark & City Park', tag: 'Sightseeing', pricePerPerson: 0, priceLabel: 'Free', distance: '0.8 km away' },
      { name: 'Local Heritage Museum / Gallery', tag: 'Culture', pricePerPerson: 100, priceLabel: '₹100 / person', distance: '1.9 km away' },
      { name: 'Popular Sunset Viewpoint', tag: 'Viewpoint', pricePerPerson: 50, priceLabel: '₹50 / person', distance: '3.2 km away' },
    ],
    activities: [
      { name: 'Guided Local Street Food & Heritage Walk', duration: '2.5 hrs', pricePerPerson: 650, distance: '1.1 km away' },
      { name: 'Half-Day Local Cab Sightseeing Loop', duration: '4 hrs', pricePerPerson: 800, distance: '0.5 km pickup' },
    ],
  };
};

// ============================================================================
// REAL-TIME CROSS-DEVICE CLOUD SYNC + URL PAYLOAD CODEC
// ============================================================================

const CLOUD_SYNC_BASE = 'https://jsonblob.com/api/jsonBlob';

const createCloudTripBlob = async (tripObj) => {
  try {
    const res = await fetch(CLOUD_SYNC_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(tripObj),
    });
    if (!res.ok) return null;
    const xBlob = res.headers.get('X-jsonblob') || res.headers.get('x-jsonblob');
    const loc = res.headers.get('Location') || res.headers.get('location') || '';
    const extracted = (xBlob || loc.split('/').pop() || '').trim();
    return extracted || null;
  } catch {
    return null;
  }
};

const fetchCloudTripBlob = async (blobId) => {
  try {
    if (!blobId) return null;
    const res = await fetch(`${CLOUD_SYNC_BASE}/${encodeURIComponent(blobId)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !data.joinCode || !Array.isArray(data.members)) return null;
    return data;
  } catch {
    return null;
  }
};

const updateCloudTripBlob = async (blobId, tripObj) => {
  try {
    if (!blobId) return false;
    const res = await fetch(`${CLOUD_SYNC_BASE}/${encodeURIComponent(blobId)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(tripObj),
    });
    return res.ok;
  } catch {
    return false;
  }
};

// Deterministic merge of two versions of the same trip so concurrent joins/edits never overwrite
const mergeTripStates = (localTrip, remoteTrip) => {
  if (!localTrip) return remoteTrip;
  if (!remoteTrip) return localTrip;

  const memberMap = new Map();
  const findExistingKey = (m) => {
    if (memberMap.has(m.id)) return m.id;
    const g = (m.gmail || '').trim().toLowerCase();
    const p = (m.phone || '').replace(/\D/g, '');
    for (const [k, existing] of memberMap.entries()) {
      if (g && (existing.gmail || '').trim().toLowerCase() === g) return k;
      if (p && existing.phone && existing.phone.replace(/\D/g, '') === p) return k;
    }
    return null;
  };

  (localTrip.members || []).forEach((m) => {
    memberMap.set(m.id, { ...m });
  });

  (remoteTrip.members || []).forEach((rm) => {
    const matchKey = findExistingKey(rm);
    if (!matchKey) {
      memberMap.set(rm.id, { ...rm });
    } else {
      const existing = memberMap.get(matchKey);
      memberMap.set(matchKey, {
        ...existing,
        ...rm,
        id: existing.id,
        role: existing.role === 'admin' || rm.role === 'admin' ? 'admin' : 'member',
        joinDay: Math.min(Number(existing.joinDay) || 1, Number(rm.joinDay) || 1),
        exitDay: rm.exitDay !== null && rm.exitDay !== undefined ? rm.exitDay : existing.exitDay,
        joinedAt: existing.joinedAt || rm.joinedAt,
      });
    }
  });

  const mergedMembers = Array.from(memberMap.values());

  const expenseMap = new Map();
  (localTrip.expenses || []).forEach((e) => expenseMap.set(e.id, e));
  (remoteTrip.expenses || []).forEach((e) => {
    if (!expenseMap.has(e.id) || (remoteTrip.updatedAt || 0) >= (localTrip.updatedAt || 0)) {
      expenseMap.set(e.id, e);
    }
  });
  const mergedExpenses = Array.from(expenseMap.values());

  const useRemoteMeta = (remoteTrip.updatedAt || 0) > (localTrip.updatedAt || 0);

  return {
    ...(useRemoteMeta ? remoteTrip : localTrip),
    id: localTrip.id || remoteTrip.id,
    syncBlobId: localTrip.syncBlobId || remoteTrip.syncBlobId || null,
    mode: mergedMembers.length > 1 ? 'group' : (useRemoteMeta ? remoteTrip.mode : localTrip.mode),
    members: mergedMembers,
    expenses: mergedExpenses,
    updatedAt: Math.max(localTrip.updatedAt || 0, remoteTrip.updatedAt || 0),
  };
};

const encodeTripPayload = (trip) => {
  try {
    const compact = {
      id: trip.id,
      syncBlobId: trip.syncBlobId || null,
      mode: trip.mode,
      name: trip.name,
      joinCode: trip.joinCode,
      currency: trip.currency,
      totalDays: trip.totalDays,
      startDate: trip.startDate,
      endDate: trip.endDate,
      budgetPaise: trip.budgetPaise,
      status: trip.status,
      updatedAt: trip.updatedAt || Date.now(),
      members: trip.members,
      stops: trip.stops,
      expenses: (trip.expenses || []).map((e) => ({
        id: e.id,
        title: e.title,
        amountPaise: e.amountPaise,
        category: e.category,
        day: e.day,
        paidBy: e.paidBy,
        isFixedCost: e.isFixedCost,
        splitType: e.splitType,
        sharesPaise: e.sharesPaise,
      })),
    };
    const json = JSON.stringify(compact);
    const utf8Bytes = new TextEncoder().encode(json);
    let binary = '';
    for (let i = 0; i < utf8Bytes.length; i++) {
      binary += String.fromCharCode(utf8Bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
};

const decodeTripPayload = (encoded) => {
  try {
    if (!encoded) return null;
    let b64 = encoded.trim().replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);
    if (!parsed || !parsed.joinCode || !Array.isArray(parsed.members)) return null;
    return {
      ...parsed,
      id: parsed.id || `trip-shared-${parsed.joinCode}`,
      syncBlobId: parsed.syncBlobId || null,
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
      stops: Array.isArray(parsed.stops) ? parsed.stops : [],
    };
  } catch {
    return null;
  }
};

const parseInviteFromRaw = (raw) => {
  const trimmed = (raw || '').trim();
  if (!trimmed) return { code: '', blobId: null, sharedTrip: null };

  try {
    if (trimmed.includes('://') || trimmed.includes('?') || trimmed.includes('join=')) {
      const normalizedUrl = trimmed.startsWith('http')
        ? trimmed
        : `https://tripsplit.app/${trimmed.replace(/^[/?]+/, '?')}`;
      const u = new URL(normalizedUrl);
      const code = (u.searchParams.get('join') || '').trim().toUpperCase();
      const blobId = (u.searchParams.get('b') || '').trim() || null;
      const p = u.searchParams.get('p') || '';
      const sharedTrip = decodeTripPayload(p);
      if (sharedTrip && blobId && !sharedTrip.syncBlobId) {
        sharedTrip.syncBlobId = blobId;
      }
      return {
        code: code || (sharedTrip?.joinCode || '').toUpperCase(),
        blobId: blobId || sharedTrip?.syncBlobId || null,
        sharedTrip,
      };
    }
  } catch {
    // Fallback regex
  }

  const joinMatch = trimmed.match(/[?&]join=([a-zA-Z0-9_-]+)/i);
  const blobMatch = trimmed.match(/[?&]b=([a-zA-Z0-9_-]+)/i);
  const payloadMatch = trimmed.match(/[?&]p=([a-zA-Z0-9_-]+)/i);
  const sharedTrip = payloadMatch ? decodeTripPayload(payloadMatch[1]) : null;
  const blobId = (blobMatch ? blobMatch[1] : sharedTrip?.syncBlobId) || null;
  if (sharedTrip && blobId && !sharedTrip.syncBlobId) {
    sharedTrip.syncBlobId = blobId;
  }
  const code = joinMatch
    ? joinMatch[1].toUpperCase()
    : sharedTrip?.joinCode?.toUpperCase() || trimmed.toUpperCase();

  return { code, blobId, sharedTrip };
};

const isValidGmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test((email || '').trim());

const normalizePhone = (raw) => (raw || '').replace(/\D/g, '');

const isValidPhone = (phone) => {
  const digits = normalizePhone(phone);
  return digits.length >= 10 && digits.length <= 15;
};

const formatPhoneNice = (phone) => {
  const trimmed = (phone || '').trim();
  const digits = normalizePhone(trimmed);
  if (digits.length === 10) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  return trimmed.startsWith('+') ? trimmed : `+${digits}`;
};

const normalizeTagName = (rawTag, fallback = 'traveller') => {
  const cleaned = (rawTag || '')
    .trim()
    .replace(/^@+/, '')
    .replace(/[^a-zA-Z0-9_]/g, '_')
    .toLowerCase();
  const base = cleaned || fallback.trim().toLowerCase().replace(/[^a-z0-9]/g, '') || 'traveller';
  return `@${base}`;
};

const formatCurrency = (paise, symbol = '₹') => {
  const safe = Number.isFinite(paise) ? paise : 0;
  const absPaise = Math.abs(Math.round(safe));
  const rupees = Math.floor(absPaise / 100);
  const rem = absPaise % 100;
  const sign = safe < 0 ? '-' : '';
  const formatted = rupees.toLocaleString('en-IN');
  return rem === 0 ? `${sign}${symbol}${formatted}` : `${sign}${symbol}${formatted}.${String(rem).padStart(2, '0')}`;
};

const formatTripDayDate = (startDateStr, dayNum) => {
  if (!startDateStr) return `Day ${dayNum}`;
  const base = new Date(`${startDateStr}T00:00:00`);
  if (isNaN(base.getTime())) return `Day ${dayNum}`;
  base.setDate(base.getDate() + (dayNum - 1));
  return base.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

const formatJoinedTime = (iso) => {
  if (!iso) return 'Trip Launch';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return 'Trip Launch';
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) +
    ' · ' +
    d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

const computeEqualSplitPaise = (totalPaise, participantIds, payerId) => {
  if (!Array.isArray(participantIds) || participantIds.length === 0) return {};
  const uniqueIds = [...new Set(participantIds)];
  const count = uniqueIds.length;
  const base = Math.floor(totalPaise / count);
  const rem = totalPaise - base * count;

  const ordered = [...uniqueIds];
  const payerIdx = ordered.indexOf(payerId);
  if (payerIdx > 0) {
    ordered.splice(payerIdx, 1);
    ordered.unshift(payerId);
  }

  const shares = {};
  ordered.forEach((id, idx) => {
    shares[id] = base + (idx < rem ? 1 : 0);
  });
  return shares;
};

const copyTextSafely = async (text) => {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
};

const computeTripFinancials = (trip) => {
  const memberStats = {};
  (trip.members || []).forEach((m) => {
    memberStats[m.id] = { ...m, paidPaise: 0, consumedPaise: 0, netPaise: 0 };
  });

  const categoryTotalsPaise = {};
  EXPENSE_CATEGORIES.forEach((c) => {
    categoryTotalsPaise[c.id] = 0;
  });

  const dayTotalsPaise = {};
  for (let d = 1; d <= (trip.totalDays || 1); d++) {
    dayTotalsPaise[d] = 0;
  }

  let totalTripPaise = 0;
  const rawPairwiseDebts = [];

  (trip.expenses || []).forEach((exp) => {
    const amt = Number(exp.amountPaise) || 0;
    totalTripPaise += amt;
    categoryTotalsPaise[exp.category] = (categoryTotalsPaise[exp.category] || 0) + amt;
    dayTotalsPaise[exp.day] = (dayTotalsPaise[exp.day] || 0) + amt;

    if (memberStats[exp.paidBy]) {
      memberStats[exp.paidBy].paidPaise += amt;
    }

    Object.entries(exp.sharesPaise || {}).forEach(([mId, share]) => {
      const s = Number(share) || 0;
      if (memberStats[mId]) {
        memberStats[mId].consumedPaise += s;
        if (mId !== exp.paidBy && s > 0) {
          rawPairwiseDebts.push({
            from: mId,
            to: exp.paidBy,
            amountPaise: s,
            expenseTitle: exp.title,
          });
        }
      }
    });
  });

  Object.values(memberStats).forEach((st) => {
    st.netPaise = st.paidPaise - st.consumedPaise;
  });

  const debtors = [];
  const creditors = [];
  Object.values(memberStats).forEach((st) => {
    if (st.netPaise < 0) debtors.push({ id: st.id, name: st.name, amountPaise: Math.abs(st.netPaise) });
    else if (st.netPaise > 0) creditors.push({ id: st.id, name: st.name, amountPaise: st.netPaise });
  });

  debtors.sort((a, b) => b.amountPaise - a.amountPaise);
  creditors.sort((a, b) => b.amountPaise - a.amountPaise);

  const simplifiedTransfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const d = debtors[i];
    const c = creditors[j];
    const settle = Math.min(d.amountPaise, c.amountPaise);
    if (settle > 0) {
      simplifiedTransfers.push({
        fromId: d.id,
        fromName: d.name,
        toId: c.id,
        toName: c.name,
        amountPaise: settle,
      });
    }
    d.amountPaise -= settle;
    c.amountPaise -= settle;
    if (d.amountPaise === 0) i++;
    if (c.amountPaise === 0) j++;
  }

  return {
    memberStats,
    totalTripPaise,
    categoryTotalsPaise,
    dayTotalsPaise,
    rawPairwiseDebts,
    simplifiedTransfers,
  };
};

const analyzeMidTripExit = (trip, memberId, exitDay) => {
  if (!trip || !Array.isArray(trip.members) || !Array.isArray(trip.expenses)) return [];
  const leavingMember = trip.members.find((m) => m.id === memberId);
  if (!leavingMember) return [];

  const numericExitDay = Number(exitDay);
  const impacted = [];

  trip.expenses.forEach((exp) => {
    const expDay = Number(exp.day) || 1;
    const oldShares = exp.sharesPaise && typeof exp.sharesPaise === 'object' ? { ...exp.sharesPaise } : {};
    const totalAmt = Number(exp.amountPaise) || 0;

    if (expDay > numericExitDay && Object.prototype.hasOwnProperty.call(oldShares, memberId)) {
      const leavingOldShare = Number(oldShares[memberId]) || 0;
      const remainingIds = Object.keys(oldShares).filter((id) => id !== memberId);
      const isLeaverPayer = exp.paidBy === memberId;

      let newShares = {};
      let nextSplitType = exp.splitType;
      let edgeNote = '';

      if (remainingIds.length > 0) {
        if (exp.splitType === 'exact') {
          const remSum = remainingIds.reduce((acc, id) => acc + (Number(oldShares[id]) || 0), 0);
          if (remSum > 0) {
            let allocated = 0;
            remainingIds.forEach((id, idx) => {
              if (idx === remainingIds.length - 1) {
                newShares[id] = totalAmt - allocated;
              } else {
                const scaled = Math.round(((Number(oldShares[id]) || 0) / remSum) * totalAmt);
                newShares[id] = scaled;
                allocated += scaled;
              }
            });
          } else {
            newShares = computeEqualSplitPaise(totalAmt, remainingIds, exp.paidBy);
          }
        } else {
          newShares = computeEqualSplitPaise(totalAmt, remainingIds, exp.paidBy);
        }

        if (isLeaverPayer) {
          nextSplitType = 'rest';
          edgeNote = `${leavingMember.name} paid upfront—reimbursement credit preserved while removing consumed share.`;
        }
      } else {
        const activeFallback = trip.members
          .filter(
            (m) =>
              m.id !== memberId &&
              m.joinDay <= expDay &&
              (m.exitDay === null || m.exitDay >= expDay)
          )
          .map((m) => m.id);

        if (activeFallback.length > 0) {
          newShares = computeEqualSplitPaise(totalAmt, activeFallback, exp.paidBy);
          if (isLeaverPayer) nextSplitType = 'rest';
          edgeNote = 'Reassigned from sole participant to remaining active members on that day.';
        } else {
          newShares = { [exp.paidBy]: totalAmt };
          edgeNote = 'No other active members available; kept intact without division error.';
        }
      }

      impacted.push({
        expenseId: exp.id,
        title: exp.title,
        day: expDay,
        category: exp.category,
        isFixedCost: !!exp.isFixedCost,
        amountPaise: totalAmt,
        paidBy: exp.paidBy,
        isLeaverPayer,
        oldSharesPaise: oldShares,
        newSharesPaise: newShares,
        nextSplitType,
        leavingOldSharePaise: leavingOldShare,
        edgeNote,
      });
    }
  });

  return impacted.sort((a, b) => a.day - b.day);
};

// ============================================================================
// SAMPLE WORKSPACES (AVAILABLE VIA JOIN CODE OR YOUR SAVED GROUPS)
// ============================================================================

const INITIAL_WORKSPACE = {
  activeTripId: 'trip-raj-2026',
  activeUserId: 'm1',
  hasEnteredWorkspace: false,
  trips: {
    'trip-raj-2026': {
      id: 'trip-raj-2026',
      syncBlobId: null,
      mode: 'group',
      name: 'Rajasthan Heritage & Lakes Expedition',
      joinCode: 'RAJ202',
      currency: '₹',
      totalDays: 6,
      startDate: '2026-12-10',
      endDate: '2026-12-15',
      budgetPaise: 2000000,
      status: 'active',
      updatedAt: 1733600000000,
      members: [
        { id: 'm1', name: 'Aman Sharma', gmail: 'aman.sharma@gmail.com', phone: '+91 98765 43210', authMethod: 'gmail', tagName: '@aman_lead', avatarEmoji: '👑', role: 'admin', joinDay: 1, exitDay: null, avatarColor: 'bg-indigo-600', joinedVia: 'Trip Host' },
        { id: 'm2', name: 'Riya Verma', gmail: 'riya.verma@gmail.com', phone: '', authMethod: 'gmail', tagName: '@riya_explorer', avatarEmoji: '📸', role: 'member', joinDay: 1, exitDay: null, avatarColor: 'bg-emerald-600', joinedVia: 'Invite Link' },
        { id: 'm3', name: 'Karan Patel', gmail: '', phone: '+91 98112 33445', authMethod: 'phone', tagName: '@karan_rider', avatarEmoji: '🏍️', role: 'member', joinDay: 1, exitDay: null, avatarColor: 'bg-amber-600', joinedVia: 'Join Code' },
        { id: 'm4', name: 'Neha Gupta', gmail: 'neha.gupta@gmail.com', phone: '', authMethod: 'gmail', tagName: '@neha_late', avatarEmoji: '🍜', role: 'member', joinDay: 4, exitDay: null, avatarColor: 'bg-rose-600', joinedVia: 'Invite Link' },
      ],
      stops: [
        { id: 's1', city: 'Delhi', arrivalDay: 1, departureDay: 1, duration: 'Origin', notes: 'Assemble at NDLS Platform 1 at 06:00 AM.', modeToNext: 'train' },
        { id: 's2', city: 'Jaipur', arrivalDay: 1, departureDay: 3, duration: '2 Nights', notes: 'Amer Fort, Hawa Mahal & Chokhi Dhani dinner.', modeToNext: 'cab' },
        { id: 's3', city: 'Ajmer', arrivalDay: 3, departureDay: 3, duration: '6 Hours', notes: 'Ajmer Sharif Dargah & Ana Sagar Lake.', modeToNext: 'cab' },
        { id: 's4', city: 'Pushkar', arrivalDay: 3, departureDay: 4, duration: '1 Night', notes: 'Brahma Temple & sunset camel safari.', modeToNext: 'bus' },
        { id: 's5', city: 'Udaipur', arrivalDay: 4, departureDay: 6, duration: '2 Nights', notes: 'City Palace, Lake Pichola sunset boat ride & settlement.', modeToNext: null },
      ],
      expenses: [
        {
          id: 'exp-1',
          title: 'Jaipur Heritage Hotel',
          amountPaise: 900000,
          category: 'stay',
          day: 1,
          paidBy: 'm1',
          isFixedCost: true,
          splitType: 'equal',
          sharesPaise: { m1: 300000, m2: 300000, m3: 300000 },
          note: 'Fixed upfront stay booking; Neha excluded as Day 4 late joiner.',
        },
        {
          id: 'exp-2',
          title: 'Chokhi Dhani Traditional Dinner',
          amountPaise: 240000,
          category: 'food',
          day: 2,
          paidBy: 'm2',
          isFixedCost: false,
          splitType: 'equal',
          sharesPaise: { m1: 80000, m2: 80000, m3: 80000 },
          note: 'Equal split among Day 2 active members (₹800 each).',
        },
        {
          id: 'exp-3',
          title: 'Jaipur Station Pickup Cab for Aman & Riya',
          amountPaise: 150000,
          category: 'transport',
          day: 3,
          paidBy: 'm3',
          isFixedCost: true,
          splitType: 'rest',
          sharesPaise: { m1: 75000, m2: 75000 },
          note: 'Karan arrived separately by bike — Split Among Rest (₹750 Aman, ₹750 Riya).',
        },
        {
          id: 'exp-4',
          title: 'Pushkar Scooter Rentals',
          amountPaise: 120000,
          category: 'transport',
          day: 4,
          paidBy: 'm3',
          isFixedCost: false,
          splitType: 'equal',
          sharesPaise: { m1: 30000, m2: 30000, m3: 30000, m4: 30000 },
          note: 'Neha joined on Day 4 — split equally among all 4 (₹300 each).',
        },
        {
          id: 'exp-5',
          title: 'Lake Pichola Sunset Chai & Snacks',
          amountPaise: 100000,
          category: 'food',
          day: 5,
          paidBy: 'm1',
          isFixedCost: false,
          splitType: 'equal',
          sharesPaise: { m1: 33334, m2: 33333, m3: 33333 },
          note: 'Neha skipped snacks — partial subset + exact integer-paise rounding (₹333.34 + ₹333.33 + ₹333.33 = ₹1,000.00).',
        },
      ],
    },
    'trip-coorg-solo': {
      id: 'trip-coorg-solo',
      syncBlobId: null,
      mode: 'solo',
      name: 'Coorg Coffee Estates Solo Escape',
      joinCode: 'CRG101',
      currency: '₹',
      totalDays: 3,
      startDate: '2026-12-19',
      endDate: '2026-12-21',
      budgetPaise: 1200000,
      status: 'active',
      updatedAt: 1733600000000,
      members: [
        { id: 'solo-1', name: 'Aman Sharma', gmail: 'aman.sharma@gmail.com', phone: '+91 98765 43210', authMethod: 'gmail', tagName: '@aman_solo', avatarEmoji: '🧭', role: 'admin', joinDay: 1, exitDay: null, avatarColor: 'bg-teal-600', joinedVia: 'Trip Host' },
      ],
      stops: [
        { id: 'cs1', city: 'Bengaluru', arrivalDay: 1, departureDay: 1, duration: 'Origin', notes: 'Early morning drive via NH75.', modeToNext: 'cab' },
        { id: 'cs2', city: 'Madikeri', arrivalDay: 1, departureDay: 2, duration: '1 Night', notes: 'Coffee estate homestay & Abbey Falls.', modeToNext: 'bike' },
        { id: 'cs3', city: 'Virajpet', arrivalDay: 2, departureDay: 3, duration: '1 Night', notes: 'Scenic plantation ride & local spices.', modeToNext: null },
      ],
      expenses: [
        {
          id: 'cexp-1',
          title: 'Coffee Estate Homestay',
          amountPaise: 450000,
          category: 'stay',
          day: 1,
          paidBy: 'solo-1',
          isFixedCost: true,
          splitType: 'equal',
          sharesPaise: { 'solo-1': 450000 },
          note: '100% personal solo accommodation.',
        },
        {
          id: 'cexp-2',
          title: 'Abbey Falls & Local Coorg Pandi Curry Meal',
          amountPaise: 120000,
          category: 'food',
          day: 2,
          paidBy: 'solo-1',
          isFixedCost: false,
          splitType: 'equal',
          sharesPaise: { 'solo-1': 120000 },
          note: 'Authentic Kodava lunch & estate coffee.',
        },
      ],
    },
  },
};

const STORAGE_KEY = 'tripsplit_persistent_v8_state';
const CHANNEL_NAME = 'tripsplit_persistent_v8_channel';

// ============================================================================
// RUNTIME ERROR BOUNDARY
// ============================================================================

class TripSplitErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-rose-200 p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-rose-700">TripSplit Recovery Mode</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              The app encountered a runtime issue: <strong className="text-slate-900">{this.state.errorMessage}</strong>
            </p>
            <button
              onClick={() => {
                try {
                  localStorage.removeItem(STORAGE_KEY);
                } catch {
                  // Ignore
                }
                window.location.reload();
              }}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
            >
              Reset Local Data & Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

function TripSplitWorkspace() {
  const [workspace, setWorkspace] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.trips && parsed?.activeTripId && parsed.trips[parsed.activeTripId]) {
          return {
            ...INITIAL_WORKSPACE,
            ...parsed,
            hasEnteredWorkspace: Boolean(parsed.hasEnteredWorkspace),
          };
        }
      }
    } catch {
      // Fallback to default
    }
    return INITIAL_WORKSPACE;
  });

  const [landingChoice, setLandingChoice] = useState('start'); // 'start' | 'join'
  const [landingError, setLandingError] = useState('');
  const [cloudStatus, setCloudStatus] = useState('idle'); // 'idle' | 'syncing' | 'live' | 'offline'
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const trip = workspace.trips[workspace.activeTripId] || Object.values(workspace.trips)[0];
  const hasEnteredWorkspace = Boolean(workspace.hasEnteredWorkspace);
  const activeUserId = workspace.activeUserId || trip.members[0]?.id || 'm1';

  const isSoloTrip = trip.mode === 'solo' && trip.members.length === 1;
  const isClosed = trip.status === 'closed';

  const [activeTab, setActiveTab] = useState('ledger');
  const [toast, setToast] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [syncPulse, setSyncPulse] = useState(false);

  // Budget inline editor
  const [editingBudget, setEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState('');

  // Ledger filters
  const [filterDay, setFilterDay] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  // Mid-Trip Exit & Recalculation Modal State
  const [exitModalMember, setExitModalMember] = useState(null);
  const [exitDayChoice, setExitDayChoice] = useState(3);
  const [exitSelectedExpIds, setExitSelectedExpIds] = useState({});
  const [exitAuditBanner, setExitAuditBanner] = useState(null);

  // Start Meeting / Trip Form State
  const [newTripMode, setNewTripMode] = useState('group');
  const [newTripName, setNewTripName] = useState('');
  const [newTripOrigin, setNewTripOrigin] = useState('');
  const [newTripDestination, setNewTripDestination] = useState('');
  const [newTripStart, setNewTripStart] = useState('2026-12-24');
  const [newTripEnd, setNewTripEnd] = useState('2026-12-27');
  const [newTripCurrency, setNewTripCurrency] = useState('₹');
  const [newTripBudget, setNewTripBudget] = useState('15000');
  const [creatorName, setCreatorName] = useState('');
  const [creatorAuthMethod, setCreatorAuthMethod] = useState('gmail');
  const [creatorGmail, setCreatorGmail] = useState('');
  const [creatorPhone, setCreatorPhone] = useState('');
  const [creatorTag, setCreatorTag] = useState('');
  const [creatorAvatar, setCreatorAvatar] = useState('👑');
  const [coTravellers, setCoTravellers] = useState('');

  // Join Meeting / Trip Form State (Gmail ID OR Phone Number)
  const [joinInput, setJoinInput] = useState('');
  const [joinAuthMethod, setJoinAuthMethod] = useState('gmail');
  const [joinName, setJoinName] = useState('');
  const [joinGmail, setJoinGmail] = useState('');
  const [joinPhone, setJoinPhone] = useState('');
  const [joinTag, setJoinTag] = useState('');
  const [joinAvatar, setJoinAvatar] = useState('🎒');
  const [joinDay, setJoinDay] = useState(1);
  const [isJoiningRemote, setIsJoiningRemote] = useState(false);

  // Add Expense Modal
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expCategory, setExpCategory] = useState('food');
  const [expDay, setExpDay] = useState(3);
  const [expPaidBy, setExpPaidBy] = useState('m1');
  const [expIsFixed, setExpIsFixed] = useState(false);
  const [expSplitType, setExpSplitType] = useState('equal');
  const [expParticipants, setExpParticipants] = useState([]);
  const [expExact, setExpExact] = useState({});
  const [expNote, setExpNote] = useState('');

  // Manual Rebalance Expense Modal
  const [rebalanceExpId, setRebalanceExpId] = useState(null);
  const [rebalanceIds, setRebalanceIds] = useState([]);
  const [rebalanceType, setRebalanceType] = useState('equal');
  const [rebalanceExact, setRebalanceExact] = useState({});

  // Route & Maps State (with Live Location GPS)
  const [selectedMapStopId, setSelectedMapStopId] = useState(null);
  const [mapViewMode, setMapViewMode] = useState('stop');
  const [liveLocation, setLiveLocation] = useState(null);
  const [locatingLive, setLocatingLive] = useState(false);
  const [liveLocationError, setLiveLocationError] = useState('');
  const [nearbyCategory, setNearbyCategory] = useState('attractions');
  const [showAddStop, setShowAddStop] = useState(false);
  const [insertAfterIdx, setInsertAfterIdx] = useState(null);
  const [newStop, setNewStop] = useState({ city: '', arrivalDay: 2, departureDay: 3, duration: '1 Night', notes: '', modeToNext: 'cab' });
  const [editingStopId, setEditingStopId] = useState(null);
  const [editStopForm, setEditStopForm] = useState({ city: '', arrivalDay: 1, departureDay: 1, duration: '', notes: '' });

  // Members Add Form (Gmail ID OR Phone Number)
  const [addMemName, setAddMemName] = useState('');
  const [addMemAuthMethod, setAddMemAuthMethod] = useState('gmail');
  const [addMemGmail, setAddMemGmail] = useState('');
  const [addMemPhone, setAddMemPhone] = useState('');
  const [addMemTag, setAddMemTag] = useState('');
  const [addMemAvatar, setAddMemAvatar] = useState('🎒');
  const [addMemDay, setAddMemDay] = useState(3);

  // Analytics & Docs
  const [showRawDebts, setShowRawDebts] = useState(false);
  const [showReadmeModal, setShowReadmeModal] = useState(false);

  const fileImportRef = useRef(null);
  const channelRef = useRef(null);
  const workspaceRef = useRef(workspace);
  workspaceRef.current = workspace;

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3600);
  }, []);

  const persistWorkspace = useCallback((next) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      channelRef.current?.postMessage({ type: 'SYNC_WORKSPACE', payload: next });
    } catch (err) {
      console.error('Persist error:', err);
    }
  }, []);

  const setEnteredWorkspace = (flag) => {
    setWorkspace((prev) => {
      const next = { ...prev, hasEnteredWorkspace: flag };
      persistWorkspace(next);
      return next;
    });
  };

  const setSelectedUserId = (uid) => {
    setWorkspace((prev) => {
      const next = { ...prev, activeUserId: uid };
      persistWorkspace(next);
      return next;
    });
  };

  // Multi-tab BroadcastChannel sync
  useEffect(() => {
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        channelRef.current = new BroadcastChannel(CHANNEL_NAME);
        channelRef.current.onmessage = (ev) => {
          if (ev.data?.type === 'SYNC_WORKSPACE' && ev.data.payload) {
            setWorkspace((prev) => ({
              ...ev.data.payload,
              hasEnteredWorkspace: prev.hasEnteredWorkspace,
              activeUserId: prev.activeUserId,
            }));
            setSyncPulse(true);
            setTimeout(() => setSyncPulse(false), 1800);
          }
        };
      }
    } catch {
      // Ignore BroadcastChannel unavailability
    }
    return () => {
      try {
        channelRef.current?.close();
      } catch {
        // Ignore
      }
    };
  }, []);

  // Auto-detect ?join=CODE&b=BLOB_ID&p=... on initial mount -> switches Landing Screen directly to "Join Meeting / Trip"
  useEffect(() => {
    let cancelled = false;
    const initFromUrl = async () => {
      try {
        const { code, blobId, sharedTrip } = parseInviteFromRaw(window.location.href);
        if (!code && !sharedTrip && !blobId) return;

        // Clean the query params from the address bar so refreshing later never resets the user's session!
        try {
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch {
          // Ignore
        }

        let resolvedTrip = sharedTrip;
        if (blobId) {
          const remote = await fetchCloudTripBlob(blobId);
          if (remote) {
            resolvedTrip = mergeTripStates(sharedTrip, { ...remote, syncBlobId: blobId });
          }
        }

        if (cancelled) return;

        if (resolvedTrip) {
          setWorkspace((prev) => {
            const existing =
              prev.trips[resolvedTrip.id] ||
              Object.values(prev.trips).find(
                (t) => t.joinCode.toUpperCase() === resolvedTrip.joinCode.toUpperCase()
              );
            const merged = existing ? mergeTripStates(existing, resolvedTrip) : resolvedTrip;
            const next = {
              ...prev,
              activeTripId: merged.id,
              hasEnteredWorkspace: false,
              trips: { ...prev.trips, [merged.id]: merged },
            };
            persistWorkspace(next);
            return next;
          });
        } else {
          setWorkspace((prev) => {
            const next = { ...prev, hasEnteredWorkspace: false };
            persistWorkspace(next);
            return next;
          });
        }

        setJoinInput(code || resolvedTrip?.joinCode || '');
        setLandingError('');
        setLandingChoice('join');
      } catch {
        // Ignore
      }
    };

    initFromUrl();
    return () => {
      cancelled = true;
    };
  }, [persistWorkspace]);

  // Real-time cloud sync function for the active trip (Admin & Members stay in sync across devices)
  const syncActiveTripWithCloud = useCallback(
    async (notifyIfNewMember = true) => {
      const currentWs = workspaceRef.current;
      const currentTrip = currentWs.trips[currentWs.activeTripId];
      if (!currentTrip) return;

      // If this is a custom trip that doesn't have a cloud blob yet, create one automatically!
      if (!currentTrip.syncBlobId && !['trip-raj-2026', 'trip-coorg-solo'].includes(currentTrip.id)) {
        setCloudStatus('syncing');
        const newBlobId = await createCloudTripBlob(currentTrip);
        if (newBlobId) {
          setWorkspace((prev) => {
            const latestLocal = prev.trips[currentTrip.id] || currentTrip;
            const updated = { ...latestLocal, syncBlobId: newBlobId };
            const next = { ...prev, trips: { ...prev.trips, [currentTrip.id]: updated } };
            persistWorkspace(next);
            return next;
          });
          setCloudStatus('live');
          setLastSyncedAt(new Date());
        } else {
          setCloudStatus('offline');
        }
        return;
      }

      if (!currentTrip.syncBlobId) return;

      setCloudStatus('syncing');
      const remote = await fetchCloudTripBlob(currentTrip.syncBlobId);
      if (!remote) {
        setCloudStatus('offline');
        return;
      }

      const prevCount = currentTrip.members.length;
      const prevIds = new Set(currentTrip.members.map((m) => m.id));
      const merged = mergeTripStates(currentTrip, { ...remote, syncBlobId: currentTrip.syncBlobId });

      // If local had newer edits than remote, push merged back up
      if ((currentTrip.updatedAt || 0) > (remote.updatedAt || 0) || merged.members.length > (remote.members?.length || 0)) {
        await updateCloudTripBlob(currentTrip.syncBlobId, merged);
      }

      setWorkspace((prev) => {
        const latestLocal = prev.trips[currentTrip.id] || currentTrip;
        const finalMerged = mergeTripStates(latestLocal, merged);
        const next = {
          ...prev,
          trips: { ...prev.trips, [currentTrip.id]: finalMerged },
        };
        persistWorkspace(next);
        return next;
      });

      setCloudStatus('live');
      setLastSyncedAt(new Date());

      if (notifyIfNewMember && merged.members.length > prevCount) {
        const newcomers = merged.members.filter((m) => !prevIds.has(m.id));
        if (newcomers.length > 0) {
          setSyncPulse(true);
          setTimeout(() => setSyncPulse(false), 2500);
          showToast(
            `🎉 ${newcomers.map((n) => `${n.name} (${n.tagName})`).join(', ')} joined "${merged.name}"!`
          );
        }
      }
    },
    [persistWorkspace, showToast]
  );

  // Poll cloud every 3.5 seconds while inside a trip & on window focus
  useEffect(() => {
    if (!hasEnteredWorkspace) return;
    syncActiveTripWithCloud(false);

    const interval = setInterval(() => {
      syncActiveTripWithCloud(true);
    }, 3500);

    const onFocus = () => syncActiveTripWithCloud(true);
    window.addEventListener('focus', onFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [hasEnteredWorkspace, trip.id, trip.syncBlobId, syncActiveTripWithCloud]);

  // Ensure activeUserId belongs to current trip
  useEffect(() => {
    if (!trip.members.some((m) => m.id === activeUserId)) {
      setSelectedUserId(trip.members[0]?.id || 'm1');
    }
  }, [trip.id, trip.members, activeUserId]);

  const activeUser = trip.members.find((m) => m.id === activeUserId) || trip.members[0];
  const isAdmin = activeUser?.role === 'admin';

  const updateTrip = (updater) => {
    setWorkspace((prev) => {
      const curr = prev.trips[prev.activeTripId];
      const updatedBody = typeof updater === 'function' ? updater(curr) : updater;
      const nextTrip = { ...updatedBody, updatedAt: Date.now() };
      const nextWs = {
        ...prev,
        trips: { ...prev.trips, [prev.activeTripId]: nextTrip },
      };
      persistWorkspace(nextWs);
      if (nextTrip.syncBlobId) {
        updateCloudTripBlob(nextTrip.syncBlobId, nextTrip).then((ok) => {
          if (ok) {
            setCloudStatus('live');
            setLastSyncedAt(new Date());
          }
        });
      }
      return nextWs;
    });
  };

  const isMemberEligibleOnDay = (member, day) => {
    const d = Number(day) || 1;
    return member.joinDay <= d && (member.exitDay === null || member.exitDay >= d);
  };

  useEffect(() => {
    const eligible = trip.members
      .filter((m) => isMemberEligibleOnDay(m, Number(expDay)))
      .map((m) => m.id);
    if (expSplitType === 'equal') {
      setExpParticipants(eligible);
    } else if (expSplitType === 'rest') {
      const rest = eligible.filter((id) => id !== expPaidBy);
      setExpParticipants(rest.length > 0 ? rest : trip.members.filter((m) => m.id !== expPaidBy).map((m) => m.id));
    }
  }, [expDay, expPaidBy, expSplitType, trip.members]);

  const financials = useMemo(() => computeTripFinancials(trip), [trip]);

  const sortedExpenses = useMemo(() => {
    return (trip.expenses || [])
      .filter((e) => {
        const dayOk = filterDay === 'all' || Number(e.day) === Number(filterDay);
        const catOk = filterCategory === 'all' || e.category === filterCategory;
        return dayOk && catOk;
      })
      .sort((a, b) => Number(a.day) - Number(b.day));
  }, [trip.expenses, filterDay, filterCategory]);

  // Live Matched Trip Preview while typing a code or pasting an invite link
  const previewMatchedTrip = useMemo(() => {
    const { code, sharedTrip } = parseInviteFromRaw(joinInput);
    if (!code && !sharedTrip) return null;
    const localMatch = Object.values(workspace.trips).find(
      (t) =>
        (sharedTrip && t.id === sharedTrip.id) ||
        t.joinCode.toUpperCase() === code
    );
    if (localMatch && sharedTrip) return mergeTripStates(localMatch, sharedTrip);
    return localMatch || sharedTrip || null;
  }, [joinInput, workspace.trips]);

  // ============================================================================
  // MID-TRIP EXIT PREVIEW & ATOMIC RECALCULATION
  // ============================================================================

  const exitImpactList = useMemo(() => {
    if (!exitModalMember) return [];
    return analyzeMidTripExit(trip, exitModalMember.id, exitDayChoice);
  }, [trip, exitModalMember, exitDayChoice]);

  useEffect(() => {
    if (!exitModalMember) return;
    const map = {};
    exitImpactList.forEach((item) => {
      map[item.expenseId] = true;
    });
    setExitSelectedExpIds(map);
  }, [exitModalMember, exitDayChoice, exitImpactList]);

  const exitNetDeltaPreview = useMemo(() => {
    if (!exitModalMember) return [];
    const checkedMap = new Map(
      exitImpactList.filter((it) => exitSelectedExpIds[it.expenseId]).map((it) => [it.expenseId, it])
    );
    const simulatedTrip = {
      ...trip,
      expenses: trip.expenses.map((exp) => {
        const match = checkedMap.get(exp.id);
        if (!match) return exp;
        return { ...exp, sharesPaise: match.newSharesPaise, splitType: match.nextSplitType };
      }),
    };
    const afterFin = computeTripFinancials(simulatedTrip);
    return trip.members.map((m) => {
      const beforeNet = financials.memberStats[m.id]?.netPaise || 0;
      const afterNet = afterFin.memberStats[m.id]?.netPaise || 0;
      return {
        id: m.id,
        name: m.name,
        avatarEmoji: m.avatarEmoji,
        beforeNet,
        afterNet,
        delta: afterNet - beforeNet,
      };
    });
  }, [exitModalMember, exitImpactList, exitSelectedExpIds, trip, financials]);

  const openExitModal = (member, defaultDay = null) => {
    setExitModalMember(member);
    const suggested = defaultDay ?? Math.max(member.joinDay, Math.min(3, trip.totalDays - 1 || 1));
    setExitDayChoice(suggested);
  };

  const confirmMidTripExit = () => {
    if (!exitModalMember) return;
    const memberId = exitModalMember.id;
    const memberName = exitModalMember.name;
    const numericExitDay = Number(exitDayChoice);

    const selectedImpacts = exitImpactList.filter((it) => exitSelectedExpIds[it.expenseId]);
    const impactMap = new Map(selectedImpacts.map((it) => [it.expenseId, it]));
    const totalSavedPaise = selectedImpacts.reduce((acc, it) => acc + it.leavingOldSharePaise, 0);

    updateTrip((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === memberId ? { ...m, exitDay: numericExitDay } : m)),
      expenses: prev.expenses.map((exp) => {
        const match = impactMap.get(exp.id);
        if (!match) return exp;
        const prevAudit = Array.isArray(exp.exitAudit) ? exp.exitAudit.filter((a) => a.memberId !== memberId) : [];
        return {
          ...exp,
          splitType: match.nextSplitType,
          sharesPaise: match.newSharesPaise,
          exitAudit: [
            ...prevAudit,
            {
              memberId,
              memberName,
              exitDay: numericExitDay,
              previousSharesPaise: match.oldSharesPaise,
              previousSplitType: exp.splitType,
            },
          ],
        };
      }),
    }));

    setExitAuditBanner({
      memberId,
      memberName,
      exitDay: numericExitDay,
      rebalancedCount: selectedImpacts.length,
      totalSavedPaise,
    });
    setExitModalMember(null);
    showToast(
      selectedImpacts.length > 0
        ? `${memberName} marked Left Day ${numericExitDay} · ${selectedImpacts.length} post-exit expense(s) recalculated`
        : `${memberName} marked Left Day ${numericExitDay} · Future expenses will exclude them`
    );
  };

  const handleUndoExitRejoin = (memberId) => {
    const target = trip.members.find((m) => m.id === memberId);
    updateTrip((prev) => ({
      ...prev,
      members: prev.members.map((m) => (m.id === memberId ? { ...m, exitDay: null } : m)),
      expenses: prev.expenses.map((exp) => {
        const auditList = Array.isArray(exp.exitAudit) ? exp.exitAudit : [];
        const entry = auditList.find((a) => a.memberId === memberId);
        if (!entry) return exp;
        return {
          ...exp,
          sharesPaise: entry.previousSharesPaise || exp.sharesPaise,
          splitType: entry.previousSplitType || exp.splitType,
          exitAudit: auditList.filter((a) => a.memberId !== memberId),
        };
      }),
    }));
    if (exitAuditBanner?.memberId === memberId) setExitAuditBanner(null);
    showToast(`${target?.name || 'Member'} rejoined & original shares restored!`);
  };

  // ============================================================================
  // INVITE URL, SWITCH TRIP, START & JOIN HANDLERS
  // ============================================================================

  const buildInviteUrl = (targetTrip) => {
    try {
      const base =
        typeof window !== 'undefined' && window.location?.origin && window.location.origin !== 'null'
          ? `${window.location.origin}${window.location.pathname}`
          : 'https://tripsplit.app/';
      const payload = encodeTripPayload(targetTrip);
      const params = new URLSearchParams({ join: targetTrip.joinCode });
      if (targetTrip.syncBlobId) params.set('b', targetTrip.syncBlobId);
      if (payload) params.set('p', payload);
      return `${base}?${params.toString()}`;
    } catch {
      return `https://tripsplit.app/?join=${targetTrip.joinCode}`;
    }
  };

  const handleCopyCode = async () => {
    await copyTextSafely(trip.joinCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
    showToast(`Copied code ${trip.joinCode}`);
  };

  const handleCopyInviteUrl = async () => {
    let latestTrip = trip;
    if (!latestTrip.syncBlobId) {
      const blobId = await createCloudTripBlob(latestTrip);
      if (blobId) {
        latestTrip = { ...latestTrip, syncBlobId: blobId };
        setWorkspace((prev) => {
          const next = {
            ...prev,
            trips: { ...prev.trips, [latestTrip.id]: latestTrip },
          };
          persistWorkspace(next);
          return next;
        });
        setCloudStatus('live');
      }
    }
    await copyTextSafely(buildInviteUrl(latestTrip));
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
    showToast('Copied live-sync invite link! Anyone who joins will appear automatically on your Admin screen.');
  };

  const handleSwitchTrip = (tripId) => {
    const t = workspace.trips[tripId];
    if (!t) return;
    setWorkspace((prev) => {
      const next = {
        ...prev,
        activeTripId: tripId,
        activeUserId: t.members[0]?.id || 'm1',
        hasEnteredWorkspace: true,
      };
      persistWorkspace(next);
      return next;
    });
    setExitAuditBanner(null);
    showToast(`Switched to ${t.name}`);
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    setLandingError('');
    if (!newTripName.trim() || !newTripOrigin.trim() || !newTripDestination.trim()) {
      setLandingError('Please fill in Meeting / Trip Name, Origin, and Destination.');
      return;
    }
    if (!creatorName.trim()) {
      setLandingError('Please enter your Name.');
      return;
    }
    if (creatorAuthMethod === 'gmail' && !isValidGmail(creatorGmail)) {
      setLandingError('Please enter a valid @gmail.com address.');
      return;
    }
    if (creatorAuthMethod === 'phone' && !isValidPhone(creatorPhone)) {
      setLandingError('Please enter a valid 10–15 digit phone number.');
      return;
    }
    const start = new Date(`${newTripStart}T00:00:00`);
    const end = new Date(`${newTripEnd}T00:00:00`);
    const days = Math.max(1, Math.round((end - start) / 86400000) + 1 || 4);
    const adminId = `m-admin-${Date.now()}`;
    const avObj = AVATAR_PRESETS.find((a) => a.emoji === creatorAvatar) || AVATAR_PRESETS[7];
    const nowIso = new Date().toISOString();

    const members = [
      {
        id: adminId,
        name: creatorName.trim(),
        gmail: creatorAuthMethod === 'gmail' ? creatorGmail.trim().toLowerCase() : '',
        phone: creatorAuthMethod === 'phone' ? formatPhoneNice(creatorPhone) : '',
        authMethod: creatorAuthMethod,
        tagName: normalizeTagName(creatorTag, creatorName),
        avatarEmoji: avObj.emoji,
        role: 'admin',
        joinDay: 1,
        exitDay: null,
        avatarColor: avObj.bg,
        joinedAt: nowIso,
        joinedVia: 'Trip Host',
      },
    ];

    if (newTripMode === 'group' && coTravellers.trim()) {
      coTravellers
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((name, idx) => {
          const av = AVATAR_PRESETS[(idx + 1) % AVATAR_PRESETS.length];
          const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '') || `friend${idx + 1}`;
          members.push({
            id: `m-${Date.now()}-${idx}`,
            name,
            gmail: `${slug}@gmail.com`,
            phone: '',
            authMethod: 'gmail',
            tagName: `@${slug}`,
            avatarEmoji: av.emoji,
            role: 'member',
            joinDay: 1,
            exitDay: null,
            avatarColor: av.bg,
            joinedAt: nowIso,
            joinedVia: 'Added by Host',
          });
        });
    }

    const code =
      newTripName.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 3).padEnd(3, 'X') +
      Math.floor(100 + Math.random() * 900);
    const newId = `trip-${Date.now()}`;
    const created = {
      id: newId,
      syncBlobId: null,
      mode: members.length === 1 ? 'solo' : 'group',
      name: newTripName.trim(),
      joinCode: code,
      currency: newTripCurrency,
      totalDays: days,
      startDate: newTripStart,
      endDate: newTripEnd,
      budgetPaise: Math.max(0, Math.round((parseFloat(newTripBudget) || 15000) * 100)),
      status: 'active',
      updatedAt: Date.now(),
      members,
      stops: [
        { id: `st-1-${Date.now()}`, city: newTripOrigin.trim(), arrivalDay: 1, departureDay: 1, duration: 'Origin', notes: 'Start point.', modeToNext: 'cab' },
        { id: `st-2-${Date.now()}`, city: newTripDestination.trim(), arrivalDay: days, departureDay: days, duration: 'Destination', notes: 'Final destination.', modeToNext: null },
      ],
      expenses: [],
    };

    setWorkspace((prev) => {
      const next = {
        activeTripId: newId,
        activeUserId: adminId,
        hasEnteredWorkspace: true,
        trips: { ...prev.trips, [newId]: created },
      };
      persistWorkspace(next);
      return next;
    });
    setActiveTab('ledger');
    setNewTripName('');
    setNewTripOrigin('');
    setNewTripDestination('');
    showToast(`Started "${created.name}" (${code}) · Syncing live room...`);

    // Create real-time cloud room in background so invited friends sync back automatically
    const blobId = await createCloudTripBlob(created);
    if (blobId) {
      setWorkspace((prev) => {
        const curr = prev.trips[newId];
        if (!curr) return prev;
        const withBlob = { ...curr, syncBlobId: blobId };
        const next = { ...prev, trips: { ...prev.trips, [newId]: withBlob } };
        persistWorkspace(next);
        return next;
      });
      setCloudStatus('live');
      setLastSyncedAt(new Date());
    }
  };

  const handleJoinTrip = async (e) => {
    e.preventDefault();
    setLandingError('');
    const { code, blobId, sharedTrip } = parseInviteFromRaw(joinInput);

    if (joinAuthMethod === 'gmail' && !isValidGmail(joinGmail)) {
      setLandingError('Please enter a valid @gmail.com address (e.g. name@gmail.com).');
      return;
    }
    if (joinAuthMethod === 'phone' && !isValidPhone(joinPhone)) {
      setLandingError('Please enter a valid 10–15 digit phone number.');
      return;
    }

    setIsJoiningRemote(true);

    try {
      const localMatch = Object.values(workspace.trips).find(
        (t) =>
          (sharedTrip && t.id === sharedTrip.id) ||
          t.joinCode.toUpperCase() === code
      );

      let baseTrip = localMatch && sharedTrip ? mergeTripStates(localMatch, sharedTrip) : localMatch || sharedTrip;
      const effectiveBlobId = blobId || baseTrip?.syncBlobId || null;

      // Always pull latest cloud version first so concurrent joins by multiple friends are preserved!
      if (effectiveBlobId) {
        const remoteLatest = await fetchCloudTripBlob(effectiveBlobId);
        if (remoteLatest) {
          baseTrip = mergeTripStates(baseTrip, { ...remoteLatest, syncBlobId: effectiveBlobId });
        }
      }

      if (!baseTrip) {
        setLandingError(
          `No meeting/trip found for "${code || 'empty code'}". Paste the full Invite Link or enter a valid 6-character code.`
        );
        setIsJoiningRemote(false);
        return;
      }

      const cleanGmail = joinAuthMethod === 'gmail' ? joinGmail.trim().toLowerCase() : '';
      const cleanPhoneNorm = joinAuthMethod === 'phone' ? normalizePhone(joinPhone) : '';
      const existing = baseTrip.members.find((m) => {
        if (cleanGmail && (m.gmail || '').toLowerCase() === cleanGmail) return true;
        if (cleanPhoneNorm && m.phone && normalizePhone(m.phone) === cleanPhoneNorm) return true;
        return false;
      });

      if (existing) {
        setWorkspace((prev) => {
          const next = {
            activeTripId: baseTrip.id,
            activeUserId: existing.id,
            hasEnteredWorkspace: true,
            trips: { ...prev.trips, [baseTrip.id]: baseTrip },
          };
          persistWorkspace(next);
          return next;
        });
        setActiveTab('ledger');
        setIsJoiningRemote(false);
        showToast(`Signed in as ${existing.name} (${existing.tagName})`);
        return;
      }

      const d = Math.max(1, Math.min(baseTrip.totalDays, Number(joinDay) || 1));
      const displayName =
        joinName.trim() || (cleanGmail ? cleanGmail.split('@')[0] : `Traveller ${cleanPhoneNorm.slice(-4)}`);
      const av = AVATAR_PRESETS.find((a) => a.emoji === joinAvatar) || AVATAR_PRESETS[0];
      const newMem = {
        id: `m-join-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        name: displayName,
        gmail: cleanGmail,
        phone: cleanPhoneNorm ? formatPhoneNice(joinPhone) : '',
        authMethod: joinAuthMethod,
        tagName: normalizeTagName(joinTag, displayName),
        avatarEmoji: av.emoji,
        role: 'member',
        joinDay: d,
        exitDay: null,
        avatarColor: av.bg,
        joinedAt: new Date().toISOString(),
        joinedVia: blobId || sharedTrip ? 'Invite Link' : 'Join Code',
      };

      const nextTrip = {
        ...baseTrip,
        syncBlobId: effectiveBlobId,
        mode: 'group',
        updatedAt: Date.now(),
        members: [...baseTrip.members, newMem],
      };

      // Push updated member roster back to the shared cloud room so Admin sees it immediately!
      if (effectiveBlobId) {
        const synced = await updateCloudTripBlob(effectiveBlobId, nextTrip);
        if (synced) {
          setCloudStatus('live');
          setLastSyncedAt(new Date());
        }
      }

      setWorkspace((prev) => {
        const next = {
          activeTripId: nextTrip.id,
          activeUserId: newMem.id,
          hasEnteredWorkspace: true,
          trips: { ...prev.trips, [nextTrip.id]: nextTrip },
        };
        persistWorkspace(next);
        return next;
      });
      setActiveTab('ledger');
      setLandingError('');
      setJoinInput('');
      setJoinName('');
      setJoinGmail('');
      setJoinPhone('');
      setJoinTag('');
      showToast(`Joined "${nextTrip.name}" as ${newMem.tagName} · Synced with Host!`);
    } finally {
      setIsJoiningRemote(false);
    }
  };

  // Live Geolocation Request for Google Maps Nearby Explorer
  const handleDetectLiveLocation = () => {
    setMapViewMode('live');
    setLiveLocationError('');

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLiveLocationError('Geolocation is unavailable in this browser. Pick a quick live GPS pin below.');
      return;
    }

    setLocatingLive(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setLiveLocation({
          lat,
          lng,
          accuracy: Math.round(pos.coords.accuracy || 0),
          label: 'Your Live GPS Location',
          source: 'gps',
        });
        setLocatingLive(false);
        showToast(`Live GPS locked (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
      },
      (err) => {
        setLocatingLive(false);
        setLiveLocationError(
          err?.code === 1
            ? 'Location permission denied or restricted by preview iframe. Pick a quick GPS coordinate below!'
            : 'Unable to fetch GPS signal right now. Pick a quick GPS coordinate below to preview nearby places.'
        );
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  };

  const handleSetSimulatedLivePin = (preset) => {
    setLiveLocation({
      lat: preset.lat,
      lng: preset.lng,
      accuracy: 25,
      label: `Live Pin · ${preset.label}`,
      source: 'preset',
    });
    setLiveLocationError('');
    setMapViewMode('live');
    showToast(`Showing nearby places around ${preset.label}`);
  };

  // ============================================================================
  // EXPENSE CRUD & MANUAL REBALANCING
  // ============================================================================

  const openAddExpense = (fixedPreset = false, splitPreset = 'equal') => {
    if (isClosed) {
      showToast('Trip is closed. Reopen trip to add expenses.');
      return;
    }
    setExpTitle('');
    setExpAmount('');
    setExpCategory(fixedPreset ? 'stay' : 'food');
    const defaultDay = Math.min(3, trip.totalDays);
    setExpDay(defaultDay);
    setExpPaidBy(activeUserId);
    setExpIsFixed(fixedPreset);
    setExpSplitType(splitPreset);
    setExpNote('');
    const initExact = {};
    trip.members.forEach((m) => {
      initExact[m.id] = '';
    });
    setExpExact(initExact);
    setShowAddExpense(true);
  };

  const handleSaveExpense = (e) => {
    e.preventDefault();
    const amtNum = parseFloat(expAmount);
    if (!expTitle.trim() || isNaN(amtNum) || amtNum <= 0) {
      showToast('Enter a valid title and positive amount.');
      return;
    }
    const totalPaise = Math.round(amtNum * 100);
    let sharesPaise = {};

    if (isSoloTrip) {
      sharesPaise = { [trip.members[0].id]: totalPaise };
    } else if (expSplitType === 'equal' || expSplitType === 'rest') {
      if (expParticipants.length === 0) {
        showToast('Select at least one participant.');
        return;
      }
      sharesPaise = computeEqualSplitPaise(totalPaise, expParticipants, expPaidBy);
    } else {
      let sum = 0;
      trip.members.forEach((m) => {
        const v = parseFloat(expExact[m.id] || '0');
        if (!isNaN(v) && v > 0) {
          const p = Math.round(v * 100);
          sharesPaise[m.id] = p;
          sum += p;
        }
      });
      if (sum !== totalPaise) {
        showToast(`Exact split (${formatCurrency(sum, trip.currency)}) must equal ${formatCurrency(totalPaise, trip.currency)}.`);
        return;
      }
    }

    const newExp = {
      id: `exp-${Date.now()}`,
      title: expTitle.trim(),
      amountPaise: totalPaise,
      category: expCategory,
      day: Number(expDay),
      paidBy: isSoloTrip ? trip.members[0].id : expPaidBy,
      isFixedCost: expIsFixed,
      splitType: isSoloTrip ? 'equal' : expSplitType,
      sharesPaise,
      note: expNote.trim(),
    };

    updateTrip((prev) => ({ ...prev, expenses: [...prev.expenses, newExp] }));
    setShowAddExpense(false);
    showToast(`Logged "${newExp.title}" (${formatCurrency(totalPaise, trip.currency)})`);
  };

  const handleQuickRemoveParticipant = (exp, memberId) => {
    if (isClosed) return;
    const ids = Object.keys(exp.sharesPaise || {});
    if (ids.length <= 1) {
      showToast('At least 1 participant must remain.');
      return;
    }
    const removed = trip.members.find((m) => m.id === memberId);
    const remaining = ids.filter((id) => id !== memberId);
    const newShares = computeEqualSplitPaise(exp.amountPaise, remaining, exp.paidBy);

    updateTrip((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) =>
        e.id === exp.id
          ? { ...e, sharesPaise: newShares, manualLabel: `Removed ${removed?.name?.split(' ')[0] || 'member'} & rebalanced` }
          : e
      ),
    }));
    showToast(`Removed ${removed?.name || 'member'} & rebalanced "${exp.title}"`);
  };

  const openRebalanceModal = (exp) => {
    if (isClosed) return;
    setRebalanceExpId(exp.id);
    setRebalanceIds(Object.keys(exp.sharesPaise || {}));
    setRebalanceType(exp.splitType === 'exact' ? 'exact' : 'equal');
    const exactInit = {};
    trip.members.forEach((m) => {
      const p = exp.sharesPaise?.[m.id] || 0;
      exactInit[m.id] = p > 0 ? (p / 100).toFixed(2).replace(/\.00$/, '') : '';
    });
    setRebalanceExact(exactInit);
  };

  const activeRebalanceExp = useMemo(
    () => trip.expenses.find((e) => e.id === rebalanceExpId) || null,
    [trip.expenses, rebalanceExpId]
  );

  const rebalancePreview = useMemo(() => {
    if (!activeRebalanceExp) return {};
    if (rebalanceType === 'equal' || rebalanceType === 'rest') {
      return computeEqualSplitPaise(activeRebalanceExp.amountPaise, rebalanceIds, activeRebalanceExp.paidBy);
    }
    const out = {};
    trip.members.forEach((m) => {
      const v = parseFloat(rebalanceExact[m.id] || '0');
      if (!isNaN(v) && v > 0) out[m.id] = Math.round(v * 100);
    });
    return out;
  }, [activeRebalanceExp, rebalanceType, rebalanceIds, rebalanceExact, trip.members]);

  const saveRebalanceModal = (e) => {
    e.preventDefault();
    if (!activeRebalanceExp) return;
    const total = activeRebalanceExp.amountPaise;
    const sum = Object.values(rebalancePreview).reduce((a, b) => a + b, 0);
    if (sum !== total || Object.keys(rebalancePreview).length === 0) {
      showToast(`Split sum (${formatCurrency(sum, trip.currency)}) must match ${formatCurrency(total, trip.currency)}.`);
      return;
    }
    updateTrip((prev) => ({
      ...prev,
      expenses: prev.expenses.map((exp) =>
        exp.id === activeRebalanceExp.id
          ? {
              ...exp,
              splitType: rebalanceType,
              sharesPaise: rebalancePreview,
              manualLabel: `Manually rebalanced (${Object.keys(rebalancePreview).length} members)`,
            }
          : exp
      ),
    }));
    setRebalanceExpId(null);
    showToast(`Rebalanced "${activeRebalanceExp.title}"`);
  };

  // ============================================================================
  // ROUTE, MAPS & ACTIVITY LOGGING
  // ============================================================================

  const handleAddActivityExpense = (stop, act) => {
    if (isClosed) {
      showToast('Reopen trip to log activity expenses.');
      return;
    }
    const day = Math.max(1, Math.min(trip.totalDays, Number(stop.arrivalDay) || 1));
    const eligible = trip.members.filter((m) => isMemberEligibleOnDay(m, day)).map((m) => m.id);
    const count = Math.max(1, eligible.length);
    setExpTitle(`${stop.city}: ${act.name}`);
    setExpAmount(String(act.pricePerPerson * count));
    setExpCategory('activities');
    setExpDay(day);
    setExpPaidBy(activeUserId);
    setExpIsFixed(false);
    setExpSplitType('equal');
    setExpParticipants(eligible);
    setExpNote(`${formatCurrency(act.pricePerPerson * 100, trip.currency)}/person × ${count} active traveller(s)`);
    setShowAddExpense(true);
  };

  const handleAddStop = (e) => {
    e.preventDefault();
    if (!newStop.city.trim()) return;
    const obj = {
      id: `s-${Date.now()}`,
      city: newStop.city.trim(),
      arrivalDay: Number(newStop.arrivalDay),
      departureDay: Number(newStop.departureDay),
      duration: newStop.duration.trim() || '1 Night',
      notes: newStop.notes.trim(),
      modeToNext: newStop.modeToNext || 'cab',
    };
    updateTrip((prev) => {
      const arr = [...prev.stops];
      const isMid = insertAfterIdx !== null && insertAfterIdx >= 0 && insertAfterIdx < arr.length - 1;
      arr.splice(isMid ? insertAfterIdx + 1 : Math.max(0, arr.length - 1), 0, obj);
      const normalized = arr.map((s, idx) => ({ ...s, modeToNext: idx === arr.length - 1 ? null : s.modeToNext || 'cab' }));
      return { ...prev, stops: normalized };
    });
    setShowAddStop(false);
    setInsertAfterIdx(null);
    showToast(`Added "${obj.city}" to route`);
  };

  // ============================================================================
  // EXPORT / IMPORT / WHATSAPP
  // ============================================================================

  const handleCopyWhatsApp = async () => {
    const lines = [
      `*TripSplit Settlement — ${trip.name}* (${trip.joinCode})`,
      `Total Spend: ${formatCurrency(financials.totalTripPaise, trip.currency)}`,
      '',
    ];
    if (financials.simplifiedTransfers.length === 0) {
      lines.push('All balances are settled!');
    } else {
      lines.push('*Minimized Transfers:*');
      financials.simplifiedTransfers.forEach((tx, idx) => {
        lines.push(`${idx + 1}. ${tx.fromName} pays ${tx.toName}: ${formatCurrency(tx.amountPaise, trip.currency)}`);
      });
    }
    await copyTextSafely(lines.join('\n'));
    showToast('Copied WhatsApp settlement summary!');
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(trip, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${trip.joinCode.toLowerCase()}-tripsplit.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Exported trip JSON backup');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result || '{}');
        if (!parsed.id || !Array.isArray(parsed.members)) {
          showToast('Invalid TripSplit JSON.');
          return;
        }
        setWorkspace((prev) => {
          const existing = prev.trips[parsed.id];
          const merged = existing ? mergeTripStates(existing, parsed) : parsed;
          const next = {
            activeTripId: merged.id,
            activeUserId: merged.members[0]?.id || 'm1',
            hasEnteredWorkspace: true,
            trips: { ...prev.trips, [merged.id]: merged },
          };
          persistWorkspace(next);
          return next;
        });
        showToast(`Imported & merged "${parsed.name}"`);
      } catch {
        showToast('Failed to parse JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setWorkspace(INITIAL_WORKSPACE);
    persistWorkspace(INITIAL_WORKSPACE);
    setExitAuditBanner(null);
    setFilterDay('all');
    setFilterCategory('all');
    showToast('Workspace reset to default');
  };

  const budgetPct = trip.budgetPaise > 0 ? Math.min(100, Math.round((financials.totalTripPaise / trip.budgetPaise) * 100)) : 0;
  const isOverBudget = trip.budgetPaise > 0 && financials.totalTripPaise > trip.budgetPaise;

  const addExpPreview = useMemo(() => {
    const num = parseFloat(expAmount);
    const total = !isNaN(num) && num > 0 ? Math.round(num * 100) : 0;
    if (total === 0) return {};
    if (isSoloTrip) return { [trip.members[0].id]: total };
    if (expSplitType === 'equal' || expSplitType === 'rest') return computeEqualSplitPaise(total, expParticipants, expPaidBy);
    const out = {};
    trip.members.forEach((m) => {
      const v = parseFloat(expExact[m.id] || '0');
      if (!isNaN(v) && v > 0) out[m.id] = Math.round(v * 100);
    });
    return out;
  }, [expAmount, expSplitType, expParticipants, expPaidBy, expExact, trip.members, isSoloTrip]);

  const whatsAppInviteHref = `https://wa.me/?text=${encodeURIComponent(
    `Join my trip/meeting "${trip.name}" on TripSplit!\nJoin Code: ${trip.joinCode}\nClick to join: ${buildInviteUrl(trip)}`
  )}`;

  // ============================================================================
  // LANDING SCREEN: START MEETING/TRIP, JOIN MEETING/TRIP & SAVED GROUPS
  // ============================================================================

  if (!hasEnteredWorkspace) {
    const allSavedTrips = Object.values(workspace.trips);

    return (
      <div className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased flex flex-col">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900/95 backdrop-blur text-white text-xs font-medium px-4 py-3 rounded-xl shadow-lg border border-slate-700/80 flex items-center gap-2.5 max-w-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Minimal Brand Header */}
        <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                TS
              </div>
              <div>
                <span className="font-bold text-base tracking-tight text-slate-900 block leading-none">
                  TripSplit
                </span>
                <span className="text-[11px] text-slate-500">
                  Collaborative Trip & Group Expense Hub
                </span>
              </div>
            </div>

            <button
              onClick={() => setEnteredWorkspace(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors"
            >
              <span>Resume "{trip.name}"</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Centered Two-Option Gateway + Stored Groups Directory */}
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="max-w-2xl w-full space-y-6">
            <div className="text-center space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Welcome to TripSplit
              </h1>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Start a new group or solo trip/meeting, or join an existing one with your invite link or 6-character code.
              </p>
            </div>

            {/* Two Prominent Choice Cards: Start Meeting / Trip vs Join Meeting / Trip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  setLandingError('');
                  setLandingChoice('start');
                }}
                className={`text-left p-5 rounded-2xl border-2 transition-all flex items-start gap-4 ${
                  landingChoice === 'start'
                    ? 'bg-white border-indigo-600 shadow-md ring-4 ring-indigo-600/10'
                    : 'bg-white/80 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    landingChoice === 'start'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-indigo-50 text-indigo-600'
                  }`}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-base text-slate-900">
                    Start Meeting / Trip
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Create a new itinerary, set a budget cap, and share a live-sync invite link with your group.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLandingError('');
                  setLandingChoice('join');
                }}
                className={`text-left p-5 rounded-2xl border-2 transition-all flex items-start gap-4 ${
                  landingChoice === 'join'
                    ? 'bg-white border-emerald-600 shadow-md ring-4 ring-emerald-600/10'
                    : 'bg-white/80 border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    landingChoice === 'join'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-50 text-emerald-600'
                  }`}
                >
                  <LogIn className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-base text-slate-900">
                    Join Meeting / Trip
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Paste your invite link or enter a group code with your Gmail ID or Phone Number.
                  </p>
                </div>
              </button>
            </div>

            {/* Active Choice Form Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm space-y-4">
              {landingError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{landingError}</span>
                </div>
              )}

              {landingChoice === 'start' ? (
                <form onSubmit={handleCreateTrip} className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
                    <h2 className="text-base font-bold text-slate-900">
                      Start a New Meeting / Trip
                    </h2>
                    <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setNewTripMode('group')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          newTripMode === 'group' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        Group
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewTripMode('solo')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          newTripMode === 'solo' ? 'bg-white text-teal-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        Solo
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      required
                      placeholder="Meeting / Trip Title (e.g. Goa Squad Trip or Offsite Retreat)"
                      value={newTripName}
                      onChange={(e) => setNewTripName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        placeholder="Starting City / Origin"
                        value={newTripOrigin}
                        onChange={(e) => setNewTripOrigin(e.target.value)}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Destination City"
                        value={newTripDestination}
                        onChange={(e) => setNewTripDestination(e.target.value)}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">Start Date</label>
                        <input
                          type="date"
                          value={newTripStart}
                          onChange={(e) => setNewTripStart(e.target.value)}
                          className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">End Date</label>
                        <input
                          type="date"
                          value={newTripEnd}
                          onChange={(e) => setNewTripEnd(e.target.value)}
                          className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">Budget Cap (₹)</label>
                        <input
                          type="number"
                          placeholder="15000"
                          value={newTripBudget}
                          onChange={(e) => setNewTripBudget(e.target.value)}
                          className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs"
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700">Host / Admin Details</span>
                        <div className="inline-flex bg-slate-100 p-0.5 rounded-lg">
                          <button
                            type="button"
                            onClick={() => setCreatorAuthMethod('gmail')}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                              creatorAuthMethod === 'gmail' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                            }`}
                          >
                            <Mail className="w-3 h-3" /> Gmail ID
                          </button>
                          <button
                            type="button"
                            onClick={() => setCreatorAuthMethod('phone')}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                              creatorAuthMethod === 'phone' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                            }`}
                          >
                            <Phone className="w-3 h-3" /> Phone
                          </button>
                        </div>
                      </div>

                      {creatorAuthMethod === 'gmail' ? (
                        <input
                          type="email"
                          required
                          placeholder="Host Gmail ID (e.g. yourname@gmail.com)"
                          value={creatorGmail}
                          onChange={(e) => setCreatorGmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                        />
                      ) : (
                        <input
                          type="tel"
                          required
                          placeholder="Host Phone Number (e.g. +91 98765 43210)"
                          value={creatorPhone}
                          onChange={(e) => setCreatorPhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                        />
                      )}

                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          required
                          placeholder="Your Full Name"
                          value={creatorName}
                          onChange={(e) => setCreatorName(e.target.value)}
                          className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                        />
                        <input
                          type="text"
                          placeholder="@tag_name (optional)"
                          value={creatorTag}
                          onChange={(e) => setCreatorTag(e.target.value)}
                          className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-8 gap-1.5">
                        {AVATAR_PRESETS.map((av) => (
                          <button
                            key={av.id}
                            type="button"
                            onClick={() => setCreatorAvatar(av.emoji)}
                            className={`py-1.5 rounded-lg border text-sm ${
                              creatorAvatar === av.emoji ? 'bg-indigo-50 border-indigo-500' : 'border-slate-200'
                            }`}
                          >
                            {av.emoji}
                          </button>
                        ))}
                      </div>

                      {newTripMode === 'group' && (
                        <input
                          type="text"
                          placeholder="Pre-add Co-travellers (comma-separated, or invite via link after creating)"
                          value={coTravellers}
                          onChange={(e) => setCoTravellers(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                        />
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    Start {newTripMode === 'solo' ? 'Solo' : 'Group'} Meeting / Trip →
                  </button>
                </form>
              ) : (
                <form onSubmit={handleJoinTrip} className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
                    <h2 className="text-base font-bold text-slate-900">
                      Join an Existing Meeting / Trip
                    </h2>
                    <div className="text-[11px] text-slate-500">
                      Sample Codes:{' '}
                      <button
                        type="button"
                        onClick={() => setJoinInput('RAJ202')}
                        className="font-mono font-bold text-indigo-600 underline"
                      >
                        RAJ202
                      </button>{' '}
                      ·{' '}
                      <button
                        type="button"
                        onClick={() => setJoinInput('CRG101')}
                        className="font-mono font-bold text-teal-600 underline"
                      >
                        CRG101
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      required
                      placeholder="Paste Invite Link (?join=...) or 6-character Code"
                      value={joinInput}
                      onChange={(e) => {
                        setJoinInput(e.target.value);
                        if (landingError) setLandingError('');
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:border-emerald-500"
                    />

                    {previewMatchedTrip && (
                      <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between gap-2">
                        <span className="font-semibold truncate">
                          ✓ Ready to join: <strong>{previewMatchedTrip.name}</strong> ({previewMatchedTrip.members.length} members)
                        </span>
                        <span className="text-[11px] font-mono bg-white px-2 py-0.5 rounded border border-emerald-200 shrink-0">
                          {previewMatchedTrip.joinCode} · {previewMatchedTrip.totalDays}D
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
                      <button
                        type="button"
                        onClick={() => setJoinAuthMethod('gmail')}
                        className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold ${
                          joinAuthMethod === 'gmail' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        <Mail className="w-3.5 h-3.5" /> Join with Gmail ID
                      </button>
                      <button
                        type="button"
                        onClick={() => setJoinAuthMethod('phone')}
                        className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold ${
                          joinAuthMethod === 'phone' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        <Phone className="w-3.5 h-3.5" /> Join with Phone
                      </button>
                    </div>

                    {joinAuthMethod === 'gmail' ? (
                      <input
                        type="email"
                        required
                        placeholder="Your Gmail ID (e.g. name@gmail.com)"
                        value={joinGmail}
                        onChange={(e) => setJoinGmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                      />
                    ) : (
                      <input
                        type="tel"
                        required
                        placeholder="Your Phone Number (e.g. +91 98765 43210)"
                        value={joinPhone}
                        onChange={(e) => setJoinPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                      />
                    )}

                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={joinName}
                        onChange={(e) => setJoinName(e.target.value)}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="@tag_name (optional)"
                        value={joinTag}
                        onChange={(e) => setJoinTag(e.target.value)}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-8 gap-1.5">
                      {AVATAR_PRESETS.map((av) => (
                        <button
                          key={av.id}
                          type="button"
                          onClick={() => setJoinAvatar(av.emoji)}
                          className={`py-1.5 rounded-lg border text-sm ${
                            joinAvatar === av.emoji ? 'bg-emerald-50 border-emerald-500' : 'border-slate-200'
                          }`}
                        >
                          {av.emoji}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200/80">
                      <span className="text-xs text-slate-600 font-medium">
                        Which day are you joining? (Earlier bills auto-excluded)
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={previewMatchedTrip?.totalDays || 30}
                        value={joinDay}
                        onChange={(e) => setJoinDay(e.target.value)}
                        className="w-20 px-3 py-1 rounded-lg border border-slate-300 bg-white text-xs font-bold text-center"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isJoiningRemote}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors disabled:opacity-60"
                  >
                    {isJoiningRemote ? 'Syncing & Joining Group...' : 'Join Meeting / Trip →'}
                  </button>
                </form>
              )}
            </div>

            {/* Saved Groups & Trips Directory (Shows who joined which group!) */}
            {allSavedTrips.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-indigo-600" />
                    Your Stored Groups & Trips ({allSavedTrips.length})
                  </h3>
                  <span className="text-[11px] text-slate-400">Click any group to open</span>
                </div>
                <div className="space-y-2">
                  {allSavedTrips.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => handleSwitchTrip(g.id)}
                      className="w-full text-left p-3.5 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-200/80 hover:border-indigo-300 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                            {g.name}
                          </span>
                          <code className="text-[11px] font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/80">
                            {g.joinCode}
                          </code>
                          {g.syncBlobId && (
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                              ● Live Sync
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-slate-700">{g.members.length} Joined:</span>
                          {g.members.map((m) => (
                            <span key={m.id} className="inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded border border-slate-200/80 text-[10px]">
                              {m.avatarEmoji} {m.name.split(' ')[0]} ({m.role === 'admin' ? 'Host' : `D${m.joinDay}+`})
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  // ============================================================================
  // ACTIVE TRIP / MEETING COLLABORATIVE WORKSPACE
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased pb-16">
      {/* Floating Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900/95 backdrop-blur text-white text-xs font-medium px-4 py-3 rounded-xl shadow-lg border border-slate-700/80 flex items-center gap-2.5 max-w-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* STICKY TOP NAVIGATION BAR                                            */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Home + Brand + Trip Switcher */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => {
                setLandingError('');
                setEnteredWorkspace(false);
              }}
              title="Back to Start / Join / All Groups"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors shrink-0"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Home</span>
            </button>

            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
              TS
            </div>
            <span className="font-bold text-base tracking-tight text-slate-900 hidden sm:inline">
              TripSplit
            </span>
            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            <select
              value={workspace.activeTripId}
              onChange={(e) => handleSwitchTrip(e.target.value)}
              aria-label="Switch Trip"
              className="bg-slate-100/80 hover:bg-slate-100 text-slate-800 font-semibold text-xs px-3 py-1.5 rounded-lg border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 cursor-pointer max-w-[160px] sm:max-w-[230px] truncate transition-colors"
            >
              {Object.values(workspace.trips).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.mode === 'solo' && t.members.length === 1 ? '🧭 Solo · ' : `👥 (${t.members.length}) · `}
                  {t.name}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                setLandingError('');
                setLandingChoice('start');
                setEnteredWorkspace(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-2xs transition-colors shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Start / Join</span>
            </button>
          </div>

          {/* Right: Live Cloud Sync + Role Switcher + Trip Status + Docs + Reset */}
          <div className="flex items-center gap-2 shrink-0">
            {trip.syncBlobId && (
              <button
                onClick={() => syncActiveTripWithCloud(true)}
                title={lastSyncedAt ? `Last synced at ${lastSyncedAt.toLocaleTimeString()}` : 'Sync live members now'}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-[11px] font-semibold transition-colors"
              >
                <Cloud className={`w-3.5 h-3.5 ${cloudStatus === 'syncing' ? 'animate-pulse' : ''}`} />
                <span>{cloudStatus === 'syncing' ? 'Syncing...' : 'Live Sync'}</span>
              </button>
            )}

            <div className="flex items-center gap-1.5 bg-slate-100/80 px-2.5 py-1.5 rounded-lg border border-slate-200/80">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={activeUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                aria-label="Viewing As"
                className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer max-w-[140px] truncate"
              >
                {trip.members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.avatarEmoji} {m.name.split(' ')[0]} ({m.role === 'admin' ? 'Admin' : `Day ${m.joinDay}+`})
                  </option>
                ))}
              </select>
            </div>

            {isAdmin && (
              <button
                onClick={() => {
                  const next = isClosed ? 'active' : 'closed';
                  updateTrip((prev) => ({ ...prev, status: next }));
                  if (next === 'closed') {
                    setActiveTab('analytics');
                    showToast('Trip closed · Final settlement ready');
                  } else {
                    showToast('Trip reopened for editing');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isClosed
                    ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                    : 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                }`}
              >
                {isClosed ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isClosed ? 'Reopen' : 'Close Trip'}</span>
              </button>
            )}

            <button
              onClick={() => setShowReadmeModal(true)}
              title="Calculation Rules"
              className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
            </button>

            <button
              onClick={handleResetDemo}
              title="Reset Workspace"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* ================================================================== */}
        {/* COMPACT HERO SUMMARY STRIP                                         */}
        {/* ================================================================== */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  {trip.name}
                </h1>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    isSoloTrip
                      ? 'bg-teal-50 text-teal-700 border-teal-200'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  }`}
                >
                  {isSoloTrip ? 'Solo Trip' : `Group · ${trip.members.length} Travellers`}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    isClosed
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  {isClosed ? 'Closed & Settled' : 'Live'}
                </span>
                {syncPulse && (
                  <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full animate-pulse">
                    New Member Synced!
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {formatTripDayDate(trip.startDate, 1)} – {formatTripDayDate(trip.startDate, trip.totalDays)} ({trip.totalDays} Days)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {trip.stops[0]?.city} → {trip.stops[trip.stops.length - 1]?.city} ({trip.stops.length} stops)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-slate-400" />
                  Spent: <strong className="text-slate-900">{formatCurrency(financials.totalTripPaise, trip.currency)}</strong>
                </span>
              </div>

              {/* Inline-Editable Budget Progress Bar */}
              <div className="pt-1 max-w-md space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-medium flex items-center gap-1.5">
                    {isOverBudget && <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />}
                    Budget Cap:{' '}
                    {editingBudget ? (
                      <span className="inline-flex items-center gap-1">
                        <input
                          type="number"
                          value={budgetInput}
                          onChange={(e) => setBudgetInput(e.target.value)}
                          className="w-24 px-2 py-0.5 border border-slate-300 rounded-md text-xs font-bold text-slate-900"
                        />
                        <button
                          onClick={() => {
                            const v = parseFloat(budgetInput);
                            if (!isNaN(v) && v >= 0) {
                              updateTrip((p) => ({ ...p, budgetPaise: Math.round(v * 100) }));
                              setEditingBudget(false);
                              showToast('Budget cap updated');
                            }
                          }}
                          className="px-2 py-0.5 bg-indigo-600 text-white rounded-md font-semibold"
                        >
                          Save
                        </button>
                      </span>
                    ) : (
                      <>
                        <strong className="text-slate-800">{formatCurrency(trip.budgetPaise, trip.currency)}</strong>
                        {isAdmin && (
                          <button
                            onClick={() => {
                              setBudgetInput(String(Math.round((trip.budgetPaise || 0) / 100)));
                              setEditingBudget(true);
                            }}
                            className="text-indigo-600 hover:underline ml-1"
                          >
                            Edit
                          </button>
                        )}
                      </>
                    )}
                  </span>
                  <span className={`font-semibold ${isOverBudget ? 'text-rose-600' : 'text-emerald-700'}`}>
                    {budgetPct}% used
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isOverBudget ? 'bg-rose-500' : budgetPct > 80 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${budgetPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Invite Code, Cross-Device Invite URL, WhatsApp Share & JSON Backup */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={handleCopyCode}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span className="text-slate-400">Code</span>
                <code className="font-mono font-bold text-indigo-600">{trip.joinCode}</code>
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              </button>

              <button
                onClick={handleCopyInviteUrl}
                title="Copies a live-sync invite link that works on any friend's phone or laptop"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white shadow-2xs transition-colors"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Link2 className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Link Copied!' : 'Copy Invite Link'}</span>
              </button>

              <a
                href={whatsAppInviteHref}
                target="_blank"
                rel="noopener noreferrer"
                title="Send Invite Link directly via WhatsApp"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold text-emerald-700 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>

              <button
                onClick={handleExportJSON}
                title="Export JSON Backup"
                className="p-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={() => fileImportRef.current?.click()}
                title="Import JSON Backup"
                className="p-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-500 hover:text-slate-800 transition-colors"
              >
                <Upload className="w-4 h-4" />
              </button>
              <input ref={fileImportRef} type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
            </div>
          </div>

          {/* Crisp Horizontal Live Net Balance Bar */}
          <div className="px-5 sm:px-6 py-3.5 bg-slate-50/70 border-t border-slate-200/70 flex items-center gap-3 overflow-x-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
              Live Balances ({trip.members.length})
            </span>
            <div className="flex items-center gap-2.5">
              {trip.members.map((m) => {
                const st = financials.memberStats[m.id] || { netPaise: 0 };
                const pos = st.netPaise > 0;
                const neg = st.netPaise < 0;
                return (
                  <div
                    key={m.id}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border shadow-2xs shrink-0 transition-all ${
                      m.exitDay !== null ? 'border-amber-200 bg-amber-50/30' : 'border-slate-200/80'
                    }`}
                  >
                    <span className="text-sm">{m.avatarEmoji}</span>
                    <div className="leading-tight">
                      <div className="text-xs font-semibold text-slate-900 flex items-center gap-1">
                        <span>{m.name.split(' ')[0]}</span>
                        {m.exitDay !== null && (
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 rounded">
                            Left D{m.exitDay}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400">{m.tagName}</div>
                    </div>
                    <span
                      className={`ml-1 text-xs font-bold px-2 py-0.5 rounded-lg ${
                        pos
                          ? 'bg-emerald-50 text-emerald-700'
                          : neg
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {pos ? '+' : ''}
                      {formatCurrency(st.netPaise, trip.currency)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================== */}
        {/* MID-TRIP EXIT RECALCULATION AUDIT BANNER                           */}
        {/* ================================================================== */}
        {exitAuditBanner && (
          <div className="bg-indigo-50/90 border border-indigo-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <RefreshCw className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-indigo-950">
                  {exitAuditBanner.memberName} left after Day {exitAuditBanner.exitDay} · {exitAuditBanner.rebalancedCount}{' '}
                  post-exit {exitAuditBanner.rebalancedCount === 1 ? 'expense' : 'expenses'} recalculated
                </h3>
                <p className="text-xs text-indigo-800/90 mt-0.5">
                  {exitAuditBanner.totalSavedPaise > 0
                    ? `Removed ${formatCurrency(exitAuditBanner.totalSavedPaise, trip.currency)} from ${exitAuditBanner.memberName}’s share and deterministically rebalanced remaining participants to exact paise.`
                    : `No existing post-exit bills needed changes. Future bills after Day ${exitAuditBanner.exitDay} will automatically exclude ${exitAuditBanner.memberName}.`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleUndoExitRejoin(exitAuditBanner.memberId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-indigo-100/60 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors"
              >
                <Undo2 className="w-3.5 h-3.5" />
                Undo / Rejoin Trip
              </button>
              <button
                onClick={() => setExitAuditBanner(null)}
                className="p-1.5 text-indigo-400 hover:text-indigo-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* CLEAN 4-TAB WORKSPACE NAVIGATION                                   */}
        {/* ================================================================== */}
        <nav className="flex items-center gap-1.5 bg-slate-200/60 p-1 rounded-2xl overflow-x-auto w-full sm:w-fit">
          {[
            { id: 'ledger', label: 'Overview & Ledger', icon: Receipt, badge: trip.expenses.length },
            { id: 'route', label: 'Route & Maps', icon: MapPin, badge: trip.stops.length },
            { id: 'members', label: 'Members & Join Log', icon: Users, badge: trip.members.length },
            { id: 'analytics', label: 'Analytics & Settle', icon: PieChart },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>{t.label}</span>
                {t.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                      active ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-200/80 text-slate-600'
                    }`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* ================================================================== */}
        {/* TAB 1: OVERVIEW & CHRONOLOGICAL LEDGER                             */}
        {/* ================================================================== */}
        {activeTab === 'ledger' && (
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {isSoloTrip ? 'Personal Expense Ledger' : 'Shared Expense Ledger'}
                </h2>
                <p className="text-xs text-slate-500">
                  Sorted chronologically (Day 1 → Day {trip.totalDays}). Click × on any chip to remove & rebalance instantly.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={filterDay}
                  onChange={(e) => setFilterDay(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="all">All Days</option>
                  {Array.from({ length: trip.totalDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      Day {d}
                    </option>
                  ))}
                </select>

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {EXPENSE_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>

                {!isSoloTrip && (
                  <button
                    onClick={() => openAddExpense(true, 'rest')}
                    disabled={isClosed}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold transition-colors disabled:opacity-50"
                  >
                    <BedDouble className="w-3.5 h-3.5" />
                    Fixed Booking (Rest)
                  </button>
                )}

                <button
                  onClick={() => openAddExpense(false, 'equal')}
                  disabled={isClosed}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-2xs transition-colors disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                  Add Expense
                </button>
              </div>
            </div>

            {sortedExpenses.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center space-y-2">
                <Receipt className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-sm font-semibold text-slate-700">No expenses logged yet</p>
                <p className="text-xs text-slate-500">Click "Add Expense" above to log your first trip bill.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sortedExpenses.map((exp) => {
                  const cat = EXPENSE_CATEGORIES.find((c) => c.id === exp.category) || EXPENSE_CATEGORIES[5];
                  const CatIcon = cat.icon;
                  const payer = trip.members.find((m) => m.id === exp.paidBy);
                  const entries = Object.entries(exp.sharesPaise || {});
                  const audits = Array.isArray(exp.exitAudit) ? exp.exitAudit : [];

                  return (
                    <div
                      key={exp.id}
                      className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:border-slate-300 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div className={`w-10 h-10 rounded-xl ${cat.color} text-white flex items-center justify-center shrink-0 mt-0.5`}>
                            <CatIcon className="w-5 h-5" />
                          </div>

                          <div className="space-y-1.5 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                                Day {exp.day} · {formatTripDayDate(trip.startDate, exp.day)}
                              </span>
                              <h3 className="font-bold text-sm sm:text-base text-slate-900">
                                {exp.title}
                              </h3>
                              <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${cat.pill}`}>
                                {cat.label}
                              </span>
                              {exp.isFixedCost && (
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200/80">
                                  Fixed
                                </span>
                              )}
                              {exp.splitType === 'rest' && (
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80">
                                  Split Among Rest
                                </span>
                              )}
                              {audits.map((a) => (
                                <span
                                  key={a.memberId}
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200"
                                >
                                  <RefreshCw className="w-3 h-3" />
                                  Rebalanced · {a.memberName.split(' ')[0]} left Day {a.exitDay}
                                </span>
                              ))}
                              {exp.manualLabel && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                                  <SlidersHorizontal className="w-3 h-3" />
                                  {exp.manualLabel}
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-slate-500">
                              Paid by <strong className="text-slate-800">{payer?.name || 'Member'}</strong> · Split among {entries.length}{' '}
                              {entries.length === 1 ? 'person' : 'people'}
                            </p>

                            {exp.note && <p className="text-xs text-slate-500 italic">{exp.note}</p>}

                            <div className="flex items-center gap-1.5 flex-wrap pt-1">
                              {entries.map(([mId, share]) => {
                                const mem = trip.members.find((m) => m.id === mId);
                                return (
                                  <span
                                    key={mId}
                                    className="inline-flex items-center gap-1.5 text-[11px] bg-slate-50 text-slate-700 pl-2.5 pr-1.5 py-1 rounded-lg border border-slate-200/80"
                                  >
                                    <span>{mem?.avatarEmoji}</span>
                                    <span className="font-medium">{mem?.name.split(' ')[0] || mId}</span>
                                    <strong className="text-slate-900">{formatCurrency(share, trip.currency)}</strong>
                                    {!isClosed && entries.length > 1 && (
                                      <button
                                        onClick={() => handleQuickRemoveParticipant(exp, mId)}
                                        title={`Remove ${mem?.name} & rebalance`}
                                        className="p-0.5 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition-colors"
                                      >
                                        <X className="w-3 h-3" />
                                      </button>
                                    )}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 ml-auto">
                          <div className="text-right mr-1">
                            <div className="text-lg font-bold text-slate-900">
                              {formatCurrency(exp.amountPaise, trip.currency)}
                            </div>
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                              {exp.splitType}
                            </div>
                          </div>
                          {!isClosed && (
                            <>
                              <button
                                onClick={() => openRebalanceModal(exp)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 transition-colors"
                              >
                                <SlidersHorizontal className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">Rebalance</span>
                              </button>
                              <button
                                onClick={() => {
                                  updateTrip((p) => ({ ...p, expenses: p.expenses.filter((x) => x.id !== exp.id) }));
                                  showToast('Expense removed');
                                }}
                                className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* ================================================================== */}
        {/* TAB 2: MULTI-STOP ROUTE & GOOGLE MAPS EXPLORER                     */}
        {/* ================================================================== */}
        {activeTab === 'route' && (() => {
          const mapStop = trip.stops.find((s) => s.id === selectedMapStopId) || trip.stops[1] || trip.stops[0];
          const guide = getStopLocalGuide(mapStop?.city);
          const nearbyCatObj = NEARBY_CATEGORIES.find((c) => c.id === nearbyCategory) || NEARBY_CATEGORIES[0];
          const liveNearbyData = liveLocation ? getLiveNearbyRecommendations(liveLocation.lat, liveLocation.lng) : null;
          const fullRouteUrl = `https://www.google.com/maps/dir/${trip.stops.map((s) => encodeURIComponent(s.city)).join('/')}`;
          const liveMapsOpenUrl = liveLocation
            ? `https://www.google.com/maps/search/${encodeURIComponent(nearbyCatObj.query)}/@${liveLocation.lat},${liveLocation.lng},14z`
            : fullRouteUrl;

          const iframeSrc =
            mapViewMode === 'live' && liveLocation
              ? `https://maps.google.com/maps?q=${encodeURIComponent(nearbyCatObj.query)}+near+${liveLocation.lat},${liveLocation.lng}&ll=${liveLocation.lat},${liveLocation.lng}&z=14&output=embed`
              : mapViewMode === 'route' && trip.stops.length >= 2
              ? `https://maps.google.com/maps?saddr=${encodeURIComponent(trip.stops[0].city)}&daddr=${trip.stops
                  .slice(1)
                  .map((s) => encodeURIComponent(s.city))
                  .join('+to:')}&output=embed`
              : `https://maps.google.com/maps?q=${encodeURIComponent(`${mapStop?.city || ''} tourist attractions`)}&t=&z=12&ie=UTF8&iwloc=&output=embed`;

          return (
            <section className="space-y-6">
              {/* Visual Route Corridor Bar */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center gap-2 overflow-x-auto shadow-2xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
                  Stops
                </span>
                {trip.stops.map((st, idx) => {
                  const isSelected = mapViewMode === 'stop' && mapStop?.id === st.id;
                  return (
                    <React.Fragment key={st.id}>
                      <button
                        onClick={() => {
                          setSelectedMapStopId(st.id);
                          setMapViewMode('stop');
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors shrink-0 ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200/80'
                        }`}
                      >
                        <span className="opacity-75">{idx + 1}.</span>
                        <span>{st.city}</span>
                      </button>
                      {idx < trip.stops.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Google Maps & Priced Activities Explorer (with Live Location Near Me) */}
              <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
                <div className="px-5 py-4 border-b border-slate-200/80 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        mapViewMode === 'live'
                          ? 'bg-indigo-50 text-indigo-600'
                          : 'bg-emerald-50 text-emerald-600'
                      }`}
                    >
                      {mapViewMode === 'live' ? <LocateFixed className="w-4 h-4" /> : <MapIcon className="w-4 h-4" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">
                        {mapViewMode === 'live'
                          ? `Nearby Places & Activities — ${liveLocation ? liveNearbyData?.areaLabel : 'Live Location'}`
                          : `Google Maps & Activity Explorer — ${mapViewMode === 'route' ? 'Full Route' : mapStop?.city}`}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {mapViewMode === 'live'
                          ? liveLocation
                            ? `${liveLocation.label} (${liveLocation.lat.toFixed(4)}, ${liveLocation.lng.toFixed(4)})`
                            : 'Allow browser GPS or pick a live pin to discover nearby attractions & activities'
                          : guide.travelEstimate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={handleDetectLiveLocation}
                      disabled={locatingLive}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        mapViewMode === 'live'
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
                      }`}
                    >
                      <LocateFixed className={`w-3.5 h-3.5 ${locatingLive ? 'animate-spin' : ''}`} />
                      <span>{locatingLive ? 'Locating...' : 'Near Me (Live GPS)'}</span>
                    </button>

                    <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                      <button
                        onClick={() => setMapViewMode('stop')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          mapViewMode === 'stop' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        City View
                      </button>
                      <button
                        onClick={() => setMapViewMode('route')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          mapViewMode === 'route' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        Full Route
                      </button>
                      <button
                        onClick={() => {
                          setMapViewMode('live');
                          if (!liveLocation) handleDetectLiveLocation();
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          mapViewMode === 'live' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        Live Nearby
                      </button>
                    </div>
                  </div>
                </div>

                {mapViewMode === 'live' && (
                  <div className="px-5 py-3 bg-indigo-50/50 border-b border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-bold text-indigo-900 mr-1">Filter Near Me:</span>
                      {NEARBY_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setNearbyCategory(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                            nearbyCategory === cat.id
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {liveLocation && (
                        <a
                          href={liveMapsOpenUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-700 hover:underline"
                        >
                          Open Nearby in Google Maps <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-7 min-h-[320px] bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200 relative">
                    {mapViewMode === 'live' && !liveLocation ? (
                      <div className="h-full min-h-[320px] flex flex-col items-center justify-center p-6 text-center space-y-3 bg-slate-50">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                          <LocateFixed className={`w-6 h-6 ${locatingLive ? 'animate-spin' : ''}`} />
                        </div>
                        <div className="max-w-sm space-y-1">
                          <h4 className="font-bold text-sm text-slate-900">
                            {locatingLive ? 'Fetching your live GPS coordinates...' : 'Enable Live Location for Nearby Maps'}
                          </h4>
                          <p className="text-xs text-slate-500">
                            {liveLocationError ||
                              'Allow location access to pin your exact spot on Google Maps and discover nearby sights & activities.'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap justify-center">
                          <button
                            onClick={handleDetectLiveLocation}
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                          >
                            Retry Live GPS
                          </button>
                        </div>
                        <div className="pt-2 border-t border-slate-200/80 w-full max-w-md space-y-1.5">
                          <div className="text-[11px] font-semibold text-slate-500">
                            Or select a quick GPS pin:
                          </div>
                          <div className="flex items-center justify-center gap-1.5 flex-wrap">
                            {[CITY_COORDS[1], CITY_COORDS[4], CITY_COORDS[5], CITY_COORDS[6]].map((pin) => (
                              <button
                                key={pin.key}
                                onClick={() => handleSetSimulatedLivePin(pin)}
                                className="px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 text-[11px] font-semibold"
                              >
                                📍 {pin.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <iframe
                        key={iframeSrc}
                        title="Google Maps Preview"
                        src={iframeSrc}
                        className="w-full h-full min-h-[340px] border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    )}
                  </div>

                  <div className="lg:col-span-5 p-4 space-y-4 max-h-[380px] overflow-y-auto">
                    {mapViewMode === 'live' && liveLocation && (
                      <div className="flex items-center justify-between gap-2 bg-indigo-50/70 border border-indigo-200/80 rounded-xl px-3 py-2 text-[11px]">
                        <span className="font-semibold text-indigo-900">
                          📍 {liveLocation.label}
                        </span>
                        <button
                          onClick={handleDetectLiveLocation}
                          className="text-indigo-700 font-bold hover:underline shrink-0"
                        >
                          Refresh GPS
                        </button>
                      </div>
                    )}

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {mapViewMode === 'live' && liveNearbyData
                          ? `Places Near You (${liveNearbyData.areaLabel})`
                          : `Places to Visit in ${mapStop?.city}`}
                      </h4>
                      {(mapViewMode === 'live' && liveNearbyData ? liveNearbyData.spots : guide.spots).map((sp) => (
                        <div key={sp.name} className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/70 text-xs gap-2">
                          <div>
                            <div className="font-semibold text-slate-900">{sp.name}</div>
                            <div className="text-[10px] text-slate-500">
                              {sp.tag}
                              {sp.distance ? ` · ${sp.distance}` : ''}
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 shrink-0">
                            {sp.priceLabel}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Ticket className="w-3.5 h-3.5 text-amber-500" />
                        {mapViewMode === 'live' && liveNearbyData
                          ? 'Nearby Activities & Prices'
                          : 'Popular Activities & Prices'}
                      </h4>
                      {(mapViewMode === 'live' && liveNearbyData ? liveNearbyData.activities : guide.activities).map((act) => {
                        const targetStop =
                          mapViewMode === 'live' && liveNearbyData
                            ? { city: liveNearbyData.areaLabel, arrivalDay: Math.min(3, trip.totalDays) }
                            : mapStop;
                        const activeCount = Math.max(
                          1,
                          trip.members.filter((m) => isMemberEligibleOnDay(m, Number(targetStop?.arrivalDay) || 1)).length
                        );
                        return (
                          <div key={act.name} className="p-3 rounded-xl bg-amber-50/40 border border-amber-200/70 space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-xs font-bold text-slate-900">{act.name}</span>
                                {act.distance && (
                                  <span className="ml-1.5 text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                                    {act.distance}
                                  </span>
                                )}
                              </div>
                              <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md shrink-0">
                                {formatCurrency(act.pricePerPerson * 100, trip.currency)}/p
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-slate-600">
                              <span>
                                {act.duration} · Group ({activeCount}):{' '}
                                <strong>{formatCurrency(act.pricePerPerson * activeCount * 100, trip.currency)}</strong>
                              </span>
                              <button
                                onClick={() => handleAddActivityExpense(targetStop, act)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[11px]"
                              >
                                <Plus className="w-3 h-3" /> Add to Expenses
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Editable Itinerary List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">Itinerary & Travel Modes</h3>
                  <button
                    onClick={() => {
                      setInsertAfterIdx(trip.stops.length - 2);
                      setShowAddStop(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                  >
                    <Plus className="w-4 h-4" /> Add Stop
                  </button>
                </div>

                {trip.stops.map((stop, idx) => {
                  const isLast = idx === trip.stops.length - 1;
                  const modeObj = TRAVEL_MODES.find((m) => m.id === stop.modeToNext) || TRAVEL_MODES[1];
                  const MIcon = modeObj.icon;
                  const isEditing = editingStopId === stop.id;

                  return (
                    <React.Fragment key={stop.id}>
                      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs">
                        {isEditing ? (
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <input
                                value={editStopForm.city}
                                onChange={(e) => setEditStopForm({ ...editStopForm, city: e.target.value })}
                                className="px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                              />
                              <input
                                value={editStopForm.duration}
                                onChange={(e) => setEditStopForm({ ...editStopForm, duration: e.target.value })}
                                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                              />
                              <input
                                value={editStopForm.notes}
                                onChange={(e) => setEditStopForm({ ...editStopForm, notes: e.target.value })}
                                placeholder="Notes"
                                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                              />
                            </div>
                            <div className="flex justify-end gap-2">
                              <button onClick={() => setEditingStopId(null)} className="px-3 py-1.5 text-xs font-semibold text-slate-600">
                                Cancel
                              </button>
                              <button
                                onClick={() => {
                                  updateTrip((p) => ({
                                    ...p,
                                    stops: p.stops.map((s) => (s.id === stop.id ? { ...s, ...editStopForm } : s)),
                                  }));
                                  setEditingStopId(null);
                                  showToast('Stop updated');
                                }}
                                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between gap-3 flex-wrap">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                                {idx + 1}
                              </div>
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-bold text-slate-900">{stop.city}</span>
                                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                    Day {stop.arrivalDay}
                                    {stop.departureDay > stop.arrivalDay ? `–${stop.departureDay}` : ''} · {stop.duration}
                                  </span>
                                </div>
                                {stop.notes && <p className="text-xs text-slate-500 mt-0.5">{stop.notes}</p>}
                              </div>
                            </div>

                            <div className="flex items-center gap-1 ml-auto">
                              <button
                                onClick={() => {
                                  setEditingStopId(stop.id);
                                  setEditStopForm({
                                    city: stop.city,
                                    arrivalDay: stop.arrivalDay,
                                    departureDay: stop.departureDay,
                                    duration: stop.duration,
                                    notes: stop.notes || '',
                                  });
                                }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                disabled={idx === 0}
                                onClick={() =>
                                  updateTrip((p) => {
                                    const arr = [...p.stops];
                                    [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                                    return { ...p, stops: arr.map((s, i) => ({ ...s, modeToNext: i === arr.length - 1 ? null : s.modeToNext || 'cab' })) };
                                  })
                                }
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 disabled:opacity-30"
                              >
                                <ArrowUp className="w-4 h-4" />
                              </button>
                              <button
                                disabled={isLast}
                                onClick={() =>
                                  updateTrip((p) => {
                                    const arr = [...p.stops];
                                    [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                                    return { ...p, stops: arr.map((s, i) => ({ ...s, modeToNext: i === arr.length - 1 ? null : s.modeToNext || 'cab' })) };
                                  })
                                }
                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 disabled:opacity-30"
                              >
                                <ArrowDown className="w-4 h-4" />
                              </button>
                              {trip.stops.length > 2 && (
                                <button
                                  onClick={() =>
                                    updateTrip((p) => {
                                      const arr = p.stops.filter((s) => s.id !== stop.id);
                                      return { ...p, stops: arr.map((s, i) => ({ ...s, modeToNext: i === arr.length - 1 ? null : s.modeToNext || 'cab' })) };
                                    })
                                  }
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {!isLast && (
                        <div className="flex items-center justify-between px-4 py-0.5 flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <div className="w-0.5 h-5 bg-slate-200 ml-3" />
                            <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 py-1">
                              <MIcon className="w-3.5 h-3.5 text-indigo-600" />
                              <select
                                value={stop.modeToNext || 'cab'}
                                onChange={(e) => {
                                  const m = e.target.value;
                                  updateTrip((p) => ({
                                    ...p,
                                    stops: p.stops.map((s) => (s.id === stop.id ? { ...s, modeToNext: m } : s)),
                                  }));
                                  showToast(`Updated leg to ${m.toUpperCase()}`);
                                }}
                                className="text-xs font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                              >
                                {TRAVEL_MODES.map((m) => (
                                  <option key={m.id} value={m.id}>
                                    {m.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setInsertAfterIdx(idx);
                              setShowAddStop(true);
                            }}
                            className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50/70 px-2.5 py-1 rounded-lg border border-indigo-200/70"
                          >
                            + Insert Stop Between
                          </button>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </section>
          );
        })()}

        {/* ================================================================== */}
        {/* TAB 3: MEMBERS, LIVE JOIN ROSTER & LIFECYCLE                       */}
        {/* ================================================================== */}
        {activeTab === 'members' && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Self-Contained Shareable Invite Link Bar */}
              <div className="bg-white rounded-2xl border border-indigo-200/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                <div className="min-w-0 space-y-1">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5 flex-wrap">
                    <Link2 className="w-4 h-4 text-indigo-600" />
                    <span>Live-Sync Invite Link ({trip.joinCode})</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Auto-syncs joined members to Admin
                    </span>
                  </div>
                  <div className="w-full text-left text-[11px] font-mono text-indigo-700 bg-indigo-50/50 px-2.5 py-1.5 rounded-lg border border-indigo-200/80 truncate">
                    {buildInviteUrl(trip)}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    onClick={() => syncActiveTripWithCloud(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${cloudStatus === 'syncing' ? 'animate-spin' : ''}`} />
                    <span>Sync Now</span>
                  </button>
                  <button
                    onClick={handleCopyInviteUrl}
                    className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                  >
                    Copy Link
                  </button>
                  <a
                    href={whatsAppInviteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Group Join History & Roster Header */}
              <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-bold text-slate-900">
                  Joined Members for "{trip.name}" ({trip.members.length})
                </h3>
                {lastSyncedAt && (
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Synced {lastSyncedAt.toLocaleTimeString()}
                  </span>
                )}
              </div>

              {/* Member Cards */}
              <div className="space-y-2.5">
                {trip.members.map((m) => {
                  const hasLeft = m.exitDay !== null;
                  return (
                    <div
                      key={m.id}
                      className={`bg-white rounded-2xl border p-4 flex items-center justify-between flex-wrap gap-3 ${
                        hasLeft ? 'border-amber-200 bg-amber-50/20' : 'border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${m.avatarColor} text-white flex items-center justify-center text-lg shrink-0`}>
                          {m.avatarEmoji}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-sm text-slate-900">{m.name}</span>
                            <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                              {m.tagName}
                            </span>
                            <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              {m.role}
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {m.joinedVia || 'Joined'} · {formatJoinedTime(m.joinedAt)}
                            </span>
                            {m.joinDay > 1 && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                                Joined Day {m.joinDay}
                              </span>
                            )}
                            {hasLeft && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                                Left After Day {m.exitDay}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2 flex-wrap">
                            {m.gmail ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700">
                                <Mail className="w-3 h-3" /> {m.gmail}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-indigo-700">
                                <Phone className="w-3 h-3" /> {m.phone || 'Verified Phone'}
                              </span>
                            )}
                            <span>·</span>
                            <span>
                              Group: <strong>{trip.joinCode}</strong> · Active Day {m.joinDay} → Day {hasLeft ? m.exitDay : trip.totalDays}
                            </span>
                          </div>
                        </div>
                      </div>

                      {isAdmin && m.id !== activeUserId && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateTrip((p) => ({
                                ...p,
                                members: p.members.map((x) =>
                                  x.id === m.id ? { ...x, role: x.role === 'admin' ? 'member' : 'admin' } : x
                                ),
                              }))
                            }
                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200"
                          >
                            {m.role === 'admin' ? 'Demote' : 'Make Admin'}
                          </button>

                          {!hasLeft ? (
                            <button
                              onClick={() => openExitModal(m)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
                            >
                              <UserMinus className="w-3.5 h-3.5" />
                              Mark Left Early
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUndoExitRejoin(m.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                            >
                              <Undo2 className="w-3.5 h-3.5" />
                              Undo Exit / Rejoin
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Add Member Form */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 h-fit space-y-4">
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  {isSoloTrip ? 'Invite Friend (Upgrade to Group)' : 'Add Member / Late Joiner'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Add with Gmail ID or Phone Number, avatar & @tag_name.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!addMemName.trim()) {
                    showToast('Enter the member’s name.');
                    return;
                  }
                  if (addMemAuthMethod === 'gmail' && !isValidGmail(addMemGmail)) {
                    showToast('Enter a valid @gmail.com address.');
                    return;
                  }
                  if (addMemAuthMethod === 'phone' && !isValidPhone(addMemPhone)) {
                    showToast('Enter a valid 10–15 digit phone number.');
                    return;
                  }
                  const av = AVATAR_PRESETS.find((a) => a.emoji === addMemAvatar) || AVATAR_PRESETS[0];
                  const d = Number(addMemDay);
                  const nm = {
                    id: `m-${Date.now()}`,
                    name: addMemName.trim(),
                    gmail: addMemAuthMethod === 'gmail' ? addMemGmail.trim().toLowerCase() : '',
                    phone: addMemAuthMethod === 'phone' ? formatPhoneNice(addMemPhone) : '',
                    authMethod: addMemAuthMethod,
                    tagName: normalizeTagName(addMemTag, addMemName),
                    avatarEmoji: av.emoji,
                    role: 'member',
                    joinDay: d,
                    exitDay: null,
                    avatarColor: av.bg,
                    joinedAt: new Date().toISOString(),
                    joinedVia: 'Added Manually',
                  };
                  updateTrip((p) => ({
                    ...p,
                    mode: 'group',
                    members: [...p.members, nm],
                  }));
                  setAddMemName('');
                  setAddMemGmail('');
                  setAddMemPhone('');
                  setAddMemTag('');
                  showToast(`${nm.name} (${nm.tagName}) added on Day ${d}`);
                }}
                className="space-y-3"
              >
                <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setAddMemAuthMethod('gmail')}
                    className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold ${
                      addMemAuthMethod === 'gmail' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                    }`}
                  >
                    <Mail className="w-3.5 h-3.5" /> Gmail ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddMemAuthMethod('phone')}
                    className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold ${
                      addMemAuthMethod === 'phone' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5" /> Phone No.
                  </button>
                </div>

                {addMemAuthMethod === 'gmail' ? (
                  <input
                    type="email"
                    required
                    placeholder="friend@gmail.com"
                    value={addMemGmail}
                    onChange={(e) => setAddMemGmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                ) : (
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={addMemPhone}
                    onChange={(e) => setAddMemPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                )}
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={addMemName}
                    onChange={(e) => setAddMemName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="@tag_name"
                    value={addMemTag}
                    onChange={(e) => setAddMemTag(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {AVATAR_PRESETS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setAddMemAvatar(av.emoji)}
                      className={`py-1.5 rounded-lg border text-sm ${
                        addMemAvatar === av.emoji ? 'bg-indigo-50 border-indigo-500' : 'border-slate-200'
                      }`}
                    >
                      {av.emoji}
                    </button>
                  ))}
                </div>
                <select
                  value={addMemDay}
                  onChange={(e) => setAddMemDay(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  {Array.from({ length: trip.totalDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      Joins Day {d} ({formatTripDayDate(trip.startDate, d)})
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                >
                  + Add Member
                </button>
              </form>
            </div>
          </section>
        )}

        {/* ================================================================== */}
        {/* TAB 4: ANALYTICS & MINIMUM-CASH-FLOW SETTLEMENT                    */}
        {/* ================================================================== */}
        {activeTab === 'analytics' && (
          <section className="space-y-6">
            {/* Final Settlement Banner */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
              <div className="flex items-start gap-3">
                <Award className="w-7 h-7 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-base sm:text-lg font-bold">
                    {isClosed ? 'Final Trip Settlement Locked' : 'Live End-of-Trip Settlement Plan'}
                  </h2>
                  <p className="text-xs text-emerald-50 mt-0.5">
                    {isSoloTrip
                      ? `Total solo spend: ${formatCurrency(financials.totalTripPaise, trip.currency)} across ${trip.expenses.length} expenses.`
                      : `Compressed ${financials.rawPairwiseDebts.length} raw pairwise debts into ${financials.simplifiedTransfers.length} optimal transfer(s) with zero rounding drift.`}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCopyWhatsApp}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-bold shrink-0 shadow-2xs"
              >
                <Share2 className="w-3.5 h-3.5" />
                Copy WhatsApp Summary
              </button>
            </div>

            {/* Transfers Card */}
            {!isSoloTrip && (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="font-bold text-base text-slate-900">Who Pays Whom</h3>
                  <button
                    onClick={() => setShowRawDebts(!showRawDebts)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                  >
                    {showRawDebts
                      ? 'Show Minimized Transfers'
                      : `Compare Raw Pairwise (${financials.rawPairwiseDebts.length})`}
                  </button>
                </div>

                {!showRawDebts ? (
                  financials.simplifiedTransfers.length === 0 ? (
                    <div className="p-6 text-center rounded-xl bg-emerald-50 text-emerald-800 text-sm font-semibold">
                      All balances are completely settled (₹0 owed)!
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {financials.simplifiedTransfers.map((tx, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
                              {tx.fromName.split(' ')[0]}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                            <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                              {tx.toName.split(' ')[0]}
                            </span>
                          </div>
                          <span className="text-base font-bold text-slate-900">
                            {formatCurrency(tx.amountPaise, trip.currency)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )
                ) : (
                  <div className="space-y-1.5 max-h-60 overflow-y-auto">
                    {financials.rawPairwiseDebts.map((d, idx) => {
                      const from = trip.members.find((m) => m.id === d.from);
                      const to = trip.members.find((m) => m.id === d.to);
                      return (
                        <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-slate-50">
                          <span>
                            <strong>{from?.name.split(' ')[0]}</strong> owes <strong>{to?.name.split(' ')[0]}</strong> ·{' '}
                            <span className="text-slate-500">{d.expenseTitle}</span>
                          </span>
                          <span className="font-bold">{formatCurrency(d.amountPaise, trip.currency)}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Category & Day Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3.5">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-indigo-600" /> Category Breakdown
                </h4>
                {EXPENSE_CATEGORIES.map((c) => {
                  const val = financials.categoryTotalsPaise[c.id] || 0;
                  const pct = financials.totalTripPaise > 0 ? Math.round((val / financials.totalTripPaise) * 100) : 0;
                  return (
                    <div key={c.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-600 font-medium">{c.label}</span>
                        <span className="font-bold text-slate-900">
                          {formatCurrency(val, trip.currency)} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${c.color} rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between space-y-4">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-600" /> Day-Wise Spending Trend
                </h4>
                <div
                  className="grid gap-2 items-end h-44 pt-4 border-b border-slate-100 pb-2"
                  style={{ gridTemplateColumns: `repeat(${Math.min(trip.totalDays, 8)}, minmax(0, 1fr))` }}
                >
                  {Array.from({ length: Math.min(trip.totalDays, 8) }, (_, i) => i + 1).map((d) => {
                    const val = financials.dayTotalsPaise[d] || 0;
                    const max = Math.max(1, ...Object.values(financials.dayTotalsPaise));
                    const h = Math.round((val / max) * 100);
                    return (
                      <div key={d} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <span className="text-[10px] font-bold text-slate-700 truncate max-w-full">
                          {val > 0 ? formatCurrency(val, trip.currency) : `${trip.currency}0`}
                        </span>
                        <div className="w-full max-w-[32px] bg-slate-100 rounded-t-lg h-28 flex items-end overflow-hidden">
                          <div className="w-full bg-indigo-600 rounded-t-lg transition-all duration-500" style={{ height: `${h}%` }} />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500">D{d}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Paid vs Consumed Table */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 overflow-x-auto">
              <h4 className="font-bold text-sm text-slate-900 mb-3">Paid vs. Actual Consumed</h4>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 uppercase">
                    <th className="py-2 px-3">Member</th>
                    <th className="py-2 px-3">Window</th>
                    <th className="py-2 px-3 text-right">Paid</th>
                    <th className="py-2 px-3 text-right">Consumed</th>
                    <th className="py-2 px-3 text-right">Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {trip.members.map((m) => {
                    const st = financials.memberStats[m.id];
                    return (
                      <tr key={m.id}>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          {m.avatarEmoji} {m.name}
                        </td>
                        <td className="py-2.5 px-3 text-slate-500">
                          Day {m.joinDay} → Day {m.exitDay || trip.totalDays}
                        </td>
                        <td className="py-2.5 px-3 text-right font-medium">{formatCurrency(st.paidPaise, trip.currency)}</td>
                        <td className="py-2.5 px-3 text-right font-medium">{formatCurrency(st.consumedPaise, trip.currency)}</td>
                        <td className={`py-2.5 px-3 text-right font-bold ${st.netPaise > 0 ? 'text-emerald-600' : st.netPaise < 0 ? 'text-rose-600' : 'text-slate-500'}`}>
                          {st.netPaise > 0 ? '+' : ''}
                          {formatCurrency(st.netPaise, trip.currency)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* ==================================================================== */}
      {/* MODAL 1: MID-TRIP EARLY EXIT & RECALCULATION PREVIEW                 */}
      {/* ==================================================================== */}
      {exitModalMember && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Mark {exitModalMember.name} as Left Early
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Choose their last active day. Post-exit expenses will deterministically rebalance across remaining participants.
                </p>
              </div>
              <button onClick={() => setExitModalMember(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between bg-slate-50 px-4 py-3 rounded-xl border border-slate-200/80">
              <span className="text-xs font-semibold text-slate-700">Last Active Day on Trip:</span>
              <select
                value={exitDayChoice}
                onChange={(e) => setExitDayChoice(Number(e.target.value))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900"
              >
                {Array.from({ length: trip.totalDays }, (_, i) => i + 1)
                  .filter((d) => d >= exitModalMember.joinDay)
                  .map((d) => (
                    <option key={d} value={d}>
                      Day {d} ({formatTripDayDate(trip.startDate, d)})
                    </option>
                  ))}
              </select>
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Post-Exit Expenses After Day {exitDayChoice} ({exitImpactList.length})
              </div>
              {exitImpactList.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
                  No existing expenses dated after Day {exitDayChoice} include {exitModalMember.name}. Future expenses will automatically exclude them.
                </div>
              ) : (
                exitImpactList.map((item) => {
                  const checked = !!exitSelectedExpIds[item.expenseId];
                  return (
                    <label
                      key={item.expenseId}
                      className={`block p-3 rounded-xl border cursor-pointer transition-colors ${
                        checked ? 'bg-indigo-50/50 border-indigo-200' : 'bg-slate-50 border-slate-200 opacity-75'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) =>
                              setExitSelectedExpIds((prev) => ({
                                ...prev,
                                [item.expenseId]: e.target.checked,
                              }))
                            }
                            className="mt-0.5 rounded border-slate-300 text-indigo-600"
                          />
                          <div>
                            <div className="text-xs font-bold text-slate-900">
                              Day {item.day} · {item.title}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              {exitModalMember.name}’s share:{' '}
                              <span className="line-through text-rose-600">
                                {formatCurrency(item.leavingOldSharePaise, trip.currency)}
                              </span>{' '}
                              → <strong className="text-emerald-700">{checked ? '₹0' : 'Kept (Non-refundable)'}</strong>
                            </div>
                            {item.edgeNote && (
                              <div className="text-[10px] text-indigo-700 mt-0.5">{item.edgeNote}</div>
                            )}
                          </div>
                        </div>
                        <span className="text-xs font-bold text-slate-800 shrink-0">
                          {formatCurrency(item.amountPaise, trip.currency)}
                        </span>
                      </div>
                    </label>
                  );
                })
              )}
            </div>

            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Net Balance Impact Preview
              </div>
              <div className="grid grid-cols-2 gap-2">
                {exitNetDeltaPreview.map((row) => (
                  <div key={row.id} className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded-lg border border-slate-200/70 text-[11px]">
                    <span className="font-semibold text-slate-800">
                      {row.avatarEmoji} {row.name.split(' ')[0]}
                    </span>
                    <span
                      className={`font-bold ${
                        row.delta > 0 ? 'text-emerald-600' : row.delta < 0 ? 'text-rose-600' : 'text-slate-400'
                      }`}
                    >
                      {row.delta === 0
                        ? 'No change'
                        : `${row.delta > 0 ? '+' : ''}${formatCurrency(row.delta, trip.currency)}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setExitModalMember(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmMidTripExit}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-2xs"
              >
                Confirm Exit & Recalculate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 2: ADD EXPENSE                                                 */}
      {/* ==================================================================== */}
      {showAddExpense && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {expIsFixed ? 'Add Fixed Booking (Split Among Rest)' : 'Add Trip Expense'}
              </h3>
              <button onClick={() => setShowAddExpense(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveExpense} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Expense Title (e.g. Udaipur Rooftop Dinner)"
                value={expTitle}
                onChange={(e) => setExpTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder={`Amount (${trip.currency})`}
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                />
                <select
                  value={expCategory}
                  onChange={(e) => setExpCategory(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  {EXPENSE_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={expDay}
                  onChange={(e) => setExpDay(Number(e.target.value))}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  {Array.from({ length: trip.totalDays }, (_, i) => i + 1).map((d) => (
                    <option key={d} value={d}>
                      Day {d} ({formatTripDayDate(trip.startDate, d)})
                    </option>
                  ))}
                </select>

                {!isSoloTrip && (
                  <select
                    value={expPaidBy}
                    onChange={(e) => setExpPaidBy(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    {trip.members.map((m) => (
                      <option key={m.id} value={m.id}>
                        Paid by {m.name.split(' ')[0]}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {!isSoloTrip && (
                <>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                    {[
                      { id: 'equal', label: 'Equal Split' },
                      { id: 'rest', label: 'Split Rest' },
                      { id: 'exact', label: 'Exact' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setExpSplitType(st.id)}
                        className={`py-1.5 rounded-lg text-xs font-semibold ${
                          expSplitType === st.id ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-1.5 max-h-40 overflow-y-auto bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    {trip.members.map((m) => {
                      const eligible = isMemberEligibleOnDay(m, expDay);
                      const checked = expParticipants.includes(m.id);
                      const previewPaise = addExpPreview[m.id] || 0;
                      return (
                        <div key={m.id} className="flex items-center justify-between gap-2 text-xs">
                          <label className="flex items-center gap-2 cursor-pointer">
                            {expSplitType !== 'exact' && (
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  if (e.target.checked) setExpParticipants((p) => [...new Set([...p, m.id])]);
                                  else setExpParticipants((p) => p.filter((id) => id !== m.id));
                                }}
                                className="rounded border-slate-300 text-indigo-600"
                              />
                            )}
                            <span>{m.avatarEmoji}</span>
                            <span className={eligible ? 'text-slate-800 font-medium' : 'text-slate-400 line-through'}>
                              {m.name.split(' ')[0]}
                            </span>
                            {!eligible && (
                              <span className="text-[10px] text-amber-700 bg-amber-100 px-1.5 rounded">
                                {m.joinDay > expDay ? `Joins D${m.joinDay}` : `Left D${m.exitDay}`}
                              </span>
                            )}
                          </label>

                          {expSplitType === 'exact' ? (
                            <input
                              type="number"
                              step="0.01"
                              placeholder="0.00"
                              value={expExact[m.id] || ''}
                              onChange={(e) => setExpExact({ ...expExact, [m.id]: e.target.value })}
                              className="w-24 px-2 py-1 rounded-lg border border-slate-300 bg-white text-right text-xs font-bold"
                            />
                          ) : (
                            <span className="font-bold text-slate-700">
                              {formatCurrency(previewPaise, trip.currency)}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              <input
                type="text"
                placeholder="Note (optional)"
                value={expNote}
                onChange={(e) => setExpNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddExpense(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                >
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 3: MANUAL REBALANCE EXPENSE                                    */}
      {/* ==================================================================== */}
      {activeRebalanceExp && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Rebalance · {activeRebalanceExp.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Total: <strong>{formatCurrency(activeRebalanceExp.amountPaise, trip.currency)}</strong> · Day {activeRebalanceExp.day}
                </p>
              </div>
              <button onClick={() => setRebalanceExpId(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveRebalanceModal} className="space-y-3">
              <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setRebalanceType('equal')}
                  className={`py-1.5 rounded-lg text-xs font-semibold ${
                    rebalanceType === 'equal' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Equal Split
                </button>
                <button
                  type="button"
                  onClick={() => setRebalanceType('exact')}
                  className={`py-1.5 rounded-lg text-xs font-semibold ${
                    rebalanceType === 'exact' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Exact Amounts
                </button>
              </div>

              <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200/80 max-h-52 overflow-y-auto">
                {trip.members.map((m) => {
                  const included = rebalanceIds.includes(m.id);
                  const oldVal = activeRebalanceExp.sharesPaise?.[m.id] || 0;
                  const newVal = rebalancePreview[m.id] || 0;
                  return (
                    <div key={m.id} className="flex items-center justify-between gap-2 text-xs">
                      <label className="flex items-center gap-2 cursor-pointer">
                        {rebalanceType === 'equal' && (
                          <input
                            type="checkbox"
                            checked={included}
                            onChange={(e) => {
                              if (e.target.checked) setRebalanceIds((p) => [...new Set([...p, m.id])]);
                              else setRebalanceIds((p) => p.filter((id) => id !== m.id));
                            }}
                            className="rounded border-slate-300 text-indigo-600"
                          />
                        )}
                        <span>{m.avatarEmoji}</span>
                        <span className="font-semibold text-slate-800">{m.name.split(' ')[0]}</span>
                      </label>

                      {rebalanceType === 'exact' ? (
                        <input
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={rebalanceExact[m.id] || ''}
                          onChange={(e) => setRebalanceExact({ ...rebalanceExact, [m.id]: e.target.value })}
                          className="w-24 px-2 py-1 rounded-lg border border-slate-300 bg-white text-right text-xs font-bold"
                        />
                      ) : (
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 mr-1.5">
                            {formatCurrency(oldVal, trip.currency)} →
                          </span>
                          <strong className="text-indigo-700">{formatCurrency(newVal, trip.currency)}</strong>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRebalanceExpId(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                >
                  Apply Rebalance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: ADD / INSERT STOP                                           */}
      {/* ==================================================================== */}
      {showAddStop && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Add Route Stop</h3>
              <button onClick={() => setShowAddStop(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddStop} className="space-y-3">
              <input type="text" required placeholder="City Name (e.g. Jodhpur)" value={newStop.city} onChange={(e) => setNewStop({ ...newStop, city: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm" />
              <div className="grid grid-cols-2 gap-2">
                <input type="number" min={1} max={trip.totalDays} value={newStop.arrivalDay} onChange={(e) => setNewStop({ ...newStop, arrivalDay: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-xs" placeholder="Arrival Day" />
                <input type="number" min={1} max={trip.totalDays} value={newStop.departureDay} onChange={(e) => setNewStop({ ...newStop, departureDay: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-xs" placeholder="Departure Day" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input type="text" value={newStop.duration} onChange={(e) => setNewStop({ ...newStop, duration: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-xs" placeholder="Duration" />
                <select value={newStop.modeToNext} onChange={(e) => setNewStop({ ...newStop, modeToNext: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white">
                  {TRAVEL_MODES.map((m) => (
                    <option key={m.id} value={m.id}>{m.label}</option>
                  ))}
                </select>
              </div>
              <input type="text" placeholder="Notes (optional)" value={newStop.notes} onChange={(e) => setNewStop({ ...newStop, notes: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddStop(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">Save Stop</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 5: CALCULATION RULES                                           */}
      {/* ==================================================================== */}
      {showReadmeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">TripSplit — Splitting & Settlement Rules</h3>
              <button onClick={() => setShowReadmeModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <strong className="text-slate-900 block mb-1">1. Exact Integer-Paise Precision</strong>
                All expenses and shares are computed in integer paise (1 INR = 100p). Uneven splits distribute exact remainder paise deterministically so shares always sum to the exact bill total.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <strong className="text-slate-900 block mb-1">2. Mid-Trip Exit Recalculation</strong>
                Marking a member as left after Day X previews all post-exit expenses with per-expense opt-out toggles, preserves payer credit if the leaver paid upfront, and supports 1-click Undo/Rejoin.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <strong className="text-slate-900 block mb-1">3. Minimum-Cash-Flow Settlement</strong>
                Net balances (Paid − Consumed) are matched greedily between sorted debtors and creditors, collapsing circular debts into at most N − 1 transfers.
              </div>
            </div>
            <div className="flex justify-end">
              <button onClick={() => setShowReadmeModal(false)} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <TripSplitErrorBoundary>
      <TripSplitWorkspace />
    </TripSplitErrorBoundary>
  );
}
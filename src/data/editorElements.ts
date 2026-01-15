// Editor Elements - Icons, Shapes, Stickers, and Frames for the Canva-like editor

export interface EditorIcon {
  id: string;
  name: { ar: string; en: string };
  category: string;
  svg: string;
}

export interface EditorShape {
  id: string;
  name: { ar: string; en: string };
  type: 'rect' | 'circle' | 'triangle' | 'polygon' | 'star' | 'heart' | 'arrow' | 'line' | 'path';
  svg: string;
}

export interface EditorSticker {
  id: string;
  name: { ar: string; en: string };
  category: string;
  svg: string;
}

export interface EditorFrame {
  id: string;
  name: { ar: string; en: string };
  svg: string;
  clipPath: string;
}

export interface EditorDivider {
  id: string;
  name: { ar: string; en: string };
  svg: string;
}

// Icon Categories
export const iconCategories = [
  { id: 'celebration', name: { ar: 'احتفالات', en: 'Celebration' } },
  { id: 'nature', name: { ar: 'طبيعة', en: 'Nature' } },
  { id: 'love', name: { ar: 'حب', en: 'Love' } },
  { id: 'social', name: { ar: 'اجتماعي', en: 'Social' } },
  { id: 'arrows', name: { ar: 'أسهم', en: 'Arrows' } },
  { id: 'decorative', name: { ar: 'زخرفة', en: 'Decorative' } },
  { id: 'food', name: { ar: 'طعام', en: 'Food' } },
  { id: 'travel', name: { ar: 'سفر', en: 'Travel' } },
  { id: 'religious', name: { ar: 'ديني', en: 'Religious' } },
  { id: 'symbols', name: { ar: 'رموز', en: 'Symbols' } },
];

// Icons library - 80+ icons
export const editorIcons: EditorIcon[] = [
  // Celebration icons
  {
    id: 'balloon',
    name: { ar: 'بالون', en: 'Balloon' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="9" rx="6" ry="8"/><path d="M12 17 L12 22 M10 22 L14 22" stroke="currentColor" stroke-width="1" fill="none"/></svg>`,
  },
  {
    id: 'balloon-heart',
    name: { ar: 'بالون قلب', en: 'Heart Balloon' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 5C12 5 10 2 7 2C4 2 2 4.5 2 7C2 12 12 17 12 17C12 17 22 12 22 7C22 4.5 20 2 17 2C14 2 12 5 12 5Z"/><line x1="12" y1="17" x2="12" y2="22" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  {
    id: 'gift',
    name: { ar: 'هدية', en: 'Gift' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="8" width="18" height="13" rx="1"/><rect x="3" y="8" width="18" height="4" rx="1"/><line x1="12" y1="8" x2="12" y2="21" stroke="white" stroke-width="2"/><path d="M12 8 C12 8 9 5 7 5 C5 5 4 6 4 7 C4 8 5 9 7 9 L12 8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 8 C12 8 15 5 17 5 C19 5 20 6 20 7 C20 8 19 9 17 9 L12 8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'cake',
    name: { ar: 'كعكة', en: 'Cake' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 6c1.11 0 2-.9 2-2 0-.38-.1-.73-.29-1.03L12 0l-1.71 2.97c-.19.3-.29.65-.29 1.03 0 1.1.9 2 2 2zm4.6 9.99l-1.07-1.07-1.08 1.07c-1.3 1.3-3.58 1.31-4.89 0l-1.07-1.07-1.09 1.07C6.75 16.64 5.88 17 4.96 17c-.73 0-1.4-.23-1.96-.61V21c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-4.61c-.56.38-1.23.61-1.96.61-.92 0-1.79-.36-2.44-1.01zM18 9h-5V7h-2v2H6c-1.66 0-3 1.34-3 3v1.54c0 1.08.88 1.96 1.96 1.96.52 0 1.02-.2 1.38-.57l2.14-2.13 2.13 2.13c.74.74 2.03.74 2.77 0l2.14-2.13 2.13 2.13c.37.37.86.57 1.38.57 1.08 0 1.96-.88 1.96-1.96V12C21 10.34 19.66 9 18 9z"/></svg>`,
  },
  {
    id: 'confetti',
    name: { ar: 'قصاصات', en: 'Confetti' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="3" height="3" rx="0.5" transform="rotate(15 5.5 5.5)"/><rect x="17" y="3" width="3" height="3" rx="0.5" transform="rotate(-20 18.5 4.5)"/><rect x="10" y="2" width="2" height="2" rx="0.5" transform="rotate(45 11 3)"/><rect x="2" y="12" width="2.5" height="2.5" rx="0.5" transform="rotate(30 3.25 13.25)"/><rect x="19" y="11" width="2.5" height="2.5" rx="0.5" transform="rotate(-15 20.25 12.25)"/><circle cx="8" cy="9" r="1.5"/><circle cx="16" cy="8" r="1"/><circle cx="12" cy="14" r="1.5"/><rect x="5" y="18" width="2" height="2" rx="0.5" transform="rotate(25 6 19)"/><rect x="14" y="17" width="2.5" height="2.5" rx="0.5" transform="rotate(-10 15.25 18.25)"/><circle cx="20" cy="19" r="1"/></svg>`,
  },
  {
    id: 'party-popper',
    name: { ar: 'مفرقعات', en: 'Party Popper' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 22l14-5-9-9zm12.53-9.47l5.59-5.59c.78-.78.78-2.05 0-2.83l-1.41-1.41c-.78-.78-2.05-.78-2.83 0l-5.59 5.59 4.24 4.24z"/><circle cx="14" cy="5" r="1"/><circle cx="18" cy="3" r="0.75"/><circle cx="20" cy="7" r="1"/><rect x="16" y="9" width="2" height="1" transform="rotate(45 17 9.5)"/></svg>`,
  },
  {
    id: 'champagne',
    name: { ar: 'شمبانيا', en: 'Champagne' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8l1 8c0 3-2 5-5 5s-5-2-5-5l1-8z"/><rect x="11" y="15" width="2" height="5"/><ellipse cx="12" cy="21" rx="4" ry="1"/><circle cx="10" cy="5" r="0.5" fill="white"/><circle cx="14" cy="6" r="0.5" fill="white"/><circle cx="12" cy="4" r="0.5" fill="white"/></svg>`,
  },
  {
    id: 'fireworks',
    name: { ar: 'ألعاب نارية', en: 'Fireworks' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'trophy',
    name: { ar: 'كأس', en: 'Trophy' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H8v2h8v-2h-3v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/></svg>`,
  },
  {
    id: 'medal',
    name: { ar: 'ميدالية', en: 'Medal' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9 7H4l4 5-2 7 6-4 6 4-2-7 4-5h-5l-3-5z"/><circle cx="12" cy="14" r="5" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  // Nature icons
  {
    id: 'flower',
    name: { ar: 'زهرة', en: 'Flower' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="5" rx="3" ry="4"/><ellipse cx="12" cy="19" rx="3" ry="4"/><ellipse cx="5" cy="12" rx="4" ry="3"/><ellipse cx="19" cy="12" rx="4" ry="3"/><ellipse cx="7" cy="7" rx="3" ry="3" transform="rotate(-45 7 7)"/><ellipse cx="17" cy="7" rx="3" ry="3" transform="rotate(45 17 7)"/><ellipse cx="7" cy="17" rx="3" ry="3" transform="rotate(45 7 17)"/><ellipse cx="17" cy="17" rx="3" ry="3" transform="rotate(-45 17 17)"/></svg>`,
  },
  {
    id: 'rose',
    name: { ar: 'وردة', en: 'Rose' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C12 2 9 5 9 8C9 9 10 10 11 10C11 10 10 11 10 13C10 15 12 17 12 17C12 17 14 15 14 13C14 11 13 10 13 10C14 10 15 9 15 8C15 5 12 2 12 2Z"/><path d="M12 17C12 17 10 19 10 20C10 21 11 22 12 22C13 22 14 21 14 20C14 19 12 17 12 17Z"/><path d="M8 10C6 10 4 12 4 14C4 16 6 17 8 16" fill="none" stroke="currentColor" stroke-width="1"/><path d="M16 10C18 10 20 12 20 14C20 16 18 17 16 16" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  {
    id: 'tulip',
    name: { ar: 'توليب', en: 'Tulip' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C10 3 8 5 8 8C8 10 10 12 12 12C14 12 16 10 16 8C16 5 14 3 12 3Z"/><path d="M7 6C5 7 4 9 5 11C6 11 7 10 8 9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M17 6C19 7 20 9 19 11C18 11 17 10 16 9" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="12" y1="12" x2="12" y2="21" stroke="currentColor" stroke-width="1.5"/><path d="M9 18C10 17 11 17 12 17" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  {
    id: 'leaf',
    name: { ar: 'ورقة', en: 'Leaf' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 6 17 6 22C6 22 11 19 17 17C22 15 22 8 22 2C22 2 18 6 17 8Z"/><path d="M6 22C10 18 14 14 22 2" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/></svg>`,
  },
  {
    id: 'tree',
    name: { ar: 'شجرة', en: 'Tree' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L5 12h3l-3 6h5v4h4v-4h5l-3-6h3L12 2z"/></svg>`,
  },
  {
    id: 'palm-tree',
    name: { ar: 'نخلة', en: 'Palm Tree' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C12 3 8 5 6 8C6 8 9 7 12 8C12 8 8 9 5 12C5 12 9 10 13 11C13 11 9 13 7 16C7 16 11 13 14 13"/><path d="M12 3C12 3 16 5 18 8C18 8 15 7 12 8C12 8 16 9 19 12C19 12 15 10 11 11C11 11 15 13 17 16C17 16 13 13 10 13"/><rect x="11" y="12" width="2" height="10"/></svg>`,
  },
  {
    id: 'star',
    name: { ar: 'نجمة', en: 'Star' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  },
  {
    id: 'star-sparkle',
    name: { ar: 'نجمة لامعة', en: 'Sparkle Star' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z"/></svg>`,
  },
  {
    id: 'sun',
    name: { ar: 'شمس', en: 'Sun' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'moon',
    name: { ar: 'قمر', en: 'Moon' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  },
  {
    id: 'cloud',
    name: { ar: 'سحابة', en: 'Cloud' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 18H6a4 4 0 0 1 0-8h.5a5.5 5.5 0 0 1 11 0h.5a3 3 0 0 1 0 6h-4z"/></svg>`,
  },
  {
    id: 'rainbow',
    name: { ar: 'قوس قزح', en: 'Rainbow' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17C2 10 7 5 14 5C21 5 22 10 22 17"/><path d="M5 17C5 12 8 8 14 8C20 8 19 12 19 17"/><path d="M8 17C8 14 10 11 14 11C18 11 16 14 16 17"/></svg>`,
  },
  {
    id: 'butterfly',
    name: { ar: 'فراشة', en: 'Butterfly' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="7" cy="10" rx="5" ry="6"/><ellipse cx="17" cy="10" rx="5" ry="6"/><ellipse cx="7" cy="17" rx="4" ry="4"/><ellipse cx="17" cy="17" rx="4" ry="4"/><line x1="12" y1="5" x2="12" y2="21" stroke="currentColor" stroke-width="1.5"/><path d="M10 5C10 5 11 3 12 3C13 3 14 5 14 5" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  {
    id: 'bird',
    name: { ar: 'طائر', en: 'Bird' },
    category: 'nature',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 8C16 8 20 5 22 2C20 6 18 10 14 12L16 16L12 14L8 16L10 12C6 10 4 6 2 2C4 5 8 8 12 8Z"/><circle cx="18" cy="5" r="1"/></svg>`,
  },
  // Love icons
  {
    id: 'heart',
    name: { ar: 'قلب', en: 'Heart' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  },
  {
    id: 'heart-double',
    name: { ar: 'قلبان', en: 'Double Hearts' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16l-1-1C4 12 2 10 2 7.5 2 5 4 3 6.5 3c1.3 0 2.5.5 3.5 1.5C11 3.5 12.2 3 13.5 3 16 3 18 5 18 7.5c0 2.5-2 4.5-6 7.5l-1 1-2-1z" transform="translate(-1,0) scale(0.8)"/><path d="M15 20l-1-1C10 16 8 14 8 11.5 8 9 10 7 12.5 7c1.3 0 2.5.5 3.5 1.5C17 7.5 18.2 7 19.5 7 22 7 24 9 24 11.5c0 2.5-2 4.5-6 7.5l-1 1-2-1z" transform="translate(-2,2) scale(0.8)"/></svg>`,
  },
  {
    id: 'heart-arrow',
    name: { ar: 'قلب وسهم', en: 'Heart with Arrow' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/><path d="M3 6L21 18M19 16L21 18L19 20" fill="none" stroke="white" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'rings',
    name: { ar: 'خواتم', en: 'Rings' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/></svg>`,
  },
  {
    id: 'dove',
    name: { ar: 'حمامة', en: 'Dove' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C8 3 5 6 5 10C5 14 8 17 12 18L14 22L15 18C19 17 22 14 22 10L18 8C18 6 16 3 12 3ZM10 10C10 9 11 8 12 8C13 8 14 9 14 10C14 11 13 12 12 12C11 12 10 11 10 10Z"/><path d="M5 10C5 10 2 8 2 6C2 4 4 3 6 4" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  {
    id: 'kiss',
    name: { ar: 'قبلة', en: 'Kiss' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4C10 4 9 5 9 7C9 8 10 9 11 9L9 12L12 10L15 12L13 9C14 9 15 8 15 7C15 5 14 4 12 4Z"/><path d="M8 14C8 14 6 16 6 18C6 20 8 21 10 21"/><path d="M16 14C16 14 18 16 18 18C18 20 16 21 14 21"/><circle cx="12" cy="18" r="2"/></svg>`,
  },
  {
    id: 'cupid',
    name: { ar: 'كيوبيد', en: 'Cupid' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="6" r="3"/><path d="M12 9C10 9 8 11 8 14L8 20L10 18L12 20L14 18L16 20L16 14C16 11 14 9 12 9Z"/><path d="M4 4L2 6L8 12" fill="none" stroke="currentColor" stroke-width="1"/><path d="M20 4L22 6L16 12" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  {
    id: 'love-letter',
    name: { ar: 'رسالة حب', en: 'Love Letter' },
    category: 'love',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7L12 13L21 7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 10L10.5 11.5C10 12 10 13 11 13.5C12 14 13 13.5 12.5 12.5L12 10Z" fill="#ff6b6b"/></svg>`,
  },
  // Social icons
  {
    id: 'people',
    name: { ar: 'أشخاص', en: 'People' },
    category: 'social',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2c0-2.66 5.33-4 9-4"/><circle cx="17" cy="7" r="4"/><path d="M21 21v-2c0-2.66-5.33-4-9-4"/></svg>`,
  },
  {
    id: 'family',
    name: { ar: 'عائلة', en: 'Family' },
    category: 'social',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="7" cy="5" r="3"/><circle cx="17" cy="5" r="3"/><circle cx="12" cy="12" r="2.5"/><path d="M4 21v-3c0-2 2-3 3-3"/><path d="M20 21v-3c0-2-2-3-3-3"/><path d="M9 21v-2c0-1.5 1.5-2.5 3-2.5s3 1 3 2.5v2"/></svg>`,
  },
  {
    id: 'baby',
    name: { ar: 'طفل', en: 'Baby' },
    category: 'social',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="5"/><path d="M8 21c0-3 2-5 4-5s4 2 4 5"/><circle cx="10" cy="7" r="1" fill="white"/><circle cx="14" cy="7" r="1" fill="white"/><path d="M10 10c1 1 3 1 4 0" fill="none" stroke="white" stroke-width="0.5"/></svg>`,
  },
  {
    id: 'baby-stroller',
    name: { ar: 'عربة أطفال', en: 'Baby Stroller' },
    category: 'social',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="20" r="2"/><circle cx="18" cy="20" r="2"/><path d="M4 4h2l3 10h10l2-6H8"/><path d="M10 14h8c1 0 2-1 2-2V8c0-1-1-2-2-2H8"/></svg>`,
  },
  {
    id: 'graduate',
    name: { ar: 'خريج', en: 'Graduate' },
    category: 'social',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>`,
  },
  {
    id: 'handshake',
    name: { ar: 'مصافحة', en: 'Handshake' },
    category: 'social',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 6l3 3-5 5-3-3c-1-1-1-3 1-4l4-1z"/><path d="M13 6l-3 3 5 5 3-3c1-1 1-3-1-4l-4-1z"/><path d="M4 10l4 4"/><path d="M20 10l-4 4"/><path d="M8 18l4-4 4 4"/></svg>`,
  },
  // Arrows
  {
    id: 'arrow-right',
    name: { ar: 'سهم يمين', en: 'Arrow Right' },
    category: 'arrows',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>`,
  },
  {
    id: 'arrow-left',
    name: { ar: 'سهم يسار', en: 'Arrow Left' },
    category: 'arrows',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>`,
  },
  {
    id: 'arrow-up',
    name: { ar: 'سهم أعلى', en: 'Arrow Up' },
    category: 'arrows',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8z"/></svg>`,
  },
  {
    id: 'arrow-down',
    name: { ar: 'سهم أسفل', en: 'Arrow Down' },
    category: 'arrows',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8z"/></svg>`,
  },
  {
    id: 'arrow-curve-right',
    name: { ar: 'سهم منحني', en: 'Curved Arrow' },
    category: 'arrows',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 4l-4 4 4 4V9c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H6c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8V4z"/></svg>`,
  },
  {
    id: 'arrow-double',
    name: { ar: 'سهم مزدوج', en: 'Double Arrow' },
    category: 'arrows',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6l6 6-6 6V6z"/><path d="M12 6l6 6-6 6V6z"/></svg>`,
  },
  // Decorative icons
  {
    id: 'sparkle',
    name: { ar: 'بريق', en: 'Sparkle' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14 9L21 11L14 13L12 20L10 13L3 11L10 9L12 2Z"/></svg>`,
  },
  {
    id: 'sparkles',
    name: { ar: 'بريق متعدد', en: 'Sparkles' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13 7L18 8L13 9L12 14L11 9L6 8L11 7L12 2Z"/><path d="M5 14L5.5 16L7.5 16.5L5.5 17L5 19L4.5 17L2.5 16.5L4.5 16L5 14Z"/><path d="M19 14L19.5 16L21.5 16.5L19.5 17L19 19L18.5 17L16.5 16.5L18.5 16L19 14Z"/></svg>`,
  },
  {
    id: 'crown',
    name: { ar: 'تاج', en: 'Crown' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1h14v1z"/></svg>`,
  },
  {
    id: 'diamond',
    name: { ar: 'ماسة', en: 'Diamond' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 9l10 13L22 9L12 2zM12 5l6 4.5L12 18.5 6 9.5 12 5z"/></svg>`,
  },
  {
    id: 'ribbon',
    name: { ar: 'شريط', en: 'Ribbon' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 17L4 15V4h16v11l-8 4z"/></svg>`,
  },
  {
    id: 'ribbon-badge',
    name: { ar: 'شارة', en: 'Badge' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="7"/><path d="M8 15l-2 7 4-2 2 2 2-2 4 2-2-7"/></svg>`,
  },
  {
    id: 'music',
    name: { ar: 'موسيقى', en: 'Music' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>`,
  },
  {
    id: 'music-notes',
    name: { ar: 'نوتات', en: 'Music Notes' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/><path d="M9 18V5l10-3v14"/></svg>`,
  },
  {
    id: 'location',
    name: { ar: 'موقع', en: 'Location' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`,
  },
  {
    id: 'calendar',
    name: { ar: 'تقويم', en: 'Calendar' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/></svg>`,
  },
  {
    id: 'clock',
    name: { ar: 'ساعة', en: 'Clock' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6v6l4 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'camera',
    name: { ar: 'كاميرا', en: 'Camera' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3.2"/><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>`,
  },
  // Food icons
  {
    id: 'cake-slice',
    name: { ar: 'قطعة كعكة', en: 'Cake Slice' },
    category: 'food',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4C8 4 5 7 4 11l8 10 8-10c-1-4-4-7-8-7z"/><circle cx="9" cy="8" r="1" fill="white"/><circle cx="15" cy="8" r="1" fill="white"/><circle cx="12" cy="11" r="1" fill="white"/></svg>`,
  },
  {
    id: 'cupcake',
    name: { ar: 'كب كيك', en: 'Cupcake' },
    category: 'food',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4c-3 0-5 2-5 4h10c0-2-2-4-5-4z"/><path d="M6 10l2 12h8l2-12H6z"/><path d="M10 3c0-1 1-2 2-2s2 1 2 2" fill="none" stroke="currentColor" stroke-width="1"/><ellipse cx="12" cy="8" rx="4" ry="2"/></svg>`,
  },
  {
    id: 'wine-glass',
    name: { ar: 'كأس نبيذ', en: 'Wine Glass' },
    category: 'food',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8l1 8c0 3-2 5-5 5s-5-2-5-5l1-8z" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="12" y1="15" x2="12" y2="20" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="22" x2="16" y2="22" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="6" rx="3" ry="2" opacity="0.5"/></svg>`,
  },
  {
    id: 'coffee',
    name: { ar: 'قهوة', en: 'Coffee' },
    category: 'food',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h14v2H4z"/><path d="M6 8v10c0 1 1 2 2 2h6c1 0 2-1 2-2V8H6z"/><path d="M16 9h2c1 0 2 1 2 2v2c0 1-1 2-2 2h-2"/><path d="M8 3c0 1 1 2 1 3M12 3c0 1 1 2 1 3" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,
  },
  // Travel icons
  {
    id: 'plane',
    name: { ar: 'طائرة', en: 'Plane' },
    category: 'travel',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`,
  },
  {
    id: 'car',
    name: { ar: 'سيارة', en: 'Car' },
    category: 'travel',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>`,
  },
  {
    id: 'ship',
    name: { ar: 'سفينة', en: 'Ship' },
    category: 'travel',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 21c-1.39 0-2.78-.47-4-1.32-2.44 1.71-5.56 1.71-8 0C6.78 20.53 5.39 21 4 21H2v2h2c1.38 0 2.74-.35 4-.99 2.52 1.29 5.48 1.29 8 0 1.26.65 2.62.99 4 .99h2v-2h-2zM3.95 19H4c1.6 0 3.02-.88 4-2 .98 1.12 2.4 2 4 2s3.02-.88 4-2c.98 1.12 2.4 2 4 2h.05l1.89-6.68c.08-.26.06-.54-.06-.78s-.34-.42-.6-.5L20 10.62V6c0-1.1-.9-2-2-2h-3V1H9v3H6c-1.1 0-2 .9-2 2v4.62l-1.29.42c-.26.08-.48.26-.6.5s-.15.52-.06.78L3.95 19zM6 6h12v3.97L12 8 6 9.97V6z"/></svg>`,
  },
  // Religious icons
  {
    id: 'crescent-moon',
    name: { ar: 'هلال', en: 'Crescent Moon' },
    category: 'religious',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z"/><circle cx="17" cy="6" r="1.5"/></svg>`,
  },
  {
    id: 'mosque-dome',
    name: { ar: 'قبة مسجد', en: 'Mosque Dome' },
    category: 'religious',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 2 4 6 4 10v10h16V10c0-4-4-8-8-8z"/><rect x="10" y="14" width="4" height="8"/><circle cx="12" cy="6" r="2"/></svg>`,
  },
  {
    id: 'lantern',
    name: { ar: 'فانوس', en: 'Lantern' },
    category: 'religious',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="8" y="4" width="8" height="3" rx="1"/><path d="M7 7h10l1 12H6L7 7z"/><circle cx="12" cy="3" r="2"/><line x1="9" y1="10" x2="9" y2="16" stroke="white" stroke-width="1"/><line x1="12" y1="10" x2="12" y2="16" stroke="white" stroke-width="1"/><line x1="15" y1="10" x2="15" y2="16" stroke="white" stroke-width="1"/><rect x="10" y="19" width="4" height="3"/></svg>`,
  },
  {
    id: 'prayer-beads',
    name: { ar: 'مسبحة', en: 'Prayer Beads' },
    category: 'religious',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="4" r="2"/><circle cx="8" cy="6" r="2"/><circle cx="5" cy="10" r="2"/><circle cx="5" cy="14" r="2"/><circle cx="8" cy="18" r="2"/><circle cx="12" cy="20" r="2"/><circle cx="16" cy="18" r="2"/><circle cx="19" cy="14" r="2"/><circle cx="19" cy="10" r="2"/><circle cx="16" cy="6" r="2"/><ellipse cx="12" cy="12" rx="2" ry="3"/></svg>`,
  },
  // Symbols
  {
    id: 'check',
    name: { ar: 'علامة صح', en: 'Check' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`,
  },
  {
    id: 'check-circle',
    name: { ar: 'دائرة صح', en: 'Check Circle' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`,
  },
  {
    id: 'cross',
    name: { ar: 'علامة خطأ', en: 'Cross' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`,
  },
  {
    id: 'plus',
    name: { ar: 'زائد', en: 'Plus' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`,
  },
  {
    id: 'minus',
    name: { ar: 'ناقص', en: 'Minus' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H5v-2h14v2z"/></svg>`,
  },
  {
    id: 'infinity',
    name: { ar: 'لا نهاية', en: 'Infinity' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.873 0-4.873 8 0 8 5.606 0 7.644-8 12.74-8z"/></svg>`,
  },
  {
    id: 'hashtag',
    name: { ar: 'هاشتاق', en: 'Hashtag' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>`,
  },
  {
    id: 'at-sign',
    name: { ar: '@', en: 'At Sign' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/></svg>`,
  },
  {
    id: 'ampersand',
    name: { ar: 'و', en: 'Ampersand' },
    category: 'symbols',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 2 5 4 5 7c0 2 1 3 3 5L5 15c-1 1-2 3-2 5 0 2 2 4 5 4 2 0 4-1 5-3l3 3h4l-5-5c1-1 2-2 2-4 0-2-1-4-4-6 2-1 3-2 3-4 0-2-2-3-4-3zm0 2c1 0 2 1 2 2s-1 2-2 2-2-1-2-2 1-2 2-2zm-2 8c2 2 3 3 3 4s-1 2-3 2-2-1-2-2c0-1 1-2 2-4z"/></svg>`,
  },
];

// Basic Shapes - 25+ shapes
export const editorShapes: EditorShape[] = [
  {
    id: 'rectangle',
    name: { ar: 'مستطيل', en: 'Rectangle' },
    type: 'rect',
    svg: `<svg viewBox="0 0 100 100"><rect x="10" y="20" width="80" height="60" fill="currentColor"/></svg>`,
  },
  {
    id: 'rounded-rect',
    name: { ar: 'مستطيل مدور', en: 'Rounded Rectangle' },
    type: 'rect',
    svg: `<svg viewBox="0 0 100 100"><rect x="10" y="20" width="80" height="60" rx="15" fill="currentColor"/></svg>`,
  },
  {
    id: 'square',
    name: { ar: 'مربع', en: 'Square' },
    type: 'rect',
    svg: `<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" fill="currentColor"/></svg>`,
  },
  {
    id: 'rounded-square',
    name: { ar: 'مربع مدور', en: 'Rounded Square' },
    type: 'rect',
    svg: `<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="15" fill="currentColor"/></svg>`,
  },
  {
    id: 'circle',
    name: { ar: 'دائرة', en: 'Circle' },
    type: 'circle',
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="currentColor"/></svg>`,
  },
  {
    id: 'ellipse',
    name: { ar: 'بيضاوي', en: 'Ellipse' },
    type: 'circle',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="45" ry="30" fill="currentColor"/></svg>`,
  },
  {
    id: 'ellipse-vertical',
    name: { ar: 'بيضاوي عمودي', en: 'Vertical Ellipse' },
    type: 'circle',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="30" ry="45" fill="currentColor"/></svg>`,
  },
  {
    id: 'triangle',
    name: { ar: 'مثلث', en: 'Triangle' },
    type: 'triangle',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,10 90,90 10,90" fill="currentColor"/></svg>`,
  },
  {
    id: 'triangle-right',
    name: { ar: 'مثلث يمين', en: 'Right Triangle' },
    type: 'triangle',
    svg: `<svg viewBox="0 0 100 100"><polygon points="10,10 90,90 10,90" fill="currentColor"/></svg>`,
  },
  {
    id: 'triangle-down',
    name: { ar: 'مثلث أسفل', en: 'Down Triangle' },
    type: 'triangle',
    svg: `<svg viewBox="0 0 100 100"><polygon points="10,10 90,10 50,90" fill="currentColor"/></svg>`,
  },
  {
    id: 'diamond',
    name: { ar: 'معين', en: 'Diamond' },
    type: 'polygon',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,5 95,50 50,95 5,50" fill="currentColor"/></svg>`,
  },
  {
    id: 'pentagon',
    name: { ar: 'خماسي', en: 'Pentagon' },
    type: 'polygon',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,5 95,38 78,92 22,92 5,38" fill="currentColor"/></svg>`,
  },
  {
    id: 'hexagon',
    name: { ar: 'سداسي', en: 'Hexagon' },
    type: 'polygon',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5" fill="currentColor"/></svg>`,
  },
  {
    id: 'octagon',
    name: { ar: 'ثماني', en: 'Octagon' },
    type: 'polygon',
    svg: `<svg viewBox="0 0 100 100"><polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30" fill="currentColor"/></svg>`,
  },
  {
    id: 'star-4',
    name: { ar: 'نجمة 4', en: '4-Point Star' },
    type: 'star',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,0 60,40 100,50 60,60 50,100 40,60 0,50 40,40" fill="currentColor"/></svg>`,
  },
  {
    id: 'star-5',
    name: { ar: 'نجمة 5', en: '5-Point Star' },
    type: 'star',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,5 61,39 97,39 68,61 79,95 50,73 21,95 32,61 3,39 39,39" fill="currentColor"/></svg>`,
  },
  {
    id: 'star-6',
    name: { ar: 'نجمة 6', en: '6-Point Star' },
    type: 'star',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,0 60,35 100,35 70,55 80,95 50,70 20,95 30,55 0,35 40,35" fill="currentColor"/></svg>`,
  },
  {
    id: 'star-8',
    name: { ar: 'نجمة 8', en: '8-Point Star' },
    type: 'star',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,0 57,30 85,15 70,43 100,50 70,57 85,85 57,70 50,100 43,70 15,85 30,57 0,50 30,43 15,15 43,30" fill="currentColor"/></svg>`,
  },
  {
    id: 'heart',
    name: { ar: 'قلب', en: 'Heart' },
    type: 'heart',
    svg: `<svg viewBox="0 0 100 100"><path d="M50 88 C20 60 5 35 25 20 C40 10 50 25 50 25 C50 25 60 10 75 20 C95 35 80 60 50 88Z" fill="currentColor"/></svg>`,
  },
  {
    id: 'crescent',
    name: { ar: 'هلال', en: 'Crescent' },
    type: 'path',
    svg: `<svg viewBox="0 0 100 100"><path d="M70 10 A40 40 0 1 1 70 90 A30 30 0 1 0 70 10Z" fill="currentColor"/></svg>`,
  },
  {
    id: 'cross-shape',
    name: { ar: 'صليب', en: 'Cross' },
    type: 'polygon',
    svg: `<svg viewBox="0 0 100 100"><polygon points="35,5 65,5 65,35 95,35 95,65 65,65 65,95 35,95 35,65 5,65 5,35 35,35" fill="currentColor"/></svg>`,
  },
  {
    id: 'arrow-right-shape',
    name: { ar: 'سهم يمين', en: 'Right Arrow' },
    type: 'arrow',
    svg: `<svg viewBox="0 0 100 100"><polygon points="60,10 95,50 60,90 60,65 5,65 5,35 60,35" fill="currentColor"/></svg>`,
  },
  {
    id: 'arrow-left-shape',
    name: { ar: 'سهم يسار', en: 'Left Arrow' },
    type: 'arrow',
    svg: `<svg viewBox="0 0 100 100"><polygon points="40,10 5,50 40,90 40,65 95,65 95,35 40,35" fill="currentColor"/></svg>`,
  },
  {
    id: 'arrow-double-shape',
    name: { ar: 'سهم مزدوج', en: 'Double Arrow' },
    type: 'arrow',
    svg: `<svg viewBox="0 0 100 100"><polygon points="25,10 5,50 25,90 25,65 75,65 75,90 95,50 75,10 75,35 25,35" fill="currentColor"/></svg>`,
  },
  {
    id: 'chevron-right',
    name: { ar: 'شيفرون', en: 'Chevron' },
    type: 'arrow',
    svg: `<svg viewBox="0 0 100 100"><polygon points="10,10 60,50 10,90 30,90 80,50 30,10" fill="currentColor"/></svg>`,
  },
  {
    id: 'speech-bubble',
    name: { ar: 'فقاعة نص', en: 'Speech Bubble' },
    type: 'path',
    svg: `<svg viewBox="0 0 100 100"><path d="M10 10 H90 V60 H40 L20 80 V60 H10 Z" rx="5" fill="currentColor"/></svg>`,
  },
  {
    id: 'thought-bubble',
    name: { ar: 'فقاعة فكرة', en: 'Thought Bubble' },
    type: 'path',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="40" rx="40" ry="30" fill="currentColor"/><circle cx="25" cy="75" r="8" fill="currentColor"/><circle cx="15" cy="88" r="5" fill="currentColor"/></svg>`,
  },
  {
    id: 'badge',
    name: { ar: 'شارة', en: 'Badge' },
    type: 'path',
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="35" fill="currentColor"/><polygon points="30,70 50,95 70,70" fill="currentColor"/></svg>`,
  },
  {
    id: 'line-horizontal',
    name: { ar: 'خط أفقي', en: 'Horizontal Line' },
    type: 'line',
    svg: `<svg viewBox="0 0 100 100"><line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'line-vertical',
    name: { ar: 'خط عمودي', en: 'Vertical Line' },
    type: 'line',
    svg: `<svg viewBox="0 0 100 100"><line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'line-diagonal',
    name: { ar: 'خط مائل', en: 'Diagonal Line' },
    type: 'line',
    svg: `<svg viewBox="0 0 100 100"><line x1="10" y1="90" x2="90" y2="10" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`,
  },
];

// Stickers - 40+ stickers
export const editorStickers: EditorSticker[] = [
  // Wedding stickers
  {
    id: 'wedding-rings',
    name: { ar: 'خواتم زفاف', en: 'Wedding Rings' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><circle cx="35" cy="50" r="25" fill="none" stroke="#D4AF37" stroke-width="6"/><circle cx="65" cy="50" r="25" fill="none" stroke="#D4AF37" stroke-width="6"/><circle cx="35" cy="50" r="18" fill="none" stroke="#F5E6AB" stroke-width="2"/><circle cx="65" cy="50" r="18" fill="none" stroke="#F5E6AB" stroke-width="2"/></svg>`,
  },
  {
    id: 'wedding-bells',
    name: { ar: 'أجراس زفاف', en: 'Wedding Bells' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><path d="M30 70 Q30 35 50 25 Q70 35 70 70 L30 70Z" fill="#D4AF37"/><path d="M50 15 L50 25" stroke="#D4AF37" stroke-width="3"/><circle cx="50" cy="12" r="5" fill="#D4AF37"/><ellipse cx="50" cy="73" rx="10" ry="6" fill="#B8860B"/><path d="M35 35 Q50 30 65 35" fill="none" stroke="#FFD700" stroke-width="2"/></svg>`,
  },
  {
    id: 'wedding-cake',
    name: { ar: 'كعكة زفاف', en: 'Wedding Cake' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><rect x="30" y="60" width="40" height="30" fill="#FFFFFF" stroke="#D4AF37" stroke-width="2"/><rect x="35" y="40" width="30" height="20" fill="#FFFFFF" stroke="#D4AF37" stroke-width="2"/><rect x="40" y="25" width="20" height="15" fill="#FFFFFF" stroke="#D4AF37" stroke-width="2"/><circle cx="50" cy="20" r="8" fill="#FF69B4"/><path d="M30 65 H70 M30 75 H70 M35 50 H65" stroke="#FFB6C1" stroke-width="2"/></svg>`,
  },
  {
    id: 'bride-groom',
    name: { ar: 'عروسين', en: 'Bride & Groom' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><circle cx="35" cy="25" r="12" fill="#FFE4C4"/><path d="M35 10 L30 25 L40 25 Z" fill="#FFFFFF"/><path d="M23 40 L35 85 L47 40" fill="#FFFFFF"/><circle cx="65" cy="25" r="12" fill="#FFE4C4"/><rect x="53" y="40" width="24" height="45" fill="#1a1a1a"/><path d="M55 40 L65 35 L75 40" fill="#FFFFFF"/></svg>`,
  },
  {
    id: 'champagne-glasses',
    name: { ar: 'كؤوس شمبانيا', en: 'Champagne Glasses' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><path d="M25 15 L30 50 L35 15 Z" fill="none" stroke="#D4AF37" stroke-width="2"/><line x1="30" y1="50" x2="30" y2="75" stroke="#D4AF37" stroke-width="2"/><ellipse cx="30" cy="78" rx="10" ry="3" fill="#D4AF37"/><path d="M65 15 L70 50 L75 15 Z" fill="none" stroke="#D4AF37" stroke-width="2"/><line x1="70" y1="50" x2="70" y2="75" stroke="#D4AF37" stroke-width="2"/><ellipse cx="70" cy="78" rx="10" ry="3" fill="#D4AF37"/><path d="M35 35 Q50 25 65 35" fill="none" stroke="#D4AF37" stroke-width="1"/></svg>`,
  },
  {
    id: 'love-birds',
    name: { ar: 'طيور الحب', en: 'Love Birds' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="30" cy="50" rx="15" ry="12" fill="#FF69B4"/><circle cx="25" cy="45" r="5" fill="#FF69B4"/><polygon points="20,45 15,48 20,51" fill="#FFD700"/><ellipse cx="70" cy="50" rx="15" ry="12" fill="#87CEEB"/><circle cx="75" cy="45" r="5" fill="#87CEEB"/><polygon points="80,45 85,48 80,51" fill="#FFD700"/><path d="M45 50 Q50 40 55 50" fill="none" stroke="#FF0000" stroke-width="2"/></svg>`,
  },
  // Birthday stickers
  {
    id: 'birthday-cake',
    name: { ar: 'كعكة عيد ميلاد', en: 'Birthday Cake' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><rect x="20" y="45" width="60" height="45" rx="5" fill="#FF69B4"/><rect x="25" y="50" width="50" height="5" fill="#FFB6C1"/><rect x="25" y="60" width="50" height="5" fill="#FFB6C1"/><rect x="25" y="70" width="50" height="5" fill="#FFB6C1"/><rect x="45" y="30" width="10" height="15" fill="#87CEEB"/><ellipse cx="50" cy="27" rx="8" ry="5" fill="#FFD700"/><path d="M50 20 Q52 15 50 10" stroke="#FF4500" stroke-width="2" fill="none"/><rect x="30" y="30" width="6" height="15" fill="#90EE90"/><rect x="64" y="30" width="6" height="15" fill="#DDA0DD"/></svg>`,
  },
  {
    id: 'birthday-balloons',
    name: { ar: 'بالونات', en: 'Balloons' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="25" cy="30" rx="18" ry="25" fill="#FF6B6B"/><ellipse cx="50" cy="25" rx="18" ry="25" fill="#4ECDC4"/><ellipse cx="75" cy="30" rx="18" ry="25" fill="#FFE66D"/><path d="M25 55 Q30 65 50 90" stroke="#FF6B6B" stroke-width="1.5" fill="none"/><path d="M50 50 L50 90" stroke="#4ECDC4" stroke-width="1.5"/><path d="M75 55 Q70 65 50 90" stroke="#FFE66D" stroke-width="1.5" fill="none"/><polygon points="25,55 22,58 28,58" fill="#FF6B6B"/><polygon points="50,50 47,53 53,53" fill="#4ECDC4"/><polygon points="75,55 72,58 78,58" fill="#FFE66D"/></svg>`,
  },
  {
    id: 'birthday-hat',
    name: { ar: 'قبعة حفلة', en: 'Party Hat' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,10 20,85 80,85" fill="#FF69B4"/><ellipse cx="50" cy="85" rx="30" ry="8" fill="#FF1493"/><circle cx="50" cy="10" r="8" fill="#FFD700"/><path d="M30 40 L35 50 L25 50 Z" fill="#87CEEB"/><path d="M50 55 L55 65 L45 65 Z" fill="#90EE90"/><path d="M65 35 L70 45 L60 45 Z" fill="#FFD700"/><circle cx="40" cy="70" r="4" fill="#DDA0DD"/><circle cx="60" cy="60" r="4" fill="#FF6B6B"/></svg>`,
  },
  {
    id: 'birthday-gift',
    name: { ar: 'هدية عيد ميلاد', en: 'Birthday Gift' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><rect x="20" y="40" width="60" height="50" fill="#FF69B4" rx="3"/><rect x="45" y="40" width="10" height="50" fill="#FFD700"/><rect x="20" y="30" width="60" height="15" fill="#FF1493" rx="3"/><rect x="45" y="30" width="10" height="15" fill="#FFD700"/><path d="M40 30 Q25 15 35 8 Q47 3 50 30" fill="none" stroke="#FFD700" stroke-width="4"/><path d="M60 30 Q75 15 65 8 Q53 3 50 30" fill="none" stroke="#FFD700" stroke-width="4"/></svg>`,
  },
  {
    id: 'birthday-candles',
    name: { ar: 'شموع', en: 'Candles' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><rect x="20" y="40" width="12" height="50" fill="#FF6B6B"/><rect x="44" y="40" width="12" height="50" fill="#4ECDC4"/><rect x="68" y="40" width="12" height="50" fill="#FFE66D"/><ellipse cx="26" cy="35" rx="5" ry="8" fill="#FFD700"/><ellipse cx="50" cy="35" rx="5" ry="8" fill="#FFD700"/><ellipse cx="74" cy="35" rx="5" ry="8" fill="#FFD700"/><path d="M26 30 Q28 22 26 18" stroke="#FF4500" stroke-width="2" fill="none"/><path d="M50 30 Q52 22 50 18" stroke="#FF4500" stroke-width="2" fill="none"/><path d="M74 30 Q76 22 74 18" stroke="#FF4500" stroke-width="2" fill="none"/></svg>`,
  },
  {
    id: 'confetti-pop',
    name: { ar: 'انفجار قصاصات', en: 'Confetti Pop' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,50 30,90 70,90" fill="#FF69B4"/><rect x="20" y="15" width="8" height="8" fill="#FF6B6B" transform="rotate(15 24 19)"/><rect x="70" y="20" width="6" height="6" fill="#4ECDC4" transform="rotate(-20 73 23)"/><rect x="40" y="10" width="5" height="5" fill="#FFE66D" transform="rotate(45 42.5 12.5)"/><circle cx="80" cy="40" r="4" fill="#DDA0DD"/><circle cx="15" cy="35" r="5" fill="#90EE90"/><rect x="55" y="25" width="7" height="7" fill="#87CEEB" transform="rotate(30 58.5 28.5)"/><circle cx="30" cy="30" r="3" fill="#FFD700"/><rect x="75" y="55" width="5" height="5" fill="#FF6B6B"/><circle cx="20" cy="55" r="4" fill="#4ECDC4"/></svg>`,
  },
  // Eid stickers
  {
    id: 'eid-lantern',
    name: { ar: 'فانوس', en: 'Lantern' },
    category: 'eid',
    svg: `<svg viewBox="0 0 100 100"><path d="M35 20 L65 20 L72 85 L28 85 Z" fill="#D4AF37" opacity="0.9"/><rect x="38" y="10" width="24" height="10" fill="#B8860B" rx="2"/><path d="M42 20 L42 85" stroke="#FFD700" stroke-width="1.5"/><path d="M50 20 L50 85" stroke="#FFD700" stroke-width="1.5"/><path d="M58 20 L58 85" stroke="#FFD700" stroke-width="1.5"/><ellipse cx="50" cy="50" rx="18" ry="8" fill="#FFF8DC" opacity="0.4"/><circle cx="50" cy="7" r="6" fill="#D4AF37"/><path d="M50 3 L50 -2" stroke="#D4AF37" stroke-width="2"/></svg>`,
  },
  {
    id: 'eid-moon',
    name: { ar: 'هلال', en: 'Crescent Moon' },
    category: 'eid',
    svg: `<svg viewBox="0 0 100 100"><path d="M65 10 A40 40 0 1 1 65 90 A30 30 0 1 0 65 10" fill="#D4AF37"/><circle cx="72" cy="25" r="6" fill="#FFD700"/><circle cx="80" cy="45" r="4" fill="#FFD700" opacity="0.7"/><circle cx="75" cy="65" r="5" fill="#FFD700" opacity="0.8"/></svg>`,
  },
  {
    id: 'eid-mosque',
    name: { ar: 'مسجد', en: 'Mosque' },
    category: 'eid',
    svg: `<svg viewBox="0 0 100 100"><rect x="15" y="50" width="70" height="40" fill="#4A90A4"/><path d="M50 15 Q25 40 20 50 L80 50 Q75 40 50 15" fill="#4A90A4"/><rect x="43" y="60" width="14" height="30" fill="#87CEEB" rx="7"/><circle cx="50" cy="30" r="10" fill="#D4AF37"/><rect x="8" y="35" width="10" height="55" fill="#4A90A4"/><rect x="82" y="35" width="10" height="55" fill="#4A90A4"/><ellipse cx="13" cy="32" rx="5" ry="8" fill="#D4AF37"/><ellipse cx="87" cy="32" rx="5" ry="8" fill="#D4AF37"/></svg>`,
  },
  {
    id: 'eid-star',
    name: { ar: 'نجمة عيد', en: 'Eid Star' },
    category: 'eid',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,5 58,35 90,35 64,55 74,88 50,68 26,88 36,55 10,35 42,35" fill="#D4AF37"/><polygon points="50,20 55,40 75,40 59,52 66,72 50,60 34,72 41,52 25,40 45,40" fill="#FFD700"/></svg>`,
  },
  {
    id: 'eid-kettle',
    name: { ar: 'دلة قهوة', en: 'Coffee Pot' },
    category: 'eid',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="80" rx="25" ry="8" fill="#B8860B"/><path d="M30 40 L30 75 Q30 85 50 85 Q70 85 70 75 L70 40" fill="#D4AF37"/><path d="M30 40 Q50 50 70 40 Q50 30 30 40" fill="#B8860B"/><path d="M70 50 L85 35 L88 40 L75 55" fill="#D4AF37"/><ellipse cx="50" cy="30" rx="12" ry="5" fill="#B8860B"/><path d="M50 25 L50 15" stroke="#D4AF37" stroke-width="3"/></svg>`,
  },
  {
    id: 'eid-dates',
    name: { ar: 'تمر', en: 'Dates' },
    category: 'eid',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="70" rx="35" ry="15" fill="#8B4513"/><ellipse cx="35" cy="55" rx="12" ry="18" fill="#654321"/><ellipse cx="50" cy="50" rx="12" ry="20" fill="#8B4513"/><ellipse cx="65" cy="55" rx="12" ry="18" fill="#654321"/><ellipse cx="42" cy="40" rx="10" ry="15" fill="#8B4513" opacity="0.8"/><ellipse cx="58" cy="42" rx="10" ry="15" fill="#654321" opacity="0.8"/></svg>`,
  },
  // Decorative stickers
  {
    id: 'ribbon-bow',
    name: { ar: 'فيونكة', en: 'Ribbon Bow' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="30" cy="40" rx="22" ry="18" fill="#FF69B4"/><ellipse cx="70" cy="40" rx="22" ry="18" fill="#FF69B4"/><circle cx="50" cy="45" r="14" fill="#FF1493"/><path d="M38 58 L50 95 L62 58" fill="#FF69B4"/><ellipse cx="30" cy="40" rx="12" ry="10" fill="#FFB6C1" opacity="0.5"/><ellipse cx="70" cy="40" rx="12" ry="10" fill="#FFB6C1" opacity="0.5"/></svg>`,
  },
  {
    id: 'gold-frame-ornate',
    name: { ar: 'إطار ذهبي مزخرف', en: 'Ornate Gold Frame' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" fill="none" stroke="#D4AF37" stroke-width="6" rx="5"/><rect x="12" y="12" width="76" height="76" fill="none" stroke="#B8860B" stroke-width="2" rx="3"/><circle cx="5" cy="5" r="6" fill="#D4AF37"/><circle cx="95" cy="5" r="6" fill="#D4AF37"/><circle cx="5" cy="95" r="6" fill="#D4AF37"/><circle cx="95" cy="95" r="6" fill="#D4AF37"/><circle cx="50" cy="5" r="4" fill="#FFD700"/><circle cx="50" cy="95" r="4" fill="#FFD700"/><circle cx="5" cy="50" r="4" fill="#FFD700"/><circle cx="95" cy="50" r="4" fill="#FFD700"/></svg>`,
  },
  {
    id: 'floral-corner',
    name: { ar: 'زاوية زهرية', en: 'Floral Corner' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><path d="M5 5 Q5 55 55 55 Q5 55 5 95" fill="none" stroke="#228B22" stroke-width="4"/><circle cx="20" cy="20" r="12" fill="#FF69B4"/><circle cx="15" cy="42" r="10" fill="#FFB6C1"/><circle cx="38" cy="15" r="10" fill="#FFB6C1"/><circle cx="20" cy="20" r="5" fill="#FFD700"/><circle cx="15" cy="42" r="4" fill="#FFD700"/><circle cx="38" cy="15" r="4" fill="#FFD700"/><circle cx="30" cy="35" r="8" fill="#DDA0DD"/><circle cx="30" cy="35" r="3" fill="#FFD700"/></svg>`,
  },
  {
    id: 'sparkles-cluster',
    name: { ar: 'مجموعة بريق', en: 'Sparkles Cluster' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><path d="M50 10 L53 40 L83 50 L53 60 L50 90 L47 60 L17 50 L47 40 Z" fill="#FFD700"/><path d="M20 20 L22 32 L34 35 L22 38 L20 50 L18 38 L6 35 L18 32 Z" fill="#FFD700" opacity="0.8"/><path d="M80 65 L82 75 L92 78 L82 81 L80 91 L78 81 L68 78 L78 75 Z" fill="#FFD700" opacity="0.8"/><circle cx="75" cy="20" r="4" fill="#FFD700" opacity="0.6"/><circle cx="25" cy="75" r="3" fill="#FFD700" opacity="0.6"/></svg>`,
  },
  {
    id: 'laurel-wreath',
    name: { ar: 'إكليل غار', en: 'Laurel Wreath' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><path d="M20 85 Q5 50 30 20" fill="none" stroke="#228B22" stroke-width="3"/><path d="M80 85 Q95 50 70 20" fill="none" stroke="#228B22" stroke-width="3"/><ellipse cx="18" cy="70" rx="8" ry="5" fill="#228B22" transform="rotate(-30 18 70)"/><ellipse cx="15" cy="55" rx="8" ry="5" fill="#228B22" transform="rotate(-45 15 55)"/><ellipse cx="18" cy="40" rx="8" ry="5" fill="#228B22" transform="rotate(-60 18 40)"/><ellipse cx="25" cy="28" rx="8" ry="5" fill="#228B22" transform="rotate(-75 25 28)"/><ellipse cx="82" cy="70" rx="8" ry="5" fill="#228B22" transform="rotate(30 82 70)"/><ellipse cx="85" cy="55" rx="8" ry="5" fill="#228B22" transform="rotate(45 85 55)"/><ellipse cx="82" cy="40" rx="8" ry="5" fill="#228B22" transform="rotate(60 82 40)"/><ellipse cx="75" cy="28" rx="8" ry="5" fill="#228B22" transform="rotate(75 75 28)"/></svg>`,
  },
  {
    id: 'banner-ribbon',
    name: { ar: 'شريط بانر', en: 'Banner Ribbon' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><path d="M5 35 L20 35 L20 65 L5 55 Z" fill="#D4AF37"/><path d="M95 35 L80 35 L80 65 L95 55 Z" fill="#D4AF37"/><rect x="15" y="30" width="70" height="40" fill="#D4AF37" rx="2"/><rect x="20" y="35" width="60" height="30" fill="#FFD700" opacity="0.3"/></svg>`,
  },
  {
    id: 'corner-ornament',
    name: { ar: 'زخرفة زاوية', en: 'Corner Ornament' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><path d="M5 5 C5 5 5 50 50 50 C5 50 5 95 5 95" fill="none" stroke="#D4AF37" stroke-width="3"/><circle cx="5" cy="5" r="8" fill="#D4AF37"/><circle cx="5" cy="95" r="8" fill="#D4AF37"/><path d="M15 15 Q15 35 35 35" fill="none" stroke="#D4AF37" stroke-width="2"/><path d="M15 85 Q15 65 35 65" fill="none" stroke="#D4AF37" stroke-width="2"/><circle cx="35" cy="35" r="5" fill="#FFD700"/><circle cx="35" cy="65" r="5" fill="#FFD700"/></svg>`,
  },
  // Thank you stickers
  {
    id: 'thank-you-heart',
    name: { ar: 'شكراً بقلب', en: 'Thank You Heart' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><path d="M50 85 C20 55 5 30 25 15 C40 5 50 20 50 20 C50 20 60 5 75 15 C95 30 80 55 50 85Z" fill="#FF69B4"/><text x="50" y="55" text-anchor="middle" fill="white" font-size="12" font-weight="bold">THANKS</text></svg>`,
  },
  {
    id: 'save-date',
    name: { ar: 'احفظ التاريخ', en: 'Save the Date' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><rect x="10" y="20" width="80" height="60" fill="#FFF8DC" stroke="#D4AF37" stroke-width="3" rx="5"/><rect x="15" y="25" width="70" height="15" fill="#D4AF37"/><text x="50" y="58" text-anchor="middle" fill="#D4AF37" font-size="10" font-weight="bold">SAVE THE</text><text x="50" y="72" text-anchor="middle" fill="#D4AF37" font-size="12" font-weight="bold">DATE</text></svg>`,
  },
  {
    id: 'rsvp',
    name: { ar: 'الرد', en: 'RSVP' },
    category: 'decorative',
    svg: `<svg viewBox="0 0 100 100"><rect x="15" y="25" width="70" height="50" fill="#FFFFFF" stroke="#1a1a1a" stroke-width="2" rx="3"/><path d="M15 35 L50 55 L85 35" fill="none" stroke="#1a1a1a" stroke-width="2"/><text x="50" y="70" text-anchor="middle" fill="#1a1a1a" font-size="14" font-weight="bold">RSVP</text></svg>`,
  },
  // Graduation stickers
  {
    id: 'grad-cap',
    name: { ar: 'قبعة تخرج', en: 'Graduation Cap' },
    category: 'graduation',
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,15 5,35 50,55 95,35" fill="#1a1a1a"/><rect x="35" y="55" width="30" height="25" fill="#1a1a1a"/><polygon points="35,80 50,90 65,80" fill="#1a1a1a"/><rect x="48" y="10" width="4" height="10" fill="#D4AF37"/><circle cx="50" cy="8" r="6" fill="#D4AF37"/><path d="M80 35 L85 70" stroke="#D4AF37" stroke-width="3"/><circle cx="85" cy="75" r="8" fill="#D4AF37"/></svg>`,
  },
  {
    id: 'grad-diploma',
    name: { ar: 'شهادة تخرج', en: 'Diploma' },
    category: 'graduation',
    svg: `<svg viewBox="0 0 100 100"><rect x="15" y="25" width="70" height="50" fill="#FFF8DC" rx="3"/><rect x="20" y="30" width="60" height="40" fill="none" stroke="#D4AF37" stroke-width="2"/><line x1="30" y1="42" x2="70" y2="42" stroke="#D4AF37" stroke-width="1.5"/><line x1="30" y1="50" x2="70" y2="50" stroke="#D4AF37" stroke-width="1.5"/><line x1="30" y1="58" x2="70" y2="58" stroke="#D4AF37" stroke-width="1.5"/><path d="M50 75 L45 85 L50 82 L55 85 Z" fill="#FF0000"/><circle cx="50" cy="78" r="4" fill="#D4AF37"/></svg>`,
  },
  {
    id: 'grad-trophy',
    name: { ar: 'كأس', en: 'Trophy' },
    category: 'graduation',
    svg: `<svg viewBox="0 0 100 100"><path d="M30 20 L30 50 Q30 65 50 65 Q70 65 70 50 L70 20 Z" fill="#FFD700"/><path d="M25 20 L15 20 L15 35 Q15 45 30 45" fill="none" stroke="#FFD700" stroke-width="5"/><path d="M75 20 L85 20 L85 35 Q85 45 70 45" fill="none" stroke="#FFD700" stroke-width="5"/><rect x="45" y="65" width="10" height="15" fill="#D4AF37"/><rect x="35" y="80" width="30" height="10" fill="#D4AF37" rx="2"/><ellipse cx="50" cy="40" rx="12" ry="8" fill="#FFF8DC" opacity="0.5"/></svg>`,
  },
  {
    id: 'grad-books',
    name: { ar: 'كتب', en: 'Books' },
    category: 'graduation',
    svg: `<svg viewBox="0 0 100 100"><rect x="20" y="55" width="60" height="12" fill="#4169E1" rx="1"/><rect x="22" y="42" width="56" height="12" fill="#DC143C" rx="1"/><rect x="24" y="29" width="52" height="12" fill="#228B22" rx="1"/><line x1="25" y1="60" x2="75" y2="60" stroke="#1E90FF" stroke-width="1"/><line x1="27" y1="47" x2="73" y2="47" stroke="#FF6347" stroke-width="1"/><line x1="29" y1="34" x2="71" y2="34" stroke="#32CD32" stroke-width="1"/></svg>`,
  },
  {
    id: 'grad-scroll',
    name: { ar: 'لفافة', en: 'Scroll' },
    category: 'graduation',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="25" cy="50" rx="10" ry="35" fill="#FFF8DC"/><rect x="25" y="15" width="50" height="70" fill="#FFF8DC"/><ellipse cx="75" cy="50" rx="10" ry="35" fill="#FFF8DC"/><ellipse cx="25" cy="50" rx="5" ry="30" fill="#D4AF37" opacity="0.3"/><line x1="35" y1="30" x2="65" y2="30" stroke="#D4AF37" stroke-width="1.5"/><line x1="35" y1="40" x2="65" y2="40" stroke="#D4AF37" stroke-width="1.5"/><line x1="35" y1="50" x2="65" y2="50" stroke="#D4AF37" stroke-width="1.5"/><line x1="35" y1="60" x2="65" y2="60" stroke="#D4AF37" stroke-width="1.5"/><line x1="35" y1="70" x2="55" y2="70" stroke="#D4AF37" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'grad-medal',
    name: { ar: 'ميدالية', en: 'Medal' },
    category: 'graduation',
    svg: `<svg viewBox="0 0 100 100"><path d="M40 10 L35 45 L50 35 L65 45 L60 10" fill="#4169E1"/><circle cx="50" cy="60" r="30" fill="#FFD700"/><circle cx="50" cy="60" r="24" fill="#D4AF37"/><polygon points="50,42 54,54 67,54 57,62 61,74 50,66 39,74 43,62 33,54 46,54" fill="#FFD700"/></svg>`,
  },
  // Baby stickers
  {
    id: 'baby-bottle',
    name: { ar: 'رضاعة', en: 'Baby Bottle' },
    category: 'baby',
    svg: `<svg viewBox="0 0 100 100"><rect x="35" y="10" width="30" height="15" fill="#87CEEB" rx="5"/><rect x="30" y="25" width="40" height="60" fill="#FFFFFF" stroke="#87CEEB" stroke-width="3" rx="5"/><ellipse cx="50" cy="75" rx="18" ry="8" fill="#FFF8DC"/><line x1="35" y1="40" x2="65" y2="40" stroke="#E0E0E0" stroke-width="1"/><line x1="35" y1="50" x2="65" y2="50" stroke="#E0E0E0" stroke-width="1"/><line x1="35" y1="60" x2="65" y2="60" stroke="#E0E0E0" stroke-width="1"/><text x="68" y="42" fill="#87CEEB" font-size="8">4oz</text><text x="68" y="52" fill="#87CEEB" font-size="8">3oz</text><text x="68" y="62" fill="#87CEEB" font-size="8">2oz</text></svg>`,
  },
  {
    id: 'baby-stroller',
    name: { ar: 'عربة أطفال', en: 'Stroller' },
    category: 'baby',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="35" rx="25" ry="20" fill="#FFB6C1"/><path d="M25 35 Q25 55 35 60 L65 60 Q75 55 75 35" fill="#FFB6C1"/><circle cx="30" cy="80" r="12" fill="#808080"/><circle cx="30" cy="80" r="6" fill="#404040"/><circle cx="70" cy="80" r="12" fill="#808080"/><circle cx="70" cy="80" r="6" fill="#404040"/><path d="M50 55 L50 70 L70 70" stroke="#808080" stroke-width="3" fill="none"/><path d="M75 20 L85 10" stroke="#808080" stroke-width="4"/></svg>`,
  },
  {
    id: 'baby-pacifier',
    name: { ar: 'لهاية', en: 'Pacifier' },
    category: 'baby',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="55" rx="30" ry="25" fill="#87CEEB"/><ellipse cx="50" cy="55" rx="20" ry="18" fill="#ADD8E6"/><ellipse cx="50" cy="30" rx="15" ry="12" fill="#FFB6C1"/><circle cx="50" cy="65" r="10" fill="#FFB6C1"/><ellipse cx="50" cy="30" rx="8" ry="6" fill="#FFFFFF" opacity="0.3"/></svg>`,
  },
  {
    id: 'baby-footprints',
    name: { ar: 'آثار أقدام', en: 'Footprints' },
    category: 'baby',
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="30" cy="45" rx="12" ry="18" fill="#FFB6C1"/><circle cx="20" cy="25" r="5" fill="#FFB6C1"/><circle cx="28" cy="22" r="4" fill="#FFB6C1"/><circle cx="36" cy="22" r="4" fill="#FFB6C1"/><circle cx="43" cy="26" r="4" fill="#FFB6C1"/><circle cx="48" cy="32" r="4" fill="#FFB6C1"/><ellipse cx="70" cy="55" rx="12" ry="18" fill="#87CEEB"/><circle cx="60" cy="35" r="5" fill="#87CEEB"/><circle cx="68" cy="32" r="4" fill="#87CEEB"/><circle cx="76" cy="32" r="4" fill="#87CEEB"/><circle cx="83" cy="36" r="4" fill="#87CEEB"/><circle cx="88" cy="42" r="4" fill="#87CEEB"/></svg>`,
  },
  {
    id: 'baby-rattle',
    name: { ar: 'خشخيشة', en: 'Rattle' },
    category: 'baby',
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="30" r="22" fill="#FFD700"/><circle cx="50" cy="30" r="16" fill="#FFF8DC"/><rect x="46" y="52" width="8" height="35" fill="#FFB6C1" rx="3"/><circle cx="42" cy="25" r="4" fill="#FF6B6B"/><circle cx="58" cy="25" r="4" fill="#4ECDC4"/><circle cx="50" cy="38" r="4" fill="#FFE66D"/><circle cx="50" cy="90" r="6" fill="#FFB6C1"/></svg>`,
  },
  {
    id: 'baby-onesie',
    name: { ar: 'ملابس طفل', en: 'Onesie' },
    category: 'baby',
    svg: `<svg viewBox="0 0 100 100"><path d="M30 25 L25 40 L35 45 L35 80 Q35 85 50 85 Q65 85 65 80 L65 45 L75 40 L70 25 Q60 20 50 20 Q40 20 30 25" fill="#87CEEB"/><path d="M30 25 Q40 30 50 30 Q60 30 70 25" fill="none" stroke="#4169E1" stroke-width="2"/><circle cx="42" cy="55" r="4" fill="#FFFFFF"/><circle cx="58" cy="55" r="4" fill="#FFFFFF"/><circle cx="50" cy="68" r="4" fill="#FFFFFF"/></svg>`,
  },
  // Celebration stickers
  {
    id: 'party-popper',
    name: { ar: 'قاذف حفلات', en: 'Party Popper' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 100 100"><polygon points="15,85 35,50 50,65" fill="#FFD700"/><rect x="20" y="15" width="8" height="8" fill="#FF6B6B" transform="rotate(15 24 19)"/><rect x="60" y="10" width="10" height="10" fill="#4ECDC4" transform="rotate(-20 65 15)"/><rect x="75" y="30" width="7" height="7" fill="#FFE66D" transform="rotate(45 78.5 33.5)"/><circle cx="45" cy="25" r="5" fill="#DDA0DD"/><circle cx="80" cy="55" r="6" fill="#90EE90"/><rect x="55" y="45" width="9" height="9" fill="#87CEEB" transform="rotate(30 59.5 49.5)"/><polygon points="30,20 35,30 25,30" fill="#FF69B4"/><polygon points="70,50 78,55 72,60" fill="#FFD700"/></svg>`,
  },
  {
    id: 'champagne-bottle',
    name: { ar: 'زجاجة شمبانيا', en: 'Champagne' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 100 100"><rect x="43" y="5" width="14" height="12" fill="#D4AF37"/><rect x="40" y="17" width="20" height="8" fill="#228B22"/><path d="M40 25 L38 70 Q38 85 50 85 Q62 85 62 70 L60 25" fill="#228B22"/><ellipse cx="50" cy="50" rx="10" ry="5" fill="#FFD700" opacity="0.3"/><text x="50" y="60" text-anchor="middle" fill="#D4AF37" font-size="8">★</text><circle cx="30" cy="15" r="3" fill="#FFD700"/><circle cx="70" cy="12" r="2" fill="#FFD700"/><circle cx="25" cy="25" r="2" fill="#FFD700"/><circle cx="75" cy="20" r="3" fill="#FFD700"/></svg>`,
  },
  {
    id: 'fireworks',
    name: { ar: 'ألعاب نارية', en: 'Fireworks' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="5" fill="#FF6B6B"/><line x1="50" y1="40" x2="50" y2="10" stroke="#FF6B6B" stroke-width="2"/><line x1="50" y1="40" x2="75" y2="20" stroke="#FF6B6B" stroke-width="2"/><line x1="50" y1="40" x2="80" y2="50" stroke="#FF6B6B" stroke-width="2"/><line x1="50" y1="40" x2="65" y2="70" stroke="#FF6B6B" stroke-width="2"/><line x1="50" y1="40" x2="35" y2="70" stroke="#FF6B6B" stroke-width="2"/><line x1="50" y1="40" x2="20" y2="50" stroke="#FF6B6B" stroke-width="2"/><line x1="50" y1="40" x2="25" y2="20" stroke="#FF6B6B" stroke-width="2"/><circle cx="50" cy="10" r="3" fill="#FFD700"/><circle cx="75" cy="20" r="3" fill="#4ECDC4"/><circle cx="80" cy="50" r="3" fill="#FFE66D"/><circle cx="65" cy="70" r="3" fill="#DDA0DD"/><circle cx="35" cy="70" r="3" fill="#90EE90"/><circle cx="20" cy="50" r="3" fill="#87CEEB"/><circle cx="25" cy="20" r="3" fill="#FF69B4"/></svg>`,
  },
  {
    id: 'celebration-banner',
    name: { ar: 'لافتة احتفال', en: 'Celebration Banner' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 100 100"><path d="M10 20 L90 20" stroke="#D4AF37" stroke-width="2"/><polygon points="15,22 25,22 20,45" fill="#FF6B6B"/><polygon points="30,22 40,22 35,45" fill="#4ECDC4"/><polygon points="45,22 55,22 50,45" fill="#FFE66D"/><polygon points="60,22 70,22 65,45" fill="#DDA0DD"/><polygon points="75,22 85,22 80,45" fill="#90EE90"/><circle cx="10" cy="20" r="4" fill="#D4AF37"/><circle cx="90" cy="20" r="4" fill="#D4AF37"/></svg>`,
  },
  {
    id: 'gift-box',
    name: { ar: 'صندوق هدية', en: 'Gift Box' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 100 100"><rect x="20" y="40" width="60" height="50" fill="#FF69B4" rx="3"/><rect x="45" y="40" width="10" height="50" fill="#FFD700"/><rect x="15" y="28" width="70" height="15" fill="#FF1493" rx="3"/><rect x="45" y="28" width="10" height="15" fill="#FFD700"/><path d="M40 28 Q25 10 35 5 Q47 0 50 28" fill="none" stroke="#FFD700" stroke-width="5"/><path d="M60 28 Q75 10 65 5 Q53 0 50 28" fill="none" stroke="#FFD700" stroke-width="5"/></svg>`,
  },
  {
    id: 'party-horn',
    name: { ar: 'بوق حفلة', en: 'Party Horn' },
    category: 'celebration',
    svg: `<svg viewBox="0 0 100 100"><path d="M20 50 L70 35 L75 45 L25 65 Z" fill="#FFD700"/><ellipse cx="18" cy="57" rx="8" ry="10" fill="#FF69B4"/><rect x="72" y="32" width="15" height="18" fill="#4ECDC4" rx="2"/><path d="M87 38 Q95 40 90 48" stroke="#90EE90" stroke-width="3" fill="none"/><path d="M87 42 Q98 45 92 52" stroke="#FFE66D" stroke-width="3" fill="none"/><path d="M87 46 Q100 50 94 56" stroke="#FF6B6B" stroke-width="3" fill="none"/></svg>`,
  },
  // More wedding stickers
  {
    id: 'wedding-bouquet',
    name: { ar: 'باقة ورد', en: 'Wedding Bouquet' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="35" r="12" fill="#FF69B4"/><circle cx="35" cy="40" r="10" fill="#FFB6C1"/><circle cx="65" cy="40" r="10" fill="#FFB6C1"/><circle cx="40" cy="28" r="9" fill="#DDA0DD"/><circle cx="60" cy="28" r="9" fill="#DDA0DD"/><circle cx="50" cy="22" r="8" fill="#FF69B4"/><path d="M45 50 L40 85 L60 85 L55 50" fill="#228B22"/><path d="M40 70 Q30 65 35 75" fill="none" stroke="#228B22" stroke-width="3"/><path d="M60 70 Q70 65 65 75" fill="none" stroke="#228B22" stroke-width="3"/></svg>`,
  },
  {
    id: 'wedding-car',
    name: { ar: 'سيارة زفاف', en: 'Wedding Car' },
    category: 'wedding',
    svg: `<svg viewBox="0 0 100 100"><rect x="15" y="45" width="70" height="25" fill="#FFFFFF" rx="5"/><path d="M30 45 Q35 30 50 30 Q65 30 70 45" fill="#FFFFFF"/><rect x="35" y="35" width="12" height="10" fill="#87CEEB" rx="2"/><rect x="53" y="35" width="12" height="10" fill="#87CEEB" rx="2"/><circle cx="30" cy="75" r="10" fill="#404040"/><circle cx="70" cy="75" r="10" fill="#404040"/><circle cx="30" cy="75" r="5" fill="#808080"/><circle cx="70" cy="75" r="5" fill="#808080"/><ellipse cx="50" cy="25" rx="20" ry="8" fill="#FF69B4" opacity="0.7"/><path d="M85 55 L95 55 L95 48 Q90 45 85 50" fill="#D4AF37"/></svg>`,
  },
  // More birthday stickers
  {
    id: 'birthday-number',
    name: { ar: 'رقم عيد ميلاد', en: 'Birthday Number' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#FF69B4"/><circle cx="50" cy="50" r="35" fill="#FFB6C1"/><text x="50" y="60" text-anchor="middle" fill="#FFFFFF" font-size="35" font-weight="bold">1</text><circle cx="25" cy="25" r="5" fill="#FFD700"/><circle cx="75" cy="25" r="5" fill="#4ECDC4"/><circle cx="25" cy="75" r="5" fill="#90EE90"/><circle cx="75" cy="75" r="5" fill="#DDA0DD"/></svg>`,
  },
  {
    id: 'birthday-crown',
    name: { ar: 'تاج عيد ميلاد', en: 'Birthday Crown' },
    category: 'birthday',
    svg: `<svg viewBox="0 0 100 100"><path d="M15 70 L15 40 L30 55 L50 30 L70 55 L85 40 L85 70 Z" fill="#FFD700"/><rect x="15" y="70" width="70" height="15" fill="#FFD700" rx="2"/><circle cx="30" cy="55" r="5" fill="#FF6B6B"/><circle cx="50" cy="35" r="6" fill="#4ECDC4"/><circle cx="70" cy="55" r="5" fill="#DDA0DD"/><rect x="20" y="73" width="60" height="3" fill="#D4AF37"/></svg>`,
  },
];

// Sticker Categories
export const stickerCategories = [
  { id: 'wedding', name: { ar: 'زفاف', en: 'Wedding' } },
  { id: 'birthday', name: { ar: 'عيد ميلاد', en: 'Birthday' } },
  { id: 'eid', name: { ar: 'عيد', en: 'Eid' } },
  { id: 'graduation', name: { ar: 'تخرج', en: 'Graduation' } },
  { id: 'baby', name: { ar: 'مولود', en: 'Baby' } },
  { id: 'celebration', name: { ar: 'احتفال', en: 'Celebration' } },
  { id: 'decorative', name: { ar: 'زخرفة', en: 'Decorative' } },
];

// Dividers
export const editorDividers: EditorDivider[] = [
  {
    id: 'line-simple',
    name: { ar: 'خط بسيط', en: 'Simple Line' },
    svg: `<svg viewBox="0 0 200 20"><line x1="10" y1="10" x2="190" y2="10" stroke="currentColor" stroke-width="2"/></svg>`,
  },
  {
    id: 'line-dotted',
    name: { ar: 'خط منقط', en: 'Dotted Line' },
    svg: `<svg viewBox="0 0 200 20"><line x1="10" y1="10" x2="190" y2="10" stroke="currentColor" stroke-width="2" stroke-dasharray="4,4"/></svg>`,
  },
  {
    id: 'line-dashed',
    name: { ar: 'خط متقطع', en: 'Dashed Line' },
    svg: `<svg viewBox="0 0 200 20"><line x1="10" y1="10" x2="190" y2="10" stroke="currentColor" stroke-width="2" stroke-dasharray="10,5"/></svg>`,
  },
  {
    id: 'line-ornate',
    name: { ar: 'خط مزخرف', en: 'Ornate Line' },
    svg: `<svg viewBox="0 0 200 20"><line x1="10" y1="10" x2="85" y2="10" stroke="currentColor" stroke-width="1.5"/><circle cx="100" cy="10" r="5" fill="currentColor"/><line x1="115" y1="10" x2="190" y2="10" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'line-hearts',
    name: { ar: 'خط قلوب', en: 'Hearts Line' },
    svg: `<svg viewBox="0 0 200 20"><line x1="10" y1="10" x2="70" y2="10" stroke="currentColor" stroke-width="1.5"/><path d="M100 15 C95 10 85 5 85 10 C85 12 90 15 100 18 C110 15 115 12 115 10 C115 5 105 10 100 15Z" fill="currentColor"/><line x1="130" y1="10" x2="190" y2="10" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'line-stars',
    name: { ar: 'خط نجوم', en: 'Stars Line' },
    svg: `<svg viewBox="0 0 200 20"><line x1="10" y1="10" x2="75" y2="10" stroke="currentColor" stroke-width="1.5"/><polygon points="100,3 103,9 110,9 105,13 107,19 100,15 93,19 95,13 90,9 97,9" fill="currentColor"/><line x1="125" y1="10" x2="190" y2="10" stroke="currentColor" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'flourish',
    name: { ar: 'زخرفة', en: 'Flourish' },
    svg: `<svg viewBox="0 0 200 30"><path d="M10 15 Q50 0 100 15 Q150 30 190 15" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  },
  {
    id: 'wave',
    name: { ar: 'موجة', en: 'Wave' },
    svg: `<svg viewBox="0 0 200 30"><path d="M10 15 Q35 5 60 15 Q85 25 110 15 Q135 5 160 15 Q185 25 190 15" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  },
];

// Frames for images
export const editorFrames: EditorFrame[] = [
  {
    id: 'circle-frame',
    name: { ar: 'إطار دائري', en: 'Circle Frame' },
    svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="#D4AF37" stroke-width="4"/></svg>`,
    clipPath: 'circle(45% at 50% 50%)',
  },
  {
    id: 'oval-frame',
    name: { ar: 'إطار بيضاوي', en: 'Oval Frame' },
    svg: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="45" ry="35" fill="none" stroke="#D4AF37" stroke-width="4"/></svg>`,
    clipPath: 'ellipse(45% 35% at 50% 50%)',
  },
  {
    id: 'heart-frame',
    name: { ar: 'إطار قلب', en: 'Heart Frame' },
    svg: `<svg viewBox="0 0 100 100"><path d="M50 85 C20 55 5 30 25 15 C40 5 50 20 50 20 C50 20 60 5 75 15 C95 30 80 55 50 85Z" fill="none" stroke="#D4AF37" stroke-width="4"/></svg>`,
    clipPath: 'path("M50 85 C20 55 5 30 25 15 C40 5 50 20 50 20 C50 20 60 5 75 15 C95 30 80 55 50 85Z")',
  },
  {
    id: 'star-frame',
    name: { ar: 'إطار نجمة', en: 'Star Frame' },
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,5 61,39 97,39 68,61 79,95 50,73 21,95 32,61 3,39 39,39" fill="none" stroke="#D4AF37" stroke-width="3"/></svg>`,
    clipPath: 'polygon(50% 0%, 61% 35%, 100% 35%, 68% 58%, 79% 91%, 50% 70%, 21% 91%, 32% 58%, 0% 35%, 39% 35%)',
  },
  {
    id: 'hexagon-frame',
    name: { ar: 'إطار سداسي', en: 'Hexagon Frame' },
    svg: `<svg viewBox="0 0 100 100"><polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5" fill="none" stroke="#D4AF37" stroke-width="4"/></svg>`,
    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
  },
  {
    id: 'ornate-frame',
    name: { ar: 'إطار مزخرف', en: 'Ornate Frame' },
    svg: `<svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" fill="none" stroke="#D4AF37" stroke-width="4" rx="5"/><rect x="10" y="10" width="80" height="80" fill="none" stroke="#D4AF37" stroke-width="2" rx="3"/><circle cx="5" cy="5" r="5" fill="#D4AF37"/><circle cx="95" cy="5" r="5" fill="#D4AF37"/><circle cx="5" cy="95" r="5" fill="#D4AF37"/><circle cx="95" cy="95" r="5" fill="#D4AF37"/></svg>`,
    clipPath: 'inset(5% round 5px)',
  },
];

// Helper functions
export const getIconsByCategory = (categoryId: string): EditorIcon[] => {
  return editorIcons.filter((icon) => icon.category === categoryId);
};

export const getStickersByCategory = (categoryId: string): EditorSticker[] => {
  return editorStickers.filter((sticker) => sticker.category === categoryId);
};

// Text styles for quick text additions
export const textStyles = [
  {
    id: 'heading-large',
    name: { ar: 'عنوان كبير', en: 'Large Heading' },
    fontSize: 64,
    fontWeight: 'bold',
    fontFamily: 'Cairo',
  },
  {
    id: 'heading',
    name: { ar: 'عنوان رئيسي', en: 'Heading' },
    fontSize: 48,
    fontWeight: 'bold',
    fontFamily: 'Cairo',
  },
  {
    id: 'subheading',
    name: { ar: 'عنوان فرعي', en: 'Subheading' },
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'Cairo',
  },
  {
    id: 'body-large',
    name: { ar: 'نص كبير', en: 'Large Body' },
    fontSize: 24,
    fontWeight: 'normal',
    fontFamily: 'Cairo',
  },
  {
    id: 'body',
    name: { ar: 'نص عادي', en: 'Body Text' },
    fontSize: 18,
    fontWeight: 'normal',
    fontFamily: 'Cairo',
  },
  {
    id: 'caption',
    name: { ar: 'تعليق', en: 'Caption' },
    fontSize: 14,
    fontWeight: 'normal',
    fontFamily: 'Cairo',
  },
  {
    id: 'script',
    name: { ar: 'خط يدوي', en: 'Script' },
    fontSize: 36,
    fontWeight: 'normal',
    fontFamily: 'Great Vibes',
  },
];

// Extended color palette
export const colorPalette = {
  basic: ['#000000', '#FFFFFF', '#808080', '#C0C0C0', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'],
  warm: ['#FF6B6B', '#FF8E72', '#FFA07A', '#FFB347', '#FFC300', '#FFD700', '#FF4500', '#DC143C', '#B22222', '#8B0000'],
  cool: ['#4ECDC4', '#45B7D1', '#96CEB4', '#87CEEB', '#6495ED', '#4169E1', '#0000CD', '#191970', '#483D8B', '#6A5ACD'],
  pastel: ['#FFB6C1', '#FFE4E1', '#E6E6FA', '#F0FFF0', '#E0FFFF', '#FFF0F5', '#FFEFD5', '#F5DEB3', '#DDA0DD', '#B0E0E6'],
  gold: ['#D4AF37', '#FFD700', '#B8860B', '#DAA520', '#F5E6AB', '#FFF8DC', '#FFFACD', '#FFE4B5', '#EEE8AA', '#BDB76B'],
  nature: ['#228B22', '#32CD32', '#90EE90', '#98FB98', '#8FBC8F', '#006400', '#556B2F', '#6B8E23', '#9ACD32', '#ADFF2F'],
};

// Background colors and gradients
export const backgroundPresets = [
  // Solid colors
  { id: 'white', name: { ar: 'أبيض', en: 'White' }, value: '#ffffff', type: 'solid' },
  { id: 'cream', name: { ar: 'كريمي', en: 'Cream' }, value: '#FFF8E7', type: 'solid' },
  { id: 'blush', name: { ar: 'وردي فاتح', en: 'Blush' }, value: '#FFE4E1', type: 'solid' },
  { id: 'lavender', name: { ar: 'لافندر', en: 'Lavender' }, value: '#E6E6FA', type: 'solid' },
  { id: 'mint', name: { ar: 'نعناعي', en: 'Mint' }, value: '#F0FFF0', type: 'solid' },
  { id: 'sky', name: { ar: 'سماوي', en: 'Sky' }, value: '#E0F7FA', type: 'solid' },
  { id: 'peach', name: { ar: 'خوخي', en: 'Peach' }, value: '#FFDAB9', type: 'solid' },
  { id: 'gold', name: { ar: 'ذهبي', en: 'Gold' }, value: '#FFF8DC', type: 'solid' },
  { id: 'rose', name: { ar: 'وردي', en: 'Rose' }, value: '#FFB6C1', type: 'solid' },
  { id: 'sage', name: { ar: 'أخضر فاتح', en: 'Sage' }, value: '#9DC183', type: 'solid' },
  { id: 'charcoal', name: { ar: 'فحمي', en: 'Charcoal' }, value: '#36454F', type: 'solid' },
  { id: 'navy', name: { ar: 'كحلي', en: 'Navy' }, value: '#1a1a2e', type: 'solid' },
  { id: 'burgundy', name: { ar: 'بورجندي', en: 'Burgundy' }, value: '#722F37', type: 'solid' },
  { id: 'forest', name: { ar: 'أخضر غامق', en: 'Forest' }, value: '#228B22', type: 'solid' },
  { id: 'black', name: { ar: 'أسود', en: 'Black' }, value: '#000000', type: 'solid' },
  // Gradients
  {
    id: 'sunset',
    name: { ar: 'غروب', en: 'Sunset' },
    value: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    type: 'gradient',
  },
  {
    id: 'ocean',
    name: { ar: 'محيط', en: 'Ocean' },
    value: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    type: 'gradient',
  },
  {
    id: 'forest-gradient',
    name: { ar: 'غابة', en: 'Forest' },
    value: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    type: 'gradient',
  },
  {
    id: 'royal',
    name: { ar: 'ملكي', en: 'Royal' },
    value: 'linear-gradient(135deg, #141E30 0%, #243B55 100%)',
    type: 'gradient',
  },
  {
    id: 'rose-gold',
    name: { ar: 'ذهبي وردي', en: 'Rose Gold' },
    value: 'linear-gradient(135deg, #f5e6d3 0%, #e8c4a0 50%, #d4af37 100%)',
    type: 'gradient',
  },
  {
    id: 'cotton-candy',
    name: { ar: 'حلوى قطنية', en: 'Cotton Candy' },
    value: 'linear-gradient(135deg, #ffafbd 0%, #ffc3a0 100%)',
    type: 'gradient',
  },
  {
    id: 'midnight',
    name: { ar: 'منتصف الليل', en: 'Midnight' },
    value: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
    type: 'gradient',
  },
  {
    id: 'spring',
    name: { ar: 'ربيع', en: 'Spring' },
    value: 'linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)',
    type: 'gradient',
  },
  {
    id: 'peachy',
    name: { ar: 'خوخي', en: 'Peachy' },
    value: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    type: 'gradient',
  },
  {
    id: 'aurora',
    name: { ar: 'شفق', en: 'Aurora' },
    value: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    type: 'gradient',
  },
];

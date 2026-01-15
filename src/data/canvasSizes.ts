// Canvas size presets for different invitation formats

export interface CanvasSize {
  id: string;
  name: {
    ar: string;
    en: string;
  };
  width: number;
  height: number;
  aspectRatio: string;
  category: 'portrait' | 'landscape' | 'square' | 'social' | 'print';
  description: {
    ar: string;
    en: string;
  };
}

export const canvasSizes: CanvasSize[] = [
  // Portrait formats
  {
    id: 'portrait-standard',
    name: { ar: 'بورتريه قياسي', en: 'Standard Portrait' },
    width: 600,
    height: 800,
    aspectRatio: '3:4',
    category: 'portrait',
    description: { ar: 'الحجم الافتراضي للدعوات', en: 'Default invitation size' },
  },
  {
    id: 'portrait-a4',
    name: { ar: 'A4 عمودي', en: 'A4 Portrait' },
    width: 595,
    height: 842,
    aspectRatio: '1:1.41',
    category: 'portrait',
    description: { ar: 'حجم الورق القياسي للطباعة', en: 'Standard paper size for printing' },
  },
  {
    id: 'portrait-a5',
    name: { ar: 'A5 عمودي', en: 'A5 Portrait' },
    width: 420,
    height: 595,
    aspectRatio: '1:1.41',
    category: 'portrait',
    description: { ar: 'نصف حجم A4', en: 'Half of A4 size' },
  },
  {
    id: 'portrait-tall',
    name: { ar: 'طويل', en: 'Tall Portrait' },
    width: 500,
    height: 900,
    aspectRatio: '5:9',
    category: 'portrait',
    description: { ar: 'تنسيق طويل للدعوات الأنيقة', en: 'Tall format for elegant invitations' },
  },
  {
    id: 'portrait-letter',
    name: { ar: 'ليتر', en: 'US Letter' },
    width: 612,
    height: 792,
    aspectRatio: '17:22',
    category: 'portrait',
    description: { ar: 'حجم الورق الأمريكي', en: 'US standard paper size' },
  },

  // Landscape formats
  {
    id: 'landscape-standard',
    name: { ar: 'أفقي قياسي', en: 'Standard Landscape' },
    width: 800,
    height: 600,
    aspectRatio: '4:3',
    category: 'landscape',
    description: { ar: 'تنسيق أفقي للفعاليات', en: 'Horizontal format for events' },
  },
  {
    id: 'landscape-wide',
    name: { ar: 'عريض', en: 'Wide Landscape' },
    width: 900,
    height: 500,
    aspectRatio: '9:5',
    category: 'landscape',
    description: { ar: 'تنسيق عريض للعناوين', en: 'Wide format for headers' },
  },
  {
    id: 'landscape-a4',
    name: { ar: 'A4 أفقي', en: 'A4 Landscape' },
    width: 842,
    height: 595,
    aspectRatio: '1.41:1',
    category: 'landscape',
    description: { ar: 'A4 أفقي للطباعة', en: 'A4 horizontal for printing' },
  },
  {
    id: 'landscape-16x9',
    name: { ar: 'شاشة عريضة', en: 'Widescreen 16:9' },
    width: 960,
    height: 540,
    aspectRatio: '16:9',
    category: 'landscape',
    description: { ar: 'تنسيق الشاشة العريضة', en: 'Widescreen format' },
  },

  // Square formats
  {
    id: 'square-standard',
    name: { ar: 'مربع', en: 'Square' },
    width: 700,
    height: 700,
    aspectRatio: '1:1',
    category: 'square',
    description: { ar: 'تنسيق مربع متوازن', en: 'Balanced square format' },
  },
  {
    id: 'square-small',
    name: { ar: 'مربع صغير', en: 'Small Square' },
    width: 500,
    height: 500,
    aspectRatio: '1:1',
    category: 'square',
    description: { ar: 'مربع صغير للمشاركة', en: 'Small square for sharing' },
  },
  {
    id: 'square-large',
    name: { ar: 'مربع كبير', en: 'Large Square' },
    width: 900,
    height: 900,
    aspectRatio: '1:1',
    category: 'square',
    description: { ar: 'مربع كبير عالي الجودة', en: 'Large high-quality square' },
  },

  // Social media formats
  {
    id: 'instagram-post',
    name: { ar: 'منشور انستغرام', en: 'Instagram Post' },
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    category: 'social',
    description: { ar: 'حجم منشور انستغرام', en: 'Instagram post size' },
  },
  {
    id: 'instagram-story',
    name: { ar: 'ستوري انستغرام', en: 'Instagram Story' },
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    category: 'social',
    description: { ar: 'حجم ستوري انستغرام وواتساب', en: 'Instagram/WhatsApp story size' },
  },
  {
    id: 'facebook-post',
    name: { ar: 'منشور فيسبوك', en: 'Facebook Post' },
    width: 1200,
    height: 630,
    aspectRatio: '40:21',
    category: 'social',
    description: { ar: 'حجم منشور فيسبوك', en: 'Facebook post size' },
  },
  {
    id: 'twitter-post',
    name: { ar: 'منشور تويتر', en: 'Twitter/X Post' },
    width: 1200,
    height: 675,
    aspectRatio: '16:9',
    category: 'social',
    description: { ar: 'حجم منشور تويتر', en: 'Twitter/X post size' },
  },
  {
    id: 'whatsapp-status',
    name: { ar: 'حالة واتساب', en: 'WhatsApp Status' },
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    category: 'social',
    description: { ar: 'حجم حالة واتساب', en: 'WhatsApp status size' },
  },
  {
    id: 'snapchat-story',
    name: { ar: 'ستوري سناب شات', en: 'Snapchat Story' },
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    category: 'social',
    description: { ar: 'حجم ستوري سناب شات', en: 'Snapchat story size' },
  },

  // Print formats
  {
    id: 'print-invitation',
    name: { ar: 'بطاقة دعوة', en: 'Invitation Card' },
    width: 500,
    height: 700,
    aspectRatio: '5:7',
    category: 'print',
    description: { ar: 'بطاقة دعوة قياسية للطباعة', en: 'Standard invitation card for printing' },
  },
  {
    id: 'print-postcard',
    name: { ar: 'بطاقة بريدية', en: 'Postcard' },
    width: 600,
    height: 400,
    aspectRatio: '3:2',
    category: 'print',
    description: { ar: 'حجم البطاقة البريدية', en: 'Postcard size' },
  },
  {
    id: 'print-bookmark',
    name: { ar: 'فاصل كتاب', en: 'Bookmark' },
    width: 200,
    height: 600,
    aspectRatio: '1:3',
    category: 'print',
    description: { ar: 'فاصل كتاب للتذكار', en: 'Bookmark souvenir' },
  },
  {
    id: 'print-poster',
    name: { ar: 'ملصق', en: 'Poster' },
    width: 800,
    height: 1200,
    aspectRatio: '2:3',
    category: 'print',
    description: { ar: 'ملصق كبير', en: 'Large poster' },
  },
];

// Helper functions
export const getCanvasSizeById = (id: string): CanvasSize | undefined => {
  return canvasSizes.find((size) => size.id === id);
};

export const getCanvasSizesByCategory = (category: CanvasSize['category']): CanvasSize[] => {
  return canvasSizes.filter((size) => size.category === category);
};

export const getDefaultCanvasSize = (): CanvasSize => {
  return canvasSizes.find((size) => size.id === 'portrait-standard')!;
};

// Group sizes by category for UI display
export const canvasSizeCategories = [
  {
    id: 'portrait',
    name: { ar: 'عمودي', en: 'Portrait' },
  },
  {
    id: 'landscape',
    name: { ar: 'أفقي', en: 'Landscape' },
  },
  {
    id: 'square',
    name: { ar: 'مربع', en: 'Square' },
  },
  {
    id: 'social',
    name: { ar: 'وسائل التواصل', en: 'Social Media' },
  },
  {
    id: 'print',
    name: { ar: 'للطباعة', en: 'Print' },
  },
] as const;

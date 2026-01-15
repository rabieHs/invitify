// Comprehensive Template Library with Arabic and English templates
// This file contains a large collection of templates for various event types

export interface TemplateData {
  id: string;
  name: {
    ar: string;
    en: string;
    fr: string;
    es: string;
  };
  eventType: string;
  category: string;
  isPremium: boolean;
  language: 'ar' | 'en' | 'both';
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  style: 'elegant' | 'modern' | 'classic' | 'playful' | 'minimalist' | 'floral' | 'geometric' | 'traditional' | 'luxury';
  canvasSizeId: string; // References canvasSizes
  fabricJson: string;
}

// Arabic font families available
export const arabicFonts = [
  'Cairo',
  'Tajawal',
  'Amiri',
  'Noto Kufi Arabic',
  'Aref Ruqaa',
  'Lateef',
  'Scheherazade New',
  'Noto Naskh Arabic',
  'IBM Plex Sans Arabic',
  'Almarai',
  'El Messiri',
  'Marhey',
  'Reem Kufi',
  'Lalezar',
  'Rakkas',
  'Mirza',
  'Harmattan',
  'Changa',
  'Katibeh',
  'Lemonada',
];

// English font families
export const englishFonts = [
  'Playfair Display',
  'Cormorant Garamond',
  'Montserrat',
  'Lato',
  'Open Sans',
  'Poppins',
  'Roboto',
  'Great Vibes',
  'Dancing Script',
  'Pacifico',
  'Cinzel',
  'Josefin Sans',
  'Raleway',
  'Oswald',
  'Merriweather',
  'Bodoni Moda',
  'Libre Baskerville',
  'Crimson Text',
  'PT Serif',
  'Source Serif Pro',
];

// Helper to create Fabric.js JSON
const createFabricJSON = (objects: object[], backgroundColor: string = '#ffffff', width: number = 600, height: number = 800) => {
  return JSON.stringify({
    version: '5.3.0',
    objects,
    background: backgroundColor,
    width,
    height,
  });
};

// ============================================
// ARABIC WEDDING TEMPLATES
// ============================================

const arabicWeddingTemplates: TemplateData[] = [
  {
    id: 'ar-wedding-elegant-gold',
    name: {
      ar: 'أناقة ذهبية',
      en: 'Golden Elegance (Arabic)',
      fr: 'Élégance Dorée (Arabe)',
      es: 'Elegancia Dorada (Árabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#D4AF37',
      secondary: '#8B7355',
      background: '#FDF8F0',
      text: '#2C1810',
      accent: '#E8D5B7',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FDF8F0' },
      { type: 'rect', left: 40, top: 40, width: 520, height: 720, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 4 },
      { type: 'rect', left: 60, top: 60, width: 480, height: 680, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 140, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 20, fontFamily: 'Amiri', fill: '#8B7355', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 220, text: 'دعوة زفاف', fontSize: 48, fontFamily: 'El Messiri', fill: '#D4AF37', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 310, text: 'سارة', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#2C1810', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 370, text: 'و', fontSize: 36, fontFamily: 'Amiri', fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 300, top: 430, text: 'أحمد', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#2C1810', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 160, y1: 500, x2: 440, y2: 500, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 560, text: 'يتشرفان بدعوتكم لحضور حفل زفافهما', fontSize: 22, fontFamily: 'Cairo', fill: '#8B7355', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 620, text: 'السبت ١٥ مارس ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#2C1810', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 660, text: 'الساعة السادسة مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#2C1810', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'قاعة الأميرة - الرياض', fontSize: 18, fontFamily: 'Cairo', fill: '#8B7355', originX: 'center', direction: 'rtl' },
    ], '#FDF8F0'),
  },
  {
    id: 'ar-wedding-royal-purple',
    name: {
      ar: 'ملكي بنفسجي',
      en: 'Royal Purple (Arabic)',
      fr: 'Violet Royal (Arabe)',
      es: 'Púrpura Real (Árabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#6B4E8D',
      secondary: '#9B7CB9',
      background: '#F8F5FF',
      text: '#2D1B4E',
      accent: '#D4C5E8',
    },
    style: 'luxury',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F8F5FF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 150, fill: '#6B4E8D' },
      { type: 'rect', left: 0, top: 650, width: 600, height: 150, fill: '#6B4E8D' },
      { type: 'text', left: 300, top: 80, text: '❦', fontSize: 48, fill: '#D4C5E8', originX: 'center' },
      { type: 'text', left: 300, top: 200, text: 'حفل زفاف', fontSize: 42, fontFamily: 'El Messiri', fill: '#6B4E8D', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 290, text: 'نورة بنت محمد', fontSize: 40, fontFamily: 'Aref Ruqaa', fill: '#2D1B4E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 350, text: '♥', fontSize: 32, fill: '#6B4E8D', originX: 'center' },
      { type: 'text', left: 300, top: 410, text: 'خالد بن عبدالله', fontSize: 40, fontFamily: 'Aref Ruqaa', fill: '#2D1B4E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 500, text: 'نتشرف بدعوتكم لمشاركتنا فرحتنا', fontSize: 20, fontFamily: 'Cairo', fill: '#6B4E8D', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 560, text: 'الجمعة ٢٢ أبريل ٢٠٢٥', fontSize: 26, fontFamily: 'Cairo', fill: '#2D1B4E', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 600, text: 'الساعة الثامنة مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#2D1B4E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'فندق الريتز كارلتون - جدة', fontSize: 20, fontFamily: 'Cairo', fill: '#D4C5E8', originX: 'center', direction: 'rtl' },
    ], '#F8F5FF'),
  },
  {
    id: 'ar-wedding-floral-pink',
    name: {
      ar: 'وردي زهري',
      en: 'Floral Pink (Arabic)',
      fr: 'Rose Floral (Arabe)',
      es: 'Rosa Floral (Árabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#E8B4B8',
      secondary: '#67595E',
      background: '#FFF9F9',
      text: '#3D2C2E',
      accent: '#D4A5A5',
    },
    style: 'floral',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF9F9' },
      { type: 'circle', left: 40, top: 40, radius: 50, fill: '#E8B4B8', opacity: 0.4 },
      { type: 'circle', left: 480, top: 40, radius: 40, fill: '#D4A5A5', opacity: 0.4 },
      { type: 'circle', left: 20, top: 680, radius: 40, fill: '#D4A5A5', opacity: 0.4 },
      { type: 'circle', left: 500, top: 700, radius: 50, fill: '#E8B4B8', opacity: 0.4 },
      { type: 'text', left: 300, top: 150, text: '🌸', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 220, text: 'دعوة زفاف', fontSize: 36, fontFamily: 'Marhey', fill: '#E8B4B8', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 310, text: 'ليلى', fontSize: 52, fontFamily: 'Aref Ruqaa', fill: '#3D2C2E', fontStyle: 'italic', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 370, text: 'و', fontSize: 28, fontFamily: 'Amiri', fill: '#E8B4B8', originX: 'center' },
      { type: 'text', left: 300, top: 430, text: 'عمر', fontSize: 52, fontFamily: 'Aref Ruqaa', fill: '#3D2C2E', fontStyle: 'italic', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 200, y1: 500, x2: 400, y2: 500, stroke: '#E8B4B8', strokeWidth: 2 },
      { type: 'text', left: 300, top: 550, text: 'يسعدهما دعوتكم لحضور حفل زفافهما', fontSize: 20, fontFamily: 'Cairo', fill: '#67595E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 620, text: 'الخميس ٢٠ أبريل ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#3D2C2E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 660, text: 'الساعة الخامسة مساءً', fontSize: 18, fontFamily: 'Cairo', fill: '#3D2C2E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'حديقة الورود - دبي', fontSize: 18, fontFamily: 'Cairo', fill: '#67595E', originX: 'center', direction: 'rtl' },
    ], '#FFF9F9'),
  },
  {
    id: 'ar-wedding-islamic-green',
    name: {
      ar: 'إسلامي أخضر',
      en: 'Islamic Green (Arabic)',
      fr: 'Vert Islamique (Arabe)',
      es: 'Verde Islámico (Árabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#1B5E20',
      secondary: '#4CAF50',
      background: '#E8F5E9',
      text: '#1B5E20',
      accent: '#A5D6A7',
    },
    style: 'traditional',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#E8F5E9' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#1B5E20', strokeWidth: 3 },
      { type: 'text', left: 300, top: 100, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 24, fontFamily: 'Amiri', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 160, text: '﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا﴾', fontSize: 16, fontFamily: 'Amiri', fill: '#4CAF50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 240, text: 'حفل زواج', fontSize: 44, fontFamily: 'El Messiri', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 330, text: 'فاطمة بنت علي', fontSize: 38, fontFamily: 'Aref Ruqaa', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 390, text: 'و', fontSize: 28, fontFamily: 'Amiri', fill: '#4CAF50', originX: 'center' },
      { type: 'text', left: 300, top: 450, text: 'محمد بن حسن', fontSize: 38, fontFamily: 'Aref Ruqaa', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 530, text: 'يتشرف الأهل بدعوتكم لحضور', fontSize: 20, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 560, text: 'حفل زواج ابنيهما', fontSize: 20, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 630, text: 'السبت ٢٩ مارس ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 670, text: 'بعد صلاة المغرب', fontSize: 18, fontFamily: 'Cairo', fill: '#4CAF50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 730, text: 'قاعة النور - المدينة المنورة', fontSize: 18, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
    ], '#E8F5E9'),
  },
  {
    id: 'ar-wedding-modern-navy',
    name: {
      ar: 'عصري أزرق',
      en: 'Modern Navy (Arabic)',
      fr: 'Bleu Marine Moderne (Arabe)',
      es: 'Azul Marino Moderno (Árabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#1E3A5F',
      secondary: '#5C7A99',
      background: '#F0F4F8',
      text: '#1E3A5F',
      accent: '#C5A880',
    },
    style: 'modern',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F4F8' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 180, fill: '#1E3A5F' },
      { type: 'text', left: 300, top: 90, text: 'دعوة زفاف', fontSize: 40, fontFamily: 'Tajawal', fill: '#C5A880', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 240, top: 140, width: 120, height: 3, fill: '#C5A880' },
      { type: 'text', left: 300, top: 260, text: 'ريما', fontSize: 56, fontFamily: 'Cairo', fill: '#1E3A5F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 330, text: '&', fontSize: 36, fontFamily: 'Georgia', fill: '#C5A880', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'فيصل', fontSize: 56, fontFamily: 'Cairo', fill: '#1E3A5F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 200, top: 470, width: 200, height: 2, fill: '#1E3A5F' },
      { type: 'text', left: 300, top: 520, text: 'نتشرف بدعوتكم لحضور حفل زفافنا', fontSize: 22, fontFamily: 'Cairo', fill: '#5C7A99', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 590, text: '١٥ يونيو ٢٠٢٥', fontSize: 32, fontFamily: 'Cairo', fill: '#1E3A5F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 640, text: 'الساعة السابعة مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#5C7A99', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'فندق فورسيزونز - الرياض', fontSize: 18, fontFamily: 'Cairo', fill: '#1E3A5F', originX: 'center', direction: 'rtl' },
    ], '#F0F4F8'),
  },
];

// ============================================
// ARABIC BIRTHDAY TEMPLATES
// ============================================

const arabicBirthdayTemplates: TemplateData[] = [
  {
    id: 'ar-birthday-kids-colorful',
    name: {
      ar: 'أطفال ملون',
      en: 'Kids Colorful (Arabic)',
      fr: 'Enfants Coloré (Arabe)',
      es: 'Niños Colorido (Árabe)',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      background: '#FFF8E7',
      text: '#2D3436',
      accent: '#FFE66D',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF8E7' },
      { type: 'ellipse', left: 70, top: 50, rx: 50, ry: 60, fill: '#FF6B6B' },
      { type: 'ellipse', left: 190, top: 30, rx: 50, ry: 60, fill: '#4ECDC4' },
      { type: 'ellipse', left: 310, top: 50, rx: 50, ry: 60, fill: '#FFE66D' },
      { type: 'ellipse', left: 430, top: 35, rx: 50, ry: 60, fill: '#A8E6CF' },
      { type: 'text', left: 300, top: 180, text: '🎉 🎈 🎂', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 260, text: 'حفلة عيد ميلاد', fontSize: 42, fontFamily: 'Marhey', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 350, text: 'آدم', fontSize: 72, fontFamily: 'Lalezar', fill: '#4ECDC4', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 430, text: 'يكمل عامه الخامس!', fontSize: 28, fontFamily: 'Cairo', fill: '#2D3436', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 480, text: '5', fontSize: 80, fontFamily: 'Arial', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 580, text: 'أنتم مدعوون للاحتفال معنا!', fontSize: 24, fontFamily: 'Cairo', fill: '#2D3436', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 650, text: 'السبت ١٠ يونيو ٢٠٢٥', fontSize: 26, fontFamily: 'Cairo', fill: '#2D3436', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 690, text: 'الساعة الثالثة عصراً', fontSize: 20, fontFamily: 'Cairo', fill: '#2D3436', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 740, text: '🎁 مدينة الألعاب 🎁', fontSize: 22, fontFamily: 'Cairo', fill: '#4ECDC4', originX: 'center', direction: 'rtl' },
    ], '#FFF8E7'),
  },
  {
    id: 'ar-birthday-elegant-adult',
    name: {
      ar: 'راقي للكبار',
      en: 'Elegant Adult (Arabic)',
      fr: 'Élégant Adulte (Arabe)',
      es: 'Elegante Adulto (Árabe)',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#2C3E50',
      secondary: '#BDC3C7',
      background: '#FFFFFF',
      text: '#2C3E50',
      accent: '#C9A962',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 40, top: 40, width: 520, height: 720, fill: 'transparent', stroke: '#2C3E50', strokeWidth: 2 },
      { type: 'text', left: 300, top: 120, text: 'دعوة لحضور', fontSize: 24, fontFamily: 'Cairo', fill: '#BDC3C7', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 200, text: 'حفل عيد ميلاد', fontSize: 36, fontFamily: 'El Messiri', fill: '#2C3E50', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 280, text: '50', fontSize: 96, fontFamily: 'Georgia', fill: '#C9A962', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 380, text: 'عاماً', fontSize: 32, fontFamily: 'Cairo', fill: '#2C3E50', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 160, y1: 430, x2: 440, y2: 430, stroke: '#BDC3C7', strokeWidth: 2 },
      { type: 'text', left: 300, top: 480, text: 'تكريماً للأستاذ', fontSize: 22, fontFamily: 'Cairo', fill: '#BDC3C7', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 530, text: 'محمد الأحمد', fontSize: 36, fontFamily: 'Aref Ruqaa', fill: '#C9A962', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 610, text: 'السبت ١٥ يوليو ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#2C3E50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 650, text: 'الساعة السابعة مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#2C3E50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'فندق الفيصلية - الرياض', fontSize: 18, fontFamily: 'Cairo', fill: '#BDC3C7', originX: 'center', direction: 'rtl' },
    ], '#FFFFFF'),
  },
  {
    id: 'ar-birthday-princess',
    name: {
      ar: 'أميرة صغيرة',
      en: 'Little Princess (Arabic)',
      fr: 'Petite Princesse (Arabe)',
      es: 'Pequeña Princesa (Árabe)',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#E91E8C',
      secondary: '#F8BBD9',
      background: '#FFF0F5',
      text: '#4A2040',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF0F5' },
      { type: 'text', left: 300, top: 80, text: '👑', fontSize: 64, originX: 'center' },
      { type: 'text', left: 300, top: 170, text: 'حفلة أميرة!', fontSize: 42, fontFamily: 'Marhey', fill: '#E91E8C', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'circle', left: 40, top: 150, radius: 30, fill: '#F8BBD9', opacity: 0.5 },
      { type: 'circle', left: 520, top: 150, radius: 30, fill: '#F8BBD9', opacity: 0.5 },
      { type: 'text', left: 300, top: 280, text: 'لمى', fontSize: 72, fontFamily: 'Lalezar', fill: '#4A2040', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 360, text: 'تحتفل بعامها السادس', fontSize: 26, fontFamily: 'Cairo', fill: '#E91E8C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 440, text: '✨ 6 ✨', fontSize: 72, fontFamily: 'Arial', fill: '#FFD700', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 540, text: 'أنتِ مدعوة للاحتفال!', fontSize: 24, fontFamily: 'Cairo', fill: '#4A2040', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 610, text: 'الأحد ١٢ أبريل ٢٠٢٥', fontSize: 26, fontFamily: 'Cairo', fill: '#4A2040', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 660, text: 'الساعة الرابعة عصراً', fontSize: 20, fontFamily: 'Cairo', fill: '#4A2040', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 730, text: '🎀 قصر الأميرات 🎀', fontSize: 22, fontFamily: 'Cairo', fill: '#E91E8C', originX: 'center', direction: 'rtl' },
    ], '#FFF0F5'),
  },
];

// ============================================
// ARABIC EID TEMPLATES
// ============================================

const arabicEidTemplates: TemplateData[] = [
  {
    id: 'ar-eid-fitr-gold',
    name: {
      ar: 'عيد الفطر ذهبي',
      en: 'Eid Fitr Golden (Arabic)',
      fr: 'Eid Fitr Doré (Arabe)',
      es: 'Eid Fitr Dorado (Árabe)',
    },
    eventType: 'eid-fitr',
    category: 'religious',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#C5A028',
      secondary: '#1B4D3E',
      background: '#F5F5DC',
      text: '#1B4D3E',
      accent: '#D4AF37',
    },
    style: 'traditional',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F5F5DC' },
      { type: 'rect', left: 40, top: 40, width: 520, height: 720, fill: 'transparent', stroke: '#C5A028', strokeWidth: 4 },
      { type: 'text', left: 300, top: 120, text: '☪', fontSize: 64, fill: '#C5A028', originX: 'center' },
      { type: 'text', left: 300, top: 220, text: 'عيد مبارك', fontSize: 64, fontFamily: 'Aref Ruqaa', fill: '#1B4D3E', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 290, text: 'Eid Mubarak', fontSize: 24, fontFamily: 'Georgia', fill: '#C5A028', originX: 'center' },
      { type: 'line', x1: 160, y1: 340, x2: 440, y2: 340, stroke: '#C5A028', strokeWidth: 2 },
      { type: 'text', left: 300, top: 400, text: 'تقبل الله منا ومنكم', fontSize: 28, fontFamily: 'Amiri', fill: '#1B4D3E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 450, text: 'صالح الأعمال', fontSize: 28, fontFamily: 'Amiri', fill: '#1B4D3E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 520, text: 'نتشرف بدعوتكم للاحتفال معنا', fontSize: 22, fontFamily: 'Cairo', fill: '#C5A028', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 560, text: 'بأول أيام عيد الفطر المبارك', fontSize: 20, fontFamily: 'Cairo', fill: '#C5A028', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 640, text: 'عائلة الحسن', fontSize: 32, fontFamily: 'El Messiri', fill: '#1B4D3E', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'بعد صلاة العيد', fontSize: 20, fontFamily: 'Cairo', fill: '#1B4D3E', originX: 'center', direction: 'rtl' },
    ], '#F5F5DC'),
  },
  {
    id: 'ar-eid-adha-blue',
    name: {
      ar: 'عيد الأضحى أزرق',
      en: 'Eid Adha Blue (Arabic)',
      fr: 'Eid Adha Bleu (Arabe)',
      es: 'Eid Adha Azul (Árabe)',
    },
    eventType: 'eid-adha',
    category: 'religious',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#1A5F7A',
      secondary: '#86C8BC',
      background: '#F0F9FF',
      text: '#1A5F7A',
      accent: '#FFC857',
    },
    style: 'traditional',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F9FF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 160, fill: '#1A5F7A' },
      { type: 'text', left: 300, top: 80, text: '🕌', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 220, text: 'عيد أضحى مبارك', fontSize: 48, fontFamily: 'Aref Ruqaa', fill: '#1A5F7A', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 290, text: 'كل عام وأنتم بخير', fontSize: 24, fontFamily: 'Cairo', fill: '#86C8BC', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 380, text: 'تتقدم', fontSize: 22, fontFamily: 'Cairo', fill: '#1A5F7A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 430, text: 'عائلة المهندي', fontSize: 36, fontFamily: 'El Messiri', fill: '#FFC857', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 500, text: 'بأحر التهاني والتبريكات', fontSize: 22, fontFamily: 'Cairo', fill: '#1A5F7A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 540, text: 'بمناسبة عيد الأضحى المبارك', fontSize: 22, fontFamily: 'Cairo', fill: '#1A5F7A', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 200, y1: 600, x2: 400, y2: 600, stroke: '#86C8BC', strokeWidth: 2 },
      { type: 'text', left: 300, top: 660, text: 'أعاده الله علينا وعليكم', fontSize: 24, fontFamily: 'Amiri', fill: '#1A5F7A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 700, text: 'بالخير واليمن والبركات', fontSize: 24, fontFamily: 'Amiri', fill: '#1A5F7A', originX: 'center', direction: 'rtl' },
    ], '#F0F9FF'),
  },
  {
    id: 'ar-ramadan-purple',
    name: {
      ar: 'رمضان بنفسجي',
      en: 'Ramadan Purple (Arabic)',
      fr: 'Ramadan Violet (Arabe)',
      es: 'Ramadán Púrpura (Árabe)',
    },
    eventType: 'ramadan',
    category: 'religious',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#5B2C6F',
      secondary: '#AF7AC5',
      background: '#F5EEF8',
      text: '#5B2C6F',
      accent: '#F4D03F',
    },
    style: 'traditional',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F5EEF8' },
      { type: 'text', left: 300, top: 100, text: '🌙', fontSize: 72, originX: 'center' },
      { type: 'text', left: 300, top: 200, text: 'رمضان كريم', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#5B2C6F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 270, text: 'Ramadan Kareem', fontSize: 22, fontFamily: 'Georgia', fill: '#AF7AC5', originX: 'center' },
      { type: 'line', x1: 160, y1: 320, x2: 440, y2: 320, stroke: '#F4D03F', strokeWidth: 2 },
      { type: 'text', left: 300, top: 380, text: 'دعوة إفطار', fontSize: 36, fontFamily: 'El Messiri', fill: '#5B2C6F', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 450, text: 'يسعدنا دعوتكم لتناول الإفطار', fontSize: 22, fontFamily: 'Cairo', fill: '#5B2C6F', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 490, text: 'معنا في شهر رمضان المبارك', fontSize: 22, fontFamily: 'Cairo', fill: '#5B2C6F', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 560, text: 'عائلة القاسم', fontSize: 32, fontFamily: 'Aref Ruqaa', fill: '#F4D03F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 640, text: 'الجمعة ١٥ رمضان ١٤٤٦', fontSize: 24, fontFamily: 'Cairo', fill: '#5B2C6F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 680, text: 'موعد الإفطار: الساعة ٦:٣٠ مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#AF7AC5', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 740, text: '📍 منزلنا - حي الروضة', fontSize: 18, fontFamily: 'Cairo', fill: '#5B2C6F', originX: 'center', direction: 'rtl' },
    ], '#F5EEF8'),
  },
];

// ============================================
// ARABIC GRADUATION TEMPLATES
// ============================================

const arabicGraduationTemplates: TemplateData[] = [
  {
    id: 'ar-graduation-classic',
    name: {
      ar: 'تخرج كلاسيكي',
      en: 'Classic Graduation (Arabic)',
      fr: 'Diplôme Classique (Arabe)',
      es: 'Graduación Clásica (Árabe)',
    },
    eventType: 'graduation',
    category: 'educational',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#1B4332',
      secondary: '#40916C',
      background: '#FFFFFF',
      text: '#1B4332',
      accent: '#D4AF37',
    },
    style: 'classic',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#1B4332', strokeWidth: 4 },
      { type: 'text', left: 300, top: 100, text: '🎓', fontSize: 64, originX: 'center' },
      { type: 'text', left: 300, top: 190, text: 'دعوة حفل تخرج', fontSize: 36, fontFamily: 'El Messiri', fill: '#1B4332', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 250, text: 'دفعة ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#D4AF37', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 160, y1: 300, x2: 440, y2: 300, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 360, text: 'نتشرف بدعوتكم لحضور حفل تخرج', fontSize: 20, fontFamily: 'Cairo', fill: '#40916C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 430, text: 'فاطمة الحسن', fontSize: 42, fontFamily: 'Aref Ruqaa', fill: '#1B4332', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 500, text: 'بكالوريوس علوم الحاسب', fontSize: 22, fontFamily: 'Cairo', fill: '#40916C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 540, text: 'جامعة الملك سعود', fontSize: 20, fontFamily: 'Cairo', fill: '#1B4332', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 620, text: 'الخميس ٢٥ مايو ٢٠٢٥', fontSize: 26, fontFamily: 'Cairo', fill: '#1B4332', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 660, text: 'الساعة العاشرة صباحاً', fontSize: 20, fontFamily: 'Cairo', fill: '#1B4332', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'قاعة الملك فيصل للمؤتمرات', fontSize: 18, fontFamily: 'Cairo', fill: '#40916C', originX: 'center', direction: 'rtl' },
    ], '#FFFFFF'),
  },
  {
    id: 'ar-graduation-modern',
    name: {
      ar: 'تخرج عصري',
      en: 'Modern Graduation (Arabic)',
      fr: 'Diplôme Moderne (Arabe)',
      es: 'Graduación Moderna (Árabe)',
    },
    eventType: 'graduation',
    category: 'educational',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#1E3A8A',
      secondary: '#60A5FA',
      background: '#F0F9FF',
      text: '#1E3A8A',
      accent: '#FBBF24',
    },
    style: 'modern',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F9FF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 180, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 60, text: '🎓', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 130, text: 'حفل تخرج ٢٠٢٥', fontSize: 32, fontFamily: 'Tajawal', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 240, text: 'مبروك التخرج!', fontSize: 36, fontFamily: 'Marhey', fill: '#1E3A8A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 340, text: 'أحمد الراشد', fontSize: 48, fontFamily: 'Cairo', fill: '#FBBF24', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 200, top: 400, width: 200, height: 4, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 460, text: 'ماجستير إدارة الأعمال', fontSize: 24, fontFamily: 'Cairo', fill: '#1E3A8A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 500, text: 'جامعة الملك عبدالعزيز', fontSize: 20, fontFamily: 'Cairo', fill: '#60A5FA', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 80, top: 560, width: 440, height: 120, fill: '#1E3A8A', rx: 10 },
      { type: 'text', left: 300, top: 590, text: '📅 ١٥ يونيو ٢٠٢٥', fontSize: 22, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 630, text: '⏰ الساعة الرابعة مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: '📍 قاعة كلية إدارة الأعمال', fontSize: 18, fontFamily: 'Cairo', fill: '#60A5FA', originX: 'center', direction: 'rtl' },
    ], '#F0F9FF'),
  },
];

// ============================================
// ENGLISH WEDDING TEMPLATES
// ============================================

const englishWeddingTemplates: TemplateData[] = [
  {
    id: 'en-wedding-classic-ivory',
    name: {
      ar: 'كلاسيكي عاجي',
      en: 'Classic Ivory',
      fr: 'Ivoire Classique',
      es: 'Marfil Clásico',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#8B7355',
      secondary: '#D4C5B5',
      background: '#FFFFF0',
      text: '#3D3327',
      accent: '#B8860B',
    },
    style: 'classic',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFF0' },
      { type: 'rect', left: 50, top: 50, width: 500, height: 700, fill: 'transparent', stroke: '#8B7355', strokeWidth: 2 },
      { type: 'rect', left: 60, top: 60, width: 480, height: 680, fill: 'transparent', stroke: '#D4C5B5', strokeWidth: 1 },
      { type: 'text', left: 300, top: 140, text: 'Together with their families', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center' },
      { type: 'text', left: 300, top: 220, text: 'Emily Rose', fontSize: 48, fontFamily: 'Great Vibes', fill: '#3D3327', originX: 'center' },
      { type: 'text', left: 300, top: 290, text: 'and', fontSize: 24, fontFamily: 'Cormorant Garamond', fill: '#B8860B', fontStyle: 'italic', originX: 'center' },
      { type: 'text', left: 300, top: 360, text: 'James William', fontSize: 48, fontFamily: 'Great Vibes', fill: '#3D3327', originX: 'center' },
      { type: 'text', left: 300, top: 440, text: 'request the pleasure of your company', fontSize: 16, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center' },
      { type: 'text', left: 300, top: 470, text: 'at their wedding celebration', fontSize: 16, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center' },
      { type: 'line', x1: 180, y1: 520, x2: 420, y2: 520, stroke: '#B8860B', strokeWidth: 1 },
      { type: 'text', left: 300, top: 570, text: 'Saturday, June 15th, 2025', fontSize: 22, fontFamily: 'Cormorant Garamond', fill: '#3D3327', originX: 'center' },
      { type: 'text', left: 300, top: 610, text: 'at Five O\'Clock in the Evening', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#3D3327', originX: 'center' },
      { type: 'text', left: 300, top: 680, text: 'The Grand Estate Gardens', fontSize: 20, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center' },
      { type: 'text', left: 300, top: 710, text: 'New York, NY', fontSize: 16, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center' },
    ], '#FFFFF0'),
  },
  {
    id: 'en-wedding-modern-minimal',
    name: {
      ar: 'عصري بسيط',
      en: 'Modern Minimal',
      fr: 'Moderne Minimal',
      es: 'Moderno Minimalista',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'en',
    colors: {
      primary: '#1A1A1A',
      secondary: '#666666',
      background: '#FFFFFF',
      text: '#1A1A1A',
      accent: '#C9A962',
    },
    style: 'minimalist',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'line', x1: 300, y1: 80, x2: 300, y2: 180, stroke: '#1A1A1A', strokeWidth: 2 },
      { type: 'text', left: 300, top: 230, text: 'THE WEDDING OF', fontSize: 14, fontFamily: 'Montserrat', fill: '#666666', originX: 'center', charSpacing: 400 },
      { type: 'text', left: 300, top: 320, text: 'SOPHIA', fontSize: 56, fontFamily: 'Playfair Display', fill: '#1A1A1A', originX: 'center' },
      { type: 'text', left: 300, top: 380, text: '&', fontSize: 28, fontFamily: 'Playfair Display', fill: '#C9A962', originX: 'center' },
      { type: 'text', left: 300, top: 450, text: 'OLIVER', fontSize: 56, fontFamily: 'Playfair Display', fill: '#1A1A1A', originX: 'center' },
      { type: 'rect', left: 250, top: 510, width: 100, height: 2, fill: '#1A1A1A' },
      { type: 'text', left: 300, top: 570, text: '08 . 15 . 2025', fontSize: 20, fontFamily: 'Montserrat', fill: '#666666', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 620, text: 'FIVE O\'CLOCK', fontSize: 16, fontFamily: 'Montserrat', fill: '#666666', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 700, text: 'THE MODERN LOFT', fontSize: 18, fontFamily: 'Montserrat', fill: '#666666', originX: 'center' },
      { type: 'text', left: 300, top: 730, text: 'LOS ANGELES, CALIFORNIA', fontSize: 12, fontFamily: 'Montserrat', fill: '#666666', originX: 'center', charSpacing: 200 },
    ], '#FFFFFF'),
  },
  {
    id: 'en-wedding-romantic-blush',
    name: {
      ar: 'رومانسي وردي',
      en: 'Romantic Blush',
      fr: 'Romantique Rose',
      es: 'Romántico Rosa',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#D4A5A5',
      secondary: '#F0E6E6',
      background: '#FFF9F9',
      text: '#5C4033',
      accent: '#B76E79',
    },
    style: 'floral',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF9F9' },
      { type: 'circle', left: 30, top: 30, radius: 60, fill: '#F0E6E6', opacity: 0.6 },
      { type: 'circle', left: 480, top: 50, radius: 45, fill: '#D4A5A5', opacity: 0.4 },
      { type: 'circle', left: 50, top: 680, radius: 50, fill: '#D4A5A5', opacity: 0.4 },
      { type: 'circle', left: 460, top: 700, radius: 60, fill: '#F0E6E6', opacity: 0.6 },
      { type: 'text', left: 300, top: 140, text: '♥', fontSize: 48, fill: '#B76E79', originX: 'center' },
      { type: 'text', left: 300, top: 210, text: 'You\'re Invited', fontSize: 24, fontFamily: 'Dancing Script', fill: '#B76E79', originX: 'center' },
      { type: 'text', left: 300, top: 290, text: 'Charlotte', fontSize: 52, fontFamily: 'Great Vibes', fill: '#5C4033', originX: 'center' },
      { type: 'text', left: 300, top: 350, text: '&', fontSize: 32, fontFamily: 'Playfair Display', fill: '#D4A5A5', originX: 'center' },
      { type: 'text', left: 300, top: 420, text: 'Benjamin', fontSize: 52, fontFamily: 'Great Vibes', fill: '#5C4033', originX: 'center' },
      { type: 'text', left: 300, top: 500, text: 'are getting married!', fontSize: 20, fontFamily: 'Lato', fill: '#5C4033', originX: 'center' },
      { type: 'line', x1: 180, y1: 550, x2: 420, y2: 550, stroke: '#D4A5A5', strokeWidth: 1 },
      { type: 'text', left: 300, top: 600, text: 'September 20, 2025', fontSize: 24, fontFamily: 'Playfair Display', fill: '#5C4033', originX: 'center' },
      { type: 'text', left: 300, top: 640, text: '4:00 PM', fontSize: 18, fontFamily: 'Lato', fill: '#5C4033', originX: 'center' },
      { type: 'text', left: 300, top: 710, text: 'Rose Garden Venue', fontSize: 20, fontFamily: 'Lato', fill: '#B76E79', originX: 'center' },
      { type: 'text', left: 300, top: 740, text: 'San Francisco, CA', fontSize: 14, fontFamily: 'Lato', fill: '#B76E79', originX: 'center' },
    ], '#FFF9F9'),
  },
  {
    id: 'en-wedding-rustic-green',
    name: {
      ar: 'ريفي أخضر',
      en: 'Rustic Greenery',
      fr: 'Verdure Rustique',
      es: 'Verde Rústico',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#2D5A27',
      secondary: '#6B8E23',
      background: '#F5F5DC',
      text: '#2F4F4F',
      accent: '#8FBC8F',
    },
    style: 'floral',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F5F5DC' },
      { type: 'text', left: 300, top: 100, text: '🌿', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'SAVE THE DATE', fontSize: 16, fontFamily: 'Montserrat', fill: '#6B8E23', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 270, text: 'Hannah', fontSize: 56, fontFamily: 'Dancing Script', fill: '#2D5A27', originX: 'center' },
      { type: 'text', left: 300, top: 340, text: '&', fontSize: 36, fontFamily: 'Playfair Display', fill: '#8FBC8F', originX: 'center' },
      { type: 'text', left: 300, top: 420, text: 'Ethan', fontSize: 56, fontFamily: 'Dancing Script', fill: '#2D5A27', originX: 'center' },
      { type: 'line', x1: 150, y1: 490, x2: 450, y2: 490, stroke: '#6B8E23', strokeWidth: 1 },
      { type: 'text', left: 300, top: 540, text: 'are tying the knot!', fontSize: 22, fontFamily: 'Lato', fill: '#2F4F4F', originX: 'center' },
      { type: 'text', left: 300, top: 610, text: 'October 12, 2025', fontSize: 28, fontFamily: 'Playfair Display', fill: '#2D5A27', originX: 'center' },
      { type: 'text', left: 300, top: 660, text: '3:00 PM', fontSize: 20, fontFamily: 'Lato', fill: '#2F4F4F', originX: 'center' },
      { type: 'text', left: 300, top: 730, text: '🍃 Woodland Farm Estate 🍃', fontSize: 18, fontFamily: 'Lato', fill: '#6B8E23', originX: 'center' },
    ], '#F5F5DC'),
  },
  {
    id: 'en-wedding-luxury-black',
    name: {
      ar: 'فاخر أسود',
      en: 'Luxury Black & Gold',
      fr: 'Noir et Or Luxueux',
      es: 'Negro y Oro de Lujo',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'en',
    colors: {
      primary: '#1A1A1A',
      secondary: '#333333',
      background: '#0D0D0D',
      text: '#D4AF37',
      accent: '#FFD700',
    },
    style: 'luxury',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#0D0D0D' },
      { type: 'rect', left: 40, top: 40, width: 520, height: 720, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 140, text: '✦', fontSize: 48, fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 300, top: 210, text: 'THE WEDDING OF', fontSize: 14, fontFamily: 'Montserrat', fill: '#D4AF37', originX: 'center', charSpacing: 400 },
      { type: 'text', left: 300, top: 300, text: 'Victoria', fontSize: 56, fontFamily: 'Playfair Display', fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 300, top: 370, text: '&', fontSize: 32, fontFamily: 'Playfair Display', fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 300, top: 440, text: 'Alexander', fontSize: 56, fontFamily: 'Playfair Display', fill: '#FFD700', originX: 'center' },
      { type: 'rect', left: 200, top: 510, width: 200, height: 1, fill: '#D4AF37' },
      { type: 'text', left: 300, top: 570, text: 'December 31, 2025', fontSize: 24, fontFamily: 'Cormorant Garamond', fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 300, top: 620, text: 'Eight O\'Clock in the Evening', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'The Grand Ballroom', fontSize: 20, fontFamily: 'Cormorant Garamond', fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 300, top: 740, text: 'Beverly Hills, California', fontSize: 14, fontFamily: 'Montserrat', fill: '#D4AF37', originX: 'center' },
    ], '#0D0D0D'),
  },
];

// ============================================
// ENGLISH BIRTHDAY TEMPLATES
// ============================================

const englishBirthdayTemplates: TemplateData[] = [
  {
    id: 'en-birthday-balloons',
    name: {
      ar: 'بالونات ملونة',
      en: 'Colorful Balloons',
      fr: 'Ballons Colorés',
      es: 'Globos Coloridos',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      background: '#FFF8E7',
      text: '#2D3436',
      accent: '#FFE66D',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF8E7' },
      { type: 'ellipse', left: 70, top: 60, rx: 50, ry: 65, fill: '#FF6B6B' },
      { type: 'ellipse', left: 190, top: 30, rx: 50, ry: 65, fill: '#4ECDC4' },
      { type: 'ellipse', left: 310, top: 50, rx: 50, ry: 65, fill: '#FFE66D' },
      { type: 'ellipse', left: 430, top: 40, rx: 50, ry: 65, fill: '#A8E6CF' },
      { type: 'text', left: 300, top: 200, text: 'YOU\'RE INVITED!', fontSize: 28, fontFamily: 'Poppins', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 280, text: 'BIRTHDAY', fontSize: 52, fontFamily: 'Poppins', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 350, text: 'PARTY', fontSize: 52, fontFamily: 'Poppins', fill: '#4ECDC4', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 430, text: 'Celebrating', fontSize: 22, fontFamily: 'Poppins', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 300, top: 490, text: 'EMMA', fontSize: 48, fontFamily: 'Poppins', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 570, text: '🎂 🎈 🎁', fontSize: 40, originX: 'center' },
      { type: 'text', left: 300, top: 640, text: 'Saturday, July 20, 2025', fontSize: 22, fontFamily: 'Poppins', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 300, top: 680, text: '3:00 PM', fontSize: 20, fontFamily: 'Poppins', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 300, top: 740, text: 'Fun Zone Play Center', fontSize: 18, fontFamily: 'Poppins', fill: '#4ECDC4', originX: 'center' },
    ], '#FFF8E7'),
  },
  {
    id: 'en-birthday-elegant-milestone',
    name: {
      ar: 'راقي للأعوام المميزة',
      en: 'Elegant Milestone',
      fr: 'Jalon Élégant',
      es: 'Hito Elegante',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#2C3E50',
      secondary: '#7F8C8D',
      background: '#FFFFFF',
      text: '#2C3E50',
      accent: '#E74C3C',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 40, top: 40, width: 520, height: 720, fill: 'transparent', stroke: '#2C3E50', strokeWidth: 2 },
      { type: 'text', left: 300, top: 120, text: 'PLEASE JOIN US FOR', fontSize: 14, fontFamily: 'Montserrat', fill: '#7F8C8D', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 220, text: '50', fontSize: 120, fontFamily: 'Playfair Display', fill: '#2C3E50', originX: 'center' },
      { type: 'text', left: 300, top: 320, text: 'BIRTHDAY', fontSize: 32, fontFamily: 'Montserrat', fill: '#E74C3C', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 370, text: 'CELEBRATION', fontSize: 24, fontFamily: 'Montserrat', fill: '#2C3E50', originX: 'center', charSpacing: 150 },
      { type: 'line', x1: 160, y1: 420, x2: 440, y2: 420, stroke: '#7F8C8D', strokeWidth: 1 },
      { type: 'text', left: 300, top: 480, text: 'Honoring', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#7F8C8D', originX: 'center' },
      { type: 'text', left: 300, top: 530, text: 'ROBERT JOHNSON', fontSize: 32, fontFamily: 'Playfair Display', fill: '#E74C3C', originX: 'center' },
      { type: 'text', left: 300, top: 610, text: 'Saturday, August 10, 2025', fontSize: 22, fontFamily: 'Cormorant Garamond', fill: '#2C3E50', originX: 'center' },
      { type: 'text', left: 300, top: 650, text: '7:00 PM', fontSize: 20, fontFamily: 'Cormorant Garamond', fill: '#2C3E50', originX: 'center' },
      { type: 'text', left: 300, top: 720, text: 'The Grand Hotel Ballroom', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#7F8C8D', originX: 'center' },
    ], '#FFFFFF'),
  },
  {
    id: 'en-birthday-superhero',
    name: {
      ar: 'أبطال خارقين',
      en: 'Superhero Party',
      fr: 'Fête Super-héros',
      es: 'Fiesta de Superhéroes',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#E74C3C',
      secondary: '#3498DB',
      background: '#2C3E50',
      text: '#FFFFFF',
      accent: '#F1C40F',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#2C3E50' },
      { type: 'text', left: 300, top: 100, text: '💥 POW! 💥', fontSize: 36, fontFamily: 'Impact', fill: '#F1C40F', originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'CALLING ALL', fontSize: 24, fontFamily: 'Impact', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 240, text: 'SUPERHEROES!', fontSize: 48, fontFamily: 'Impact', fill: '#E74C3C', originX: 'center' },
      { type: 'text', left: 300, top: 340, text: 'Join us for', fontSize: 22, fontFamily: 'Poppins', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'MAX\'S', fontSize: 56, fontFamily: 'Impact', fill: '#F1C40F', originX: 'center' },
      { type: 'text', left: 300, top: 470, text: '7th', fontSize: 72, fontFamily: 'Impact', fill: '#3498DB', originX: 'center' },
      { type: 'text', left: 300, top: 540, text: 'BIRTHDAY ADVENTURE!', fontSize: 28, fontFamily: 'Impact', fill: '#E74C3C', originX: 'center' },
      { type: 'text', left: 300, top: 620, text: 'Saturday, May 5, 2025', fontSize: 22, fontFamily: 'Poppins', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 660, text: '2:00 PM', fontSize: 20, fontFamily: 'Poppins', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 730, text: '🦸 Hero HQ Party Center 🦸‍♀️', fontSize: 20, fontFamily: 'Poppins', fill: '#3498DB', originX: 'center' },
    ], '#2C3E50'),
  },
  {
    id: 'en-birthday-unicorn',
    name: {
      ar: 'يونيكورن',
      en: 'Magical Unicorn',
      fr: 'Licorne Magique',
      es: 'Unicornio Mágico',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#9B59B6',
      secondary: '#E91E8C',
      background: '#FCF3FF',
      text: '#4A235A',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FCF3FF' },
      { type: 'text', left: 300, top: 100, text: '🦄✨', fontSize: 72, originX: 'center' },
      { type: 'text', left: 300, top: 200, text: 'MAGICAL', fontSize: 42, fontFamily: 'Dancing Script', fill: '#9B59B6', originX: 'center' },
      { type: 'text', left: 300, top: 260, text: 'UNICORN PARTY', fontSize: 36, fontFamily: 'Poppins', fill: '#E91E8C', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 340, text: 'You\'re invited to celebrate', fontSize: 20, fontFamily: 'Poppins', fill: '#4A235A', originX: 'center' },
      { type: 'text', left: 300, top: 410, text: 'LILY', fontSize: 64, fontFamily: 'Dancing Script', fill: '#9B59B6', originX: 'center' },
      { type: 'text', left: 300, top: 480, text: 'turning', fontSize: 22, fontFamily: 'Poppins', fill: '#E91E8C', originX: 'center' },
      { type: 'text', left: 300, top: 550, text: '6', fontSize: 96, fontFamily: 'Poppins', fill: '#FFD700', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 640, text: 'Sunday, March 15, 2025', fontSize: 22, fontFamily: 'Poppins', fill: '#4A235A', originX: 'center' },
      { type: 'text', left: 300, top: 680, text: '2:00 PM', fontSize: 20, fontFamily: 'Poppins', fill: '#4A235A', originX: 'center' },
      { type: 'text', left: 300, top: 740, text: ' Rainbow Dreams Venue', fontSize: 18, fontFamily: 'Poppins', fill: '#9B59B6', originX: 'center' },
    ], '#FCF3FF'),
  },
];

// ============================================
// ENGLISH GRADUATION TEMPLATES
// ============================================

const englishGraduationTemplates: TemplateData[] = [
  {
    id: 'en-graduation-classic',
    name: {
      ar: 'تخرج كلاسيكي',
      en: 'Classic Graduation',
      fr: 'Diplôme Classique',
      es: 'Graduación Clásica',
    },
    eventType: 'graduation',
    category: 'educational',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#1B4332',
      secondary: '#40916C',
      background: '#FFFFFF',
      text: '#1B4332',
      accent: '#D4AF37',
    },
    style: 'classic',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#1B4332', strokeWidth: 4 },
      { type: 'text', left: 300, top: 100, text: '🎓', fontSize: 64, originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'CLASS OF 2025', fontSize: 18, fontFamily: 'Montserrat', fill: '#40916C', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 250, text: 'GRADUATION', fontSize: 42, fontFamily: 'Playfair Display', fill: '#1B4332', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 310, text: 'CEREMONY', fontSize: 32, fontFamily: 'Playfair Display', fill: '#1B4332', originX: 'center' },
      { type: 'line', x1: 160, y1: 360, x2: 440, y2: 360, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 420, text: 'Celebrating', fontSize: 20, fontFamily: 'Cormorant Garamond', fill: '#40916C', originX: 'center' },
      { type: 'text', left: 300, top: 480, text: 'JESSICA CHEN', fontSize: 36, fontFamily: 'Playfair Display', fill: '#1B4332', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 540, text: 'Bachelor of Science in Engineering', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#40916C', originX: 'center' },
      { type: 'text', left: 300, top: 580, text: 'Stanford University', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#1B4332', originX: 'center' },
      { type: 'text', left: 300, top: 660, text: 'Saturday, May 25, 2025', fontSize: 24, fontFamily: 'Cormorant Garamond', fill: '#1B4332', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: '10:00 AM', fontSize: 20, fontFamily: 'Cormorant Garamond', fill: '#1B4332', originX: 'center' },
      { type: 'text', left: 300, top: 750, text: 'Main Auditorium', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#40916C', originX: 'center' },
    ], '#FFFFFF'),
  },
  {
    id: 'en-graduation-modern-blue',
    name: {
      ar: 'تخرج عصري أزرق',
      en: 'Modern Blue Graduation',
      fr: 'Diplôme Bleu Moderne',
      es: 'Graduación Azul Moderna',
    },
    eventType: 'graduation',
    category: 'educational',
    isPremium: true,
    language: 'en',
    colors: {
      primary: '#1E3A8A',
      secondary: '#60A5FA',
      background: '#F0F9FF',
      text: '#1E3A8A',
      accent: '#FBBF24',
    },
    style: 'modern',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F9FF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 180, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 60, text: '🎓', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 130, text: 'GRADUATION 2025', fontSize: 28, fontFamily: 'Poppins', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 240, text: 'CONGRATULATIONS!', fontSize: 32, fontFamily: 'Poppins', fill: '#1E3A8A', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 340, text: 'MICHAEL WILLIAMS', fontSize: 40, fontFamily: 'Playfair Display', fill: '#FBBF24', originX: 'center' },
      { type: 'rect', left: 200, top: 400, width: 200, height: 4, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 460, text: 'Master of Business Administration', fontSize: 20, fontFamily: 'Poppins', fill: '#1E3A8A', originX: 'center' },
      { type: 'text', left: 300, top: 500, text: 'Harvard Business School', fontSize: 18, fontFamily: 'Poppins', fill: '#60A5FA', originX: 'center' },
      { type: 'rect', left: 80, top: 560, width: 440, height: 120, fill: '#1E3A8A', rx: 10 },
      { type: 'text', left: 300, top: 600, text: 'June 15, 2025 • 4:00 PM', fontSize: 22, fontFamily: 'Poppins', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 640, text: 'Harvard Yard', fontSize: 18, fontFamily: 'Poppins', fill: '#60A5FA', originX: 'center' },
      { type: 'text', left: 300, top: 730, text: 'Join us for the celebration!', fontSize: 18, fontFamily: 'Poppins', fill: '#1E3A8A', originX: 'center' },
    ], '#F0F9FF'),
  },
];

// ============================================
// ENGAGEMENT TEMPLATES
// ============================================

const engagementTemplates: TemplateData[] = [
  {
    id: 'ar-engagement-romantic',
    name: {
      ar: 'خطوبة رومانسية',
      en: 'Romantic Engagement (Arabic)',
      fr: 'Fiançailles Romantiques (Arabe)',
      es: 'Compromiso Romántico (Árabe)',
    },
    eventType: 'engagement',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#BE6E8A',
      secondary: '#DDA0A0',
      background: '#FFF5F5',
      text: '#4A3728',
      accent: '#E8C8C8',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF5F5' },
      { type: 'circle', left: 40, top: 40, radius: 50, fill: '#E8C8C8', opacity: 0.5 },
      { type: 'circle', left: 480, top: 40, radius: 40, fill: '#DDA0A0', opacity: 0.5 },
      { type: 'circle', left: 20, top: 680, radius: 40, fill: '#DDA0A0', opacity: 0.5 },
      { type: 'circle', left: 500, top: 700, radius: 50, fill: '#E8C8C8', opacity: 0.5 },
      { type: 'text', left: 300, top: 120, text: '💍', fontSize: 64, originX: 'center' },
      { type: 'text', left: 300, top: 200, text: 'حفل خطوبة', fontSize: 42, fontFamily: 'El Messiri', fill: '#BE6E8A', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 300, text: 'مريم', fontSize: 52, fontFamily: 'Aref Ruqaa', fill: '#4A3728', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 360, text: 'و', fontSize: 28, fontFamily: 'Amiri', fill: '#BE6E8A', originX: 'center' },
      { type: 'text', left: 300, top: 420, text: 'يوسف', fontSize: 52, fontFamily: 'Aref Ruqaa', fill: '#4A3728', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 200, y1: 490, x2: 400, y2: 490, stroke: '#E8C8C8', strokeWidth: 2 },
      { type: 'text', left: 300, top: 540, text: 'يتشرفان بدعوتكم لحضور', fontSize: 20, fontFamily: 'Cairo', fill: '#4A3728', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 580, text: 'حفل خطوبتهما', fontSize: 24, fontFamily: 'Cairo', fill: '#BE6E8A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 660, text: 'الجمعة ١٤ فبراير ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#4A3728', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 700, text: 'الساعة السابعة مساءً', fontSize: 18, fontFamily: 'Cairo', fill: '#4A3728', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 750, text: 'مطعم الشرفة - جدة', fontSize: 16, fontFamily: 'Cairo', fill: '#DDA0A0', originX: 'center', direction: 'rtl' },
    ], '#FFF5F5'),
  },
  {
    id: 'en-engagement-elegant',
    name: {
      ar: 'خطوبة أنيقة',
      en: 'Elegant Engagement',
      fr: 'Fiançailles Élégantes',
      es: 'Compromiso Elegante',
    },
    eventType: 'engagement',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#C9A962',
      secondary: '#8B7355',
      background: '#FFFFF0',
      text: '#3D3327',
      accent: '#D4AF37',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFF0' },
      { type: 'rect', left: 50, top: 50, width: 500, height: 700, fill: 'transparent', stroke: '#C9A962', strokeWidth: 2 },
      { type: 'text', left: 300, top: 120, text: '💍', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 200, text: 'We\'re Engaged!', fontSize: 42, fontFamily: 'Great Vibes', fill: '#C9A962', originX: 'center' },
      { type: 'text', left: 300, top: 300, text: 'Emma', fontSize: 56, fontFamily: 'Playfair Display', fill: '#3D3327', fontStyle: 'italic', originX: 'center' },
      { type: 'text', left: 300, top: 370, text: '&', fontSize: 36, fontFamily: 'Playfair Display', fill: '#C9A962', originX: 'center' },
      { type: 'text', left: 300, top: 440, text: 'Daniel', fontSize: 56, fontFamily: 'Playfair Display', fill: '#3D3327', fontStyle: 'italic', originX: 'center' },
      { type: 'line', x1: 180, y1: 510, x2: 420, y2: 510, stroke: '#D4AF37', strokeWidth: 1 },
      { type: 'text', left: 300, top: 560, text: 'Join us for our', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center' },
      { type: 'text', left: 300, top: 600, text: 'ENGAGEMENT PARTY', fontSize: 28, fontFamily: 'Montserrat', fill: '#C9A962', originX: 'center', charSpacing: 100 },
      { type: 'text', left: 300, top: 680, text: 'Saturday, February 14, 2025', fontSize: 22, fontFamily: 'Cormorant Garamond', fill: '#3D3327', originX: 'center' },
      { type: 'text', left: 300, top: 720, text: '6:00 PM • Sunset Terrace', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center' },
    ], '#FFFFF0'),
  },
];

// ============================================
// BABY SHOWER TEMPLATES
// ============================================

const babyShowerTemplates: TemplateData[] = [
  {
    id: 'ar-babyshower-boy',
    name: {
      ar: 'استقبال مولود ولد',
      en: 'Baby Boy Shower (Arabic)',
      fr: 'Baby Shower Garçon (Arabe)',
      es: 'Baby Shower Niño (Árabe)',
    },
    eventType: 'baby-shower',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#5B9BD5',
      secondary: '#A5C8E4',
      background: '#F0F8FF',
      text: '#2B4257',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F8FF' },
      { type: 'circle', left: 60, top: 40, radius: 40, fill: '#A5C8E4', opacity: 0.5 },
      { type: 'circle', left: 460, top: 60, radius: 30, fill: '#5B9BD5', opacity: 0.5 },
      { type: 'text', left: 300, top: 120, text: '👶 مبروك 👶', fontSize: 36, fontFamily: 'Marhey', fill: '#5B9BD5', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 200, text: 'حفل استقبال مولود', fontSize: 36, fontFamily: 'El Messiri', fill: '#2B4257', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 300, text: 'إنه ولد!', fontSize: 48, fontFamily: 'Lalezar', fill: '#5B9BD5', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 400, text: 'تتشرف', fontSize: 20, fontFamily: 'Cairo', fill: '#2B4257', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 450, text: 'نادية حسن', fontSize: 36, fontFamily: 'Aref Ruqaa', fill: '#2B4257', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 510, text: 'بدعوتكم للاحتفال معها', fontSize: 20, fontFamily: 'Cairo', fill: '#2B4257', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 600, text: 'السبت ٨ مارس ٢٠٢٥', fontSize: 26, fontFamily: 'Cairo', fill: '#2B4257', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 650, text: 'الساعة الثانية ظهراً', fontSize: 20, fontFamily: 'Cairo', fill: '#2B4257', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: '🍼 صالة الأحلام 🍼', fontSize: 20, fontFamily: 'Cairo', fill: '#A5C8E4', originX: 'center', direction: 'rtl' },
    ], '#F0F8FF'),
  },
  {
    id: 'en-babyshower-girl',
    name: {
      ar: 'استقبال مولودة',
      en: 'Baby Girl Shower',
      fr: 'Baby Shower Fille',
      es: 'Baby Shower Niña',
    },
    eventType: 'baby-shower',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#E91E8C',
      secondary: '#F8BBD9',
      background: '#FFF0F5',
      text: '#4A2040',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF0F5' },
      { type: 'circle', left: 60, top: 40, radius: 40, fill: '#F8BBD9', opacity: 0.5 },
      { type: 'circle', left: 460, top: 60, radius: 30, fill: '#E91E8C', opacity: 0.3 },
      { type: 'text', left: 300, top: 100, text: '🎀', fontSize: 64, originX: 'center' },
      { type: 'text', left: 300, top: 190, text: 'It\'s a Girl!', fontSize: 48, fontFamily: 'Dancing Script', fill: '#E91E8C', originX: 'center' },
      { type: 'text', left: 300, top: 280, text: 'BABY SHOWER', fontSize: 36, fontFamily: 'Poppins', fill: '#4A2040', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 360, text: 'Please join us in celebrating', fontSize: 18, fontFamily: 'Lato', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 420, text: 'SARAH MILLER', fontSize: 36, fontFamily: 'Playfair Display', fill: '#E91E8C', originX: 'center' },
      { type: 'text', left: 300, top: 480, text: 'and baby-to-be!', fontSize: 22, fontFamily: 'Dancing Script', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 560, text: '🌸 🍼 🌸', fontSize: 36, originX: 'center' },
      { type: 'text', left: 300, top: 640, text: 'Sunday, April 12, 2025', fontSize: 24, fontFamily: 'Lato', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 680, text: '2:00 PM', fontSize: 20, fontFamily: 'Lato', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 740, text: 'Pink Garden Café', fontSize: 20, fontFamily: 'Lato', fill: '#F8BBD9', originX: 'center' },
    ], '#FFF0F5'),
  },
];

// ============================================
// CONFERENCE TEMPLATES
// ============================================

const conferenceTemplates: TemplateData[] = [
  {
    id: 'ar-conference-tech',
    name: {
      ar: 'مؤتمر تقني',
      en: 'Tech Conference (Arabic)',
      fr: 'Conférence Tech (Arabe)',
      es: 'Conferencia Tech (Árabe)',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#0F172A',
      secondary: '#475569',
      background: '#FFFFFF',
      text: '#0F172A',
      accent: '#3B82F6',
    },
    style: 'modern',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 200, fill: '#0F172A' },
      { type: 'text', left: 300, top: 60, text: '🌐', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 130, text: 'مؤتمر التقنية ٢٠٢٥', fontSize: 32, fontFamily: 'Tajawal', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 170, text: 'TECH SUMMIT 2025', fontSize: 16, fontFamily: 'Montserrat', fill: '#3B82F6', originX: 'center' },
      { type: 'text', left: 300, top: 260, text: 'دعوة لحضور', fontSize: 20, fontFamily: 'Cairo', fill: '#475569', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 320, text: 'مؤتمر الابتكار والتقنية', fontSize: 32, fontFamily: 'El Messiri', fill: '#0F172A', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 200, top: 380, width: 200, height: 3, fill: '#3B82F6' },
      { type: 'text', left: 300, top: 430, text: 'متحدثون من أبرز الشركات العالمية', fontSize: 18, fontFamily: 'Cairo', fill: '#475569', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 470, text: 'جوجل • مايكروسوفت • أمازون', fontSize: 16, fontFamily: 'Cairo', fill: '#0F172A', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 60, top: 520, width: 480, height: 140, fill: '#F8FAFC', stroke: '#E2E8F0', strokeWidth: 1 },
      { type: 'text', left: 300, top: 550, text: '📅 ٢٠-٢٢ سبتمبر ٢٠٢٥', fontSize: 20, fontFamily: 'Cairo', fill: '#0F172A', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 590, text: '🕐 ٩ صباحاً - ٦ مساءً', fontSize: 18, fontFamily: 'Cairo', fill: '#0F172A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 630, text: '📍 مركز المؤتمرات - دبي', fontSize: 16, fontFamily: 'Cairo', fill: '#475569', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'سجل الآن على techsummit.sa', fontSize: 16, fontFamily: 'Cairo', fill: '#3B82F6', originX: 'center', direction: 'rtl' },
    ], '#FFFFFF'),
  },
  {
    id: 'en-conference-business',
    name: {
      ar: 'مؤتمر أعمال',
      en: 'Business Conference',
      fr: 'Conférence Business',
      es: 'Conferencia de Negocios',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#1E40AF',
      secondary: '#60A5FA',
      background: '#FFFFFF',
      text: '#1E3A8A',
      accent: '#F59E0B',
    },
    style: 'modern',
    canvasSizeId: 'portrait-standard',
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 180, fill: '#1E40AF' },
      { type: 'text', left: 300, top: 50, text: 'ANNUAL', fontSize: 14, fontFamily: 'Montserrat', fill: '#60A5FA', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 100, text: 'BUSINESS SUMMIT', fontSize: 36, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 150, text: '2025', fontSize: 24, fontFamily: 'Montserrat', fill: '#F59E0B', originX: 'center' },
      { type: 'text', left: 300, top: 240, text: 'YOU ARE INVITED TO', fontSize: 14, fontFamily: 'Montserrat', fill: '#60A5FA', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 300, text: 'Leadership &', fontSize: 32, fontFamily: 'Playfair Display', fill: '#1E3A8A', originX: 'center' },
      { type: 'text', left: 300, top: 350, text: 'Innovation Conference', fontSize: 28, fontFamily: 'Playfair Display', fill: '#1E3A8A', originX: 'center' },
      { type: 'rect', left: 240, top: 400, width: 120, height: 3, fill: '#F59E0B' },
      { type: 'text', left: 300, top: 460, text: 'Featuring keynotes from', fontSize: 16, fontFamily: 'Lato', fill: '#64748B', originX: 'center' },
      { type: 'text', left: 300, top: 500, text: 'Fortune 500 Leaders', fontSize: 20, fontFamily: 'Montserrat', fill: '#1E40AF', fontWeight: 'bold', originX: 'center' },
      { type: 'rect', left: 80, top: 560, width: 440, height: 120, fill: '#F8FAFC', stroke: '#E2E8F0', strokeWidth: 1, rx: 8 },
      { type: 'text', left: 300, top: 590, text: '📅 October 15-17, 2025', fontSize: 18, fontFamily: 'Lato', fill: '#1E3A8A', originX: 'center' },
      { type: 'text', left: 300, top: 620, text: '🕐 9:00 AM - 5:00 PM', fontSize: 16, fontFamily: 'Lato', fill: '#1E3A8A', originX: 'center' },
      { type: 'text', left: 300, top: 650, text: '📍 Grand Convention Center, NYC', fontSize: 14, fontFamily: 'Lato', fill: '#64748B', originX: 'center' },
      { type: 'text', left: 300, top: 740, text: 'Register at businesssummit.com', fontSize: 16, fontFamily: 'Lato', fill: '#1E40AF', originX: 'center' },
    ], '#FFFFFF'),
  },
];

// ============================================
// COMBINE ALL TEMPLATES
// ============================================

export const templateLibrary: TemplateData[] = [
  // Arabic templates
  ...arabicWeddingTemplates,
  ...arabicBirthdayTemplates,
  ...arabicEidTemplates,
  ...arabicGraduationTemplates,

  // English templates
  ...englishWeddingTemplates,
  ...englishBirthdayTemplates,
  ...englishGraduationTemplates,

  // Bilingual templates
  ...engagementTemplates,
  ...babyShowerTemplates,
  ...conferenceTemplates,
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export const getTemplatesByEventType = (eventType: string): TemplateData[] => {
  return templateLibrary.filter((t) => t.eventType === eventType);
};

export const getTemplatesByLanguage = (language: 'ar' | 'en' | 'both'): TemplateData[] => {
  return templateLibrary.filter((t) => t.language === language || t.language === 'both');
};

export const getTemplatesByCategory = (category: string): TemplateData[] => {
  return templateLibrary.filter((t) => t.category === category);
};

export const getTemplateById = (id: string): TemplateData | undefined => {
  return templateLibrary.find((t) => t.id === id);
};

export const getFreeTemplates = (): TemplateData[] => {
  return templateLibrary.filter((t) => !t.isPremium);
};

export const getPremiumTemplates = (): TemplateData[] => {
  return templateLibrary.filter((t) => t.isPremium);
};

export const getTemplatesByStyle = (style: TemplateData['style']): TemplateData[] => {
  return templateLibrary.filter((t) => t.style === style);
};

export const getArabicTemplates = (): TemplateData[] => {
  return templateLibrary.filter((t) => t.language === 'ar');
};

export const getEnglishTemplates = (): TemplateData[] => {
  return templateLibrary.filter((t) => t.language === 'en');
};

// Template count by type for statistics
export const getTemplateStats = () => {
  return {
    total: templateLibrary.length,
    arabic: getArabicTemplates().length,
    english: getEnglishTemplates().length,
    free: getFreeTemplates().length,
    premium: getPremiumTemplates().length,
    byEventType: {
      wedding: getTemplatesByEventType('wedding').length,
      birthday: getTemplatesByEventType('birthday').length,
      graduation: getTemplatesByEventType('graduation').length,
      engagement: getTemplatesByEventType('engagement').length,
      babyShower: getTemplatesByEventType('baby-shower').length,
      eidFitr: getTemplatesByEventType('eid-fitr').length,
      eidAdha: getTemplatesByEventType('eid-adha').length,
      ramadan: getTemplatesByEventType('ramadan').length,
      conference: getTemplatesByEventType('conference').length,
    },
  };
};

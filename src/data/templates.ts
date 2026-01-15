// Comprehensive Template Library with Arabic and English templates
// Includes templates from templateLibrary with SVG previews

export interface Template {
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
  canvasSizeId: string;
  previewSvg: string;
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

// Helper to create SVG preview from template data
const createPreviewSvg = (
  bgColor: string,
  elements: Array<{
    type: 'text' | 'rect' | 'circle' | 'line';
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    props: any;
  }>
): string => {
  const svgElements = elements.map((el) => {
    if (el.type === 'text') {
      return `<text x="${el.props.x}" y="${el.props.y}" text-anchor="${el.props.anchor || 'middle'}" font-family="${el.props.font || 'serif'}" font-size="${el.props.size}" fill="${el.props.fill}" ${el.props.weight ? `font-weight="${el.props.weight}"` : ''} ${el.props.direction === 'rtl' ? 'direction="rtl"' : ''}>${el.props.text}</text>`;
    }
    if (el.type === 'rect') {
      return `<rect x="${el.props.x}" y="${el.props.y}" width="${el.props.w}" height="${el.props.h}" fill="${el.props.fill || 'none'}" ${el.props.stroke ? `stroke="${el.props.stroke}" stroke-width="${el.props.strokeWidth || 1}"` : ''} ${el.props.rx ? `rx="${el.props.rx}"` : ''}/>`;
    }
    if (el.type === 'circle') {
      return `<circle cx="${el.props.cx}" cy="${el.props.cy}" r="${el.props.r}" fill="${el.props.fill}" ${el.props.opacity ? `opacity="${el.props.opacity}"` : ''}/>`;
    }
    if (el.type === 'line') {
      return `<line x1="${el.props.x1}" y1="${el.props.y1}" x2="${el.props.x2}" y2="${el.props.y2}" stroke="${el.props.stroke}" stroke-width="${el.props.strokeWidth || 1}"/>`;
    }
    return '';
  }).join('\n  ');

  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="300" height="400" fill="${bgColor}"/>
  ${svgElements}
</svg>`;
};

// Helper to create Fabric.js JSON
const createFabricJSON = (objects: object[], backgroundColor: string = '#ffffff') => {
  return JSON.stringify({
    version: '5.3.0',
    objects,
    background: backgroundColor,
  });
};

// ============================================
// ARABIC WEDDING TEMPLATES
// ============================================

const arabicWeddingTemplates: Template[] = [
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
    previewSvg: createPreviewSvg('#FDF8F0', [
      { type: 'rect', props: { x: 10, y: 10, w: 280, h: 380, fill: 'none', stroke: '#D4AF37', strokeWidth: 2 } },
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: 'بِسْمِ اللَّهِ', size: 10, fill: '#8B7355', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 100, text: 'دعوة زفاف', size: 20, fill: '#D4AF37', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 150, text: 'سارة', size: 24, fill: '#2C1810', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: 'و', size: 16, fill: '#D4AF37', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 210, text: 'أحمد', size: 24, fill: '#2C1810', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 240, x2: 220, y2: 240, stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 280, text: 'السبت ١٥ مارس ٢٠٢٥', size: 10, fill: '#2C1810', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 310, text: 'الساعة السادسة مساءً', size: 9, fill: '#2C1810', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 350, text: 'قاعة الأميرة - الرياض', size: 9, fill: '#8B7355', font: 'sans-serif', direction: 'rtl' } },
    ]),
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
    previewSvg: createPreviewSvg('#F8F5FF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 75, fill: '#6B4E8D' } },
      { type: 'rect', props: { x: 0, y: 325, w: 300, h: 75, fill: '#6B4E8D' } },
      { type: 'text', props: { x: 150, y: 45, text: '❦', size: 24, fill: '#D4C5E8' } },
      { type: 'text', props: { x: 150, y: 110, text: 'حفل زفاف', size: 18, fill: '#6B4E8D', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 150, text: 'نورة بنت محمد', size: 16, fill: '#2D1B4E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: '♥', size: 14, fill: '#6B4E8D' } },
      { type: 'text', props: { x: 150, y: 210, text: 'خالد بن عبدالله', size: 16, fill: '#2D1B4E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 260, text: 'الجمعة ٢٢ أبريل ٢٠٢٥', size: 10, fill: '#2D1B4E', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 290, text: 'الساعة الثامنة مساءً', size: 9, fill: '#2D1B4E', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 360, text: 'فندق الريتز كارلتون - جدة', size: 9, fill: '#D4C5E8', font: 'sans-serif', direction: 'rtl' } },
    ]),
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
    previewSvg: createPreviewSvg('#FFF9F9', [
      { type: 'circle', props: { cx: 40, cy: 40, r: 25, fill: '#E8B4B8', opacity: 0.4 } },
      { type: 'circle', props: { cx: 260, cy: 40, r: 20, fill: '#D4A5A5', opacity: 0.4 } },
      { type: 'circle', props: { cx: 30, cy: 360, r: 20, fill: '#D4A5A5', opacity: 0.4 } },
      { type: 'circle', props: { cx: 270, cy: 370, r: 25, fill: '#E8B4B8', opacity: 0.4 } },
      { type: 'text', props: { x: 150, y: 80, text: '🌸', size: 24 } },
      { type: 'text', props: { x: 150, y: 120, text: 'دعوة زفاف', size: 16, fill: '#E8B4B8', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 160, text: 'ليلى', size: 22, fill: '#3D2C2E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 190, text: 'و', size: 12, fill: '#E8B4B8', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 220, text: 'عمر', size: 22, fill: '#3D2C2E', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 100, y1: 250, x2: 200, y2: 250, stroke: '#E8B4B8', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 290, text: 'الخميس ٢٠ أبريل ٢٠٢٥', size: 10, fill: '#3D2C2E', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 320, text: 'فندق الوردة - دبي', size: 9, fill: '#67595E', font: 'sans-serif', direction: 'rtl' } },
    ]),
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
      { type: 'text', left: 300, top: 720, text: 'فندق الوردة - دبي', fontSize: 18, fontFamily: 'Cairo', fill: '#67595E', originX: 'center', direction: 'rtl' },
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
    isPremium: false,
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
    previewSvg: createPreviewSvg('#E8F5E9', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#1B5E20', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 60, text: '☪', size: 24, fill: '#1B5E20' } },
      { type: 'text', props: { x: 150, y: 100, text: 'بسم الله الرحمن الرحيم', size: 10, fill: '#4CAF50', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 140, text: 'دعوة زفاف', size: 18, fill: '#1B5E20', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: 'فاطمة', size: 20, fill: '#1B5E20', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 210, text: 'و', size: 14, fill: '#4CAF50' } },
      { type: 'text', props: { x: 150, y: 240, text: 'محمد', size: 20, fill: '#1B5E20', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 270, x2: 220, y2: 270, stroke: '#4CAF50', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 310, text: 'الجمعة ١٠ مايو ٢٠٢٥', size: 10, fill: '#1B5E20', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 350, text: 'قاعة النور - المدينة', size: 9, fill: '#4CAF50', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#E8F5E9' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#1B5E20', strokeWidth: 4 },
      { type: 'text', left: 300, top: 100, text: '☪', fontSize: 48, fill: '#1B5E20', originX: 'center' },
      { type: 'text', left: 300, top: 170, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 22, fontFamily: 'Amiri', fill: '#4CAF50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 250, text: 'دعوة زفاف', fontSize: 44, fontFamily: 'El Messiri', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 340, text: 'فاطمة بنت أحمد', fontSize: 44, fontFamily: 'Aref Ruqaa', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 400, text: 'و', fontSize: 32, fontFamily: 'Amiri', fill: '#4CAF50', originX: 'center' },
      { type: 'text', left: 300, top: 460, text: 'محمد بن علي', fontSize: 44, fontFamily: 'Aref Ruqaa', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 160, y1: 520, x2: 440, y2: 520, stroke: '#4CAF50', strokeWidth: 2 },
      { type: 'text', left: 300, top: 570, text: 'يسرهما دعوتكم لحضور حفل زفافهما', fontSize: 20, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 640, text: 'الجمعة ١٠ مايو ٢٠٢٥', fontSize: 26, fontFamily: 'Cairo', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 680, text: 'بعد صلاة العشاء', fontSize: 20, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 740, text: 'قاعة النور - المدينة المنورة', fontSize: 18, fontFamily: 'Cairo', fill: '#4CAF50', originX: 'center', direction: 'rtl' },
    ], '#E8F5E9'),
  },
  {
    id: 'ar-wedding-modern-navy',
    name: {
      ar: 'عصري كحلي',
      en: 'Modern Navy (Arabic)',
      fr: 'Bleu Marine Moderne (Arabe)',
      es: 'Azul Marino Moderno (Árabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#1E3A5F',
      secondary: '#4A90A4',
      background: '#FFFFFF',
      text: '#1E3A5F',
      accent: '#D4AF37',
    },
    style: 'modern',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 60, fill: '#1E3A5F' } },
      { type: 'text', props: { x: 150, y: 40, text: '❧', size: 18, fill: '#D4AF37' } },
      { type: 'text', props: { x: 150, y: 100, text: 'حفل زفاف', size: 16, fill: '#1E3A5F', font: 'sans-serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 150, text: 'مريم', size: 22, fill: '#1E3A5F', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: '&', size: 16, fill: '#D4AF37', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 210, text: 'يوسف', size: 22, fill: '#1E3A5F', font: 'serif', direction: 'rtl' } },
      { type: 'rect', props: { x: 120, y: 235, w: 60, h: 2, fill: '#D4AF37' } },
      { type: 'text', props: { x: 150, y: 280, text: 'السبت ٥ يونيو ٢٠٢٥', size: 10, fill: '#1E3A5F', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 310, text: 'الساعة السابعة مساءً', size: 9, fill: '#4A90A4', font: 'sans-serif', direction: 'rtl' } },
      { type: 'rect', props: { x: 0, y: 340, w: 300, h: 60, fill: '#1E3A5F' } },
      { type: 'text', props: { x: 150, y: 375, text: 'فندق فور سيزونز - الكويت', size: 9, fill: '#FFFFFF', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 120, fill: '#1E3A5F' },
      { type: 'text', left: 300, top: 70, text: '❧', fontSize: 36, fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'حفل زفاف', fontSize: 32, fontFamily: 'Tajawal', fill: '#1E3A5F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 280, text: 'مريم بنت خالد', fontSize: 44, fontFamily: 'El Messiri', fill: '#1E3A5F', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 340, text: '&', fontSize: 32, fontFamily: 'Montserrat', fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'يوسف بن سعود', fontSize: 44, fontFamily: 'El Messiri', fill: '#1E3A5F', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 240, top: 460, width: 120, height: 3, fill: '#D4AF37' },
      { type: 'text', left: 300, top: 520, text: 'نتشرف بدعوتكم لحضور حفل زفافنا', fontSize: 20, fontFamily: 'Cairo', fill: '#4A90A4', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 580, text: 'السبت ٥ يونيو ٢٠٢٥', fontSize: 26, fontFamily: 'Cairo', fill: '#1E3A5F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 620, text: 'الساعة السابعة مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#4A90A4', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 0, top: 680, width: 600, height: 120, fill: '#1E3A5F' },
      { type: 'text', left: 300, top: 740, text: 'فندق فور سيزونز - الكويت', fontSize: 20, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
    ], '#FFFFFF'),
  },
];

// ============================================
// ARABIC BIRTHDAY TEMPLATES
// ============================================

const arabicBirthdayTemplates: Template[] = [
  {
    id: 'ar-birthday-kids-colorful',
    name: {
      ar: 'عيد ميلاد أطفال',
      en: 'Kids Birthday (Arabic)',
      fr: 'Anniversaire Enfants (Arabe)',
      es: 'Cumpleaños Niños (Árabe)',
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
    previewSvg: createPreviewSvg('#FFF8E7', [
      { type: 'circle', props: { cx: 50, cy: 50, r: 20, fill: '#FF6B6B' } },
      { type: 'circle', props: { cx: 100, cy: 40, r: 20, fill: '#4ECDC4' } },
      { type: 'circle', props: { cx: 200, cy: 45, r: 20, fill: '#FFE66D' } },
      { type: 'circle', props: { cx: 250, cy: 55, r: 20, fill: '#A8E6CF' } },
      { type: 'text', props: { x: 150, y: 110, text: '🎈🎂🎈', size: 24 } },
      { type: 'text', props: { x: 150, y: 150, text: 'عيد ميلاد سعيد', size: 18, fill: '#FF6B6B', font: 'sans-serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 200, text: 'آدم', size: 28, fill: '#2D3436', font: 'sans-serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 240, text: 'يبلغ', size: 12, fill: '#4ECDC4', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 280, text: '٧', size: 40, fill: '#FF6B6B', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 320, text: 'السبت ١٠ يونيو ٢٠٢٥', size: 10, fill: '#2D3436', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 350, text: 'الساعة ٣ عصراً', size: 9, fill: '#2D3436', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 380, text: '🎉 مركز الألعاب 🎉', size: 10, fill: '#4ECDC4', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF8E7' },
      { type: 'ellipse', left: 70, top: 60, rx: 40, ry: 50, fill: '#FF6B6B' },
      { type: 'ellipse', left: 170, top: 40, rx: 40, ry: 50, fill: '#4ECDC4' },
      { type: 'ellipse', left: 350, top: 50, rx: 40, ry: 50, fill: '#FFE66D' },
      { type: 'ellipse', left: 450, top: 70, rx: 40, ry: 50, fill: '#A8E6CF' },
      { type: 'text', left: 300, top: 180, text: '🎈🎂🎈', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 260, text: 'عيد ميلاد سعيد', fontSize: 36, fontFamily: 'Lalezar', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 350, text: 'آدم', fontSize: 56, fontFamily: 'Cairo', fill: '#2D3436', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 420, text: 'يبلغ من العمر', fontSize: 24, fontFamily: 'Cairo', fill: '#4ECDC4', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 510, text: '٧', fontSize: 80, fontFamily: 'Cairo', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 600, text: 'السبت ١٠ يونيو ٢٠٢٥', fontSize: 22, fontFamily: 'Cairo', fill: '#2D3436', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 650, text: 'الساعة الثالثة عصراً', fontSize: 18, fontFamily: 'Cairo', fill: '#2D3436', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: '🎉 مركز الألعاب الترفيهي 🎉', fontSize: 20, fontFamily: 'Cairo', fill: '#4ECDC4', originX: 'center', direction: 'rtl' },
    ], '#FFF8E7'),
  },
  {
    id: 'ar-birthday-elegant',
    name: {
      ar: 'عيد ميلاد أنيق',
      en: 'Elegant Birthday (Arabic)',
      fr: 'Anniversaire Élégant (Arabe)',
      es: 'Cumpleaños Elegante (Árabe)',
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
      accent: '#E74C3C',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#2C3E50', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: 'نحتفل بـ', size: 10, fill: '#BDC3C7', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 110, text: '٥٠', size: 36, fill: '#2C3E50', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 145, text: 'عاماً', size: 14, fill: '#E74C3C', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 170, x2: 220, y2: 170, stroke: '#BDC3C7', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 210, text: 'محمد العلي', size: 16, fill: '#E74C3C', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 260, text: 'السبت ١٥ يوليو ٢٠٢٥', size: 10, fill: '#2C3E50', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 290, text: 'الساعة ٧ مساءً', size: 9, fill: '#2C3E50', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 340, text: 'فندق الفورسيزونز', size: 9, fill: '#BDC3C7', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#2C3E50', strokeWidth: 2 },
      { type: 'text', left: 300, top: 100, text: 'يسرنا دعوتكم للاحتفال بـ', fontSize: 20, fontFamily: 'Cairo', fill: '#BDC3C7', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 200, text: '٥٠', fontSize: 72, fontFamily: 'El Messiri', fill: '#2C3E50', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 270, text: 'عاماً من العطاء', fontSize: 28, fontFamily: 'Cairo', fill: '#E74C3C', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 160, y1: 320, x2: 440, y2: 320, stroke: '#BDC3C7', strokeWidth: 2 },
      { type: 'text', left: 300, top: 380, text: 'تكريم', fontSize: 24, fontFamily: 'Cairo', fill: '#2C3E50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 440, text: 'محمد العلي', fontSize: 36, fontFamily: 'Aref Ruqaa', fill: '#E74C3C', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 540, text: 'السبت ١٥ يوليو ٢٠٢٥', fontSize: 22, fontFamily: 'Cairo', fill: '#2C3E50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 590, text: 'الساعة السابعة مساءً', fontSize: 20, fontFamily: 'Cairo', fill: '#2C3E50', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 700, text: 'فندق الفورسيزونز - الرياض', fontSize: 18, fontFamily: 'Cairo', fill: '#BDC3C7', originX: 'center', direction: 'rtl' },
    ], '#FFFFFF'),
  },
  {
    id: 'ar-birthday-princess',
    name: {
      ar: 'حفلة الأميرة',
      en: 'Princess Party (Arabic)',
      fr: 'Fête de Princesse (Arabe)',
      es: 'Fiesta de Princesa (Árabe)',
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
    previewSvg: createPreviewSvg('#FFF0F5', [
      { type: 'text', props: { x: 150, y: 50, text: '👑', size: 28 } },
      { type: 'text', props: { x: 150, y: 100, text: 'حفلة الأميرة', size: 18, fill: '#E91E8C', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 150, text: 'ريم', size: 28, fill: '#4A2040', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 190, text: 'تبلغ', size: 12, fill: '#E91E8C', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 240, text: '٥', size: 44, fill: '#FFD700', font: 'sans-serif', weight: 'bold' } },
      { type: 'circle', props: { cx: 50, cy: 300, r: 15, fill: '#F8BBD9', opacity: 0.6 } },
      { type: 'circle', props: { cx: 250, cy: 290, r: 15, fill: '#E91E8C', opacity: 0.4 } },
      { type: 'text', props: { x: 150, y: 310, text: 'السبت ٥ أغسطس ٢٠٢٥', size: 10, fill: '#4A2040', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 340, text: 'الساعة ٤ عصراً', size: 9, fill: '#4A2040', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 375, text: '✨ قصر الأميرات ✨', size: 10, fill: '#E91E8C', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF0F5' },
      { type: 'circle', left: 60, top: 60, radius: 30, fill: '#F8BBD9', opacity: 0.5 },
      { type: 'circle', left: 480, top: 80, radius: 25, fill: '#E91E8C', opacity: 0.3 },
      { type: 'circle', left: 40, top: 600, radius: 30, fill: '#E91E8C', opacity: 0.3 },
      { type: 'circle', left: 500, top: 620, radius: 35, fill: '#F8BBD9', opacity: 0.5 },
      { type: 'text', left: 300, top: 100, text: '👑', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'حفلة الأميرة', fontSize: 36, fontFamily: 'Marhey', fill: '#E91E8C', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 280, text: 'ريم', fontSize: 56, fontFamily: 'El Messiri', fill: '#4A2040', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 350, text: 'تبلغ من العمر', fontSize: 24, fontFamily: 'Cairo', fill: '#E91E8C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 450, text: '٥', fontSize: 88, fontFamily: 'Cairo', fill: '#FFD700', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 550, text: 'السبت ٥ أغسطس ٢٠٢٥', fontSize: 22, fontFamily: 'Cairo', fill: '#4A2040', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 600, text: 'الساعة الرابعة عصراً', fontSize: 18, fontFamily: 'Cairo', fill: '#4A2040', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 700, text: '✨ قصر الأميرات - جدة ✨', fontSize: 20, fontFamily: 'Cairo', fill: '#E91E8C', originX: 'center', direction: 'rtl' },
    ], '#FFF0F5'),
  },
];

// ============================================
// ARABIC EID TEMPLATES
// ============================================

const arabicEidTemplates: Template[] = [
  {
    id: 'ar-eid-fitr-gold',
    name: {
      ar: 'عيد الفطر ذهبي',
      en: 'Eid Al-Fitr Golden',
      fr: 'Eid Al-Fitr Doré',
      es: 'Eid Al-Fitr Dorado',
    },
    eventType: 'eid',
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
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#F5F5DC', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#C5A028', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 60, text: '☪', size: 24, fill: '#C5A028' } },
      { type: 'text', props: { x: 150, y: 110, text: 'عيد مبارك', size: 24, fill: '#1B4D3E', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 145, text: 'Eid Mubarak', size: 12, fill: '#C5A028', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 170, x2: 220, y2: 170, stroke: '#C5A028', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 210, text: 'ندعوكم للاحتفال بـ', size: 10, fill: '#1B4D3E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 245, text: 'عيد الفطر المبارك', size: 14, fill: '#C5A028', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 285, text: 'مع عائلة الحسن', size: 10, fill: '#1B4D3E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 330, text: '١٠ أبريل ٢٠٢٥', size: 10, fill: '#1B4D3E', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 360, text: 'بعد صلاة العيد', size: 9, fill: '#C5A028', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F5F5DC' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#C5A028', strokeWidth: 4 },
      { type: 'text', left: 300, top: 100, text: '☪', fontSize: 48, fill: '#C5A028', originX: 'center' },
      { type: 'text', left: 300, top: 190, text: 'عيد مبارك', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#1B4D3E', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 260, text: 'Eid Mubarak', fontSize: 24, fontFamily: 'Playfair Display', fill: '#C5A028', originX: 'center' },
      { type: 'line', x1: 160, y1: 310, x2: 440, y2: 310, stroke: '#C5A028', strokeWidth: 2 },
      { type: 'text', left: 300, top: 370, text: 'ندعوكم للاحتفال بـ', fontSize: 20, fontFamily: 'Cairo', fill: '#1B4D3E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 430, text: 'عيد الفطر المبارك', fontSize: 32, fontFamily: 'El Messiri', fill: '#C5A028', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 500, text: 'مع عائلة الحسن', fontSize: 22, fontFamily: 'Cairo', fill: '#1B4D3E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 600, text: '١٠ أبريل ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#1B4D3E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 650, text: 'بعد صلاة العيد مباشرة', fontSize: 18, fontFamily: 'Cairo', fill: '#1B4D3E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: '١٢٣ شارع الهلال', fontSize: 18, fontFamily: 'Cairo', fill: '#C5A028', originX: 'center', direction: 'rtl' },
    ], '#F5F5DC'),
  },
  {
    id: 'ar-eid-adha-blue',
    name: {
      ar: 'عيد الأضحى أزرق',
      en: 'Eid Al-Adha Blue',
      fr: 'Eid Al-Adha Bleu',
      es: 'Eid Al-Adha Azul',
    },
    eventType: 'eid',
    category: 'religious',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#1E3A5F',
      secondary: '#4A90A4',
      background: '#F0F8FF',
      text: '#1E3A5F',
      accent: '#D4AF37',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#F0F8FF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 60, fill: '#1E3A5F' } },
      { type: 'text', props: { x: 150, y: 40, text: '🕌', size: 20, fill: '#D4AF37' } },
      { type: 'text', props: { x: 150, y: 100, text: 'عيد أضحى مبارك', size: 18, fill: '#1E3A5F', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 135, text: 'Eid Adha Mubarak', size: 10, fill: '#4A90A4', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 160, x2: 220, y2: 160, stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 200, text: 'تتشرف عائلة الأحمد', size: 10, fill: '#1E3A5F', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 230, text: 'بدعوتكم للاحتفال', size: 10, fill: '#1E3A5F', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 270, text: 'بعيد الأضحى المبارك', size: 12, fill: '#D4AF37', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 320, text: '١٧ يونيو ٢٠٢٥', size: 10, fill: '#1E3A5F', font: 'sans-serif', direction: 'rtl' } },
      { type: 'rect', props: { x: 0, y: 340, w: 300, h: 60, fill: '#1E3A5F' } },
      { type: 'text', props: { x: 150, y: 375, text: 'منزل العائلة - الدمام', size: 9, fill: '#FFFFFF', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F8FF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 120, fill: '#1E3A5F' },
      { type: 'text', left: 300, top: 70, text: '🕌', fontSize: 40, originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'عيد أضحى مبارك', fontSize: 44, fontFamily: 'El Messiri', fill: '#1E3A5F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 240, text: 'Eid Adha Mubarak', fontSize: 20, fontFamily: 'Playfair Display', fill: '#4A90A4', originX: 'center' },
      { type: 'line', x1: 160, y1: 290, x2: 440, y2: 290, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 350, text: 'تتشرف عائلة الأحمد', fontSize: 22, fontFamily: 'Cairo', fill: '#1E3A5F', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 400, text: 'بدعوتكم للاحتفال', fontSize: 22, fontFamily: 'Cairo', fill: '#1E3A5F', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 470, text: 'بعيد الأضحى المبارك', fontSize: 28, fontFamily: 'Aref Ruqaa', fill: '#D4AF37', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 560, text: '١٧ يونيو ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#1E3A5F', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 610, text: 'بعد صلاة العيد', fontSize: 18, fontFamily: 'Cairo', fill: '#4A90A4', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 0, top: 680, width: 600, height: 120, fill: '#1E3A5F' },
      { type: 'text', left: 300, top: 740, text: 'منزل العائلة - الدمام', fontSize: 20, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
    ], '#F0F8FF'),
  },
  {
    id: 'ar-ramadan-purple',
    name: {
      ar: 'رمضان بنفسجي',
      en: 'Ramadan Purple',
      fr: 'Ramadan Violet',
      es: 'Ramadán Púrpura',
    },
    eventType: 'ramadan',
    category: 'religious',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#6B4E8D',
      secondary: '#9B7CB9',
      background: '#F8F5FF',
      text: '#2D1B4E',
      accent: '#FFD700',
    },
    style: 'traditional',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#F8F5FF', [
      { type: 'text', props: { x: 150, y: 50, text: '🌙', size: 28, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 100, text: 'رمضان كريم', size: 22, fill: '#6B4E8D', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 130, text: 'Ramadan Kareem', size: 10, fill: '#9B7CB9', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 155, x2: 220, y2: 155, stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 195, text: 'ندعوكم لمشاركتنا', size: 10, fill: '#2D1B4E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 230, text: 'إفطار رمضاني', size: 16, fill: '#6B4E8D', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 270, text: 'في منزل عائلة السالم', size: 10, fill: '#2D1B4E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 320, text: '١٥ رمضان ١٤٤٦', size: 10, fill: '#2D1B4E', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 350, text: 'قبيل أذان المغرب', size: 9, fill: '#9B7CB9', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 385, text: '⭐ نرجو الحضور ⭐', size: 10, fill: '#FFD700', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F8F5FF' },
      { type: 'text', left: 300, top: 100, text: '🌙', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 190, text: 'رمضان كريم', fontSize: 52, fontFamily: 'Aref Ruqaa', fill: '#6B4E8D', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 250, text: 'Ramadan Kareem', fontSize: 20, fontFamily: 'Playfair Display', fill: '#9B7CB9', originX: 'center' },
      { type: 'line', x1: 160, y1: 300, x2: 440, y2: 300, stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 300, top: 360, text: 'ندعوكم لمشاركتنا', fontSize: 22, fontFamily: 'Cairo', fill: '#2D1B4E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 430, text: 'إفطار رمضاني', fontSize: 36, fontFamily: 'El Messiri', fill: '#6B4E8D', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 500, text: 'في منزل عائلة السالم', fontSize: 22, fontFamily: 'Cairo', fill: '#2D1B4E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 600, text: '١٥ رمضان ١٤٤٦', fontSize: 24, fontFamily: 'Cairo', fill: '#2D1B4E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 650, text: 'قبيل أذان المغرب', fontSize: 18, fontFamily: 'Cairo', fill: '#9B7CB9', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 740, text: '⭐ نرجو تشريفنا بالحضور ⭐', fontSize: 20, fontFamily: 'Cairo', fill: '#FFD700', originX: 'center', direction: 'rtl' },
    ], '#F8F5FF'),
  },
];

// ============================================
// ARABIC GRADUATION TEMPLATES
// ============================================

const arabicGraduationTemplates: Template[] = [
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
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#1B4332', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 55, text: '🎓', size: 28 } },
      { type: 'text', props: { x: 150, y: 100, text: 'حفل تخرج', size: 20, fill: '#1B4332', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 130, text: 'دفعة ٢٠٢٥', size: 10, fill: '#40916C', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 155, x2: 220, y2: 155, stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 195, text: 'فاطمة الحسن', size: 16, fill: '#1B4332', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 230, text: 'بكالوريوس علوم الحاسب', size: 9, fill: '#40916C', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 290, text: 'السبت ٢٥ مايو ٢٠٢٥', size: 10, fill: '#1B4332', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 320, text: 'الساعة العاشرة صباحاً', size: 9, fill: '#1B4332', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 365, text: 'قاعة الجامعة الكبرى', size: 9, fill: '#40916C', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#1B4332', strokeWidth: 4 },
      { type: 'text', left: 300, top: 100, text: '🎓', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'حفل تخرج', fontSize: 44, fontFamily: 'El Messiri', fill: '#1B4332', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 240, text: 'دفعة ٢٠٢٥', fontSize: 22, fontFamily: 'Cairo', fill: '#40916C', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 160, y1: 290, x2: 440, y2: 290, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 350, text: 'الاحتفاء بتخرج', fontSize: 20, fontFamily: 'Cairo', fill: '#40916C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 410, text: 'فاطمة الحسن', fontSize: 36, fontFamily: 'Aref Ruqaa', fill: '#1B4332', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 470, text: 'بكالوريوس علوم الحاسب', fontSize: 20, fontFamily: 'Cairo', fill: '#40916C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 570, text: 'السبت ٢٥ مايو ٢٠٢٥', fontSize: 24, fontFamily: 'Cairo', fill: '#1B4332', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 620, text: 'الساعة العاشرة صباحاً', fontSize: 18, fontFamily: 'Cairo', fill: '#1B4332', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'قاعة الجامعة الكبرى', fontSize: 18, fontFamily: 'Cairo', fill: '#40916C', originX: 'center', direction: 'rtl' },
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
    previewSvg: createPreviewSvg('#F0F9FF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 60, fill: '#1E3A8A' } },
      { type: 'text', props: { x: 150, y: 40, text: '🎓 تخرج ٢٠٢٥ 🎓', size: 12, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 100, text: 'أنتم مدعوون', size: 10, fill: '#60A5FA', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 140, text: 'مبروك التخرج', size: 18, fill: '#1E3A8A', font: 'sans-serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 190, text: 'أحمد', size: 22, fill: '#FBBF24', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'rect', props: { x: 100, y: 210, w: 100, h: 2, fill: '#1E3A8A' } },
      { type: 'text', props: { x: 150, y: 250, text: 'ماجستير إدارة أعمال', size: 10, fill: '#1E3A8A', font: 'sans-serif', direction: 'rtl' } },
      { type: 'rect', props: { x: 30, y: 280, w: 240, h: 60, fill: '#1E3A8A', rx: 5 } },
      { type: 'text', props: { x: 150, y: 305, text: '١٥ يونيو ٢٠٢٥', size: 10, fill: '#FFFFFF', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 325, text: 'الساعة ٤ مساءً', size: 9, fill: '#60A5FA', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 370, text: 'قاعة كلية الأعمال', size: 9, fill: '#60A5FA', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F9FF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 120, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 70, text: '🎓 تخرج ٢٠٢٥ 🎓', fontSize: 24, fontFamily: 'Tajawal', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 180, text: 'أنتم مدعوون', fontSize: 20, fontFamily: 'Cairo', fill: '#60A5FA', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 260, text: 'مبروك التخرج', fontSize: 40, fontFamily: 'El Messiri', fill: '#1E3A8A', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 360, text: 'أحمد بن سعيد', fontSize: 44, fontFamily: 'Aref Ruqaa', fill: '#FBBF24', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 200, top: 420, width: 200, height: 4, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 480, text: 'ماجستير إدارة الأعمال', fontSize: 22, fontFamily: 'Cairo', fill: '#1E3A8A', originX: 'center', direction: 'rtl' },
      { type: 'rect', left: 60, top: 540, width: 480, height: 120, fill: '#1E3A8A', rx: 10 },
      { type: 'text', left: 300, top: 580, text: '١٥ يونيو ٢٠٢٥', fontSize: 22, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 620, text: 'الساعة الرابعة مساءً', fontSize: 18, fontFamily: 'Cairo', fill: '#60A5FA', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 720, text: 'قاعة كلية إدارة الأعمال', fontSize: 18, fontFamily: 'Cairo', fill: '#60A5FA', originX: 'center', direction: 'rtl' },
    ], '#F0F9FF'),
  },
];

// ============================================
// ENGLISH WEDDING TEMPLATES
// ============================================

const englishWeddingTemplates: Template[] = [
  {
    id: 'en-wedding-classic-ivory',
    name: {
      ar: 'عاجي كلاسيكي',
      en: 'Classic Ivory',
      fr: 'Ivoire Classique',
      es: 'Marfil Clásico',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#D4AF37',
      secondary: '#8B7355',
      background: '#FFFEF5',
      text: '#2C1810',
      accent: '#E8D5B7',
    },
    style: 'classic',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFFEF5', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#D4AF37', strokeWidth: 2 } },
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 360, fill: 'none', stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: '✦', size: 20, fill: '#D4AF37' } },
      { type: 'text', props: { x: 150, y: 100, text: 'YOU ARE INVITED', size: 9, fill: '#8B7355', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 135, text: 'THE WEDDING', size: 16, fill: '#2C1810', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 160, text: 'of', size: 12, fill: '#8B7355', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 195, text: 'Sarah & Michael', size: 16, fill: '#D4AF37', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 220, x2: 220, y2: 220, stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 260, text: 'Saturday, March 15, 2025', size: 10, fill: '#2C1810', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 290, text: '6:00 PM', size: 10, fill: '#2C1810', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 340, text: 'Grand Ballroom Hotel', size: 9, fill: '#8B7355', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFEF5' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 4 },
      { type: 'rect', left: 40, top: 40, width: 520, height: 720, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 100, text: '✦', fontSize: 40, fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'YOU ARE INVITED TO', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#8B7355', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 260, text: 'THE WEDDING', fontSize: 36, fontFamily: 'Playfair Display', fill: '#2C1810', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 320, text: 'of', fontSize: 24, fontFamily: 'Great Vibes', fill: '#8B7355', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'Sarah & Michael', fontSize: 40, fontFamily: 'Great Vibes', fill: '#D4AF37', originX: 'center' },
      { type: 'line', x1: 160, y1: 460, x2: 440, y2: 460, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 520, text: 'Saturday, March 15, 2025', fontSize: 20, fontFamily: 'Lato', fill: '#2C1810', originX: 'center' },
      { type: 'text', left: 300, top: 570, text: 'Six o\'clock in the evening', fontSize: 18, fontFamily: 'Lato', fill: '#2C1810', originX: 'center' },
      { type: 'text', left: 300, top: 680, text: 'Grand Ballroom Hotel', fontSize: 18, fontFamily: 'Lato', fill: '#8B7355', originX: 'center' },
      { type: 'text', left: 300, top: 720, text: 'New York City', fontSize: 16, fontFamily: 'Lato', fill: '#8B7355', originX: 'center' },
    ], '#FFFEF5'),
  },
  {
    id: 'en-wedding-modern-minimal',
    name: {
      ar: 'عصري بسيط',
      en: 'Modern Minimal',
      fr: 'Moderne Minimaliste',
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
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'line', props: { x1: 150, y1: 30, x2: 150, y2: 70, stroke: '#1A1A1A', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 100, text: 'THE WEDDING OF', size: 8, fill: '#666666', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 150, text: 'EMMA', size: 26, fill: '#1A1A1A', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 180, text: '&', size: 12, fill: '#C9A962', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 210, text: 'JAMES', size: 26, fill: '#1A1A1A', font: 'serif' } },
      { type: 'rect', props: { x: 120, y: 235, w: 60, h: 1, fill: '#1A1A1A' } },
      { type: 'text', props: { x: 150, y: 280, text: '05 . 15 . 2025', size: 10, fill: '#666666', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 310, text: 'FIVE O\'CLOCK', size: 10, fill: '#666666', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 360, text: 'THE GRAND PLAZA', size: 9, fill: '#666666', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'line', x1: 300, y1: 60, x2: 300, y2: 140, stroke: '#1A1A1A', strokeWidth: 2 },
      { type: 'text', left: 300, top: 180, text: 'THE WEDDING OF', fontSize: 16, fontFamily: 'Montserrat', fill: '#666666', originX: 'center', charSpacing: 400 },
      { type: 'text', left: 300, top: 280, text: 'EMMA', fontSize: 56, fontFamily: 'Playfair Display', fill: '#1A1A1A', originX: 'center' },
      { type: 'text', left: 300, top: 340, text: '&', fontSize: 24, fontFamily: 'Montserrat', fill: '#C9A962', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'JAMES', fontSize: 56, fontFamily: 'Playfair Display', fill: '#1A1A1A', originX: 'center' },
      { type: 'rect', left: 240, top: 460, width: 120, height: 2, fill: '#1A1A1A' },
      { type: 'text', left: 300, top: 530, text: '05 . 15 . 2025', fontSize: 18, fontFamily: 'Montserrat', fill: '#666666', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 580, text: 'FIVE O\'CLOCK IN THE EVENING', fontSize: 16, fontFamily: 'Montserrat', fill: '#666666', originX: 'center', charSpacing: 100 },
      { type: 'text', left: 300, top: 680, text: 'THE GRAND PLAZA', fontSize: 18, fontFamily: 'Montserrat', fill: '#666666', originX: 'center' },
      { type: 'text', left: 300, top: 720, text: 'Los Angeles, California', fontSize: 14, fontFamily: 'Montserrat', fill: '#999999', originX: 'center' },
    ], '#FFFFFF'),
  },
  {
    id: 'en-wedding-romantic-blush',
    name: {
      ar: 'رومانسي وردي',
      en: 'Romantic Blush',
      fr: 'Rose Romantique',
      es: 'Romántico Rubor',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#E8B4B8',
      secondary: '#67595E',
      background: '#FFF9F9',
      text: '#3D2C2E',
      accent: '#D4A5A5',
    },
    style: 'floral',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFF9F9', [
      { type: 'circle', props: { cx: 40, cy: 40, r: 25, fill: '#E8B4B8', opacity: 0.5 } },
      { type: 'circle', props: { cx: 260, cy: 40, r: 20, fill: '#D4A5A5', opacity: 0.5 } },
      { type: 'circle', props: { cx: 30, cy: 360, r: 20, fill: '#D4A5A5', opacity: 0.5 } },
      { type: 'circle', props: { cx: 270, cy: 370, r: 25, fill: '#E8B4B8', opacity: 0.5 } },
      { type: 'text', props: { x: 150, y: 100, text: 'Together with their families', size: 9, fill: '#67595E', font: 'cursive' } },
      { type: 'text', props: { x: 150, y: 150, text: 'Olivia', size: 22, fill: '#3D2C2E', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 180, text: '&', size: 14, fill: '#E8B4B8', font: 'cursive' } },
      { type: 'text', props: { x: 150, y: 210, text: 'William', size: 22, fill: '#3D2C2E', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 260, text: 'invite you to celebrate', size: 9, fill: '#67595E', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 285, text: 'their wedding', size: 9, fill: '#67595E', font: 'serif' } },
      { type: 'line', props: { x1: 100, y1: 310, x2: 200, y2: 310, stroke: '#E8B4B8', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 345, text: 'April 20, 2025 • 5:00 PM', size: 10, fill: '#3D2C2E', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 375, text: 'Rose Garden Hotel', size: 9, fill: '#67595E', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF9F9' },
      { type: 'circle', left: 40, top: 40, radius: 50, fill: '#E8B4B8', opacity: 0.5 },
      { type: 'circle', left: 480, top: 40, radius: 40, fill: '#D4A5A5', opacity: 0.5 },
      { type: 'circle', left: 20, top: 680, radius: 40, fill: '#D4A5A5', opacity: 0.5 },
      { type: 'circle', left: 500, top: 700, radius: 50, fill: '#E8B4B8', opacity: 0.5 },
      { type: 'text', left: 300, top: 160, text: 'Together with their families', fontSize: 20, fontFamily: 'Dancing Script', fill: '#67595E', originX: 'center' },
      { type: 'text', left: 300, top: 260, text: 'Olivia', fontSize: 48, fontFamily: 'Playfair Display', fill: '#3D2C2E', fontStyle: 'italic', originX: 'center' },
      { type: 'text', left: 300, top: 320, text: '&', fontSize: 32, fontFamily: 'Dancing Script', fill: '#E8B4B8', originX: 'center' },
      { type: 'text', left: 300, top: 380, text: 'William', fontSize: 48, fontFamily: 'Playfair Display', fill: '#3D2C2E', fontStyle: 'italic', originX: 'center' },
      { type: 'text', left: 300, top: 460, text: 'invite you to celebrate their wedding', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#67595E', originX: 'center' },
      { type: 'line', x1: 200, y1: 520, x2: 400, y2: 520, stroke: '#E8B4B8', strokeWidth: 2 },
      { type: 'text', left: 300, top: 580, text: 'April 20, 2025', fontSize: 22, fontFamily: 'Lato', fill: '#3D2C2E', originX: 'center' },
      { type: 'text', left: 300, top: 620, text: 'Five o\'clock in the evening', fontSize: 18, fontFamily: 'Lato', fill: '#3D2C2E', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'Rose Garden Hotel', fontSize: 18, fontFamily: 'Lato', fill: '#67595E', originX: 'center' },
    ], '#FFF9F9'),
  },
  {
    id: 'en-wedding-rustic-green',
    name: {
      ar: 'ريفي أخضر',
      en: 'Rustic Greenery',
      fr: 'Verdure Rustique',
      es: 'Vegetación Rústica',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#2D5A27',
      secondary: '#7BA05B',
      background: '#F5F5F0',
      text: '#2D3B2D',
      accent: '#C4A35A',
    },
    style: 'classic',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#F5F5F0', [
      { type: 'text', props: { x: 150, y: 50, text: '🌿', size: 24 } },
      { type: 'text', props: { x: 150, y: 100, text: 'SAVE THE DATE', size: 9, fill: '#7BA05B', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 150, text: 'Charlotte', size: 20, fill: '#2D3B2D', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 180, text: '&', size: 14, fill: '#2D5A27', font: 'cursive' } },
      { type: 'text', props: { x: 150, y: 210, text: 'Benjamin', size: 20, fill: '#2D3B2D', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 240, x2: 220, y2: 240, stroke: '#7BA05B', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 280, text: 'June 21, 2025', size: 12, fill: '#2D3B2D', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 310, text: '4:00 PM', size: 10, fill: '#2D3B2D', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 360, text: 'Vineyard Estate', size: 9, fill: '#7BA05B', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 385, text: '🌿', size: 14 } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F5F5F0' },
      { type: 'text', left: 300, top: 80, text: '🌿', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 160, text: 'SAVE THE DATE', fontSize: 18, fontFamily: 'Montserrat', fill: '#7BA05B', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 280, text: 'Charlotte', fontSize: 48, fontFamily: 'Great Vibes', fill: '#2D3B2D', originX: 'center' },
      { type: 'text', left: 300, top: 340, text: '&', fontSize: 32, fontFamily: 'Great Vibes', fill: '#2D5A27', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'Benjamin', fontSize: 48, fontFamily: 'Great Vibes', fill: '#2D3B2D', originX: 'center' },
      { type: 'line', x1: 160, y1: 470, x2: 440, y2: 470, stroke: '#7BA05B', strokeWidth: 2 },
      { type: 'text', left: 300, top: 530, text: 'June 21, 2025', fontSize: 28, fontFamily: 'Lato', fill: '#2D3B2D', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 580, text: 'Four o\'clock in the afternoon', fontSize: 18, fontFamily: 'Lato', fill: '#2D3B2D', originX: 'center' },
      { type: 'text', left: 300, top: 680, text: 'Vineyard Estate', fontSize: 20, fontFamily: 'Lato', fill: '#7BA05B', originX: 'center' },
      { type: 'text', left: 300, top: 720, text: 'Napa Valley, California', fontSize: 16, fontFamily: 'Lato', fill: '#7BA05B', originX: 'center' },
      { type: 'text', left: 300, top: 780, text: '🌿', fontSize: 28, originX: 'center' },
    ], '#F5F5F0'),
  },
  {
    id: 'en-wedding-luxury-black',
    name: {
      ar: 'فاخر أسود',
      en: 'Luxury Black',
      fr: 'Noir Luxueux',
      es: 'Negro Lujoso',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'en',
    colors: {
      primary: '#C9A962',
      secondary: '#8B7355',
      background: '#1A1A1A',
      text: '#FFFFFF',
      accent: '#C9A962',
    },
    style: 'luxury',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#1A1A1A', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#C9A962', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: '♦', size: 20, fill: '#C9A962' } },
      { type: 'text', props: { x: 150, y: 100, text: 'REQUEST THE PLEASURE', size: 7, fill: '#8B7355', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 120, text: 'OF YOUR COMPANY', size: 7, fill: '#8B7355', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 165, text: 'Victoria', size: 22, fill: '#FFFFFF', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 195, text: '&', size: 14, fill: '#C9A962', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 225, text: 'Alexander', size: 22, fill: '#FFFFFF', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 255, x2: 220, y2: 255, stroke: '#C9A962', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 295, text: 'December 31, 2025', size: 10, fill: '#FFFFFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 325, text: '8:00 PM', size: 9, fill: '#FFFFFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 365, text: 'The Plaza Hotel', size: 9, fill: '#C9A962', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#1A1A1A' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#C9A962', strokeWidth: 2 },
      { type: 'text', left: 300, top: 100, text: '♦', fontSize: 40, fill: '#C9A962', originX: 'center' },
      { type: 'text', left: 300, top: 170, text: 'REQUEST THE PLEASURE', fontSize: 14, fontFamily: 'Montserrat', fill: '#8B7355', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 200, text: 'OF YOUR COMPANY', fontSize: 14, fontFamily: 'Montserrat', fill: '#8B7355', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 300, text: 'Victoria', fontSize: 52, fontFamily: 'Playfair Display', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 360, text: '&', fontSize: 32, fontFamily: 'Playfair Display', fill: '#C9A962', originX: 'center' },
      { type: 'text', left: 300, top: 420, text: 'Alexander', fontSize: 52, fontFamily: 'Playfair Display', fill: '#FFFFFF', originX: 'center' },
      { type: 'line', x1: 160, y1: 490, x2: 440, y2: 490, stroke: '#C9A962', strokeWidth: 2 },
      { type: 'text', left: 300, top: 550, text: 'December 31, 2025', fontSize: 22, fontFamily: 'Lato', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 600, text: 'Eight o\'clock in the evening', fontSize: 18, fontFamily: 'Lato', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'The Plaza Hotel', fontSize: 20, fontFamily: 'Lato', fill: '#C9A962', originX: 'center' },
      { type: 'text', left: 300, top: 740, text: 'New York City', fontSize: 16, fontFamily: 'Lato', fill: '#C9A962', originX: 'center' },
    ], '#1A1A1A'),
  },
];

// ============================================
// ENGLISH BIRTHDAY TEMPLATES
// ============================================

const englishBirthdayTemplates: Template[] = [
  {
    id: 'en-birthday-balloons',
    name: {
      ar: 'بالونات',
      en: 'Balloon Party',
      fr: 'Fête de Ballons',
      es: 'Fiesta de Globos',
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
    previewSvg: createPreviewSvg('#FFF8E7', [
      { type: 'circle', props: { cx: 50, cy: 50, r: 20, fill: '#FF6B6B' } },
      { type: 'circle', props: { cx: 100, cy: 40, r: 20, fill: '#4ECDC4' } },
      { type: 'circle', props: { cx: 200, cy: 45, r: 20, fill: '#FFE66D' } },
      { type: 'circle', props: { cx: 250, cy: 55, r: 20, fill: '#A8E6CF' } },
      { type: 'text', props: { x: 150, y: 110, text: 'YOU\'RE INVITED!', size: 12, fill: '#2D3436', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 160, text: 'BIRTHDAY', size: 22, fill: '#FF6B6B', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 195, text: 'PARTY!', size: 22, fill: '#4ECDC4', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 240, text: 'Celebrating', size: 10, fill: '#2D3436', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 275, text: 'ADAM', size: 20, fill: '#FF6B6B', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 320, text: 'June 10, 2025 • 3:00 PM', size: 10, fill: '#2D3436', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 360, text: 'Fun Zone Park', size: 9, fill: '#666', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF8E7' },
      { type: 'ellipse', left: 70, top: 60, rx: 40, ry: 50, fill: '#FF6B6B' },
      { type: 'ellipse', left: 170, top: 40, rx: 40, ry: 50, fill: '#4ECDC4' },
      { type: 'ellipse', left: 350, top: 50, rx: 40, ry: 50, fill: '#FFE66D' },
      { type: 'ellipse', left: 450, top: 70, rx: 40, ry: 50, fill: '#A8E6CF' },
      { type: 'text', left: 300, top: 200, text: 'YOU\'RE INVITED!', fontSize: 24, fontFamily: 'Poppins', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 300, text: 'BIRTHDAY', fontSize: 48, fontFamily: 'Poppins', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 360, text: 'PARTY!', fontSize: 48, fontFamily: 'Poppins', fill: '#4ECDC4', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 440, text: 'Celebrating', fontSize: 22, fontFamily: 'Lato', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 300, top: 500, text: 'ADAM', fontSize: 44, fontFamily: 'Poppins', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 600, text: 'June 10, 2025 • 3:00 PM', fontSize: 22, fontFamily: 'Lato', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'Fun Zone Park', fontSize: 20, fontFamily: 'Lato', fill: '#666666', originX: 'center' },
    ], '#FFF8E7'),
  },
  {
    id: 'en-birthday-milestone',
    name: {
      ar: 'مناسبة مميزة',
      en: 'Milestone Birthday',
      fr: 'Anniversaire Important',
      es: 'Cumpleaños Especial',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#2C3E50',
      secondary: '#BDC3C7',
      background: '#FFFFFF',
      text: '#2C3E50',
      accent: '#E74C3C',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#2C3E50', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: 'PLEASE JOIN US FOR', size: 8, fill: '#BDC3C7', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 120, text: '50th', size: 40, fill: '#2C3E50', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 160, text: 'BIRTHDAY', size: 16, fill: '#E74C3C', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 190, text: 'CELEBRATION', size: 12, fill: '#2C3E50', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 215, x2: 220, y2: 215, stroke: '#BDC3C7', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 250, text: 'Honoring', size: 10, fill: '#2C3E50', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 280, text: 'MICHAEL JOHNSON', size: 14, fill: '#E74C3C', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 320, text: 'Saturday, July 15, 2025', size: 10, fill: '#2C3E50', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 345, text: '7:00 PM', size: 9, fill: '#2C3E50', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 380, text: 'The Grand Hotel Ballroom', size: 8, fill: '#BDC3C7', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#2C3E50', strokeWidth: 2 },
      { type: 'text', left: 300, top: 100, text: 'PLEASE JOIN US FOR', fontSize: 18, fontFamily: 'Cormorant Garamond', fill: '#BDC3C7', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 220, text: '50th', fontSize: 80, fontFamily: 'Playfair Display', fill: '#2C3E50', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 290, text: 'BIRTHDAY', fontSize: 32, fontFamily: 'Cormorant Garamond', fill: '#E74C3C', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 340, text: 'CELEBRATION', fontSize: 24, fontFamily: 'Cormorant Garamond', fill: '#2C3E50', originX: 'center', charSpacing: 200 },
      { type: 'line', x1: 160, y1: 400, x2: 440, y2: 400, stroke: '#BDC3C7', strokeWidth: 2 },
      { type: 'text', left: 300, top: 460, text: 'Honoring', fontSize: 22, fontFamily: 'Cormorant Garamond', fill: '#2C3E50', originX: 'center' },
      { type: 'text', left: 300, top: 520, text: 'MICHAEL JOHNSON', fontSize: 32, fontFamily: 'Playfair Display', fill: '#E74C3C', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 600, text: 'Saturday, July 15, 2025', fontSize: 20, fontFamily: 'Lato', fill: '#2C3E50', originX: 'center' },
      { type: 'text', left: 300, top: 640, text: '7:00 PM', fontSize: 18, fontFamily: 'Lato', fill: '#2C3E50', originX: 'center' },
      { type: 'text', left: 300, top: 720, text: 'The Grand Hotel Ballroom', fontSize: 18, fontFamily: 'Lato', fill: '#BDC3C7', originX: 'center' },
    ], '#FFFFFF'),
  },
  {
    id: 'en-birthday-unicorn',
    name: {
      ar: 'يونيكورن',
      en: 'Unicorn Dreams',
      fr: 'Rêves de Licorne',
      es: 'Sueños de Unicornio',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#E91E8C',
      secondary: '#9B59B6',
      background: '#FFF0F5',
      text: '#4A2040',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFF0F5', [
      { type: 'text', props: { x: 150, y: 50, text: '🦄', size: 32 } },
      { type: 'text', props: { x: 150, y: 100, text: 'MAGICAL', size: 14, fill: '#E91E8C', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 130, text: 'UNICORN PARTY', size: 14, fill: '#9B59B6', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 180, text: 'Luna', size: 28, fill: '#4A2040', font: 'cursive', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 220, text: 'is turning', size: 10, fill: '#E91E8C', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 270, text: '6', size: 44, fill: '#FFD700', font: 'sans-serif', weight: 'bold' } },
      { type: 'circle', props: { cx: 60, cy: 320, r: 12, fill: '#E91E8C', opacity: 0.4 } },
      { type: 'circle', props: { cx: 240, cy: 310, r: 12, fill: '#9B59B6', opacity: 0.4 } },
      { type: 'text', props: { x: 150, y: 335, text: 'August 12, 2025 • 2:00 PM', size: 10, fill: '#4A2040', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 365, text: '✨ Rainbow Gardens ✨', size: 10, fill: '#E91E8C', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF0F5' },
      { type: 'circle', left: 60, top: 60, radius: 25, fill: '#E91E8C', opacity: 0.3 },
      { type: 'circle', left: 480, top: 80, radius: 20, fill: '#9B59B6', opacity: 0.3 },
      { type: 'circle', left: 40, top: 600, radius: 25, fill: '#9B59B6', opacity: 0.3 },
      { type: 'circle', left: 500, top: 620, radius: 30, fill: '#E91E8C', opacity: 0.3 },
      { type: 'text', left: 300, top: 100, text: '🦄', fontSize: 64, originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'MAGICAL', fontSize: 28, fontFamily: 'Poppins', fill: '#E91E8C', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 220, text: 'UNICORN PARTY', fontSize: 28, fontFamily: 'Poppins', fill: '#9B59B6', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 320, text: 'Luna', fontSize: 56, fontFamily: 'Dancing Script', fill: '#4A2040', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 390, text: 'is turning', fontSize: 22, fontFamily: 'Lato', fill: '#E91E8C', originX: 'center' },
      { type: 'text', left: 300, top: 490, text: '6', fontSize: 88, fontFamily: 'Poppins', fill: '#FFD700', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 600, text: 'August 12, 2025 • 2:00 PM', fontSize: 22, fontFamily: 'Lato', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: '✨ Rainbow Gardens ✨', fontSize: 20, fontFamily: 'Lato', fill: '#E91E8C', originX: 'center' },
    ], '#FFF0F5'),
  },
];

// ============================================
// ENGLISH GRADUATION TEMPLATES
// ============================================

const englishGraduationTemplates: Template[] = [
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
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#1B4332', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 55, text: '🎓', size: 28 } },
      { type: 'text', props: { x: 150, y: 95, text: 'CLASS OF 2025', size: 9, fill: '#40916C', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 135, text: 'GRADUATION', size: 18, fill: '#1B4332', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 165, text: 'CEREMONY', size: 12, fill: '#1B4332', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 190, x2: 220, y2: 190, stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 225, text: 'Celebrating', size: 10, fill: '#40916C', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 255, text: 'JESSICA SMITH', size: 14, fill: '#1B4332', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 285, text: 'Bachelor of Science', size: 9, fill: '#40916C', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 325, text: 'May 25, 2025 • 10:00 AM', size: 10, fill: '#1B4332', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 360, text: 'University Grand Hall', size: 9, fill: '#40916C', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 30, top: 30, width: 540, height: 740, fill: 'transparent', stroke: '#1B4332', strokeWidth: 4 },
      { type: 'text', left: 300, top: 100, text: '🎓', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 170, text: 'CLASS OF 2025', fontSize: 20, fontFamily: 'Cormorant Garamond', fill: '#40916C', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 250, text: 'GRADUATION', fontSize: 40, fontFamily: 'Playfair Display', fill: '#1B4332', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 300, text: 'CEREMONY', fontSize: 28, fontFamily: 'Cormorant Garamond', fill: '#1B4332', originX: 'center' },
      { type: 'line', x1: 160, y1: 360, x2: 440, y2: 360, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 300, top: 420, text: 'Celebrating', fontSize: 22, fontFamily: 'Cormorant Garamond', fill: '#40916C', originX: 'center' },
      { type: 'text', left: 300, top: 480, text: 'JESSICA SMITH', fontSize: 36, fontFamily: 'Playfair Display', fill: '#1B4332', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 540, text: 'Bachelor of Science in Computer Science', fontSize: 18, fontFamily: 'Lato', fill: '#40916C', originX: 'center' },
      { type: 'text', left: 300, top: 620, text: 'May 25, 2025 • 10:00 AM', fontSize: 20, fontFamily: 'Lato', fill: '#1B4332', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'University Grand Hall', fontSize: 18, fontFamily: 'Lato', fill: '#40916C', originX: 'center' },
    ], '#FFFFFF'),
  },
  {
    id: 'en-graduation-modern-blue',
    name: {
      ar: 'تخرج عصري أزرق',
      en: 'Modern Blue',
      fr: 'Bleu Moderne',
      es: 'Azul Moderno',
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
    previewSvg: createPreviewSvg('#F0F9FF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 60, fill: '#1E3A8A' } },
      { type: 'text', props: { x: 150, y: 40, text: '🎓 GRADUATION 2025', size: 12, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 95, text: 'YOU\'RE INVITED', size: 8, fill: '#60A5FA', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 135, text: 'CONGRATULATIONS', size: 16, fill: '#1E3A8A', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 180, text: 'DAVID', size: 24, fill: '#FBBF24', font: 'serif', weight: 'bold' } },
      { type: 'rect', props: { x: 100, y: 200, w: 100, h: 2, fill: '#1E3A8A' } },
      { type: 'text', props: { x: 150, y: 240, text: 'Master of Business', size: 10, fill: '#1E3A8A', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 260, text: 'Administration', size: 10, fill: '#1E3A8A', font: 'sans-serif' } },
      { type: 'rect', props: { x: 30, y: 290, w: 240, h: 60, fill: '#1E3A8A', rx: 5 } },
      { type: 'text', props: { x: 150, y: 315, text: 'June 15, 2025 • 4:00 PM', size: 10, fill: '#FFFFFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 335, text: 'Business School Auditorium', size: 8, fill: '#60A5FA', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F9FF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 120, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 70, text: '🎓 GRADUATION 2025', fontSize: 28, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 180, text: 'YOU\'RE INVITED', fontSize: 16, fontFamily: 'Montserrat', fill: '#60A5FA', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 260, text: 'CONGRATULATIONS', fontSize: 36, fontFamily: 'Poppins', fill: '#1E3A8A', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 360, text: 'DAVID', fontSize: 52, fontFamily: 'Playfair Display', fill: '#FBBF24', fontWeight: 'bold', originX: 'center' },
      { type: 'rect', left: 200, top: 420, width: 200, height: 4, fill: '#1E3A8A' },
      { type: 'text', left: 300, top: 480, text: 'Master of Business Administration', fontSize: 22, fontFamily: 'Lato', fill: '#1E3A8A', originX: 'center' },
      { type: 'rect', left: 60, top: 560, width: 480, height: 120, fill: '#1E3A8A', rx: 10 },
      { type: 'text', left: 300, top: 600, text: 'June 15, 2025 • 4:00 PM', fontSize: 22, fontFamily: 'Lato', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 300, top: 640, text: 'Business School Auditorium', fontSize: 18, fontFamily: 'Lato', fill: '#60A5FA', originX: 'center' },
    ], '#F0F9FF'),
  },
];

// ============================================
// ENGAGEMENT TEMPLATES
// ============================================

const engagementTemplates: Template[] = [
  {
    id: 'en-engagement-romantic',
    name: {
      ar: 'خطوبة رومانسية',
      en: 'Romantic Engagement',
      fr: 'Fiançailles Romantiques',
      es: 'Compromiso Romántico',
    },
    eventType: 'engagement',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#BE6E8A',
      secondary: '#DDA0A0',
      background: '#FFF5F5',
      text: '#4A3728',
      accent: '#E8C8C8',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFF5F5', [
      { type: 'circle', props: { cx: 50, cy: 50, r: 20, fill: '#E8C8C8', opacity: 0.5 } },
      { type: 'circle', props: { cx: 250, cy: 50, r: 15, fill: '#DDA0A0', opacity: 0.5 } },
      { type: 'circle', props: { cx: 40, cy: 350, r: 15, fill: '#DDA0A0', opacity: 0.5 } },
      { type: 'circle', props: { cx: 260, cy: 360, r: 20, fill: '#E8C8C8', opacity: 0.5 } },
      { type: 'text', props: { x: 150, y: 80, text: 'We\'re Engaged!', size: 12, fill: '#BE6E8A', font: 'cursive' } },
      { type: 'text', props: { x: 150, y: 110, text: '💍', size: 24 } },
      { type: 'text', props: { x: 150, y: 160, text: 'Sophie', size: 22, fill: '#4A3728', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 190, text: '&', size: 14, fill: '#BE6E8A', font: 'cursive' } },
      { type: 'text', props: { x: 150, y: 220, text: 'Daniel', size: 22, fill: '#4A3728', font: 'serif' } },
      { type: 'line', props: { x1: 100, y1: 250, x2: 200, y2: 250, stroke: '#E8C8C8', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 285, text: 'Join us for our', size: 9, fill: '#4A3728', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 310, text: 'Engagement Party', size: 12, fill: '#BE6E8A', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 350, text: 'February 14, 2025 • 7:00 PM', size: 10, fill: '#4A3728', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 380, text: 'Sunset Terrace Restaurant', size: 9, fill: '#DDA0A0', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF5F5' },
      { type: 'circle', left: 60, top: 60, radius: 40, fill: '#E8C8C8', opacity: 0.5 },
      { type: 'circle', left: 460, top: 60, radius: 30, fill: '#DDA0A0', opacity: 0.5 },
      { type: 'circle', left: 40, top: 660, radius: 30, fill: '#DDA0A0', opacity: 0.5 },
      { type: 'circle', left: 480, top: 680, radius: 40, fill: '#E8C8C8', opacity: 0.5 },
      { type: 'text', left: 300, top: 120, text: 'We\'re Engaged!', fontSize: 28, fontFamily: 'Dancing Script', fill: '#BE6E8A', originX: 'center' },
      { type: 'text', left: 300, top: 180, text: '💍', fontSize: 48, originX: 'center' },
      { type: 'text', left: 300, top: 280, text: 'Sophie', fontSize: 48, fontFamily: 'Playfair Display', fill: '#4A3728', fontStyle: 'italic', originX: 'center' },
      { type: 'text', left: 300, top: 340, text: '&', fontSize: 32, fontFamily: 'Dancing Script', fill: '#BE6E8A', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'Daniel', fontSize: 48, fontFamily: 'Playfair Display', fill: '#4A3728', fontStyle: 'italic', originX: 'center' },
      { type: 'line', x1: 200, y1: 470, x2: 400, y2: 470, stroke: '#E8C8C8', strokeWidth: 2 },
      { type: 'text', left: 300, top: 520, text: 'Join us for our', fontSize: 20, fontFamily: 'Cormorant Garamond', fill: '#4A3728', originX: 'center' },
      { type: 'text', left: 300, top: 570, text: 'Engagement Party', fontSize: 32, fontFamily: 'Playfair Display', fill: '#BE6E8A', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 650, text: 'February 14, 2025 • 7:00 PM', fontSize: 20, fontFamily: 'Lato', fill: '#4A3728', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'Sunset Terrace Restaurant', fontSize: 18, fontFamily: 'Lato', fill: '#DDA0A0', originX: 'center' },
    ], '#FFF5F5'),
  },
];

// ============================================
// BABY SHOWER TEMPLATES
// ============================================

const babyShowerTemplates: Template[] = [
  {
    id: 'en-babyshower-boy',
    name: {
      ar: 'استقبال مولود ذكر',
      en: 'Baby Boy Shower',
      fr: 'Baby Shower Garçon',
      es: 'Baby Shower Niño',
    },
    eventType: 'baby_shower',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#5B9BD5',
      secondary: '#A5C8E4',
      background: '#F0F8FF',
      text: '#2B4257',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#F0F8FF', [
      { type: 'circle', props: { cx: 50, cy: 40, r: 15, fill: '#A5C8E4', opacity: 0.5 } },
      { type: 'circle', props: { cx: 250, cy: 50, r: 12, fill: '#5B9BD5', opacity: 0.5 } },
      { type: 'text', props: { x: 150, y: 70, text: 'It\'s a Boy!', size: 12, fill: '#5B9BD5', font: 'cursive' } },
      { type: 'text', props: { x: 150, y: 100, text: '👶', size: 28 } },
      { type: 'text', props: { x: 150, y: 145, text: 'Please join us for a', size: 9, fill: '#2B4257', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 180, text: 'BABY SHOWER', size: 18, fill: '#5B9BD5', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 220, text: 'honoring', size: 9, fill: '#2B4257', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 255, text: 'Emily Johnson', size: 16, fill: '#2B4257', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 310, text: 'March 8, 2025 • 2:00 PM', size: 10, fill: '#2B4257', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 345, text: 'Baby Dreams Venue', size: 9, fill: '#A5C8E4', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 380, text: 'RSVP by March 1st', size: 8, fill: '#5B9BD5', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#F0F8FF' },
      { type: 'circle', left: 60, top: 40, radius: 30, fill: '#A5C8E4', opacity: 0.5 },
      { type: 'circle', left: 460, top: 60, radius: 25, fill: '#5B9BD5', opacity: 0.5 },
      { type: 'text', left: 300, top: 100, text: 'It\'s a Boy!', fontSize: 28, fontFamily: 'Dancing Script', fill: '#5B9BD5', originX: 'center' },
      { type: 'text', left: 300, top: 170, text: '👶', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 260, text: 'Please join us for a', fontSize: 20, fontFamily: 'Lato', fill: '#2B4257', originX: 'center' },
      { type: 'text', left: 300, top: 330, text: 'BABY SHOWER', fontSize: 40, fontFamily: 'Playfair Display', fill: '#5B9BD5', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'honoring', fontSize: 20, fontFamily: 'Lato', fill: '#2B4257', originX: 'center' },
      { type: 'text', left: 300, top: 460, text: 'Emily Johnson', fontSize: 36, fontFamily: 'Playfair Display', fill: '#2B4257', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 560, text: 'March 8, 2025 • 2:00 PM', fontSize: 22, fontFamily: 'Lato', fill: '#2B4257', originX: 'center' },
      { type: 'text', left: 300, top: 620, text: 'Baby Dreams Venue', fontSize: 18, fontFamily: 'Lato', fill: '#A5C8E4', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'RSVP by March 1st', fontSize: 16, fontFamily: 'Lato', fill: '#5B9BD5', originX: 'center' },
    ], '#F0F8FF'),
  },
  {
    id: 'en-babyshower-girl',
    name: {
      ar: 'استقبال مولودة أنثى',
      en: 'Baby Girl Shower',
      fr: 'Baby Shower Fille',
      es: 'Baby Shower Niña',
    },
    eventType: 'baby_shower',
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
    previewSvg: createPreviewSvg('#FFF0F5', [
      { type: 'circle', props: { cx: 50, cy: 40, r: 15, fill: '#F8BBD9', opacity: 0.5 } },
      { type: 'circle', props: { cx: 250, cy: 50, r: 12, fill: '#E91E8C', opacity: 0.3 } },
      { type: 'text', props: { x: 150, y: 70, text: 'It\'s a Girl!', size: 12, fill: '#E91E8C', font: 'cursive' } },
      { type: 'text', props: { x: 150, y: 100, text: '👶', size: 28 } },
      { type: 'text', props: { x: 150, y: 145, text: 'Please join us for a', size: 9, fill: '#4A2040', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 180, text: 'BABY SHOWER', size: 18, fill: '#E91E8C', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 220, text: 'honoring', size: 9, fill: '#4A2040', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 255, text: 'Jessica Williams', size: 16, fill: '#4A2040', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 310, text: 'April 12, 2025 • 3:00 PM', size: 10, fill: '#4A2040', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 345, text: 'Pink Garden Café', size: 9, fill: '#F8BBD9', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 380, text: 'RSVP by April 5th', size: 8, fill: '#E91E8C', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFF0F5' },
      { type: 'circle', left: 60, top: 40, radius: 30, fill: '#F8BBD9', opacity: 0.5 },
      { type: 'circle', left: 460, top: 60, radius: 25, fill: '#E91E8C', opacity: 0.3 },
      { type: 'text', left: 300, top: 100, text: 'It\'s a Girl!', fontSize: 28, fontFamily: 'Dancing Script', fill: '#E91E8C', originX: 'center' },
      { type: 'text', left: 300, top: 170, text: '👶', fontSize: 56, originX: 'center' },
      { type: 'text', left: 300, top: 260, text: 'Please join us for a', fontSize: 20, fontFamily: 'Lato', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 330, text: 'BABY SHOWER', fontSize: 40, fontFamily: 'Playfair Display', fill: '#E91E8C', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 400, text: 'honoring', fontSize: 20, fontFamily: 'Lato', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 460, text: 'Jessica Williams', fontSize: 36, fontFamily: 'Playfair Display', fill: '#4A2040', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 560, text: 'April 12, 2025 • 3:00 PM', fontSize: 22, fontFamily: 'Lato', fill: '#4A2040', originX: 'center' },
      { type: 'text', left: 300, top: 620, text: 'Pink Garden Café', fontSize: 18, fontFamily: 'Lato', fill: '#F8BBD9', originX: 'center' },
      { type: 'text', left: 300, top: 700, text: 'RSVP by April 5th', fontSize: 16, fontFamily: 'Lato', fill: '#E91E8C', originX: 'center' },
    ], '#FFF0F5'),
  },
];

// ============================================
// CONFERENCE TEMPLATES
// ============================================

const conferenceTemplates: Template[] = [
  {
    id: 'en-conference-corporate',
    name: {
      ar: 'مؤتمر شركات',
      en: 'Corporate Conference',
      fr: 'Conférence Corporate',
      es: 'Conferencia Corporativa',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#0F172A',
      secondary: '#475569',
      background: '#FFFFFF',
      text: '#0F172A',
      accent: '#3B82F6',
    },
    style: 'modern',
    canvasSizeId: 'portrait-standard',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 70, fill: '#0F172A' } },
      { type: 'text', props: { x: 150, y: 30, text: 'ANNUAL', size: 8, fill: '#3B82F6', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 50, text: 'TECH SUMMIT 2025', size: 14, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 100, text: 'YOU ARE INVITED TO', size: 7, fill: '#475569', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 130, text: 'INNOVATION', size: 14, fill: '#0F172A', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 155, text: 'CONFERENCE', size: 14, fill: '#0F172A', font: 'sans-serif', weight: 'bold' } },
      { type: 'rect', props: { x: 120, y: 175, w: 60, h: 2, fill: '#3B82F6' } },
      { type: 'text', props: { x: 150, y: 210, text: 'Featuring speakers from', size: 8, fill: '#475569', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 230, text: 'Google • Microsoft • Amazon', size: 8, fill: '#0F172A', font: 'sans-serif', weight: 'bold' } },
      { type: 'rect', props: { x: 25, y: 260, w: 250, h: 60, fill: '#F8FAFC', stroke: '#E2E8F0', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 285, text: '📅 September 20-22, 2025', size: 9, fill: '#0F172A', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 305, text: '📍 Convention Center, SF', size: 8, fill: '#475569', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 350, text: 'Register at techsummit.com', size: 8, fill: '#3B82F6', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 800, fill: '#FFFFFF' },
      { type: 'rect', left: 0, top: 0, width: 600, height: 140, fill: '#0F172A' },
      { type: 'text', left: 300, top: 50, text: 'ANNUAL', fontSize: 16, fontFamily: 'Montserrat', fill: '#3B82F6', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 300, top: 100, text: 'TECH SUMMIT 2025', fontSize: 32, fontFamily: 'Poppins', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 200, text: 'YOU ARE CORDIALLY INVITED TO', fontSize: 14, fontFamily: 'Montserrat', fill: '#475569', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 300, top: 280, text: 'INNOVATION', fontSize: 36, fontFamily: 'Poppins', fill: '#0F172A', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 330, text: 'CONFERENCE', fontSize: 36, fontFamily: 'Poppins', fill: '#0F172A', fontWeight: 'bold', originX: 'center' },
      { type: 'rect', left: 240, top: 390, width: 120, height: 4, fill: '#3B82F6' },
      { type: 'text', left: 300, top: 450, text: 'Featuring speakers from', fontSize: 18, fontFamily: 'Lato', fill: '#475569', originX: 'center' },
      { type: 'text', left: 300, top: 490, text: 'Google • Microsoft • Amazon', fontSize: 18, fontFamily: 'Poppins', fill: '#0F172A', fontWeight: 'bold', originX: 'center' },
      { type: 'rect', left: 50, top: 550, width: 500, height: 120, fill: '#F8FAFC', stroke: '#E2E8F0', strokeWidth: 2 },
      { type: 'text', left: 300, top: 590, text: '📅 September 20-22, 2025', fontSize: 20, fontFamily: 'Lato', fill: '#0F172A', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 300, top: 630, text: '📍 Convention Center, San Francisco', fontSize: 16, fontFamily: 'Lato', fill: '#475569', originX: 'center' },
      { type: 'text', left: 300, top: 730, text: 'Register now at techsummit.com', fontSize: 18, fontFamily: 'Lato', fill: '#3B82F6', originX: 'center' },
    ], '#FFFFFF'),
  },
];

// ============================================
// INSTAGRAM STORY TEMPLATES (1080x1920)
// ============================================

const storyTemplates: Template[] = [
  // Arabic Wedding Story
  {
    id: 'ar-wedding-story-gold',
    name: {
      ar: 'ستوري زفاف ذهبي',
      en: 'Wedding Story Gold (Arabic)',
      fr: 'Story Mariage Or (Arabe)',
      es: 'Historia Boda Oro (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#D4AF37',
      secondary: '#8B7355',
      background: '#1C1C1C',
      text: '#FFFFFF',
      accent: '#E8D5B7',
    },
    style: 'luxury',
    canvasSizeId: 'instagram-story',
    previewSvg: createPreviewSvg('#1C1C1C', [
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 360, fill: 'none', stroke: '#D4AF37', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 80, text: 'بِسْمِ اللَّهِ', size: 12, fill: '#D4AF37', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 140, text: 'دعوة زفاف', size: 22, fill: '#FFFFFF', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 170, x2: 220, y2: 170, stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 210, text: 'فاطمة', size: 28, fill: '#D4AF37', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 245, text: 'و', size: 16, fill: '#FFFFFF', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 280, text: 'محمد', size: 28, fill: '#D4AF37', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 340, text: 'الجمعة ٢٠ مارس ٢٠٢٥', size: 10, fill: '#E8D5B7', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 370, text: 'فندق الريتز كارلتون', size: 9, fill: '#8B7355', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#1C1C1C' },
      { type: 'rect', left: 40, top: 40, width: 1000, height: 1840, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 4 },
      { type: 'rect', left: 60, top: 60, width: 960, height: 1800, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 540, top: 200, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 32, fontFamily: 'Amiri', fill: '#D4AF37', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 400, text: 'دعوة زفاف', fontSize: 72, fontFamily: 'El Messiri', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 340, y1: 520, x2: 740, y2: 520, stroke: '#D4AF37', strokeWidth: 3 },
      { type: 'text', left: 540, top: 650, text: 'فاطمة', fontSize: 96, fontFamily: 'Aref Ruqaa', fill: '#D4AF37', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 780, text: 'و', fontSize: 48, fontFamily: 'Amiri', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 540, top: 900, text: 'محمد', fontSize: 96, fontFamily: 'Aref Ruqaa', fill: '#D4AF37', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1100, text: 'يتشرفان بدعوتكم لحضور حفل زفافهما', fontSize: 36, fontFamily: 'Cairo', fill: '#E8D5B7', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1300, text: 'الجمعة ٢٠ مارس ٢٠٢٥', fontSize: 40, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1400, text: 'الساعة الثامنة مساءً', fontSize: 32, fontFamily: 'Cairo', fill: '#E8D5B7', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1600, text: 'فندق الريتز كارلتون - جدة', fontSize: 28, fontFamily: 'Cairo', fill: '#8B7355', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1750, text: 'Swipe Up للتفاصيل', fontSize: 24, fontFamily: 'Cairo', fill: '#D4AF37', originX: 'center' },
    ], '#1C1C1C'),
  },
  // English Wedding Story
  {
    id: 'en-wedding-story-minimal',
    name: {
      ar: 'ستوري زفاف بسيط',
      en: 'Minimal Wedding Story',
      fr: 'Story Mariage Minimal',
      es: 'Historia Boda Minimal',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#2D3436',
      secondary: '#636E72',
      background: '#FFFFFF',
      text: '#2D3436',
      accent: '#DFE6E9',
    },
    style: 'minimalist',
    canvasSizeId: 'instagram-story',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'text', props: { x: 150, y: 60, text: 'SAVE THE DATE', size: 8, fill: '#636E72', font: 'sans-serif' } },
      { type: 'line', props: { x1: 100, y1: 80, x2: 200, y2: 80, stroke: '#2D3436', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 140, text: 'EMMA', size: 28, fill: '#2D3436', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 175, text: '&', size: 20, fill: '#636E72', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 215, text: 'JAMES', size: 28, fill: '#2D3436', font: 'serif', weight: 'bold' } },
      { type: 'line', props: { x1: 100, y1: 250, x2: 200, y2: 250, stroke: '#2D3436', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 290, text: 'JUNE 15, 2025', size: 12, fill: '#2D3436', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 320, text: 'THE GRAND BALLROOM', size: 9, fill: '#636E72', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 370, text: 'Swipe Up to RSVP', size: 8, fill: '#2D3436', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#FFFFFF' },
      { type: 'text', left: 540, top: 200, text: 'SAVE THE DATE', fontSize: 24, fontFamily: 'Montserrat', fill: '#636E72', originX: 'center', charSpacing: 400 },
      { type: 'line', x1: 390, y1: 280, x2: 690, y2: 280, stroke: '#2D3436', strokeWidth: 2 },
      { type: 'text', left: 540, top: 500, text: 'EMMA', fontSize: 120, fontFamily: 'Playfair Display', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 650, text: '&', fontSize: 72, fontFamily: 'Great Vibes', fill: '#636E72', originX: 'center' },
      { type: 'text', left: 540, top: 800, text: 'JAMES', fontSize: 120, fontFamily: 'Playfair Display', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 390, y1: 950, x2: 690, y2: 950, stroke: '#2D3436', strokeWidth: 2 },
      { type: 'text', left: 540, top: 1100, text: 'JUNE 15, 2025', fontSize: 48, fontFamily: 'Montserrat', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 1200, text: 'THE GRAND BALLROOM', fontSize: 28, fontFamily: 'Montserrat', fill: '#636E72', originX: 'center' },
      { type: 'text', left: 540, top: 1250, text: 'NEW YORK CITY', fontSize: 24, fontFamily: 'Montserrat', fill: '#636E72', originX: 'center' },
      { type: 'text', left: 540, top: 1700, text: 'Swipe Up to RSVP', fontSize: 28, fontFamily: 'Montserrat', fill: '#2D3436', originX: 'center' },
    ], '#FFFFFF'),
  },
  // Birthday Story
  {
    id: 'en-birthday-story-fun',
    name: {
      ar: 'ستوري عيد ميلاد',
      en: 'Fun Birthday Story',
      fr: 'Story Anniversaire Fun',
      es: 'Historia Cumpleanos Divertido',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      background: '#FFE66D',
      text: '#2D3436',
      accent: '#FF8E53',
    },
    style: 'playful',
    canvasSizeId: 'instagram-story',
    previewSvg: createPreviewSvg('#FFE66D', [
      { type: 'circle', props: { cx: 50, cy: 50, r: 20, fill: '#FF6B6B', opacity: 0.7 } },
      { type: 'circle', props: { cx: 250, cy: 80, r: 15, fill: '#4ECDC4', opacity: 0.7 } },
      { type: 'circle', props: { cx: 70, cy: 320, r: 25, fill: '#FF8E53', opacity: 0.5 } },
      { type: 'text', props: { x: 150, y: 100, text: 'YOU ARE INVITED!', size: 10, fill: '#2D3436', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 160, text: 'EMMA', size: 32, fill: '#FF6B6B', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 200, text: 'is turning', size: 12, fill: '#2D3436', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 260, text: '21', size: 48, fill: '#4ECDC4', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 320, text: 'March 10, 2025 @ 7PM', size: 10, fill: '#2D3436', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 370, text: 'Tap for details!', size: 9, fill: '#FF6B6B', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#FFE66D' },
      { type: 'circle', left: 80, top: 100, radius: 60, fill: '#FF6B6B', opacity: 0.7 },
      { type: 'circle', left: 900, top: 200, radius: 80, fill: '#4ECDC4', opacity: 0.7 },
      { type: 'circle', left: 100, top: 1500, radius: 100, fill: '#FF8E53', opacity: 0.5 },
      { type: 'circle', left: 800, top: 1600, radius: 70, fill: '#FF6B6B', opacity: 0.5 },
      { type: 'text', left: 540, top: 300, text: 'YOU ARE INVITED!', fontSize: 36, fontFamily: 'Poppins', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 550, text: 'EMMA', fontSize: 120, fontFamily: 'Poppins', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 700, text: 'is turning', fontSize: 40, fontFamily: 'Poppins', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 540, top: 900, text: '21', fontSize: 200, fontFamily: 'Poppins', fill: '#4ECDC4', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 1200, text: 'March 10, 2025', fontSize: 48, fontFamily: 'Poppins', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 1280, text: '7:00 PM', fontSize: 36, fontFamily: 'Poppins', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 540, top: 1400, text: 'The Rooftop Garden', fontSize: 32, fontFamily: 'Poppins', fill: '#FF8E53', originX: 'center' },
      { type: 'text', left: 540, top: 1700, text: 'Tap for details!', fontSize: 32, fontFamily: 'Poppins', fill: '#FF6B6B', originX: 'center' },
    ], '#FFE66D'),
  },
  // Arabic Birthday Story
  {
    id: 'ar-birthday-story-colorful',
    name: {
      ar: 'ستوري عيد ميلاد ملون',
      en: 'Colorful Birthday Story (Arabic)',
      fr: 'Story Anniversaire Colore (Arabe)',
      es: 'Historia Cumpleanos Colorido (Arabe)',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#E91E63',
      secondary: '#9C27B0',
      background: '#FCE4EC',
      text: '#4A148C',
      accent: '#FF4081',
    },
    style: 'playful',
    canvasSizeId: 'instagram-story',
    previewSvg: createPreviewSvg('#FCE4EC', [
      { type: 'circle', props: { cx: 60, cy: 60, r: 25, fill: '#E91E63', opacity: 0.6 } },
      { type: 'circle', props: { cx: 240, cy: 100, r: 18, fill: '#9C27B0', opacity: 0.6 } },
      { type: 'text', props: { x: 150, y: 100, text: 'دعوة حفل', size: 14, fill: '#4A148C', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 160, text: 'عيد ميلاد', size: 22, fill: '#E91E63', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 220, text: 'ليلى', size: 32, fill: '#4A148C', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 280, text: '10', size: 48, fill: '#FF4081', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 320, text: 'سنوات', size: 14, fill: '#9C27B0', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 370, text: 'اسحب للأعلى للتفاصيل', size: 9, fill: '#E91E63', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#FCE4EC' },
      { type: 'circle', left: 100, top: 100, radius: 80, fill: '#E91E63', opacity: 0.6 },
      { type: 'circle', left: 850, top: 200, radius: 60, fill: '#9C27B0', opacity: 0.6 },
      { type: 'circle', left: 150, top: 1500, radius: 90, fill: '#FF4081', opacity: 0.4 },
      { type: 'text', left: 540, top: 350, text: 'دعوة حفل', fontSize: 48, fontFamily: 'Cairo', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 500, text: 'عيد ميلاد', fontSize: 80, fontFamily: 'El Messiri', fill: '#E91E63', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 700, text: 'ليلى', fontSize: 120, fontFamily: 'Aref Ruqaa', fill: '#4A148C', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 950, text: '10', fontSize: 180, fontFamily: 'Poppins', fill: '#FF4081', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 1150, text: 'سنوات', fontSize: 48, fontFamily: 'Cairo', fill: '#9C27B0', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1350, text: 'السبت ١٥ مارس ٢٠٢٥', fontSize: 40, fontFamily: 'Cairo', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1430, text: 'الساعة الخامسة عصراً', fontSize: 32, fontFamily: 'Cairo', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1700, text: 'اسحب للأعلى للتفاصيل', fontSize: 28, fontFamily: 'Cairo', fill: '#E91E63', originX: 'center', direction: 'rtl' },
    ], '#FCE4EC'),
  },
];

// ============================================
// SQUARE TEMPLATES (1080x1080 Instagram Post)
// ============================================

const squareTemplates: Template[] = [
  // Arabic Wedding Square
  {
    id: 'ar-wedding-square-floral',
    name: {
      ar: 'زفاف مربع ورود',
      en: 'Floral Wedding Square (Arabic)',
      fr: 'Carre Mariage Floral (Arabe)',
      es: 'Cuadrado Boda Floral (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#C48B9F',
      secondary: '#D4A574',
      background: '#FDF6F0',
      text: '#5D4037',
      accent: '#E8C4C4',
    },
    style: 'floral',
    canvasSizeId: 'instagram-post',
    previewSvg: createPreviewSvg('#FDF6F0', [
      { type: 'circle', props: { cx: 40, cy: 40, r: 15, fill: '#E8C4C4', opacity: 0.5 } },
      { type: 'circle', props: { cx: 260, cy: 50, r: 12, fill: '#C48B9F', opacity: 0.4 } },
      { type: 'circle', props: { cx: 50, cy: 350, r: 18, fill: '#D4A574', opacity: 0.4 } },
      { type: 'circle', props: { cx: 250, cy: 360, r: 14, fill: '#E8C4C4', opacity: 0.5 } },
      { type: 'rect', props: { x: 30, y: 80, w: 240, h: 240, fill: 'none', stroke: '#C48B9F', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 130, text: 'دعوة زفاف', size: 16, fill: '#C48B9F', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: 'منى و علي', size: 20, fill: '#5D4037', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 210, x2: 220, y2: 210, stroke: '#D4A574', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 250, text: '١٥ أبريل ٢٠٢٥', size: 12, fill: '#5D4037', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 280, text: 'قصر الورود', size: 10, fill: '#C48B9F', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#FDF6F0' },
      { type: 'circle', left: 60, top: 60, radius: 50, fill: '#E8C4C4', opacity: 0.5 },
      { type: 'circle', left: 920, top: 80, radius: 40, fill: '#C48B9F', opacity: 0.4 },
      { type: 'circle', left: 80, top: 920, radius: 60, fill: '#D4A574', opacity: 0.4 },
      { type: 'circle', left: 900, top: 940, radius: 45, fill: '#E8C4C4', opacity: 0.5 },
      { type: 'rect', left: 100, top: 100, width: 880, height: 880, fill: 'transparent', stroke: '#C48B9F', strokeWidth: 3 },
      { type: 'text', left: 540, top: 250, text: 'دعوة زفاف', fontSize: 56, fontFamily: 'El Messiri', fill: '#C48B9F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 420, text: 'منى', fontSize: 80, fontFamily: 'Aref Ruqaa', fill: '#5D4037', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 520, text: 'و', fontSize: 48, fontFamily: 'Amiri', fill: '#D4A574', originX: 'center' },
      { type: 'text', left: 540, top: 620, text: 'علي', fontSize: 80, fontFamily: 'Aref Ruqaa', fill: '#5D4037', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 340, y1: 720, x2: 740, y2: 720, stroke: '#D4A574', strokeWidth: 2 },
      { type: 'text', left: 540, top: 800, text: '١٥ أبريل ٢٠٢٥', fontSize: 36, fontFamily: 'Cairo', fill: '#5D4037', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 880, text: 'قصر الورود - دبي', fontSize: 28, fontFamily: 'Cairo', fill: '#C48B9F', originX: 'center', direction: 'rtl' },
    ], '#FDF6F0'),
  },
  // English Wedding Square
  {
    id: 'en-wedding-square-modern',
    name: {
      ar: 'زفاف مربع عصري',
      en: 'Modern Wedding Square',
      fr: 'Carre Mariage Moderne',
      es: 'Cuadrado Boda Moderno',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#1A1A2E',
      secondary: '#16213E',
      background: '#EAEAEA',
      text: '#1A1A2E',
      accent: '#E94560',
    },
    style: 'modern',
    canvasSizeId: 'instagram-post',
    previewSvg: createPreviewSvg('#EAEAEA', [
      { type: 'rect', props: { x: 0, y: 0, w: 150, h: 200, fill: '#1A1A2E' } },
      { type: 'rect', props: { x: 150, y: 200, w: 150, h: 200, fill: '#1A1A2E' } },
      { type: 'text', props: { x: 75, y: 60, text: 'SARAH', size: 18, fill: '#EAEAEA', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 75, y: 100, text: '&', size: 14, fill: '#E94560', font: 'serif' } },
      { type: 'text', props: { x: 75, y: 140, text: 'DAVID', size: 18, fill: '#EAEAEA', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 225, y: 250, text: 'WEDDING', size: 12, fill: '#EAEAEA', font: 'sans-serif' } },
      { type: 'text', props: { x: 225, y: 280, text: '05.20.25', size: 14, fill: '#E94560', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 225, y: 320, text: 'THE PLAZA', size: 10, fill: '#EAEAEA', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#EAEAEA' },
      { type: 'rect', left: 0, top: 0, width: 540, height: 540, fill: '#1A1A2E' },
      { type: 'rect', left: 540, top: 540, width: 540, height: 540, fill: '#1A1A2E' },
      { type: 'text', left: 270, top: 150, text: 'SARAH', fontSize: 72, fontFamily: 'Montserrat', fill: '#EAEAEA', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 270, top: 260, text: '&', fontSize: 56, fontFamily: 'Great Vibes', fill: '#E94560', originX: 'center' },
      { type: 'text', left: 270, top: 370, text: 'DAVID', fontSize: 72, fontFamily: 'Montserrat', fill: '#EAEAEA', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 810, top: 650, text: 'WEDDING', fontSize: 36, fontFamily: 'Montserrat', fill: '#EAEAEA', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 810, top: 750, text: '05.20.2025', fontSize: 48, fontFamily: 'Montserrat', fill: '#E94560', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 810, top: 850, text: 'THE PLAZA HOTEL', fontSize: 28, fontFamily: 'Montserrat', fill: '#EAEAEA', originX: 'center' },
      { type: 'text', left: 810, top: 900, text: 'NEW YORK', fontSize: 24, fontFamily: 'Montserrat', fill: '#EAEAEA', originX: 'center' },
    ], '#EAEAEA'),
  },
  // Birthday Square
  {
    id: 'en-birthday-square-neon',
    name: {
      ar: 'عيد ميلاد مربع نيون',
      en: 'Neon Birthday Square',
      fr: 'Carre Anniversaire Neon',
      es: 'Cuadrado Cumpleanos Neon',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#FF00FF',
      secondary: '#00FFFF',
      background: '#0D0D0D',
      text: '#FFFFFF',
      accent: '#FFFF00',
    },
    style: 'modern',
    canvasSizeId: 'instagram-post',
    previewSvg: createPreviewSvg('#0D0D0D', [
      { type: 'rect', props: { x: 30, y: 30, w: 240, h: 340, fill: 'none', stroke: '#FF00FF', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 80, text: 'PARTY TIME', size: 12, fill: '#00FFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 150, text: 'ALEX', size: 32, fill: '#FF00FF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 190, text: 'turns', size: 12, fill: '#FFFFFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 250, text: '30', size: 48, fill: '#FFFF00', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 320, text: 'SAT MAR 22 • 9PM', size: 10, fill: '#00FFFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 350, text: 'CLUB NEON', size: 9, fill: '#FF00FF', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#0D0D0D' },
      { type: 'rect', left: 60, top: 60, width: 960, height: 960, fill: 'transparent', stroke: '#FF00FF', strokeWidth: 4 },
      { type: 'rect', left: 80, top: 80, width: 920, height: 920, fill: 'transparent', stroke: '#00FFFF', strokeWidth: 2 },
      { type: 'text', left: 540, top: 180, text: 'PARTY TIME', fontSize: 40, fontFamily: 'Poppins', fill: '#00FFFF', fontWeight: 'bold', originX: 'center', charSpacing: 400 },
      { type: 'text', left: 540, top: 350, text: 'ALEX', fontSize: 120, fontFamily: 'Poppins', fill: '#FF00FF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 480, text: 'turns', fontSize: 36, fontFamily: 'Poppins', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 540, top: 650, text: '30', fontSize: 180, fontFamily: 'Poppins', fill: '#FFFF00', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 850, text: 'SAT MAR 22 • 9PM', fontSize: 36, fontFamily: 'Poppins', fill: '#00FFFF', originX: 'center' },
      { type: 'text', left: 540, top: 940, text: 'CLUB NEON', fontSize: 32, fontFamily: 'Poppins', fill: '#FF00FF', originX: 'center' },
    ], '#0D0D0D'),
  },
  // Eid Square
  {
    id: 'ar-eid-square-elegant',
    name: {
      ar: 'عيد مربع أنيق',
      en: 'Elegant Eid Square (Arabic)',
      fr: 'Carre Eid Elegant (Arabe)',
      es: 'Cuadrado Eid Elegante (Arabe)',
    },
    eventType: 'eid',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#1B5E20',
      secondary: '#FFD700',
      background: '#F5F5DC',
      text: '#1B5E20',
      accent: '#8BC34A',
    },
    style: 'traditional',
    canvasSizeId: 'instagram-post',
    previewSvg: createPreviewSvg('#F5F5DC', [
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 360, fill: 'none', stroke: '#1B5E20', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 100, text: 'عيد مبارك', size: 24, fill: '#1B5E20', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 130, x2: 220, y2: 130, stroke: '#FFD700', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 180, text: 'تقبل الله منا ومنكم', size: 12, fill: '#1B5E20', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 220, text: 'صالح الأعمال', size: 12, fill: '#1B5E20', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 300, text: 'عائلة الأحمد', size: 14, fill: '#FFD700', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 350, text: '١ شوال ١٤٤٦', size: 10, fill: '#8BC34A', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1080, fill: '#F5F5DC' },
      { type: 'rect', left: 50, top: 50, width: 980, height: 980, fill: 'transparent', stroke: '#1B5E20', strokeWidth: 4 },
      { type: 'rect', left: 70, top: 70, width: 940, height: 940, fill: 'transparent', stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 540, top: 250, text: 'عيد مبارك', fontSize: 100, fontFamily: 'El Messiri', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 290, y1: 380, x2: 790, y2: 380, stroke: '#FFD700', strokeWidth: 4 },
      { type: 'text', left: 540, top: 500, text: 'تقبل الله منا ومنكم', fontSize: 48, fontFamily: 'Amiri', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 600, text: 'صالح الأعمال', fontSize: 48, fontFamily: 'Amiri', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 800, text: 'عائلة الأحمد', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#FFD700', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 920, text: '١ شوال ١٤٤٦ هـ', fontSize: 32, fontFamily: 'Cairo', fill: '#8BC34A', originX: 'center', direction: 'rtl' },
    ], '#F5F5DC'),
  },
];

// ============================================
// LANDSCAPE TEMPLATES (800x600)
// ============================================

// ============================================
// PORTRAIT VARIANT TEMPLATES
// ============================================

const portraitVariantTemplates: Template[] = [
  // Portrait A4
  {
    id: 'ar-wedding-portrait-a4-classic',
    name: {
      ar: 'زفاف A4 كلاسيكي',
      en: 'Classic Wedding A4 (Arabic)',
      fr: 'Mariage Classique A4 (Arabe)',
      es: 'Boda Clasica A4 (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#8B4513',
      secondary: '#D2691E',
      background: '#FFF8DC',
      text: '#2F1810',
      accent: '#DAA520',
    },
    style: 'classic',
    canvasSizeId: 'portrait-a4',
    previewSvg: createPreviewSvg('#FFF8DC', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#8B4513', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 80, text: 'بطاقة دعوة', size: 16, fill: '#8B4513', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 140, text: 'فاطمة', size: 24, fill: '#2F1810', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 170, text: '&', size: 18, fill: '#DAA520' } },
      { type: 'text', props: { x: 150, y: 200, text: 'عمر', size: 24, fill: '#2F1810', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 230, x2: 220, y2: 230, stroke: '#D2691E', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 280, text: '٢٠ يونيو ٢٠٢٥', size: 12, fill: '#2F1810', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 595, height: 842, fill: '#FFF8DC' },
      { type: 'rect', left: 30, top: 30, width: 535, height: 782, fill: 'transparent', stroke: '#8B4513', strokeWidth: 3 },
      { type: 'text', left: 297, top: 150, text: 'بطاقة دعوة زفاف', fontSize: 36, fontFamily: 'El Messiri', fill: '#8B4513', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 297, top: 300, text: 'فاطمة', fontSize: 64, fontFamily: 'Aref Ruqaa', fill: '#2F1810', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 297, top: 380, text: '&', fontSize: 48, fontFamily: 'Great Vibes', fill: '#DAA520', originX: 'center' },
      { type: 'text', left: 297, top: 460, text: 'عمر', fontSize: 64, fontFamily: 'Aref Ruqaa', fill: '#2F1810', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 150, y1: 540, x2: 445, y2: 540, stroke: '#D2691E', strokeWidth: 2 },
      { type: 'text', left: 297, top: 600, text: 'يتشرفان بدعوتكم', fontSize: 24, fontFamily: 'Cairo', fill: '#8B4513', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 297, top: 680, text: '٢٠ يونيو ٢٠٢٥', fontSize: 28, fontFamily: 'Cairo', fill: '#2F1810', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 297, top: 750, text: 'فندق الريتز كارلتون', fontSize: 22, fontFamily: 'Cairo', fill: '#D2691E', originX: 'center', direction: 'rtl' },
    ], '#FFF8DC'),
  },
  {
    id: 'en-birthday-portrait-a4-fun',
    name: {
      ar: 'عيد ميلاد A4 ملون',
      en: 'Fun Birthday A4',
      fr: 'Anniversaire Fun A4',
      es: 'Cumpleanos Divertido A4',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      background: '#FFFFFF',
      text: '#2D3436',
      accent: '#FFE66D',
    },
    style: 'playful',
    canvasSizeId: 'portrait-a4',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'circle', props: { cx: 50, cy: 50, r: 25, fill: '#FF6B6B', opacity: 0.7 } },
      { type: 'circle', props: { cx: 250, cy: 70, r: 20, fill: '#4ECDC4', opacity: 0.7 } },
      { type: 'circle', props: { cx: 30, cy: 350, r: 30, fill: '#FFE66D', opacity: 0.7 } },
      { type: 'text', props: { x: 150, y: 130, text: "LET'S PARTY!", size: 18, fill: '#FF6B6B', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 200, text: 'EMMA', size: 28, fill: '#2D3436', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 240, text: 'turns 10!', size: 16, fill: '#4ECDC4', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 595, height: 842, fill: '#FFFFFF' },
      { type: 'circle', left: 50, top: 50, radius: 60, fill: '#FF6B6B', opacity: 0.7 },
      { type: 'circle', left: 450, top: 80, radius: 50, fill: '#4ECDC4', opacity: 0.7 },
      { type: 'circle', left: 20, top: 700, radius: 70, fill: '#FFE66D', opacity: 0.7 },
      { type: 'circle', left: 480, top: 650, radius: 40, fill: '#FF6B6B', opacity: 0.5 },
      { type: 'text', left: 297, top: 200, text: "LET'S PARTY!", fontSize: 48, fontFamily: 'Poppins', fill: '#FF6B6B', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 297, top: 350, text: 'EMMA', fontSize: 72, fontFamily: 'Poppins', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 297, top: 440, text: 'turns 10!', fontSize: 36, fontFamily: 'Poppins', fill: '#4ECDC4', originX: 'center' },
      { type: 'text', left: 297, top: 550, text: 'Saturday, May 15th at 3 PM', fontSize: 24, fontFamily: 'Poppins', fill: '#2D3436', originX: 'center' },
      { type: 'text', left: 297, top: 620, text: 'Sunshine Party Hall', fontSize: 22, fontFamily: 'Poppins', fill: '#FF6B6B', originX: 'center' },
    ], '#FFFFFF'),
  },
  // Portrait A5
  {
    id: 'ar-eid-portrait-a5-elegant',
    name: {
      ar: 'عيد A5 أنيق',
      en: 'Elegant Eid A5 (Arabic)',
      fr: 'Eid Elegant A5 (Arabe)',
      es: 'Eid Elegante A5 (Arabe)',
    },
    eventType: 'eid',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#1B5E20',
      secondary: '#4CAF50',
      background: '#E8F5E9',
      text: '#1B5E20',
      accent: '#FFD700',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-a5',
    previewSvg: createPreviewSvg('#E8F5E9', [
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 360, fill: 'none', stroke: '#1B5E20', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 80, text: '☪', size: 30, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 140, text: 'عيد مبارك', size: 24, fill: '#1B5E20', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 200, text: 'كل عام وأنتم بخير', size: 12, fill: '#4CAF50', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 240, x2: 220, y2: 240, stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 300, text: 'عائلة الأحمد', size: 14, fill: '#1B5E20', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 420, height: 595, fill: '#E8F5E9' },
      { type: 'rect', left: 20, top: 20, width: 380, height: 555, fill: 'transparent', stroke: '#1B5E20', strokeWidth: 3 },
      { type: 'text', left: 210, top: 100, text: '☪', fontSize: 60, fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 210, top: 200, text: 'عيد مبارك', fontSize: 48, fontFamily: 'El Messiri', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 210, top: 290, text: 'كل عام وأنتم بخير', fontSize: 28, fontFamily: 'Cairo', fill: '#4CAF50', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 100, y1: 350, x2: 320, y2: 350, stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 210, top: 420, text: 'تتقدم عائلة الأحمد', fontSize: 22, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 210, top: 470, text: 'بأحر التهاني بمناسبة العيد', fontSize: 20, fontFamily: 'Cairo', fill: '#4CAF50', originX: 'center', direction: 'rtl' },
    ], '#E8F5E9'),
  },
  {
    id: 'en-graduation-portrait-a5-modern',
    name: {
      ar: 'تخرج A5 عصري',
      en: 'Modern Graduation A5',
      fr: 'Graduation Moderne A5',
      es: 'Graduacion Moderna A5',
    },
    eventType: 'graduation',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#1A237E',
      secondary: '#3F51B5',
      background: '#FFFFFF',
      text: '#1A237E',
      accent: '#FFD700',
    },
    style: 'modern',
    canvasSizeId: 'portrait-a5',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 60, fill: '#1A237E' } },
      { type: 'text', props: { x: 150, y: 38, text: '🎓', size: 24, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 110, text: 'CLASS OF 2025', size: 12, fill: '#3F51B5', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 160, text: 'MICHAEL', size: 24, fill: '#1A237E', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 200, text: 'JOHNSON', size: 20, fill: '#1A237E', font: 'sans-serif' } },
      { type: 'line', props: { x1: 80, y1: 230, x2: 220, y2: 230, stroke: '#FFD700', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 280, text: 'MBA, Harvard', size: 14, fill: '#3F51B5', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 420, height: 595, fill: '#FFFFFF' },
      { type: 'rect', left: 0, top: 0, width: 420, height: 80, fill: '#1A237E' },
      { type: 'text', left: 210, top: 50, text: '🎓', fontSize: 40, originX: 'center' },
      { type: 'text', left: 210, top: 140, text: 'CLASS OF 2025', fontSize: 24, fontFamily: 'Montserrat', fill: '#3F51B5', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 210, top: 220, text: 'MICHAEL', fontSize: 48, fontFamily: 'Montserrat', fill: '#1A237E', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 210, top: 280, text: 'JOHNSON', fontSize: 36, fontFamily: 'Montserrat', fill: '#1A237E', originX: 'center' },
      { type: 'line', x1: 100, y1: 330, x2: 320, y2: 330, stroke: '#FFD700', strokeWidth: 3 },
      { type: 'text', left: 210, top: 380, text: 'Master of Business Administration', fontSize: 18, fontFamily: 'Montserrat', fill: '#3F51B5', originX: 'center' },
      { type: 'text', left: 210, top: 420, text: 'Harvard Business School', fontSize: 16, fontFamily: 'Montserrat', fill: '#1A237E', originX: 'center' },
      { type: 'text', left: 210, top: 500, text: 'June 5, 2025 • 2:00 PM', fontSize: 20, fontFamily: 'Montserrat', fill: '#1A237E', originX: 'center' },
    ], '#FFFFFF'),
  },
  // Portrait Tall
  {
    id: 'ar-wedding-portrait-tall-luxury',
    name: {
      ar: 'زفاف طويل فاخر',
      en: 'Luxury Tall Wedding (Arabic)',
      fr: 'Mariage Luxe Haut (Arabe)',
      es: 'Boda Lujo Alta (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#C9A961',
      secondary: '#8B6914',
      background: '#1A1A1A',
      text: '#FFFFFF',
      accent: '#C9A961',
    },
    style: 'luxury',
    canvasSizeId: 'portrait-tall',
    previewSvg: createPreviewSvg('#1A1A1A', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#C9A961', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: '✦', size: 20, fill: '#C9A961' } },
      { type: 'text', props: { x: 150, y: 120, text: 'حفل زفاف', size: 16, fill: '#C9A961', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: 'ريم', size: 28, fill: '#FFFFFF', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 220, text: '&', size: 16, fill: '#C9A961' } },
      { type: 'text', props: { x: 150, y: 260, text: 'فيصل', size: 28, fill: '#FFFFFF', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 300, x2: 220, y2: 300, stroke: '#C9A961', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 350, text: '١٥ مارس ٢٠٢٥', size: 12, fill: '#C9A961', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 500, height: 900, fill: '#1A1A1A' },
      { type: 'rect', left: 25, top: 25, width: 450, height: 850, fill: 'transparent', stroke: '#C9A961', strokeWidth: 2 },
      { type: 'text', left: 250, top: 100, text: '✦', fontSize: 40, fill: '#C9A961', originX: 'center' },
      { type: 'text', left: 250, top: 200, text: 'حفل زفاف', fontSize: 36, fontFamily: 'El Messiri', fill: '#C9A961', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 320, text: 'ريم', fontSize: 72, fontFamily: 'Aref Ruqaa', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 420, text: '&', fontSize: 36, fontFamily: 'Great Vibes', fill: '#C9A961', originX: 'center' },
      { type: 'text', left: 250, top: 520, text: 'فيصل', fontSize: 72, fontFamily: 'Aref Ruqaa', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 150, y1: 600, x2: 350, y2: 600, stroke: '#C9A961', strokeWidth: 2 },
      { type: 'text', left: 250, top: 680, text: 'يتشرفان بدعوتكم', fontSize: 24, fontFamily: 'Cairo', fill: '#C9A961', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 750, text: '١٥ مارس ٢٠٢٥', fontSize: 28, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 820, text: 'فندق الفور سيزونز', fontSize: 22, fontFamily: 'Cairo', fill: '#C9A961', originX: 'center', direction: 'rtl' },
    ], '#1A1A1A'),
  },
  {
    id: 'en-engagement-portrait-tall-romantic',
    name: {
      ar: 'خطوبة طويلة رومانسية',
      en: 'Romantic Engagement Tall',
      fr: 'Fiancailles Romantique Haut',
      es: 'Compromiso Romantico Alto',
    },
    eventType: 'engagement',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#B76E79',
      secondary: '#E8B4B8',
      background: '#FFF5F5',
      text: '#4A2C2A',
      accent: '#D4A5A5',
    },
    style: 'elegant',
    canvasSizeId: 'portrait-tall',
    previewSvg: createPreviewSvg('#FFF5F5', [
      { type: 'circle', props: { cx: 50, cy: 50, r: 30, fill: '#E8B4B8', opacity: 0.5 } },
      { type: 'circle', props: { cx: 250, cy: 350, r: 25, fill: '#B76E79', opacity: 0.4 } },
      { type: 'text', props: { x: 150, y: 100, text: 'SHE SAID YES!', size: 14, fill: '#B76E79', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 170, text: 'Sophie', size: 26, fill: '#4A2C2A', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 210, text: '&', size: 18, fill: '#B76E79' } },
      { type: 'text', props: { x: 150, y: 250, text: 'James', size: 26, fill: '#4A2C2A', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 320, text: 'ARE ENGAGED', size: 12, fill: '#B76E79', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 500, height: 900, fill: '#FFF5F5' },
      { type: 'circle', left: 30, top: 50, radius: 80, fill: '#E8B4B8', opacity: 0.5 },
      { type: 'circle', left: 380, top: 750, radius: 60, fill: '#B76E79', opacity: 0.4 },
      { type: 'text', left: 250, top: 150, text: 'SHE SAID YES!', fontSize: 28, fontFamily: 'Montserrat', fill: '#B76E79', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 250, top: 300, text: 'Sophie', fontSize: 64, fontFamily: 'Great Vibes', fill: '#4A2C2A', originX: 'center' },
      { type: 'text', left: 250, top: 400, text: '&', fontSize: 48, fontFamily: 'Great Vibes', fill: '#B76E79', originX: 'center' },
      { type: 'text', left: 250, top: 500, text: 'James', fontSize: 64, fontFamily: 'Great Vibes', fill: '#4A2C2A', originX: 'center' },
      { type: 'line', x1: 150, y1: 580, x2: 350, y2: 580, stroke: '#D4A5A5', strokeWidth: 2 },
      { type: 'text', left: 250, top: 650, text: 'ARE ENGAGED', fontSize: 24, fontFamily: 'Montserrat', fill: '#B76E79', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 250, top: 750, text: 'Join us to celebrate', fontSize: 22, fontFamily: 'Montserrat', fill: '#4A2C2A', originX: 'center' },
      { type: 'text', left: 250, top: 800, text: 'March 20, 2025', fontSize: 26, fontFamily: 'Montserrat', fill: '#B76E79', originX: 'center' },
    ], '#FFF5F5'),
  },
  // Portrait Letter
  {
    id: 'en-conference-portrait-letter-corporate',
    name: {
      ar: 'مؤتمر Letter احترافي',
      en: 'Corporate Conference Letter',
      fr: 'Conference Corporative Letter',
      es: 'Conferencia Corporativa Letter',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#0F4C81',
      secondary: '#1976D2',
      background: '#FFFFFF',
      text: '#1A1A1A',
      accent: '#64B5F6',
    },
    style: 'modern',
    canvasSizeId: 'portrait-letter',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 70, fill: '#0F4C81' } },
      { type: 'text', props: { x: 150, y: 45, text: 'BUSINESS SUMMIT', size: 14, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 130, text: '2025', size: 36, fill: '#0F4C81', font: 'sans-serif', weight: 'bold' } },
      { type: 'line', props: { x1: 80, y1: 170, x2: 220, y2: 170, stroke: '#64B5F6', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 210, text: 'INNOVATION', size: 16, fill: '#1976D2', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 235, text: 'LEADERSHIP', size: 16, fill: '#1976D2', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 300, text: 'April 15-17', size: 12, fill: '#1A1A1A', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 612, height: 792, fill: '#FFFFFF' },
      { type: 'rect', left: 0, top: 0, width: 612, height: 120, fill: '#0F4C81' },
      { type: 'text', left: 306, top: 70, text: 'BUSINESS SUMMIT', fontSize: 32, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 306, top: 220, text: '2025', fontSize: 96, fontFamily: 'Montserrat', fill: '#0F4C81', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 180, y1: 300, x2: 432, y2: 300, stroke: '#64B5F6', strokeWidth: 4 },
      { type: 'text', left: 306, top: 380, text: 'INNOVATION • LEADERSHIP • GROWTH', fontSize: 22, fontFamily: 'Montserrat', fill: '#1976D2', originX: 'center' },
      { type: 'text', left: 306, top: 500, text: 'April 15-17, 2025', fontSize: 28, fontFamily: 'Montserrat', fill: '#1A1A1A', originX: 'center' },
      { type: 'text', left: 306, top: 560, text: 'New York Convention Center', fontSize: 22, fontFamily: 'Montserrat', fill: '#0F4C81', originX: 'center' },
      { type: 'text', left: 306, top: 680, text: 'Register at businesssummit.com', fontSize: 20, fontFamily: 'Montserrat', fill: '#64B5F6', originX: 'center' },
    ], '#FFFFFF'),
  },
  {
    id: 'ar-ramadan-portrait-letter-spiritual',
    name: {
      ar: 'رمضان Letter روحاني',
      en: 'Spiritual Ramadan Letter (Arabic)',
      fr: 'Ramadan Spirituel Letter (Arabe)',
      es: 'Ramadan Espiritual Letter (Arabe)',
    },
    eventType: 'ramadan',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#4A148C',
      secondary: '#7B1FA2',
      background: '#F3E5F5',
      text: '#4A148C',
      accent: '#FFD700',
    },
    style: 'traditional',
    canvasSizeId: 'portrait-letter',
    previewSvg: createPreviewSvg('#F3E5F5', [
      { type: 'text', props: { x: 150, y: 60, text: '☪', size: 30, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 120, text: 'رمضان كريم', size: 22, fill: '#4A148C', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 150, x2: 220, y2: 150, stroke: '#7B1FA2', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 200, text: 'دعوة إفطار', size: 16, fill: '#7B1FA2', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 280, text: 'عائلة السالم', size: 18, fill: '#4A148C', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 340, text: '١٥ رمضان ١٤٤٦', size: 12, fill: '#7B1FA2', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 612, height: 792, fill: '#F3E5F5' },
      { type: 'text', left: 306, top: 100, text: '☪', fontSize: 70, fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 306, top: 220, text: 'رمضان كريم', fontSize: 56, fontFamily: 'El Messiri', fill: '#4A148C', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 180, y1: 280, x2: 432, y2: 280, stroke: '#7B1FA2', strokeWidth: 2 },
      { type: 'text', left: 306, top: 350, text: 'دعوة إفطار رمضاني', fontSize: 32, fontFamily: 'Cairo', fill: '#7B1FA2', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 306, top: 450, text: 'تتشرف عائلة السالم', fontSize: 26, fontFamily: 'Cairo', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 306, top: 500, text: 'بدعوتكم لحضور إفطار رمضاني', fontSize: 24, fontFamily: 'Cairo', fill: '#7B1FA2', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 306, top: 600, text: '١٥ رمضان ١٤٤٦', fontSize: 28, fontFamily: 'Cairo', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 306, top: 660, text: 'بعد صلاة المغرب', fontSize: 22, fontFamily: 'Cairo', fill: '#7B1FA2', originX: 'center', direction: 'rtl' },
    ], '#F3E5F5'),
  },
];

// ============================================
// LANDSCAPE VARIANT TEMPLATES
// ============================================

const landscapeVariantTemplates: Template[] = [
  // Landscape Wide
  {
    id: 'en-wedding-landscape-wide-minimal',
    name: {
      ar: 'زفاف عريض بسيط',
      en: 'Minimal Wide Wedding',
      fr: 'Mariage Large Minimal',
      es: 'Boda Ancha Minima',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#2D3436',
      secondary: '#636E72',
      background: '#FFFFFF',
      text: '#2D3436',
      accent: '#DFE6E9',
    },
    style: 'minimalist',
    canvasSizeId: 'landscape-wide',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'text', props: { x: 80, y: 120, text: 'ANNA', size: 24, fill: '#2D3436', font: 'serif', weight: 'bold', anchor: 'start' } },
      { type: 'text', props: { x: 150, y: 120, text: '&', size: 18, fill: '#636E72' } },
      { type: 'text', props: { x: 220, y: 120, text: 'MARK', size: 24, fill: '#2D3436', font: 'serif', weight: 'bold', anchor: 'end' } },
      { type: 'line', props: { x1: 60, y1: 150, x2: 240, y2: 150, stroke: '#DFE6E9', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 180, text: 'JUNE 15, 2025', size: 10, fill: '#636E72', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 900, height: 500, fill: '#FFFFFF' },
      { type: 'text', left: 250, top: 200, text: 'ANNA', fontSize: 72, fontFamily: 'Playfair Display', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 450, top: 200, text: '&', fontSize: 48, fontFamily: 'Great Vibes', fill: '#636E72', originX: 'center' },
      { type: 'text', left: 650, top: 200, text: 'MARK', fontSize: 72, fontFamily: 'Playfair Display', fill: '#2D3436', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 150, y1: 280, x2: 750, y2: 280, stroke: '#DFE6E9', strokeWidth: 2 },
      { type: 'text', left: 450, top: 340, text: 'JUNE 15, 2025 • FIVE O\'CLOCK', fontSize: 22, fontFamily: 'Montserrat', fill: '#636E72', originX: 'center' },
      { type: 'text', left: 450, top: 400, text: 'THE GRAND BALLROOM', fontSize: 20, fontFamily: 'Montserrat', fill: '#2D3436', originX: 'center' },
    ], '#FFFFFF'),
  },
  {
    id: 'ar-birthday-landscape-wide-festive',
    name: {
      ar: 'عيد ميلاد عريض احتفالي',
      en: 'Festive Wide Birthday (Arabic)',
      fr: 'Anniversaire Large Festif (Arabe)',
      es: 'Cumpleanos Ancho Festivo (Arabe)',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#E91E63',
      secondary: '#9C27B0',
      background: '#FCE4EC',
      text: '#880E4F',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'landscape-wide',
    previewSvg: createPreviewSvg('#FCE4EC', [
      { type: 'circle', props: { cx: 40, cy: 40, r: 20, fill: '#E91E63', opacity: 0.6 } },
      { type: 'circle', props: { cx: 260, cy: 60, r: 15, fill: '#9C27B0', opacity: 0.5 } },
      { type: 'text', props: { x: 150, y: 80, text: '🎂', size: 30, fill: '#E91E63' } },
      { type: 'text', props: { x: 150, y: 130, text: 'عيد ميلاد سعيد', size: 18, fill: '#880E4F', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 170, text: 'ليلى', size: 26, fill: '#E91E63', font: 'serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 900, height: 500, fill: '#FCE4EC' },
      { type: 'circle', left: 50, top: 30, radius: 50, fill: '#E91E63', opacity: 0.6 },
      { type: 'circle', left: 780, top: 60, radius: 40, fill: '#9C27B0', opacity: 0.5 },
      { type: 'circle', left: 100, top: 380, radius: 35, fill: '#FFD700', opacity: 0.5 },
      { type: 'text', left: 450, top: 100, text: '🎂 🎈 🎁', fontSize: 50, originX: 'center' },
      { type: 'text', left: 450, top: 200, text: 'عيد ميلاد سعيد', fontSize: 48, fontFamily: 'El Messiri', fill: '#880E4F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 450, top: 300, text: 'ليلى', fontSize: 64, fontFamily: 'Aref Ruqaa', fill: '#E91E63', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 450, top: 400, text: 'السبت ٢٥ مايو - الساعة ٥ مساءً', fontSize: 24, fontFamily: 'Cairo', fill: '#880E4F', originX: 'center', direction: 'rtl' },
    ], '#FCE4EC'),
  },
  // Landscape A4
  {
    id: 'en-conference-landscape-a4-professional',
    name: {
      ar: 'مؤتمر A4 أفقي احترافي',
      en: 'Professional Conference A4 Landscape',
      fr: 'Conference Pro A4 Paysage',
      es: 'Conferencia Pro A4 Paisaje',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#263238',
      secondary: '#546E7A',
      background: '#ECEFF1',
      text: '#263238',
      accent: '#00BCD4',
    },
    style: 'modern',
    canvasSizeId: 'landscape-a4',
    previewSvg: createPreviewSvg('#ECEFF1', [
      { type: 'rect', props: { x: 0, y: 0, w: 80, h: 200, fill: '#263238' } },
      { type: 'text', props: { x: 40, y: 100, text: '2025', size: 14, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 180, y: 80, text: 'DESIGN', size: 22, fill: '#263238', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 180, y: 110, text: 'CONFERENCE', size: 16, fill: '#546E7A', font: 'sans-serif' } },
      { type: 'line', props: { x1: 100, y1: 130, x2: 260, y2: 130, stroke: '#00BCD4', strokeWidth: 2 } },
      { type: 'text', props: { x: 180, y: 160, text: 'May 10-12', size: 10, fill: '#263238', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 842, height: 595, fill: '#ECEFF1' },
      { type: 'rect', left: 0, top: 0, width: 140, height: 595, fill: '#263238' },
      { type: 'text', left: 70, top: 280, text: '2025', fontSize: 36, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center', angle: -90 },
      { type: 'text', left: 490, top: 180, text: 'DESIGN', fontSize: 72, fontFamily: 'Montserrat', fill: '#263238', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 490, top: 260, text: 'CONFERENCE', fontSize: 42, fontFamily: 'Montserrat', fill: '#546E7A', originX: 'center' },
      { type: 'line', x1: 200, y1: 320, x2: 780, y2: 320, stroke: '#00BCD4', strokeWidth: 4 },
      { type: 'text', left: 490, top: 390, text: 'CREATIVITY • INNOVATION • FUTURE', fontSize: 20, fontFamily: 'Montserrat', fill: '#263238', originX: 'center' },
      { type: 'text', left: 490, top: 470, text: 'May 10-12, 2025 • London', fontSize: 24, fontFamily: 'Montserrat', fill: '#546E7A', originX: 'center' },
    ], '#ECEFF1'),
  },
  {
    id: 'ar-wedding-landscape-a4-ornate',
    name: {
      ar: 'زفاف A4 أفقي مزخرف',
      en: 'Ornate Wedding A4 Landscape (Arabic)',
      fr: 'Mariage Orne A4 Paysage (Arabe)',
      es: 'Boda Ornamentada A4 Paisaje (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#6D4C41',
      secondary: '#8D6E63',
      background: '#EFEBE9',
      text: '#3E2723',
      accent: '#D4AF37',
    },
    style: 'traditional',
    canvasSizeId: 'landscape-a4',
    previewSvg: createPreviewSvg('#EFEBE9', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 170, fill: 'none', stroke: '#6D4C41', strokeWidth: 2 } },
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 160, fill: 'none', stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: 'بِسْمِ اللَّهِ', size: 10, fill: '#6D4C41', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 100, y: 100, text: 'مريم', size: 18, fill: '#3E2723', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 100, text: '❤', size: 12, fill: '#D4AF37' } },
      { type: 'text', props: { x: 200, y: 100, text: 'يوسف', size: 18, fill: '#3E2723', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 150, text: '١٢ أبريل ٢٠٢٥', size: 10, fill: '#8D6E63', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 842, height: 595, fill: '#EFEBE9' },
      { type: 'rect', left: 30, top: 30, width: 782, height: 535, fill: 'transparent', stroke: '#6D4C41', strokeWidth: 4 },
      { type: 'rect', left: 45, top: 45, width: 752, height: 505, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 421, top: 100, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 22, fontFamily: 'Amiri', fill: '#6D4C41', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 421, top: 180, text: 'حفل زفاف', fontSize: 42, fontFamily: 'El Messiri', fill: '#D4AF37', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 280, top: 280, text: 'مريم', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#3E2723', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 421, top: 280, text: '❤', fontSize: 36, fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 560, top: 280, text: 'يوسف', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#3E2723', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 250, y1: 370, x2: 592, y2: 370, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 421, top: 430, text: '١٢ أبريل ٢٠٢٥ - الساعة ٧ مساءً', fontSize: 24, fontFamily: 'Cairo', fill: '#3E2723', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 421, top: 490, text: 'فندق شيراتون - جدة', fontSize: 22, fontFamily: 'Cairo', fill: '#8D6E63', originX: 'center', direction: 'rtl' },
    ], '#EFEBE9'),
  },
  // Landscape 16:9
  {
    id: 'en-presentation-landscape-16x9-corporate',
    name: {
      ar: 'عرض 16:9 شركات',
      en: 'Corporate Presentation 16:9',
      fr: 'Presentation Corporate 16:9',
      es: 'Presentacion Corporativa 16:9',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#1565C0',
      secondary: '#42A5F5',
      background: '#E3F2FD',
      text: '#0D47A1',
      accent: '#FF6F00',
    },
    style: 'modern',
    canvasSizeId: 'landscape-16x9',
    previewSvg: createPreviewSvg('#E3F2FD', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 50, fill: '#1565C0' } },
      { type: 'text', props: { x: 150, y: 32, text: 'ANNUAL MEETING', size: 12, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 100, text: '2025', size: 40, fill: '#1565C0', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 140, text: 'FUTURE FORWARD', size: 14, fill: '#42A5F5', font: 'sans-serif' } },
      { type: 'circle', props: { cx: 270, cy: 170, r: 20, fill: '#FF6F00', opacity: 0.7 } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 960, height: 540, fill: '#E3F2FD' },
      { type: 'rect', left: 0, top: 0, width: 960, height: 80, fill: '#1565C0' },
      { type: 'text', left: 480, top: 50, text: 'ANNUAL MEETING 2025', fontSize: 28, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 480, top: 200, text: '2025', fontSize: 120, fontFamily: 'Montserrat', fill: '#1565C0', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 480, top: 320, text: 'FUTURE FORWARD', fontSize: 36, fontFamily: 'Montserrat', fill: '#42A5F5', originX: 'center', charSpacing: 300 },
      { type: 'line', x1: 300, y1: 380, x2: 660, y2: 380, stroke: '#FF6F00', strokeWidth: 4 },
      { type: 'text', left: 480, top: 440, text: 'March 25, 2025 • Virtual Event', fontSize: 22, fontFamily: 'Montserrat', fill: '#0D47A1', originX: 'center' },
      { type: 'circle', left: 850, top: 420, radius: 50, fill: '#FF6F00', opacity: 0.7 },
    ], '#E3F2FD'),
  },
  {
    id: 'ar-eid-landscape-16x9-celebration',
    name: {
      ar: 'عيد 16:9 احتفالي',
      en: 'Eid Celebration 16:9 (Arabic)',
      fr: 'Celebration Eid 16:9 (Arabe)',
      es: 'Celebracion Eid 16:9 (Arabe)',
    },
    eventType: 'eid',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#00695C',
      secondary: '#26A69A',
      background: '#E0F2F1',
      text: '#004D40',
      accent: '#FFD54F',
    },
    style: 'elegant',
    canvasSizeId: 'landscape-16x9',
    previewSvg: createPreviewSvg('#E0F2F1', [
      { type: 'text', props: { x: 150, y: 50, text: '☪', size: 30, fill: '#FFD54F' } },
      { type: 'text', props: { x: 150, y: 100, text: 'عيد مبارك', size: 24, fill: '#00695C', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 120, x2: 220, y2: 120, stroke: '#26A69A', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 155, text: 'كل عام وأنتم بخير', size: 12, fill: '#004D40', font: 'serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 960, height: 540, fill: '#E0F2F1' },
      { type: 'text', left: 480, top: 80, text: '☪', fontSize: 80, fill: '#FFD54F', originX: 'center' },
      { type: 'text', left: 480, top: 200, text: 'عيد مبارك', fontSize: 72, fontFamily: 'El Messiri', fill: '#00695C', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 300, y1: 280, x2: 660, y2: 280, stroke: '#26A69A', strokeWidth: 3 },
      { type: 'text', left: 480, top: 340, text: 'تقبل الله منا ومنكم', fontSize: 32, fontFamily: 'Cairo', fill: '#004D40', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 480, top: 420, text: 'كل عام وأنتم بخير', fontSize: 28, fontFamily: 'Cairo', fill: '#26A69A', originX: 'center', direction: 'rtl' },
    ], '#E0F2F1'),
  },
];

// ============================================
// SQUARE VARIANT TEMPLATES
// ============================================

const squareVariantTemplates: Template[] = [
  // Square Standard
  {
    id: 'ar-wedding-square-standard-elegant',
    name: {
      ar: 'زفاف مربع أنيق',
      en: 'Elegant Square Wedding (Arabic)',
      fr: 'Mariage Carre Elegant (Arabe)',
      es: 'Boda Cuadrada Elegante (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#5D4037',
      secondary: '#795548',
      background: '#FBE9E7',
      text: '#3E2723',
      accent: '#FFAB91',
    },
    style: 'elegant',
    canvasSizeId: 'square-standard',
    previewSvg: createPreviewSvg('#FBE9E7', [
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 260, fill: 'none', stroke: '#5D4037', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 80, text: 'دعوة زفاف', size: 16, fill: '#5D4037', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 130, text: 'هدى', size: 24, fill: '#3E2723', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 160, text: '♡', size: 16, fill: '#FFAB91' } },
      { type: 'text', props: { x: 150, y: 190, text: 'سعيد', size: 24, fill: '#3E2723', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 250, text: '٢٠ يوليو ٢٠٢٥', size: 10, fill: '#795548', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 700, height: 700, fill: '#FBE9E7' },
      { type: 'rect', left: 35, top: 35, width: 630, height: 630, fill: 'transparent', stroke: '#5D4037', strokeWidth: 4 },
      { type: 'text', left: 350, top: 120, text: 'دعوة زفاف', fontSize: 40, fontFamily: 'El Messiri', fill: '#5D4037', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 350, top: 250, text: 'هدى', fontSize: 64, fontFamily: 'Aref Ruqaa', fill: '#3E2723', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 350, top: 330, text: '♡', fontSize: 40, fill: '#FFAB91', originX: 'center' },
      { type: 'text', left: 350, top: 420, text: 'سعيد', fontSize: 64, fontFamily: 'Aref Ruqaa', fill: '#3E2723', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 200, y1: 500, x2: 500, y2: 500, stroke: '#795548', strokeWidth: 2 },
      { type: 'text', left: 350, top: 560, text: '٢٠ يوليو ٢٠٢٥', fontSize: 28, fontFamily: 'Cairo', fill: '#3E2723', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 350, top: 620, text: 'قاعة الماسة - دبي', fontSize: 22, fontFamily: 'Cairo', fill: '#795548', originX: 'center', direction: 'rtl' },
    ], '#FBE9E7'),
  },
  {
    id: 'en-birthday-square-standard-colorful',
    name: {
      ar: 'عيد ميلاد مربع ملون',
      en: 'Colorful Square Birthday',
      fr: 'Anniversaire Carre Colore',
      es: 'Cumpleanos Cuadrado Colorido',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#7C4DFF',
      secondary: '#448AFF',
      background: '#EDE7F6',
      text: '#311B92',
      accent: '#FFAB40',
    },
    style: 'playful',
    canvasSizeId: 'square-standard',
    previewSvg: createPreviewSvg('#EDE7F6', [
      { type: 'circle', props: { cx: 50, cy: 50, r: 30, fill: '#7C4DFF', opacity: 0.6 } },
      { type: 'circle', props: { cx: 250, cy: 250, r: 25, fill: '#448AFF', opacity: 0.5 } },
      { type: 'text', props: { x: 150, y: 100, text: "IT'S A", size: 14, fill: '#7C4DFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 140, text: 'PARTY!', size: 28, fill: '#311B92', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 190, text: 'JACK', size: 32, fill: '#FFAB40', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 230, text: 'turns 7', size: 16, fill: '#448AFF', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 700, height: 700, fill: '#EDE7F6' },
      { type: 'circle', left: 30, top: 30, radius: 80, fill: '#7C4DFF', opacity: 0.6 },
      { type: 'circle', left: 550, top: 550, radius: 70, fill: '#448AFF', opacity: 0.5 },
      { type: 'circle', left: 580, top: 50, radius: 40, fill: '#FFAB40', opacity: 0.4 },
      { type: 'text', left: 350, top: 150, text: "IT'S A", fontSize: 32, fontFamily: 'Poppins', fill: '#7C4DFF', originX: 'center' },
      { type: 'text', left: 350, top: 230, text: 'PARTY!', fontSize: 72, fontFamily: 'Poppins', fill: '#311B92', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 350, top: 360, text: 'JACK', fontSize: 80, fontFamily: 'Poppins', fill: '#FFAB40', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 350, top: 450, text: 'turns 7!', fontSize: 36, fontFamily: 'Poppins', fill: '#448AFF', originX: 'center' },
      { type: 'text', left: 350, top: 550, text: 'Saturday, Aug 10 • 3 PM', fontSize: 24, fontFamily: 'Poppins', fill: '#311B92', originX: 'center' },
      { type: 'text', left: 350, top: 600, text: 'Fun Zone Adventure Park', fontSize: 22, fontFamily: 'Poppins', fill: '#7C4DFF', originX: 'center' },
    ], '#EDE7F6'),
  },
  // Square Small
  {
    id: 'ar-eid-square-small-simple',
    name: {
      ar: 'عيد مربع صغير بسيط',
      en: 'Simple Small Eid (Arabic)',
      fr: 'Eid Simple Petit Carre (Arabe)',
      es: 'Eid Simple Cuadrado Pequeno (Arabe)',
    },
    eventType: 'eid',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#388E3C',
      secondary: '#66BB6A',
      background: '#C8E6C9',
      text: '#1B5E20',
      accent: '#FFC107',
    },
    style: 'minimalist',
    canvasSizeId: 'square-small',
    previewSvg: createPreviewSvg('#C8E6C9', [
      { type: 'text', props: { x: 150, y: 60, text: '☪', size: 28, fill: '#FFC107' } },
      { type: 'text', props: { x: 150, y: 110, text: 'عيد مبارك', size: 20, fill: '#1B5E20', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 90, y1: 130, x2: 210, y2: 130, stroke: '#388E3C', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 160, text: 'كل عام وأنتم بخير', size: 10, fill: '#66BB6A', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 500, height: 500, fill: '#C8E6C9' },
      { type: 'text', left: 250, top: 100, text: '☪', fontSize: 70, fill: '#FFC107', originX: 'center' },
      { type: 'text', left: 250, top: 220, text: 'عيد مبارك', fontSize: 52, fontFamily: 'El Messiri', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 120, y1: 280, x2: 380, y2: 280, stroke: '#388E3C', strokeWidth: 2 },
      { type: 'text', left: 250, top: 340, text: 'كل عام وأنتم بخير', fontSize: 26, fontFamily: 'Cairo', fill: '#66BB6A', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 420, text: 'عائلة المنصور', fontSize: 24, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
    ], '#C8E6C9'),
  },
  {
    id: 'en-engagement-square-small-sweet',
    name: {
      ar: 'خطوبة مربع صغير لطيف',
      en: 'Sweet Small Engagement',
      fr: 'Fiancailles Doux Petit Carre',
      es: 'Compromiso Dulce Cuadrado Pequeno',
    },
    eventType: 'engagement',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#F06292',
      secondary: '#F8BBD9',
      background: '#FCE4EC',
      text: '#880E4F',
      accent: '#FF80AB',
    },
    style: 'playful',
    canvasSizeId: 'square-small',
    previewSvg: createPreviewSvg('#FCE4EC', [
      { type: 'text', props: { x: 150, y: 60, text: '💍', size: 28, fill: '#F06292' } },
      { type: 'text', props: { x: 150, y: 110, text: "WE'RE", size: 12, fill: '#F06292', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 140, text: 'ENGAGED', size: 20, fill: '#880E4F', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 180, text: 'AMY & TOM', size: 14, fill: '#F06292', font: 'serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 500, height: 500, fill: '#FCE4EC' },
      { type: 'text', left: 250, top: 80, text: '💍', fontSize: 60, originX: 'center' },
      { type: 'text', left: 250, top: 180, text: "WE'RE", fontSize: 28, fontFamily: 'Montserrat', fill: '#F06292', originX: 'center' },
      { type: 'text', left: 250, top: 250, text: 'ENGAGED!', fontSize: 52, fontFamily: 'Montserrat', fill: '#880E4F', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 150, y1: 310, x2: 350, y2: 310, stroke: '#F8BBD9', strokeWidth: 2 },
      { type: 'text', left: 250, top: 370, text: 'AMY & TOM', fontSize: 32, fontFamily: 'Great Vibes', fill: '#F06292', originX: 'center' },
      { type: 'text', left: 250, top: 440, text: 'April 2025', fontSize: 22, fontFamily: 'Montserrat', fill: '#880E4F', originX: 'center' },
    ], '#FCE4EC'),
  },
  // Square Large
  {
    id: 'ar-wedding-square-large-royal',
    name: {
      ar: 'زفاف مربع كبير ملكي',
      en: 'Royal Large Square Wedding (Arabic)',
      fr: 'Mariage Royal Grand Carre (Arabe)',
      es: 'Boda Real Cuadrado Grande (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#7B1FA2',
      secondary: '#AB47BC',
      background: '#F3E5F5',
      text: '#4A148C',
      accent: '#FFD700',
    },
    style: 'luxury',
    canvasSizeId: 'square-large',
    previewSvg: createPreviewSvg('#F3E5F5', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 270, fill: 'none', stroke: '#7B1FA2', strokeWidth: 2 } },
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 260, fill: 'none', stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: '❦', size: 20, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 100, text: 'حفل زفاف', size: 16, fill: '#7B1FA2', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 150, text: 'لمياء', size: 24, fill: '#4A148C', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 185, text: '&', size: 18, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 220, text: 'عبدالرحمن', size: 20, fill: '#4A148C', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 265, text: '٥ سبتمبر ٢٠٢٥', size: 10, fill: '#AB47BC', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 900, height: 900, fill: '#F3E5F5' },
      { type: 'rect', left: 40, top: 40, width: 820, height: 820, fill: 'transparent', stroke: '#7B1FA2', strokeWidth: 4 },
      { type: 'rect', left: 55, top: 55, width: 790, height: 790, fill: 'transparent', stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 450, top: 130, text: '❦', fontSize: 50, fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 450, top: 230, text: 'حفل زفاف', fontSize: 48, fontFamily: 'El Messiri', fill: '#7B1FA2', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 450, top: 360, text: 'لمياء', fontSize: 72, fontFamily: 'Aref Ruqaa', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 450, top: 450, text: '&', fontSize: 48, fontFamily: 'Great Vibes', fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 450, top: 540, text: 'عبدالرحمن', fontSize: 72, fontFamily: 'Aref Ruqaa', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 280, y1: 620, x2: 620, y2: 620, stroke: '#7B1FA2', strokeWidth: 2 },
      { type: 'text', left: 450, top: 700, text: 'يتشرفان بدعوتكم لحضور حفل زفافهما', fontSize: 26, fontFamily: 'Cairo', fill: '#AB47BC', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 450, top: 780, text: '٥ سبتمبر ٢٠٢٥ - الساعة ٨ مساءً', fontSize: 28, fontFamily: 'Cairo', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 450, top: 840, text: 'قصر المؤتمرات - الكويت', fontSize: 24, fontFamily: 'Cairo', fill: '#7B1FA2', originX: 'center', direction: 'rtl' },
    ], '#F3E5F5'),
  },
  {
    id: 'en-graduation-square-large-achievement',
    name: {
      ar: 'تخرج مربع كبير إنجاز',
      en: 'Achievement Large Graduation',
      fr: 'Graduation Accomplissement Grand Carre',
      es: 'Graduacion Logro Cuadrado Grande',
    },
    eventType: 'graduation',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#1A237E',
      secondary: '#303F9F',
      background: '#E8EAF6',
      text: '#0D47A1',
      accent: '#FFD700',
    },
    style: 'elegant',
    canvasSizeId: 'square-large',
    previewSvg: createPreviewSvg('#E8EAF6', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 60, fill: '#1A237E' } },
      { type: 'text', props: { x: 150, y: 40, text: '🎓 CLASS OF 2025', size: 12, fill: '#FFFFFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 120, text: 'CONGRATULATIONS', size: 14, fill: '#303F9F', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 170, text: 'JENNIFER', size: 26, fill: '#1A237E', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 200, text: 'WILLIAMS', size: 20, fill: '#1A237E', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 220, x2: 220, y2: 220, stroke: '#FFD700', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 255, text: 'PhD in Computer Science', size: 10, fill: '#303F9F', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 900, height: 900, fill: '#E8EAF6' },
      { type: 'rect', left: 0, top: 0, width: 900, height: 120, fill: '#1A237E' },
      { type: 'text', left: 450, top: 70, text: '🎓 CLASS OF 2025', fontSize: 32, fontFamily: 'Montserrat', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 450, top: 220, text: 'CONGRATULATIONS', fontSize: 32, fontFamily: 'Montserrat', fill: '#303F9F', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 450, top: 340, text: 'JENNIFER', fontSize: 72, fontFamily: 'Playfair Display', fill: '#1A237E', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 450, top: 430, text: 'WILLIAMS', fontSize: 56, fontFamily: 'Playfair Display', fill: '#1A237E', originX: 'center' },
      { type: 'line', x1: 280, y1: 500, x2: 620, y2: 500, stroke: '#FFD700', strokeWidth: 4 },
      { type: 'text', left: 450, top: 570, text: 'Doctor of Philosophy', fontSize: 28, fontFamily: 'Montserrat', fill: '#303F9F', originX: 'center' },
      { type: 'text', left: 450, top: 620, text: 'Computer Science', fontSize: 26, fontFamily: 'Montserrat', fill: '#1A237E', originX: 'center' },
      { type: 'text', left: 450, top: 720, text: 'Stanford University', fontSize: 32, fontFamily: 'Montserrat', fill: '#0D47A1', originX: 'center' },
      { type: 'text', left: 450, top: 800, text: 'June 14, 2025', fontSize: 26, fontFamily: 'Montserrat', fill: '#303F9F', originX: 'center' },
    ], '#E8EAF6'),
  },
];

// ============================================
// SOCIAL MEDIA VARIANT TEMPLATES
// ============================================

const socialMediaVariantTemplates: Template[] = [
  // Facebook Post
  {
    id: 'en-wedding-facebook-post-announcement',
    name: {
      ar: 'إعلان زفاف فيسبوك',
      en: 'Wedding Announcement Facebook',
      fr: 'Annonce Mariage Facebook',
      es: 'Anuncio Boda Facebook',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#2E7D32',
      secondary: '#66BB6A',
      background: '#E8F5E9',
      text: '#1B5E20',
      accent: '#FFC107',
    },
    style: 'floral',
    canvasSizeId: 'facebook-post',
    previewSvg: createPreviewSvg('#E8F5E9', [
      { type: 'circle', props: { cx: 30, cy: 30, r: 20, fill: '#66BB6A', opacity: 0.5 } },
      { type: 'circle', props: { cx: 270, cy: 170, r: 25, fill: '#2E7D32', opacity: 0.4 } },
      { type: 'text', props: { x: 150, y: 50, text: 'SAVE THE DATE', size: 10, fill: '#2E7D32', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 90, text: 'Emma & Liam', size: 22, fill: '#1B5E20', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 110, x2: 220, y2: 110, stroke: '#FFC107', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 140, text: 'August 20, 2025', size: 12, fill: '#2E7D32', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1200, height: 630, fill: '#E8F5E9' },
      { type: 'circle', left: 30, top: 30, radius: 60, fill: '#66BB6A', opacity: 0.5 },
      { type: 'circle', left: 1050, top: 500, radius: 80, fill: '#2E7D32', opacity: 0.4 },
      { type: 'text', left: 600, top: 120, text: 'SAVE THE DATE', fontSize: 28, fontFamily: 'Montserrat', fill: '#2E7D32', originX: 'center', charSpacing: 300 },
      { type: 'text', left: 600, top: 260, text: 'Emma & Liam', fontSize: 72, fontFamily: 'Great Vibes', fill: '#1B5E20', originX: 'center' },
      { type: 'line', x1: 400, y1: 340, x2: 800, y2: 340, stroke: '#FFC107', strokeWidth: 3 },
      { type: 'text', left: 600, top: 420, text: 'ARE GETTING MARRIED', fontSize: 22, fontFamily: 'Montserrat', fill: '#66BB6A', originX: 'center' },
      { type: 'text', left: 600, top: 520, text: 'August 20, 2025 • The Garden Estate', fontSize: 26, fontFamily: 'Montserrat', fill: '#2E7D32', originX: 'center' },
    ], '#E8F5E9'),
  },
  {
    id: 'ar-eid-facebook-post-greetings',
    name: {
      ar: 'تهنئة عيد فيسبوك',
      en: 'Eid Greetings Facebook (Arabic)',
      fr: 'Voeux Eid Facebook (Arabe)',
      es: 'Saludos Eid Facebook (Arabe)',
    },
    eventType: 'eid',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#00897B',
      secondary: '#4DB6AC',
      background: '#E0F2F1',
      text: '#004D40',
      accent: '#FFD54F',
    },
    style: 'elegant',
    canvasSizeId: 'facebook-post',
    previewSvg: createPreviewSvg('#E0F2F1', [
      { type: 'text', props: { x: 150, y: 40, text: '☪', size: 26, fill: '#FFD54F' } },
      { type: 'text', props: { x: 150, y: 90, text: 'عيد مبارك', size: 24, fill: '#004D40', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 110, x2: 220, y2: 110, stroke: '#00897B', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 145, text: 'تقبل الله منا ومنكم', size: 10, fill: '#4DB6AC', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1200, height: 630, fill: '#E0F2F1' },
      { type: 'text', left: 600, top: 100, text: '☪', fontSize: 80, fill: '#FFD54F', originX: 'center' },
      { type: 'text', left: 600, top: 260, text: 'عيد مبارك', fontSize: 72, fontFamily: 'El Messiri', fill: '#004D40', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 400, y1: 340, x2: 800, y2: 340, stroke: '#00897B', strokeWidth: 3 },
      { type: 'text', left: 600, top: 420, text: 'تقبل الله منا ومنكم', fontSize: 32, fontFamily: 'Cairo', fill: '#4DB6AC', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 600, top: 520, text: 'كل عام وأنتم بخير', fontSize: 28, fontFamily: 'Cairo', fill: '#00897B', originX: 'center', direction: 'rtl' },
    ], '#E0F2F1'),
  },
  // Twitter Post
  {
    id: 'en-conference-twitter-post-promo',
    name: {
      ar: 'ترويج مؤتمر تويتر',
      en: 'Conference Promo Twitter',
      fr: 'Promo Conference Twitter',
      es: 'Promo Conferencia Twitter',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#5E35B1',
      secondary: '#7E57C2',
      background: '#EDE7F6',
      text: '#311B92',
      accent: '#00E676',
    },
    style: 'modern',
    canvasSizeId: 'twitter-post',
    previewSvg: createPreviewSvg('#EDE7F6', [
      { type: 'circle', props: { cx: 270, cy: 30, r: 30, fill: '#5E35B1', opacity: 0.5 } },
      { type: 'text', props: { x: 150, y: 50, text: 'DEV CON', size: 16, fill: '#5E35B1', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 90, text: '2025', size: 28, fill: '#311B92', font: 'sans-serif', weight: 'bold' } },
      { type: 'line', props: { x1: 100, y1: 110, x2: 200, y2: 110, stroke: '#00E676', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 140, text: 'April 5-7 • Online', size: 10, fill: '#7E57C2', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1200, height: 675, fill: '#EDE7F6' },
      { type: 'circle', left: 1020, top: 30, radius: 100, fill: '#5E35B1', opacity: 0.5 },
      { type: 'circle', left: 50, top: 500, radius: 80, fill: '#7E57C2', opacity: 0.3 },
      { type: 'text', left: 600, top: 150, text: 'DEV CON', fontSize: 48, fontFamily: 'Poppins', fill: '#5E35B1', fontWeight: 'bold', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 600, top: 280, text: '2025', fontSize: 96, fontFamily: 'Poppins', fill: '#311B92', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 450, y1: 380, x2: 750, y2: 380, stroke: '#00E676', strokeWidth: 5 },
      { type: 'text', left: 600, top: 450, text: 'THE FUTURE OF DEVELOPMENT', fontSize: 24, fontFamily: 'Poppins', fill: '#5E35B1', originX: 'center' },
      { type: 'text', left: 600, top: 550, text: 'April 5-7 • Online • Free', fontSize: 28, fontFamily: 'Poppins', fill: '#7E57C2', originX: 'center' },
    ], '#EDE7F6'),
  },
  {
    id: 'ar-birthday-twitter-post-celebration',
    name: {
      ar: 'احتفال عيد ميلاد تويتر',
      en: 'Birthday Celebration Twitter (Arabic)',
      fr: 'Celebration Anniversaire Twitter (Arabe)',
      es: 'Celebracion Cumpleanos Twitter (Arabe)',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#D81B60',
      secondary: '#EC407A',
      background: '#FCE4EC',
      text: '#880E4F',
      accent: '#FFC107',
    },
    style: 'playful',
    canvasSizeId: 'twitter-post',
    previewSvg: createPreviewSvg('#FCE4EC', [
      { type: 'text', props: { x: 150, y: 50, text: '🎂 🎈 🎁', size: 20, fill: '#D81B60' } },
      { type: 'text', props: { x: 150, y: 100, text: 'عيد ميلاد سعيد', size: 18, fill: '#880E4F', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 140, text: 'نورا', size: 28, fill: '#D81B60', font: 'serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1200, height: 675, fill: '#FCE4EC' },
      { type: 'text', left: 600, top: 100, text: '🎂 🎈 🎁 🎉 ✨', fontSize: 50, originX: 'center' },
      { type: 'text', left: 600, top: 250, text: 'عيد ميلاد سعيد', fontSize: 56, fontFamily: 'El Messiri', fill: '#880E4F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 600, top: 380, text: 'نورا', fontSize: 80, fontFamily: 'Aref Ruqaa', fill: '#D81B60', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 450, y1: 470, x2: 750, y2: 470, stroke: '#FFC107', strokeWidth: 3 },
      { type: 'text', left: 600, top: 550, text: 'كل عام وأنتِ بألف خير', fontSize: 28, fontFamily: 'Cairo', fill: '#EC407A', originX: 'center', direction: 'rtl' },
    ], '#FCE4EC'),
  },
  // WhatsApp Status
  {
    id: 'en-wedding-whatsapp-status-save-date',
    name: {
      ar: 'احفظ التاريخ واتساب',
      en: 'Save the Date WhatsApp',
      fr: 'Save the Date WhatsApp',
      es: 'Guarda la Fecha WhatsApp',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#8D6E63',
      secondary: '#A1887F',
      background: '#EFEBE9',
      text: '#4E342E',
      accent: '#D4AF37',
    },
    style: 'elegant',
    canvasSizeId: 'whatsapp-status',
    previewSvg: createPreviewSvg('#EFEBE9', [
      { type: 'rect', props: { x: 30, y: 30, w: 240, h: 340, fill: 'none', stroke: '#8D6E63', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 100, text: 'SAVE', size: 16, fill: '#8D6E63', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 130, text: 'THE DATE', size: 14, fill: '#8D6E63', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 190, text: 'Rachel', size: 22, fill: '#4E342E', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 220, text: '&', size: 16, fill: '#D4AF37' } },
      { type: 'text', props: { x: 150, y: 250, text: 'David', size: 22, fill: '#4E342E', font: 'serif' } },
      { type: 'text', props: { x: 150, y: 320, text: '09.15.25', size: 14, fill: '#A1887F', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#EFEBE9' },
      { type: 'rect', left: 80, top: 200, width: 920, height: 1520, fill: 'transparent', stroke: '#8D6E63', strokeWidth: 4 },
      { type: 'text', left: 540, top: 400, text: 'SAVE', fontSize: 48, fontFamily: 'Montserrat', fill: '#8D6E63', originX: 'center', charSpacing: 400 },
      { type: 'text', left: 540, top: 480, text: 'THE DATE', fontSize: 42, fontFamily: 'Montserrat', fill: '#8D6E63', originX: 'center', charSpacing: 300 },
      { type: 'line', x1: 340, y1: 560, x2: 740, y2: 560, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 540, top: 720, text: 'Rachel', fontSize: 72, fontFamily: 'Great Vibes', fill: '#4E342E', originX: 'center' },
      { type: 'text', left: 540, top: 850, text: '&', fontSize: 56, fontFamily: 'Great Vibes', fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 540, top: 980, text: 'David', fontSize: 72, fontFamily: 'Great Vibes', fill: '#4E342E', originX: 'center' },
      { type: 'line', x1: 340, y1: 1100, x2: 740, y2: 1100, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 540, top: 1250, text: 'SEPTEMBER 15, 2025', fontSize: 32, fontFamily: 'Montserrat', fill: '#8D6E63', originX: 'center' },
      { type: 'text', left: 540, top: 1350, text: 'THE GRAND HOTEL', fontSize: 28, fontFamily: 'Montserrat', fill: '#A1887F', originX: 'center' },
      { type: 'text', left: 540, top: 1420, text: 'NEW YORK CITY', fontSize: 24, fontFamily: 'Montserrat', fill: '#8D6E63', originX: 'center' },
    ], '#EFEBE9'),
  },
  {
    id: 'ar-ramadan-whatsapp-status-mubarak',
    name: {
      ar: 'رمضان مبارك واتساب',
      en: 'Ramadan Mubarak WhatsApp (Arabic)',
      fr: 'Ramadan Mubarak WhatsApp (Arabe)',
      es: 'Ramadan Mubarak WhatsApp (Arabe)',
    },
    eventType: 'ramadan',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#512DA8',
      secondary: '#7C4DFF',
      background: '#311B92',
      text: '#FFFFFF',
      accent: '#FFD700',
    },
    style: 'traditional',
    canvasSizeId: 'whatsapp-status',
    previewSvg: createPreviewSvg('#311B92', [
      { type: 'text', props: { x: 150, y: 100, text: '☪', size: 40, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 180, text: 'رمضان', size: 28, fill: '#FFFFFF', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 220, text: 'كريم', size: 28, fill: '#FFD700', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 260, x2: 220, y2: 260, stroke: '#7C4DFF', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 310, text: 'كل عام وأنتم بخير', size: 12, fill: '#FFFFFF', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#311B92' },
      { type: 'circle', left: 840, top: 100, radius: 150, fill: '#512DA8', opacity: 0.5 },
      { type: 'circle', left: 100, top: 1600, radius: 120, fill: '#7C4DFF', opacity: 0.3 },
      { type: 'text', left: 540, top: 400, text: '☪', fontSize: 120, fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 540, top: 650, text: 'رمضان', fontSize: 96, fontFamily: 'El Messiri', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 800, text: 'كريم', fontSize: 96, fontFamily: 'El Messiri', fill: '#FFD700', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 340, y1: 920, x2: 740, y2: 920, stroke: '#7C4DFF', strokeWidth: 3 },
      { type: 'text', left: 540, top: 1050, text: 'أعاده الله علينا وعليكم', fontSize: 36, fontFamily: 'Cairo', fill: '#FFFFFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1150, text: 'بالخير واليمن والبركات', fontSize: 32, fontFamily: 'Cairo', fill: '#7C4DFF', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1350, text: '🌙 ✨', fontSize: 50, originX: 'center' },
    ], '#311B92'),
  },
  // Snapchat Story
  {
    id: 'en-birthday-snapchat-story-party',
    name: {
      ar: 'حفلة عيد ميلاد سناب',
      en: 'Birthday Party Snapchat',
      fr: 'Fete Anniversaire Snapchat',
      es: 'Fiesta Cumpleanos Snapchat',
    },
    eventType: 'birthday',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#FFFC00',
      secondary: '#FF6B6B',
      background: '#000000',
      text: '#FFFFFF',
      accent: '#00E5FF',
    },
    style: 'playful',
    canvasSizeId: 'snapchat-story',
    previewSvg: createPreviewSvg('#000000', [
      { type: 'circle', props: { cx: 50, cy: 80, r: 30, fill: '#FFFC00', opacity: 0.8 } },
      { type: 'circle', props: { cx: 250, cy: 320, r: 25, fill: '#FF6B6B', opacity: 0.7 } },
      { type: 'text', props: { x: 150, y: 140, text: "IT'S MY", size: 14, fill: '#FFFC00', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 180, text: 'BIRTHDAY!', size: 24, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 230, text: '🎂 🎈 🎉', size: 20, fill: '#FFFFFF' } },
      { type: 'text', props: { x: 150, y: 300, text: 'PARTY TIME', size: 16, fill: '#00E5FF', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#000000' },
      { type: 'circle', left: 50, top: 200, radius: 100, fill: '#FFFC00', opacity: 0.8 },
      { type: 'circle', left: 880, top: 1500, radius: 80, fill: '#FF6B6B', opacity: 0.7 },
      { type: 'circle', left: 900, top: 300, radius: 60, fill: '#00E5FF', opacity: 0.5 },
      { type: 'text', left: 540, top: 500, text: "IT'S MY", fontSize: 48, fontFamily: 'Poppins', fill: '#FFFC00', originX: 'center' },
      { type: 'text', left: 540, top: 620, text: 'BIRTHDAY!', fontSize: 72, fontFamily: 'Poppins', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 800, text: '🎂 🎈 🎉 🎁 ✨', fontSize: 60, originX: 'center' },
      { type: 'text', left: 540, top: 1000, text: 'JAKE', fontSize: 96, fontFamily: 'Poppins', fill: '#FFFC00', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 540, top: 1120, text: 'turns 21', fontSize: 48, fontFamily: 'Poppins', fill: '#FF6B6B', originX: 'center' },
      { type: 'line', x1: 340, y1: 1220, x2: 740, y2: 1220, stroke: '#00E5FF', strokeWidth: 4 },
      { type: 'text', left: 540, top: 1350, text: 'PARTY TIME!', fontSize: 56, fontFamily: 'Poppins', fill: '#00E5FF', originX: 'center' },
      { type: 'text', left: 540, top: 1500, text: 'SAT JULY 12 • 9PM', fontSize: 32, fontFamily: 'Poppins', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 540, top: 1580, text: 'THE ROOFTOP LOUNGE', fontSize: 28, fontFamily: 'Poppins', fill: '#FFFC00', originX: 'center' },
    ], '#000000'),
  },
  {
    id: 'ar-engagement-snapchat-story-announcement',
    name: {
      ar: 'إعلان خطوبة سناب',
      en: 'Engagement Announcement Snapchat (Arabic)',
      fr: 'Annonce Fiancailles Snapchat (Arabe)',
      es: 'Anuncio Compromiso Snapchat (Arabe)',
    },
    eventType: 'engagement',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#E91E63',
      secondary: '#F48FB1',
      background: '#FCE4EC',
      text: '#880E4F',
      accent: '#FFD700',
    },
    style: 'playful',
    canvasSizeId: 'snapchat-story',
    previewSvg: createPreviewSvg('#FCE4EC', [
      { type: 'text', props: { x: 150, y: 100, text: '💍', size: 40, fill: '#E91E63' } },
      { type: 'text', props: { x: 150, y: 170, text: 'تمت', size: 18, fill: '#E91E63', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 210, text: 'الخطوبة!', size: 26, fill: '#880E4F', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 280, text: 'رنا ♥ طارق', size: 18, fill: '#E91E63', font: 'serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 1080, height: 1920, fill: '#FCE4EC' },
      { type: 'circle', left: 800, top: 150, radius: 120, fill: '#F48FB1', opacity: 0.5 },
      { type: 'circle', left: 100, top: 1500, radius: 100, fill: '#E91E63', opacity: 0.3 },
      { type: 'text', left: 540, top: 350, text: '💍', fontSize: 120, originX: 'center' },
      { type: 'text', left: 540, top: 550, text: 'تمت', fontSize: 56, fontFamily: 'Cairo', fill: '#E91E63', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 680, text: 'الخطوبة!', fontSize: 80, fontFamily: 'El Messiri', fill: '#880E4F', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 880, text: '✨ 💕 ✨', fontSize: 50, originX: 'center' },
      { type: 'text', left: 540, top: 1050, text: 'رنا', fontSize: 72, fontFamily: 'Aref Ruqaa', fill: '#E91E63', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 540, top: 1150, text: '♥', fontSize: 48, fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 540, top: 1250, text: 'طارق', fontSize: 72, fontFamily: 'Aref Ruqaa', fill: '#E91E63', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 340, y1: 1380, x2: 740, y2: 1380, stroke: '#FFD700', strokeWidth: 3 },
      { type: 'text', left: 540, top: 1500, text: 'ألف مبروك للعروسين', fontSize: 36, fontFamily: 'Cairo', fill: '#880E4F', originX: 'center', direction: 'rtl' },
    ], '#FCE4EC'),
  },
];

// ============================================
// PRINT TEMPLATES
// ============================================

const printTemplates: Template[] = [
  // Print Invitation Card
  {
    id: 'ar-wedding-print-invitation-formal',
    name: {
      ar: 'بطاقة زفاف رسمية للطباعة',
      en: 'Formal Wedding Print Card (Arabic)',
      fr: 'Carte Mariage Formelle Impression (Arabe)',
      es: 'Tarjeta Boda Formal Impresion (Arabe)',
    },
    eventType: 'wedding',
    category: 'print',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#4A0E0E',
      secondary: '#8B0000',
      background: '#FFF8E7',
      text: '#2C1810',
      accent: '#D4AF37',
    },
    style: 'classic',
    canvasSizeId: 'print-invitation',
    previewSvg: createPreviewSvg('#FFF8E7', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#4A0E0E', strokeWidth: 2 } },
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 360, fill: 'none', stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 60, text: 'بِسْمِ اللَّهِ', size: 10, fill: '#8B0000', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 100, text: 'دعوة حفل زفاف', size: 14, fill: '#4A0E0E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 150, text: 'شيماء', size: 22, fill: '#2C1810', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: '&', size: 16, fill: '#D4AF37' } },
      { type: 'text', props: { x: 150, y: 210, text: 'ماجد', size: 22, fill: '#2C1810', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 240, x2: 220, y2: 240, stroke: '#D4AF37', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 280, text: '٢٥ أغسطس ٢٠٢٥', size: 10, fill: '#2C1810', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 350, text: 'فندق الريتز', size: 9, fill: '#8B0000', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 500, height: 700, fill: '#FFF8E7' },
      { type: 'rect', left: 25, top: 25, width: 450, height: 650, fill: 'transparent', stroke: '#4A0E0E', strokeWidth: 4 },
      { type: 'rect', left: 35, top: 35, width: 430, height: 630, fill: 'transparent', stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 250, top: 80, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 18, fontFamily: 'Amiri', fill: '#8B0000', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 150, text: 'دعوة حفل زفاف', fontSize: 32, fontFamily: 'El Messiri', fill: '#4A0E0E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 250, text: 'شيماء', fontSize: 48, fontFamily: 'Aref Ruqaa', fill: '#2C1810', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 320, text: '&', fontSize: 32, fontFamily: 'Great Vibes', fill: '#D4AF37', originX: 'center' },
      { type: 'text', left: 250, top: 390, text: 'ماجد', fontSize: 48, fontFamily: 'Aref Ruqaa', fill: '#2C1810', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 150, y1: 450, x2: 350, y2: 450, stroke: '#D4AF37', strokeWidth: 2 },
      { type: 'text', left: 250, top: 500, text: 'يتشرفان بدعوتكم', fontSize: 20, fontFamily: 'Cairo', fill: '#8B0000', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 560, text: '٢٥ أغسطس ٢٠٢٥', fontSize: 22, fontFamily: 'Cairo', fill: '#2C1810', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 610, text: 'الساعة الثامنة مساءً', fontSize: 18, fontFamily: 'Cairo', fill: '#4A0E0E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 250, top: 660, text: 'فندق الريتز كارلتون', fontSize: 18, fontFamily: 'Cairo', fill: '#8B0000', originX: 'center', direction: 'rtl' },
    ], '#FFF8E7'),
  },
  {
    id: 'en-graduation-print-invitation-elegant',
    name: {
      ar: 'بطاقة تخرج أنيقة للطباعة',
      en: 'Elegant Graduation Print Card',
      fr: 'Carte Graduation Elegante Impression',
      es: 'Tarjeta Graduacion Elegante Impresion',
    },
    eventType: 'graduation',
    category: 'print',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#0D47A1',
      secondary: '#1976D2',
      background: '#FFFFFF',
      text: '#1A237E',
      accent: '#FFC107',
    },
    style: 'elegant',
    canvasSizeId: 'print-invitation',
    previewSvg: createPreviewSvg('#FFFFFF', [
      { type: 'rect', props: { x: 15, y: 15, w: 270, h: 370, fill: 'none', stroke: '#0D47A1', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 60, text: '🎓', size: 28, fill: '#0D47A1' } },
      { type: 'text', props: { x: 150, y: 110, text: 'CLASS OF 2025', size: 10, fill: '#1976D2', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 160, text: 'SARAH', size: 24, fill: '#1A237E', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 190, text: 'ANDERSON', size: 18, fill: '#1A237E', font: 'serif' } },
      { type: 'line', props: { x1: 80, y1: 220, x2: 220, y2: 220, stroke: '#FFC107', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 260, text: 'Bachelor of Arts', size: 10, fill: '#1976D2', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 320, text: 'May 20, 2025', size: 12, fill: '#0D47A1', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 500, height: 700, fill: '#FFFFFF' },
      { type: 'rect', left: 25, top: 25, width: 450, height: 650, fill: 'transparent', stroke: '#0D47A1', strokeWidth: 3 },
      { type: 'text', left: 250, top: 100, text: '🎓', fontSize: 60, originX: 'center' },
      { type: 'text', left: 250, top: 200, text: 'CLASS OF 2025', fontSize: 22, fontFamily: 'Montserrat', fill: '#1976D2', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 250, top: 300, text: 'SARAH', fontSize: 48, fontFamily: 'Playfair Display', fill: '#1A237E', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 250, top: 370, text: 'ANDERSON', fontSize: 36, fontFamily: 'Playfair Display', fill: '#1A237E', originX: 'center' },
      { type: 'line', x1: 150, y1: 420, x2: 350, y2: 420, stroke: '#FFC107', strokeWidth: 3 },
      { type: 'text', left: 250, top: 480, text: 'Bachelor of Arts', fontSize: 22, fontFamily: 'Montserrat', fill: '#1976D2', originX: 'center' },
      { type: 'text', left: 250, top: 530, text: 'English Literature', fontSize: 20, fontFamily: 'Montserrat', fill: '#0D47A1', originX: 'center' },
      { type: 'text', left: 250, top: 600, text: 'May 20, 2025', fontSize: 24, fontFamily: 'Montserrat', fill: '#1A237E', originX: 'center' },
      { type: 'text', left: 250, top: 650, text: 'University of California', fontSize: 18, fontFamily: 'Montserrat', fill: '#1976D2', originX: 'center' },
    ], '#FFFFFF'),
  },
  // Print Postcard
  {
    id: 'en-wedding-print-postcard-savedate',
    name: {
      ar: 'بطاقة بريدية احفظ التاريخ',
      en: 'Save the Date Postcard',
      fr: 'Carte Postale Save the Date',
      es: 'Postal Guarda la Fecha',
    },
    eventType: 'wedding',
    category: 'print',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#607D8B',
      secondary: '#90A4AE',
      background: '#ECEFF1',
      text: '#37474F',
      accent: '#FF7043',
    },
    style: 'modern',
    canvasSizeId: 'print-postcard',
    previewSvg: createPreviewSvg('#ECEFF1', [
      { type: 'rect', props: { x: 0, y: 0, w: 100, h: 133, fill: '#607D8B' } },
      { type: 'text', props: { x: 50, y: 70, text: 'SAVE', size: 12, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 50, y: 90, text: 'THE', size: 8, fill: '#FFFFFF', font: 'sans-serif' } },
      { type: 'text', props: { x: 50, y: 110, text: 'DATE', size: 12, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 200, y: 50, text: 'Emily & Chris', size: 16, fill: '#37474F', font: 'serif' } },
      { type: 'line', props: { x1: 120, y1: 70, x2: 280, y2: 70, stroke: '#FF7043', strokeWidth: 1 } },
      { type: 'text', props: { x: 200, y: 100, text: 'October 10, 2025', size: 12, fill: '#607D8B', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 400, fill: '#ECEFF1' },
      { type: 'rect', left: 0, top: 0, width: 200, height: 400, fill: '#607D8B' },
      { type: 'text', left: 100, top: 140, text: 'SAVE', fontSize: 36, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 100, top: 190, text: 'THE', fontSize: 24, fontFamily: 'Montserrat', fill: '#FFFFFF', originX: 'center' },
      { type: 'text', left: 100, top: 240, text: 'DATE', fontSize: 36, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 400, top: 120, text: 'Emily & Chris', fontSize: 42, fontFamily: 'Great Vibes', fill: '#37474F', originX: 'center' },
      { type: 'line', x1: 250, y1: 180, x2: 550, y2: 180, stroke: '#FF7043', strokeWidth: 3 },
      { type: 'text', left: 400, top: 240, text: 'are getting married', fontSize: 20, fontFamily: 'Montserrat', fill: '#90A4AE', originX: 'center' },
      { type: 'text', left: 400, top: 320, text: 'October 10, 2025', fontSize: 28, fontFamily: 'Montserrat', fill: '#607D8B', originX: 'center' },
    ], '#ECEFF1'),
  },
  {
    id: 'ar-eid-print-postcard-greetings',
    name: {
      ar: 'بطاقة بريدية تهنئة العيد',
      en: 'Eid Greetings Postcard (Arabic)',
      fr: 'Carte Postale Voeux Eid (Arabe)',
      es: 'Postal Saludos Eid (Arabe)',
    },
    eventType: 'eid',
    category: 'print',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#1565C0',
      secondary: '#42A5F5',
      background: '#E3F2FD',
      text: '#0D47A1',
      accent: '#FFD54F',
    },
    style: 'elegant',
    canvasSizeId: 'print-postcard',
    previewSvg: createPreviewSvg('#E3F2FD', [
      { type: 'text', props: { x: 150, y: 40, text: '☪', size: 26, fill: '#FFD54F' } },
      { type: 'text', props: { x: 150, y: 80, text: 'عيد مبارك', size: 18, fill: '#0D47A1', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 100, x2: 220, y2: 100, stroke: '#1565C0', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 130, text: 'كل عام وأنتم بخير', size: 10, fill: '#42A5F5', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 600, height: 400, fill: '#E3F2FD' },
      { type: 'text', left: 300, top: 80, text: '☪', fontSize: 70, fill: '#FFD54F', originX: 'center' },
      { type: 'text', left: 300, top: 190, text: 'عيد مبارك', fontSize: 52, fontFamily: 'El Messiri', fill: '#0D47A1', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 150, y1: 250, x2: 450, y2: 250, stroke: '#1565C0', strokeWidth: 2 },
      { type: 'text', left: 300, top: 310, text: 'كل عام وأنتم بخير', fontSize: 28, fontFamily: 'Cairo', fill: '#42A5F5', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 300, top: 370, text: 'تقبل الله منا ومنكم', fontSize: 22, fontFamily: 'Cairo', fill: '#1565C0', originX: 'center', direction: 'rtl' },
    ], '#E3F2FD'),
  },
  // Print Bookmark
  {
    id: 'ar-wedding-print-bookmark-favor',
    name: {
      ar: 'فاصل كتاب تذكار الزفاف',
      en: 'Wedding Favor Bookmark (Arabic)',
      fr: 'Marque-page Souvenir Mariage (Arabe)',
      es: 'Marcapaginas Recuerdo Boda (Arabe)',
    },
    eventType: 'wedding',
    category: 'print',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#6A1B9A',
      secondary: '#9C27B0',
      background: '#F3E5F5',
      text: '#4A148C',
      accent: '#FFD700',
    },
    style: 'elegant',
    canvasSizeId: 'print-bookmark',
    previewSvg: createPreviewSvg('#F3E5F5', [
      { type: 'rect', props: { x: 90, y: 10, w: 120, h: 380, fill: 'none', stroke: '#6A1B9A', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 60, text: '❦', size: 20, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 100, text: 'شكراً', size: 14, fill: '#4A148C', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 130, text: 'لحضوركم', size: 12, fill: '#6A1B9A', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 110, y1: 160, x2: 190, y2: 160, stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 200, text: 'نادية', size: 14, fill: '#4A148C', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 220, text: '&', size: 10, fill: '#9C27B0' } },
      { type: 'text', props: { x: 150, y: 245, text: 'وليد', size: 14, fill: '#4A148C', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 320, text: '٢٠٢٥', size: 16, fill: '#6A1B9A', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 200, height: 600, fill: '#F3E5F5' },
      { type: 'rect', left: 15, top: 15, width: 170, height: 570, fill: 'transparent', stroke: '#6A1B9A', strokeWidth: 3 },
      { type: 'text', left: 100, top: 70, text: '❦', fontSize: 40, fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 100, top: 150, text: 'شكراً', fontSize: 32, fontFamily: 'El Messiri', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 100, top: 200, text: 'لحضوركم', fontSize: 26, fontFamily: 'Cairo', fill: '#6A1B9A', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 50, y1: 250, x2: 150, y2: 250, stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 100, top: 310, text: 'نادية', fontSize: 28, fontFamily: 'Aref Ruqaa', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 100, top: 360, text: '&', fontSize: 22, fontFamily: 'Great Vibes', fill: '#9C27B0', originX: 'center' },
      { type: 'text', left: 100, top: 410, text: 'وليد', fontSize: 28, fontFamily: 'Aref Ruqaa', fill: '#4A148C', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 50, y1: 470, x2: 150, y2: 470, stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 100, top: 530, text: '٢٠٢٥', fontSize: 32, fontFamily: 'Cairo', fill: '#6A1B9A', originX: 'center' },
    ], '#F3E5F5'),
  },
  {
    id: 'en-graduation-print-bookmark-achievement',
    name: {
      ar: 'فاصل كتاب إنجاز التخرج',
      en: 'Graduation Achievement Bookmark',
      fr: 'Marque-page Accomplissement Graduation',
      es: 'Marcapaginas Logro Graduacion',
    },
    eventType: 'graduation',
    category: 'print',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#C62828',
      secondary: '#E53935',
      background: '#FFEBEE',
      text: '#B71C1C',
      accent: '#FFD700',
    },
    style: 'elegant',
    canvasSizeId: 'print-bookmark',
    previewSvg: createPreviewSvg('#FFEBEE', [
      { type: 'rect', props: { x: 90, y: 10, w: 120, h: 380, fill: 'none', stroke: '#C62828', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 60, text: '🎓', size: 24, fill: '#C62828' } },
      { type: 'text', props: { x: 150, y: 100, text: 'CLASS', size: 10, fill: '#E53935', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 125, text: 'OF', size: 8, fill: '#E53935', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 160, text: '2025', size: 18, fill: '#B71C1C', font: 'sans-serif', weight: 'bold' } },
      { type: 'line', props: { x1: 110, y1: 190, x2: 190, y2: 190, stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 230, text: 'ALEX', size: 14, fill: '#B71C1C', font: 'serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 260, text: 'CHEN', size: 12, fill: '#C62828', font: 'serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 200, height: 600, fill: '#FFEBEE' },
      { type: 'rect', left: 15, top: 15, width: 170, height: 570, fill: 'transparent', stroke: '#C62828', strokeWidth: 3 },
      { type: 'text', left: 100, top: 80, text: '🎓', fontSize: 50, originX: 'center' },
      { type: 'text', left: 100, top: 170, text: 'CLASS OF', fontSize: 18, fontFamily: 'Montserrat', fill: '#E53935', originX: 'center' },
      { type: 'text', left: 100, top: 230, text: '2025', fontSize: 42, fontFamily: 'Montserrat', fill: '#B71C1C', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 50, y1: 290, x2: 150, y2: 290, stroke: '#FFD700', strokeWidth: 3 },
      { type: 'text', left: 100, top: 360, text: 'ALEX', fontSize: 28, fontFamily: 'Playfair Display', fill: '#B71C1C', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 100, top: 410, text: 'CHEN', fontSize: 24, fontFamily: 'Playfair Display', fill: '#C62828', originX: 'center' },
      { type: 'line', x1: 50, y1: 470, x2: 150, y2: 470, stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 100, top: 530, text: 'MIT', fontSize: 22, fontFamily: 'Montserrat', fill: '#E53935', originX: 'center' },
    ], '#FFEBEE'),
  },
  // Print Poster
  {
    id: 'en-conference-print-poster-event',
    name: {
      ar: 'ملصق مؤتمر للطباعة',
      en: 'Conference Event Poster',
      fr: 'Affiche Evenement Conference',
      es: 'Poster Evento Conferencia',
    },
    eventType: 'conference',
    category: 'print',
    isPremium: true,
    language: 'en',
    colors: {
      primary: '#1A237E',
      secondary: '#3949AB',
      background: '#E8EAF6',
      text: '#0D47A1',
      accent: '#FF5722',
    },
    style: 'modern',
    canvasSizeId: 'print-poster',
    previewSvg: createPreviewSvg('#E8EAF6', [
      { type: 'rect', props: { x: 0, y: 0, w: 300, h: 80, fill: '#1A237E' } },
      { type: 'text', props: { x: 150, y: 50, text: 'GLOBAL SUMMIT', size: 14, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 130, text: '2025', size: 50, fill: '#1A237E', font: 'sans-serif', weight: 'bold' } },
      { type: 'line', props: { x1: 80, y1: 170, x2: 220, y2: 170, stroke: '#FF5722', strokeWidth: 3 } },
      { type: 'text', props: { x: 150, y: 210, text: 'INNOVATION', size: 14, fill: '#3949AB', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 235, text: 'LEADERSHIP', size: 14, fill: '#3949AB', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 260, text: 'FUTURE', size: 14, fill: '#3949AB', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 340, text: 'JUNE 15-17', size: 12, fill: '#0D47A1', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 365, text: 'NEW YORK', size: 10, fill: '#3949AB', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 800, height: 1200, fill: '#E8EAF6' },
      { type: 'rect', left: 0, top: 0, width: 800, height: 200, fill: '#1A237E' },
      { type: 'text', left: 400, top: 120, text: 'GLOBAL SUMMIT', fontSize: 48, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 400, top: 380, text: '2025', fontSize: 160, fontFamily: 'Montserrat', fill: '#1A237E', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 250, y1: 500, x2: 550, y2: 500, stroke: '#FF5722', strokeWidth: 6 },
      { type: 'text', left: 400, top: 600, text: 'INNOVATION', fontSize: 36, fontFamily: 'Montserrat', fill: '#3949AB', originX: 'center' },
      { type: 'text', left: 400, top: 660, text: 'LEADERSHIP', fontSize: 36, fontFamily: 'Montserrat', fill: '#3949AB', originX: 'center' },
      { type: 'text', left: 400, top: 720, text: 'FUTURE', fontSize: 36, fontFamily: 'Montserrat', fill: '#3949AB', originX: 'center' },
      { type: 'line', x1: 250, y1: 800, x2: 550, y2: 800, stroke: '#1A237E', strokeWidth: 2 },
      { type: 'text', left: 400, top: 900, text: 'JUNE 15-17, 2025', fontSize: 32, fontFamily: 'Montserrat', fill: '#0D47A1', originX: 'center' },
      { type: 'text', left: 400, top: 980, text: 'JAVITS CENTER', fontSize: 28, fontFamily: 'Montserrat', fill: '#3949AB', originX: 'center' },
      { type: 'text', left: 400, top: 1040, text: 'NEW YORK CITY', fontSize: 24, fontFamily: 'Montserrat', fill: '#1A237E', originX: 'center' },
      { type: 'text', left: 400, top: 1130, text: 'REGISTER AT GLOBALSUMMIT.COM', fontSize: 20, fontFamily: 'Montserrat', fill: '#FF5722', originX: 'center' },
    ], '#E8EAF6'),
  },
  {
    id: 'ar-wedding-print-poster-announcement',
    name: {
      ar: 'ملصق إعلان زفاف للطباعة',
      en: 'Wedding Announcement Poster (Arabic)',
      fr: 'Affiche Annonce Mariage (Arabe)',
      es: 'Poster Anuncio Boda (Arabe)',
    },
    eventType: 'wedding',
    category: 'print',
    isPremium: true,
    language: 'ar',
    colors: {
      primary: '#1B5E20',
      secondary: '#388E3C',
      background: '#E8F5E9',
      text: '#1B5E20',
      accent: '#FFD700',
    },
    style: 'elegant',
    canvasSizeId: 'print-poster',
    previewSvg: createPreviewSvg('#E8F5E9', [
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 360, fill: 'none', stroke: '#1B5E20', strokeWidth: 2 } },
      { type: 'rect', props: { x: 25, y: 25, w: 250, h: 350, fill: 'none', stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 80, text: 'بِسْمِ اللَّهِ', size: 12, fill: '#388E3C', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 130, text: 'حفل زفاف', size: 18, fill: '#1B5E20', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 190, text: 'ندى', size: 28, fill: '#1B5E20', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 230, text: '&', size: 20, fill: '#FFD700' } },
      { type: 'text', props: { x: 150, y: 270, text: 'حسن', size: 28, fill: '#1B5E20', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 310, x2: 220, y2: 310, stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 350, text: '١٢ نوفمبر ٢٠٢٥', size: 12, fill: '#388E3C', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 800, height: 1200, fill: '#E8F5E9' },
      { type: 'rect', left: 40, top: 40, width: 720, height: 1120, fill: 'transparent', stroke: '#1B5E20', strokeWidth: 4 },
      { type: 'rect', left: 55, top: 55, width: 690, height: 1090, fill: 'transparent', stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 400, top: 150, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 28, fontFamily: 'Amiri', fill: '#388E3C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 280, text: 'حفل زفاف', fontSize: 56, fontFamily: 'El Messiri', fill: '#1B5E20', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 250, y1: 350, x2: 550, y2: 350, stroke: '#FFD700', strokeWidth: 3 },
      { type: 'text', left: 400, top: 470, text: 'ندى', fontSize: 80, fontFamily: 'Aref Ruqaa', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 580, text: '&', fontSize: 56, fontFamily: 'Great Vibes', fill: '#FFD700', originX: 'center' },
      { type: 'text', left: 400, top: 700, text: 'حسن', fontSize: 80, fontFamily: 'Aref Ruqaa', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 250, y1: 800, x2: 550, y2: 800, stroke: '#FFD700', strokeWidth: 3 },
      { type: 'text', left: 400, top: 880, text: 'يتشرفان بدعوتكم لحضور', fontSize: 28, fontFamily: 'Cairo', fill: '#388E3C', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 940, text: 'حفل زفافهما السعيد', fontSize: 26, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 1040, text: '١٢ نوفمبر ٢٠٢٥', fontSize: 36, fontFamily: 'Cairo', fill: '#1B5E20', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 1100, text: 'الساعة السابعة مساءً', fontSize: 28, fontFamily: 'Cairo', fill: '#388E3C', originX: 'center', direction: 'rtl' },
    ], '#E8F5E9'),
  },
];

const landscapeTemplates: Template[] = [
  // Conference Landscape
  {
    id: 'en-conference-landscape-tech',
    name: {
      ar: 'مؤتمر تقني أفقي',
      en: 'Tech Conference Landscape',
      fr: 'Conference Tech Paysage',
      es: 'Conferencia Tech Paisaje',
    },
    eventType: 'conference',
    category: 'professional',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#6366F1',
      secondary: '#A855F7',
      background: '#0F172A',
      text: '#FFFFFF',
      accent: '#22D3EE',
    },
    style: 'modern',
    canvasSizeId: 'landscape-standard',
    previewSvg: createPreviewSvg('#0F172A', [
      { type: 'circle', props: { cx: 280, cy: 40, r: 60, fill: '#6366F1', opacity: 0.3 } },
      { type: 'circle', props: { cx: 20, cy: 380, r: 50, fill: '#A855F7', opacity: 0.3 } },
      { type: 'text', props: { x: 150, y: 60, text: 'TECH SUMMIT', size: 10, fill: '#22D3EE', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 100, text: '2025', size: 28, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'line', props: { x1: 100, y1: 130, x2: 200, y2: 130, stroke: '#6366F1', strokeWidth: 2 } },
      { type: 'text', props: { x: 150, y: 170, text: 'THE FUTURE OF AI', size: 14, fill: '#FFFFFF', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 210, text: 'March 15-17', size: 10, fill: '#A855F7', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 240, text: 'San Francisco', size: 8, fill: '#22D3EE', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 800, height: 600, fill: '#0F172A' },
      { type: 'circle', left: 650, top: -50, radius: 150, fill: '#6366F1', opacity: 0.3 },
      { type: 'circle', left: -50, top: 500, radius: 120, fill: '#A855F7', opacity: 0.3 },
      { type: 'text', left: 400, top: 100, text: 'TECH SUMMIT', fontSize: 28, fontFamily: 'Poppins', fill: '#22D3EE', originX: 'center', charSpacing: 400 },
      { type: 'text', left: 400, top: 180, text: '2025', fontSize: 80, fontFamily: 'Poppins', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 300, y1: 280, x2: 500, y2: 280, stroke: '#6366F1', strokeWidth: 4 },
      { type: 'text', left: 400, top: 340, text: 'THE FUTURE OF AI', fontSize: 36, fontFamily: 'Montserrat', fill: '#FFFFFF', fontWeight: 'bold', originX: 'center' },
      { type: 'text', left: 400, top: 430, text: 'March 15-17, 2025', fontSize: 24, fontFamily: 'Montserrat', fill: '#A855F7', originX: 'center' },
      { type: 'text', left: 400, top: 480, text: 'Moscone Center, San Francisco', fontSize: 20, fontFamily: 'Montserrat', fill: '#22D3EE', originX: 'center' },
      { type: 'text', left: 400, top: 550, text: 'Register now at techsummit.io', fontSize: 18, fontFamily: 'Montserrat', fill: '#FFFFFF', originX: 'center' },
    ], '#0F172A'),
  },
  // Wedding Landscape
  {
    id: 'en-wedding-landscape-garden',
    name: {
      ar: 'زفاف أفقي حديقة',
      en: 'Garden Wedding Landscape',
      fr: 'Mariage Jardin Paysage',
      es: 'Boda Jardin Paisaje',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'en',
    colors: {
      primary: '#4A7C59',
      secondary: '#8FB98C',
      background: '#FEFAE0',
      text: '#283618',
      accent: '#DDA15E',
    },
    style: 'floral',
    canvasSizeId: 'landscape-standard',
    previewSvg: createPreviewSvg('#FEFAE0', [
      { type: 'circle', props: { cx: 30, cy: 30, r: 15, fill: '#8FB98C', opacity: 0.5 } },
      { type: 'circle', props: { cx: 270, cy: 40, r: 12, fill: '#4A7C59', opacity: 0.4 } },
      { type: 'circle', props: { cx: 50, cy: 370, r: 18, fill: '#DDA15E', opacity: 0.3 } },
      { type: 'circle', props: { cx: 250, cy: 360, r: 14, fill: '#8FB98C', opacity: 0.4 } },
      { type: 'text', props: { x: 150, y: 80, text: 'TOGETHER WITH THEIR FAMILIES', size: 7, fill: '#4A7C59', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 130, text: 'OLIVIA & NOAH', size: 22, fill: '#283618', font: 'serif', weight: 'bold' } },
      { type: 'line', props: { x1: 80, y1: 160, x2: 220, y2: 160, stroke: '#DDA15E', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 200, text: 'INVITE YOU TO CELEBRATE', size: 8, fill: '#4A7C59', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 230, text: 'THEIR WEDDING', size: 10, fill: '#283618', font: 'sans-serif', weight: 'bold' } },
      { type: 'text', props: { x: 150, y: 280, text: 'JUNE 8, 2025 • 4PM', size: 10, fill: '#283618', font: 'sans-serif' } },
      { type: 'text', props: { x: 150, y: 310, text: 'THE BOTANICAL GARDENS', size: 8, fill: '#DDA15E', font: 'sans-serif' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 800, height: 600, fill: '#FEFAE0' },
      { type: 'circle', left: 20, top: 20, radius: 40, fill: '#8FB98C', opacity: 0.5 },
      { type: 'circle', left: 700, top: 40, radius: 30, fill: '#4A7C59', opacity: 0.4 },
      { type: 'circle', left: 40, top: 500, radius: 50, fill: '#DDA15E', opacity: 0.3 },
      { type: 'circle', left: 680, top: 520, radius: 35, fill: '#8FB98C', opacity: 0.4 },
      { type: 'text', left: 400, top: 100, text: 'TOGETHER WITH THEIR FAMILIES', fontSize: 16, fontFamily: 'Montserrat', fill: '#4A7C59', originX: 'center', charSpacing: 200 },
      { type: 'text', left: 400, top: 200, text: 'OLIVIA & NOAH', fontSize: 64, fontFamily: 'Playfair Display', fill: '#283618', fontWeight: 'bold', originX: 'center' },
      { type: 'line', x1: 250, y1: 280, x2: 550, y2: 280, stroke: '#DDA15E', strokeWidth: 2 },
      { type: 'text', left: 400, top: 330, text: 'INVITE YOU TO CELEBRATE THEIR WEDDING', fontSize: 18, fontFamily: 'Montserrat', fill: '#4A7C59', originX: 'center' },
      { type: 'text', left: 400, top: 420, text: 'JUNE 8, 2025 • 4:00 PM', fontSize: 24, fontFamily: 'Montserrat', fill: '#283618', originX: 'center' },
      { type: 'text', left: 400, top: 480, text: 'THE BOTANICAL GARDENS', fontSize: 20, fontFamily: 'Montserrat', fill: '#DDA15E', originX: 'center' },
      { type: 'text', left: 400, top: 520, text: 'BROOKLYN, NEW YORK', fontSize: 16, fontFamily: 'Montserrat', fill: '#4A7C59', originX: 'center' },
    ], '#FEFAE0'),
  },
  // Arabic Wedding Landscape
  {
    id: 'ar-wedding-landscape-royal',
    name: {
      ar: 'زفاف أفقي ملكي',
      en: 'Royal Wedding Landscape (Arabic)',
      fr: 'Mariage Royal Paysage (Arabe)',
      es: 'Boda Real Paisaje (Arabe)',
    },
    eventType: 'wedding',
    category: 'social',
    isPremium: false,
    language: 'ar',
    colors: {
      primary: '#8B0000',
      secondary: '#FFD700',
      background: '#FFF8E7',
      text: '#4A0E0E',
      accent: '#CD853F',
    },
    style: 'luxury',
    canvasSizeId: 'landscape-standard',
    previewSvg: createPreviewSvg('#FFF8E7', [
      { type: 'rect', props: { x: 20, y: 20, w: 260, h: 360, fill: 'none', stroke: '#8B0000', strokeWidth: 2 } },
      { type: 'rect', props: { x: 25, y: 25, w: 250, h: 350, fill: 'none', stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 80, text: 'بِسْمِ اللَّهِ', size: 10, fill: '#8B0000', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 130, text: 'حفل زفاف', size: 18, fill: '#FFD700', font: 'serif', weight: 'bold', direction: 'rtl' } },
      { type: 'text', props: { x: 100, y: 180, text: 'هند', size: 22, fill: '#4A0E0E', font: 'serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 180, text: 'و', size: 14, fill: '#8B0000', font: 'serif' } },
      { type: 'text', props: { x: 200, y: 180, text: 'سلطان', size: 22, fill: '#4A0E0E', font: 'serif', direction: 'rtl' } },
      { type: 'line', props: { x1: 80, y1: 220, x2: 220, y2: 220, stroke: '#FFD700', strokeWidth: 1 } },
      { type: 'text', props: { x: 150, y: 260, text: 'الخميس ١٠ أبريل ٢٠٢٥', size: 10, fill: '#4A0E0E', font: 'sans-serif', direction: 'rtl' } },
      { type: 'text', props: { x: 150, y: 290, text: 'قصر الإمارات - أبوظبي', size: 9, fill: '#CD853F', font: 'sans-serif', direction: 'rtl' } },
    ]),
    fabricJson: createFabricJSON([
      { type: 'rect', left: 0, top: 0, width: 800, height: 600, fill: '#FFF8E7' },
      { type: 'rect', left: 30, top: 30, width: 740, height: 540, fill: 'transparent', stroke: '#8B0000', strokeWidth: 4 },
      { type: 'rect', left: 40, top: 40, width: 720, height: 520, fill: 'transparent', stroke: '#FFD700', strokeWidth: 2 },
      { type: 'text', left: 400, top: 100, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', fontSize: 24, fontFamily: 'Amiri', fill: '#8B0000', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 180, text: 'حفل زفاف', fontSize: 48, fontFamily: 'El Messiri', fill: '#FFD700', fontWeight: 'bold', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 260, top: 280, text: 'هند', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#4A0E0E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 280, text: 'و', fontSize: 36, fontFamily: 'Amiri', fill: '#8B0000', originX: 'center' },
      { type: 'text', left: 540, top: 280, text: 'سلطان', fontSize: 56, fontFamily: 'Aref Ruqaa', fill: '#4A0E0E', originX: 'center', direction: 'rtl' },
      { type: 'line', x1: 250, y1: 370, x2: 550, y2: 370, stroke: '#FFD700', strokeWidth: 3 },
      { type: 'text', left: 400, top: 430, text: 'الخميس ١٠ أبريل ٢٠٢٥ - الساعة الثامنة مساءً', fontSize: 24, fontFamily: 'Cairo', fill: '#4A0E0E', originX: 'center', direction: 'rtl' },
      { type: 'text', left: 400, top: 500, text: 'قصر الإمارات - أبوظبي', fontSize: 22, fontFamily: 'Cairo', fill: '#CD853F', originX: 'center', direction: 'rtl' },
    ], '#FFF8E7'),
  },
];

// ============================================
// COMBINE ALL TEMPLATES
// ============================================

export const templates: Template[] = [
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

  // Multi-size templates
  ...storyTemplates,
  ...squareTemplates,
  ...landscapeTemplates,

  // All canvas size variants
  ...portraitVariantTemplates,
  ...landscapeVariantTemplates,
  ...squareVariantTemplates,
  ...socialMediaVariantTemplates,
  ...printTemplates,
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export const getTemplatesByEventType = (eventType: string): Template[] => {
  return templates.filter((t) => t.eventType === eventType);
};

export const getTemplatesByCanvasSize = (canvasSizeId: string): Template[] => {
  return templates.filter((t) => t.canvasSizeId === canvasSizeId);
};

export const getTemplatesByEventAndSize = (eventType: string, canvasSizeId: string): Template[] => {
  return templates.filter((t) => t.eventType === eventType && t.canvasSizeId === canvasSizeId);
};

// Get available canvas sizes for an event type
export const getAvailableCanvasSizesForEvent = (eventType: string): string[] => {
  const eventTemplates = templates.filter((t) => t.eventType === eventType);
  return [...new Set(eventTemplates.map((t) => t.canvasSizeId))];
};

export const getTemplatesByLanguage = (language: 'ar' | 'en' | 'both'): Template[] => {
  return templates.filter((t) => t.language === language || t.language === 'both');
};

export const getTemplatesByCategory = (category: string): Template[] => {
  return templates.filter((t) => t.category === category);
};

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find((t) => t.id === id);
};

export const getFreeTemplates = (): Template[] => {
  return templates.filter((t) => !t.isPremium);
};

export const getPremiumTemplates = (): Template[] => {
  return templates.filter((t) => t.isPremium);
};

export const getTemplatesByStyle = (style: Template['style']): Template[] => {
  return templates.filter((t) => t.style === style);
};

export const getArabicTemplates = (): Template[] => {
  return templates.filter((t) => t.language === 'ar');
};

export const getEnglishTemplates = (): Template[] => {
  return templates.filter((t) => t.language === 'en');
};

// Template count by type for statistics
export const getTemplateStats = () => {
  return {
    total: templates.length,
    arabic: getArabicTemplates().length,
    english: getEnglishTemplates().length,
    free: getFreeTemplates().length,
    premium: getPremiumTemplates().length,
    byEventType: {
      wedding: getTemplatesByEventType('wedding').length,
      birthday: getTemplatesByEventType('birthday').length,
      graduation: getTemplatesByEventType('graduation').length,
      engagement: getTemplatesByEventType('engagement').length,
      babyShower: getTemplatesByEventType('baby_shower').length,
      eid: getTemplatesByEventType('eid').length,
      ramadan: getTemplatesByEventType('ramadan').length,
      conference: getTemplatesByEventType('conference').length,
    },
  };
};

// ============================================
// TEMPLATE AUGMENTATION SYSTEM
// ============================================

// Color palettes for template variations
export interface ColorPalette {
  id: string;
  name: { ar: string; en: string };
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
}

export const colorPalettes: ColorPalette[] = [
  // Elegant/Luxury Palettes
  {
    id: 'gold-ivory',
    name: { ar: 'ذهبي وعاجي', en: 'Gold & Ivory' },
    primary: '#D4AF37',
    secondary: '#8B7355',
    background: '#FFFEF7',
    text: '#2C1810',
    accent: '#E8D5B7',
  },
  {
    id: 'rose-gold',
    name: { ar: 'ذهبي وردي', en: 'Rose Gold' },
    primary: '#B76E79',
    secondary: '#E8B4B8',
    background: '#FFF9F9',
    text: '#3D2C2E',
    accent: '#F5E1E4',
  },
  {
    id: 'navy-gold',
    name: { ar: 'كحلي وذهبي', en: 'Navy & Gold' },
    primary: '#1A365D',
    secondary: '#D4AF37',
    background: '#F8FAFC',
    text: '#1A202C',
    accent: '#E2E8F0',
  },
  {
    id: 'burgundy',
    name: { ar: 'نبيذي', en: 'Burgundy' },
    primary: '#722F37',
    secondary: '#A15C5C',
    background: '#FDF8F6',
    text: '#2D1B1B',
    accent: '#E8D5D5',
  },
  {
    id: 'royal-purple',
    name: { ar: 'بنفسجي ملكي', en: 'Royal Purple' },
    primary: '#6B4E8D',
    secondary: '#9B7CB9',
    background: '#F8F5FF',
    text: '#2D1B4E',
    accent: '#D4C5E8',
  },
  {
    id: 'emerald',
    name: { ar: 'زمردي', en: 'Emerald' },
    primary: '#047857',
    secondary: '#34D399',
    background: '#ECFDF5',
    text: '#064E3B',
    accent: '#A7F3D0',
  },
  {
    id: 'black-gold',
    name: { ar: 'أسود وذهبي', en: 'Black & Gold' },
    primary: '#D4AF37',
    secondary: '#F4E4BC',
    background: '#1A1A1A',
    text: '#FFFFFF',
    accent: '#333333',
  },

  // Modern/Minimalist Palettes
  {
    id: 'minimal-grey',
    name: { ar: 'رمادي بسيط', en: 'Minimal Grey' },
    primary: '#374151',
    secondary: '#6B7280',
    background: '#FFFFFF',
    text: '#111827',
    accent: '#F3F4F6',
  },
  {
    id: 'sage-green',
    name: { ar: 'أخضر حكيم', en: 'Sage Green' },
    primary: '#6B8E6B',
    secondary: '#94B894',
    background: '#F5F8F5',
    text: '#2D3B2D',
    accent: '#D4E4D4',
  },
  {
    id: 'dusty-blue',
    name: { ar: 'أزرق غبار', en: 'Dusty Blue' },
    primary: '#6B8DA4',
    secondary: '#94B8D4',
    background: '#F5F8FA',
    text: '#2D3B4D',
    accent: '#D4E4F4',
  },
  {
    id: 'blush-pink',
    name: { ar: 'وردي ناعم', en: 'Blush Pink' },
    primary: '#E8B4B8',
    secondary: '#F5D5D8',
    background: '#FFFBFB',
    text: '#4A3C3D',
    accent: '#FCE8EA',
  },
  {
    id: 'terracotta',
    name: { ar: 'تيراكوتا', en: 'Terracotta' },
    primary: '#C27850',
    secondary: '#E4A57B',
    background: '#FDF8F6',
    text: '#3D2A1D',
    accent: '#F5E0D5',
  },

  // Playful/Fun Palettes
  {
    id: 'rainbow-pastel',
    name: { ar: 'باستيل قوس قزح', en: 'Rainbow Pastel' },
    primary: '#FF9AA2',
    secondary: '#FFB7B2',
    background: '#FFEFD5',
    text: '#4A4A4A',
    accent: '#C7CEEA',
  },
  {
    id: 'ocean-blue',
    name: { ar: 'أزرق محيطي', en: 'Ocean Blue' },
    primary: '#0077B6',
    secondary: '#00B4D8',
    background: '#CAF0F8',
    text: '#03045E',
    accent: '#90E0EF',
  },
  {
    id: 'sunset-orange',
    name: { ar: 'برتقالي غروب', en: 'Sunset Orange' },
    primary: '#F4A261',
    secondary: '#E76F51',
    background: '#FFF8F3',
    text: '#264653',
    accent: '#FFE8D6',
  },
  {
    id: 'lavender',
    name: { ar: 'لافندر', en: 'Lavender' },
    primary: '#9D8EC7',
    secondary: '#BDB2D6',
    background: '#F8F6FC',
    text: '#3D3A50',
    accent: '#E8E4F5',
  },
  {
    id: 'mint-coral',
    name: { ar: 'نعناعي ومرجاني', en: 'Mint & Coral' },
    primary: '#3EB489',
    secondary: '#FF6B6B',
    background: '#F0FFF4',
    text: '#2D4A3E',
    accent: '#B8F0D4',
  },

  // Islamic/Traditional Palettes
  {
    id: 'islamic-green',
    name: { ar: 'أخضر إسلامي', en: 'Islamic Green' },
    primary: '#1B5E20',
    secondary: '#4CAF50',
    background: '#E8F5E9',
    text: '#1B5E20',
    accent: '#A5D6A7',
  },
  {
    id: 'ramadan-purple',
    name: { ar: 'بنفسجي رمضاني', en: 'Ramadan Purple' },
    primary: '#4A148C',
    secondary: '#7B1FA2',
    background: '#F3E5F5',
    text: '#311B92',
    accent: '#CE93D8',
  },
  {
    id: 'eid-gold',
    name: { ar: 'ذهبي العيد', en: 'Eid Gold' },
    primary: '#FFD700',
    secondary: '#FFC107',
    background: '#FFFDE7',
    text: '#4E342E',
    accent: '#FFF59D',
  },
  {
    id: 'desert-sand',
    name: { ar: 'رمل الصحراء', en: 'Desert Sand' },
    primary: '#C19A6B',
    secondary: '#DEB887',
    background: '#FAF0E6',
    text: '#3E2723',
    accent: '#F5DEB3',
  },
];

// Function to replace colors in SVG string
const replaceColorsInSvg = (svg: string, oldColors: Template['colors'], newColors: ColorPalette): string => {
  let result = svg;

  // Replace colors in order of specificity
  result = result.replace(new RegExp(oldColors.primary, 'gi'), newColors.primary);
  result = result.replace(new RegExp(oldColors.secondary, 'gi'), newColors.secondary);
  result = result.replace(new RegExp(oldColors.background, 'gi'), newColors.background);
  result = result.replace(new RegExp(oldColors.text, 'gi'), newColors.text);
  result = result.replace(new RegExp(oldColors.accent, 'gi'), newColors.accent);

  return result;
};

// Function to replace colors in Fabric.js JSON
const replaceColorsInFabricJson = (json: string, oldColors: Template['colors'], newColors: ColorPalette): string => {
  let result = json;

  // Replace colors (case insensitive for hex colors)
  result = result.replace(new RegExp(oldColors.primary, 'gi'), newColors.primary);
  result = result.replace(new RegExp(oldColors.secondary, 'gi'), newColors.secondary);
  result = result.replace(new RegExp(oldColors.background, 'gi'), newColors.background);
  result = result.replace(new RegExp(oldColors.text, 'gi'), newColors.text);
  result = result.replace(new RegExp(oldColors.accent, 'gi'), newColors.accent);

  return result;
};

// Generate a variation of a template with a new color palette
export const generateTemplateVariation = (
  baseTemplate: Template,
  palette: ColorPalette,
  variationIndex: number = 1
): Template => {
  const newId = `${baseTemplate.id}-var-${palette.id}`;

  return {
    ...baseTemplate,
    id: newId,
    name: {
      ar: `${baseTemplate.name.ar} - ${palette.name.ar}`,
      en: `${baseTemplate.name.en} - ${palette.name.en}`,
      fr: `${baseTemplate.name.fr} - ${palette.name.en}`,
      es: `${baseTemplate.name.es} - ${palette.name.en}`,
    },
    colors: {
      primary: palette.primary,
      secondary: palette.secondary,
      background: palette.background,
      text: palette.text,
      accent: palette.accent,
    },
    previewSvg: replaceColorsInSvg(baseTemplate.previewSvg, baseTemplate.colors, palette),
    fabricJson: replaceColorsInFabricJson(baseTemplate.fabricJson, baseTemplate.colors, palette),
  };
};

// Generate multiple variations of a template
export const generateTemplateVariations = (
  baseTemplate: Template,
  palettes: ColorPalette[] = colorPalettes,
  maxVariations: number = 5
): Template[] => {
  // Filter palettes that are different enough from the original
  const suitablePalettes = palettes.filter(
    (p) => p.primary.toLowerCase() !== baseTemplate.colors.primary.toLowerCase()
  );

  // Take up to maxVariations
  const selectedPalettes = suitablePalettes.slice(0, maxVariations);

  return selectedPalettes.map((palette, index) =>
    generateTemplateVariation(baseTemplate, palette, index + 1)
  );
};

// Get recommended palettes for a specific event type
export const getRecommendedPalettes = (eventType: string): ColorPalette[] => {
  switch (eventType) {
    case 'wedding':
      return colorPalettes.filter((p) =>
        ['gold-ivory', 'rose-gold', 'navy-gold', 'burgundy', 'sage-green', 'dusty-blue', 'blush-pink', 'black-gold'].includes(p.id)
      );
    case 'birthday':
      return colorPalettes.filter((p) =>
        ['rainbow-pastel', 'ocean-blue', 'sunset-orange', 'lavender', 'mint-coral', 'blush-pink'].includes(p.id)
      );
    case 'graduation':
      return colorPalettes.filter((p) =>
        ['navy-gold', 'burgundy', 'royal-purple', 'emerald', 'black-gold', 'minimal-grey'].includes(p.id)
      );
    case 'eid':
    case 'ramadan':
      return colorPalettes.filter((p) =>
        ['islamic-green', 'ramadan-purple', 'eid-gold', 'desert-sand', 'gold-ivory', 'emerald'].includes(p.id)
      );
    case 'engagement':
      return colorPalettes.filter((p) =>
        ['gold-ivory', 'rose-gold', 'blush-pink', 'dusty-blue', 'sage-green', 'terracotta'].includes(p.id)
      );
    case 'baby_shower':
      return colorPalettes.filter((p) =>
        ['blush-pink', 'dusty-blue', 'lavender', 'sage-green', 'mint-coral', 'rainbow-pastel'].includes(p.id)
      );
    case 'conference':
      return colorPalettes.filter((p) =>
        ['navy-gold', 'minimal-grey', 'ocean-blue', 'emerald', 'black-gold'].includes(p.id)
      );
    default:
      return colorPalettes.slice(0, 8);
  }
};

// Generate all variations for all templates
export const generateAllVariations = (maxVariationsPerTemplate: number = 3): Template[] => {
  const variations: Template[] = [];

  templates.forEach((template) => {
    const recommendedPalettes = getRecommendedPalettes(template.eventType);
    const templateVariations = generateTemplateVariations(template, recommendedPalettes, maxVariationsPerTemplate);
    variations.push(...templateVariations);
  });

  return variations;
};

// Get templates with their variations
export const getTemplatesWithVariations = (maxVariationsPerTemplate: number = 2): Template[] => {
  const variations = generateAllVariations(maxVariationsPerTemplate);
  return [...templates, ...variations];
};

// Get variation palette by ID
export const getPaletteById = (paletteId: string): ColorPalette | undefined => {
  return colorPalettes.find((p) => p.id === paletteId);
};

// Get all available palettes
export const getAllPalettes = (): ColorPalette[] => {
  return colorPalettes;
};

// Apply custom colors to a template
export const applyCustomColors = (
  template: Template,
  customColors: Partial<ColorPalette>
): Template => {
  const mergedColors: ColorPalette = {
    id: 'custom',
    name: { ar: 'مخصص', en: 'Custom' },
    primary: customColors.primary || template.colors.primary,
    secondary: customColors.secondary || template.colors.secondary,
    background: customColors.background || template.colors.background,
    text: customColors.text || template.colors.text,
    accent: customColors.accent || template.colors.accent,
  };

  return generateTemplateVariation(template, mergedColors);
};

// Get stats including variations
export const getAugmentedTemplateStats = (maxVariationsPerTemplate: number = 2) => {
  const allTemplates = getTemplatesWithVariations(maxVariationsPerTemplate);

  return {
    baseTemplates: templates.length,
    totalWithVariations: allTemplates.length,
    variationsGenerated: allTemplates.length - templates.length,
    palettesAvailable: colorPalettes.length,
    byEventType: {
      wedding: allTemplates.filter((t) => t.eventType === 'wedding').length,
      birthday: allTemplates.filter((t) => t.eventType === 'birthday').length,
      graduation: allTemplates.filter((t) => t.eventType === 'graduation').length,
      engagement: allTemplates.filter((t) => t.eventType === 'engagement').length,
      babyShower: allTemplates.filter((t) => t.eventType === 'baby_shower').length,
      eid: allTemplates.filter((t) => t.eventType === 'eid').length,
      ramadan: allTemplates.filter((t) => t.eventType === 'ramadan').length,
      conference: allTemplates.filter((t) => t.eventType === 'conference').length,
    },
  };
};

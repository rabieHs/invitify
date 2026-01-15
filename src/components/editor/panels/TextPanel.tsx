'use client';

import React, { useState } from 'react';
import { fabric } from 'fabric';
import {
  Type,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { textStyles } from '@/data/editorElements';

interface TextPanelProps {
  locale: string;
  canvas: fabric.Canvas | null;
}

const fonts = [
  { name: 'Cairo', ar: 'القاهرة', category: 'arabic' },
  { name: 'Tajawal', ar: 'تجول', category: 'arabic' },
  { name: 'Amiri', ar: 'أميري', category: 'arabic' },
  { name: 'Almarai', ar: 'المراعي', category: 'arabic' },
  { name: 'Changa', ar: 'شانجا', category: 'arabic' },
  { name: 'El Messiri', ar: 'المسيري', category: 'arabic' },
  { name: 'Lateef', ar: 'لطيف', category: 'arabic' },
  { name: 'Scheherazade', ar: 'شهرزاد', category: 'arabic' },
  { name: 'Inter', ar: 'إنتر', category: 'english' },
  { name: 'Playfair Display', ar: 'بلايفير', category: 'english' },
  { name: 'Montserrat', ar: 'مونتسيرات', category: 'english' },
  { name: 'Great Vibes', ar: 'جريت فايبز', category: 'script' },
  { name: 'Pacifico', ar: 'باسيفيكو', category: 'script' },
  { name: 'Dancing Script', ar: 'رقص', category: 'script' },
  { name: 'Georgia', ar: 'جورجيا', category: 'serif' },
  { name: 'Times New Roman', ar: 'تايمز', category: 'serif' },
  { name: 'Arial', ar: 'أريال', category: 'sans' },
  { name: 'Helvetica', ar: 'هلفتيكا', category: 'sans' },
];

const fontCategories = [
  { id: 'all', name: { ar: 'الكل', en: 'All' } },
  { id: 'arabic', name: { ar: 'عربي', en: 'Arabic' } },
  { id: 'english', name: { ar: 'إنجليزي', en: 'English' } },
  { id: 'script', name: { ar: 'مزخرف', en: 'Script' } },
];

const colors = [
  '#000000', '#ffffff', '#374151', '#6b7280', '#9ca3af',
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#D4AF37', '#B8860B', '#8B4513',
];

export function TextPanel({ locale, canvas }: TextPanelProps) {
  const [textContent, setTextContent] = useState('');
  const [fontSize, setFontSize] = useState(32);
  const [fontFamily, setFontFamily] = useState('Cairo');
  const [textColor, setTextColor] = useState('#000000');
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('center');
  const [fontCategoryFilter, setFontCategoryFilter] = useState('all');
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1.2);

  const filteredFonts = fontCategoryFilter === 'all'
    ? fonts
    : fonts.filter((f) => f.category === fontCategoryFilter);

  const addText = (content?: string, style?: typeof textStyles[0]) => {
    if (!canvas) return;

    const text = new fabric.IText(
      content || textContent || (locale === 'ar' ? 'أدخل النص هنا' : 'Enter text here'),
      {
        left: canvas.getWidth() / 2,
        top: canvas.getHeight() / 2,
        originX: 'center',
        originY: 'center',
        fontFamily: style?.fontFamily || fontFamily,
        fontSize: style?.fontSize || fontSize,
        fontWeight: style?.fontWeight || (isBold ? 'bold' : 'normal'),
        fontStyle: isItalic ? 'italic' : 'normal',
        underline: isUnderline,
        fill: textColor,
        textAlign,
        charSpacing: letterSpacing * 10,
        lineHeight,
        direction: locale === 'ar' ? 'rtl' : 'ltr',
      }
    );

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
    setTextContent('');
  };

  const addQuickText = (style: typeof textStyles[0]) => {
    const defaultTexts: Record<string, Record<string, string>> = {
      heading: {
        ar: 'عنوان رئيسي',
        en: 'Main Heading',
      },
      subheading: {
        ar: 'عنوان فرعي',
        en: 'Subheading',
      },
      body: {
        ar: 'أضف نص الجسم الخاص بك هنا',
        en: 'Add your body text here',
      },
      caption: {
        ar: 'تعليق توضيحي',
        en: 'Caption text',
      },
    };

    addText(defaultTexts[style.id]?.[locale] || style.name[locale as 'ar' | 'en'], style);
  };

  return (
    <div className="h-full flex flex-col overflow-y-auto">
      {/* Quick Text Styles */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'أنماط النص السريعة' : 'Quick Text Styles'}
        </h3>
        <div className="space-y-2">
          {textStyles.map((style) => (
            <button
              key={style.id}
              onClick={() => addQuickText(style)}
              className="w-full p-3 text-start border border-slate-200 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: style.fontFamily,
                    fontSize: Math.min(style.fontSize * 0.5, 24),
                    fontWeight: style.fontWeight,
                  }}
                  className="text-slate-700 group-hover:text-indigo-600"
                >
                  {style.name[locale as 'ar' | 'en']}
                </span>
                <Plus className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Text Input */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'نص مخصص' : 'Custom Text'}
        </h3>
        <textarea
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
          placeholder={locale === 'ar' ? 'أدخل النص هنا...' : 'Enter your text here...'}
          className="w-full p-3 border border-slate-200 rounded-lg resize-none h-20 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm"
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
        />
        <button
          onClick={() => addText()}
          className="w-full mt-2 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
        >
          <Type className="w-4 h-4" />
          {locale === 'ar' ? 'إضافة النص' : 'Add Text'}
        </button>
      </div>

      {/* Font Selection */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'الخط' : 'Font'}
        </h3>

        {/* Font Category Filter */}
        <div className="flex flex-wrap gap-1 mb-3">
          {fontCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFontCategoryFilter(cat.id)}
              className={cn(
                'px-2 py-1 text-xs rounded-full transition-colors',
                fontCategoryFilter === cat.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              {cat.name[locale as 'ar' | 'en']}
            </button>
          ))}
        </div>

        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm"
          style={{ fontFamily }}
        >
          {filteredFonts.map((font) => (
            <option key={font.name} value={font.name} style={{ fontFamily: font.name }}>
              {locale === 'ar' ? font.ar : font.name}
            </option>
          ))}
        </select>
      </div>

      {/* Font Size */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'الحجم' : 'Size'}
        </h3>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={8}
            max={200}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="flex-1"
          />
          <input
            type="number"
            min={8}
            max={200}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-16 p-2 border border-slate-200 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Text Formatting */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'التنسيق' : 'Formatting'}
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsBold(!isBold)}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              isBold
                ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsItalic(!isItalic)}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              isItalic
                ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsUnderline(!isUnderline)}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              isUnderline
                ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            <Underline className="w-4 h-4" />
          </button>
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <button
            onClick={() => setTextAlign('left')}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              textAlign === 'left'
                ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setTextAlign('center')}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              textAlign === 'center'
                ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            onClick={() => setTextAlign('right')}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              textAlign === 'right'
                ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            )}
          >
            <AlignRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Letter Spacing & Line Height */}
      <div className="p-4 border-b border-slate-200 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-slate-900">
              {locale === 'ar' ? 'تباعد الحروف' : 'Letter Spacing'}
            </h3>
            <span className="text-xs text-slate-500">{letterSpacing}</span>
          </div>
          <input
            type="range"
            min={-5}
            max={20}
            value={letterSpacing}
            onChange={(e) => setLetterSpacing(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-slate-900">
              {locale === 'ar' ? 'ارتفاع السطر' : 'Line Height'}
            </h3>
            <span className="text-xs text-slate-500">{lineHeight.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={3}
            step={0.1}
            value={lineHeight}
            onChange={(e) => setLineHeight(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Text Color */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'لون النص' : 'Text Color'}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setTextColor(color)}
              className={cn(
                'w-7 h-7 rounded-lg border-2 transition-transform hover:scale-110',
                textColor === color ? 'border-indigo-600 ring-1 ring-indigo-600' : 'border-slate-200',
                color === '#ffffff' && 'border-slate-300'
              )}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <input
            type="color"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
            className="w-8 h-8 rounded border-0 cursor-pointer"
          />
          <input
            type="text"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
            className="flex-1 p-2 border border-slate-200 rounded-lg text-sm uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>
    </div>
  );
}

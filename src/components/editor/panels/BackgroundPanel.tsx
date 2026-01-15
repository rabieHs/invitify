'use client';

import React, { useState } from 'react';
import { fabric } from 'fabric';
import {
  Upload,
  Check,
  Palette,
  ImageIcon,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { backgroundPresets } from '@/data/editorElements';

interface BackgroundPanelProps {
  locale: string;
  canvas: fabric.Canvas | null;
}

type BackgroundTab = 'colors' | 'gradients' | 'images' | 'patterns';

const solidColors = [
  '#ffffff', '#f8f9fa', '#e9ecef', '#dee2e6', '#ced4da',
  '#adb5bd', '#6c757d', '#495057', '#343a40', '#212529',
  '#000000', '#1a1a2e', '#16213e', '#0f3460', '#533483',
  '#e94560', '#ff6b6b', '#ffc93c', '#95d5b2', '#52b788',
  '#2d6a4f', '#40916c', '#74c0fc', '#4dabf7', '#339af0',
  '#228be6', '#1c7ed6', '#1971c2', '#cc5de8', '#be4bdb',
  '#ae3ec9', '#9c36b5', '#862e9c', '#f783ac', '#f06595',
  '#e64980', '#d6336c', '#c2255c', '#ffd43b', '#fab005',
  '#f59f00', '#f08c00', '#e8590c', '#d9480f', '#fff0f6',
  '#f8f0fc', '#f3f0ff', '#edf2ff', '#e7f5ff', '#e3fafc',
  '#e6fcf5', '#ebfbee', '#fff9db', '#fff4e6', '#D4AF37',
  '#B8860B', '#8B4513', '#A0522D', '#CD853F', '#DEB887',
];

const gradientPresets = [
  { id: 'sunset', name: { ar: 'غروب', en: 'Sunset' }, colors: ['#ff9a9e', '#fecfef', '#fecfef'] },
  { id: 'ocean', name: { ar: 'محيط', en: 'Ocean' }, colors: ['#667eea', '#764ba2'] },
  { id: 'forest', name: { ar: 'غابة', en: 'Forest' }, colors: ['#11998e', '#38ef7d'] },
  { id: 'royal', name: { ar: 'ملكي', en: 'Royal' }, colors: ['#141E30', '#243B55'] },
  { id: 'rose-gold', name: { ar: 'ذهبي وردي', en: 'Rose Gold' }, colors: ['#f5e6d3', '#e8c4a0', '#d4af37'] },
  { id: 'peach', name: { ar: 'خوخي', en: 'Peach' }, colors: ['#ffecd2', '#fcb69f'] },
  { id: 'midnight', name: { ar: 'منتصف الليل', en: 'Midnight' }, colors: ['#232526', '#414345'] },
  { id: 'cherry', name: { ar: 'كرزي', en: 'Cherry' }, colors: ['#eb3349', '#f45c43'] },
  { id: 'cool-blues', name: { ar: 'أزرق بارد', en: 'Cool Blues' }, colors: ['#2193b0', '#6dd5ed'] },
  { id: 'lavender', name: { ar: 'لافندر', en: 'Lavender' }, colors: ['#ee9ca7', '#ffdde1'] },
  { id: 'emerald', name: { ar: 'زمردي', en: 'Emerald' }, colors: ['#348f50', '#56b4d3'] },
  { id: 'autumn', name: { ar: 'خريفي', en: 'Autumn' }, colors: ['#DAD299', '#B0DAB9'] },
  { id: 'pink-purple', name: { ar: 'وردي بنفسجي', en: 'Pink Purple' }, colors: ['#ff758c', '#ff7eb3'] },
  { id: 'golden-hour', name: { ar: 'الساعة الذهبية', en: 'Golden Hour' }, colors: ['#f5af19', '#f12711'] },
  { id: 'moonlit', name: { ar: 'ضوء القمر', en: 'Moonlit' }, colors: ['#0f0c29', '#302b63', '#24243e'] },
  { id: 'blush', name: { ar: 'أحمر الخدود', en: 'Blush' }, colors: ['#ffecd2', '#fcb69f'] },
];

const patternPresets = [
  {
    id: 'dots',
    name: { ar: 'نقاط', en: 'Dots' },
    svg: `<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="2" fill="#00000020"/></svg>`,
  },
  {
    id: 'lines',
    name: { ar: 'خطوط', en: 'Lines' },
    svg: `<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="10" x2="20" y2="10" stroke="#00000020" stroke-width="1"/></svg>`,
  },
  {
    id: 'diagonal',
    name: { ar: 'مائلة', en: 'Diagonal' },
    svg: `<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="20" x2="20" y2="0" stroke="#00000020" stroke-width="1"/></svg>`,
  },
  {
    id: 'grid',
    name: { ar: 'شبكة', en: 'Grid' },
    svg: `<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><line x1="0" y1="10" x2="20" y2="10" stroke="#00000015" stroke-width="1"/><line x1="10" y1="0" x2="10" y2="20" stroke="#00000015" stroke-width="1"/></svg>`,
  },
  {
    id: 'diamonds',
    name: { ar: 'معينات', en: 'Diamonds' },
    svg: `<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><polygon points="10,0 20,10 10,20 0,10" fill="none" stroke="#00000015" stroke-width="1"/></svg>`,
  },
  {
    id: 'zigzag',
    name: { ar: 'متعرج', en: 'Zigzag' },
    svg: `<svg width="20" height="20" xmlns="http://www.w3.org/2000/svg"><polyline points="0,15 5,5 10,15 15,5 20,15" fill="none" stroke="#00000020" stroke-width="1"/></svg>`,
  },
];

export function BackgroundPanel({ locale, canvas }: BackgroundPanelProps) {
  const [activeTab, setActiveTab] = useState<BackgroundTab>('colors');
  const [selectedColor, setSelectedColor] = useState('#ffffff');
  const [gradientAngle, setGradientAngle] = useState(135);
  const [customGradientColors, setCustomGradientColors] = useState(['#667eea', '#764ba2']);

  const tabs = [
    { id: 'colors' as BackgroundTab, icon: Palette, label: locale === 'ar' ? 'ألوان' : 'Colors' },
    { id: 'gradients' as BackgroundTab, icon: Sparkles, label: locale === 'ar' ? 'تدرجات' : 'Gradients' },
    { id: 'images' as BackgroundTab, icon: ImageIcon, label: locale === 'ar' ? 'صور' : 'Images' },
    { id: 'patterns' as BackgroundTab, icon: Palette, label: locale === 'ar' ? 'أنماط' : 'Patterns' },
  ];

  const setBackgroundColor = (color: string) => {
    if (!canvas) return;
    setSelectedColor(color);
    canvas.setBackgroundColor(color, () => {
      canvas.renderAll();
    });
  };

  const setBackgroundGradient = (colors: string[], angle: number = gradientAngle) => {
    if (!canvas) return;

    const angleRad = (angle - 90) * (Math.PI / 180);
    const x1 = 0.5 + Math.cos(angleRad) * 0.5;
    const y1 = 0.5 + Math.sin(angleRad) * 0.5;
    const x2 = 0.5 - Math.cos(angleRad) * 0.5;
    const y2 = 0.5 - Math.sin(angleRad) * 0.5;

    const colorStops: Record<string, string> = {};
    colors.forEach((color, index) => {
      colorStops[String(index / (colors.length - 1))] = color;
    });

    const gradient = new fabric.Gradient({
      type: 'linear',
      coords: {
        x1: x1 * canvas.getWidth(),
        y1: y1 * canvas.getHeight(),
        x2: x2 * canvas.getWidth(),
        y2: y2 * canvas.getHeight(),
      },
      colorStops: colors.map((color, index) => ({
        offset: index / (colors.length - 1),
        color,
      })),
    });

    // Create a rect with gradient as background
    const bgRect = new fabric.Rect({
      left: 0,
      top: 0,
      width: canvas.getWidth(),
      height: canvas.getHeight(),
      fill: gradient,
      selectable: false,
      evented: false,
    });

    // Remove existing background
    const existingBg = canvas.getObjects().find((obj) => (obj as fabric.Object & { isBackground?: boolean }).isBackground);
    if (existingBg) {
      canvas.remove(existingBg);
    }

    (bgRect as fabric.Object & { isBackground?: boolean }).isBackground = true;
    canvas.add(bgRect);
    canvas.sendToBack(bgRect);
    canvas.renderAll();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !canvas) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imgUrl = event.target?.result as string;
      fabric.Image.fromURL(imgUrl, (img) => {
        // Scale to cover canvas
        const scaleX = canvas.getWidth() / (img.width || 1);
        const scaleY = canvas.getHeight() / (img.height || 1);
        const scale = Math.max(scaleX, scaleY);

        img.set({
          scaleX: scale,
          scaleY: scale,
          left: 0,
          top: 0,
          originX: 'left',
          originY: 'top',
          selectable: false,
          evented: false,
        });

        // Remove existing background
        const existingBg = canvas.getObjects().find((obj) => (obj as fabric.Object & { isBackground?: boolean }).isBackground);
        if (existingBg) {
          canvas.remove(existingBg);
        }

        (img as fabric.Object & { isBackground?: boolean }).isBackground = true;
        canvas.add(img);
        canvas.sendToBack(img);
        canvas.renderAll();
      });
    };
    reader.readAsDataURL(file);
  };

  const setBackgroundPattern = (patternSvg: string, bgColor: string = '#ffffff') => {
    if (!canvas) return;

    // First set a solid background color
    canvas.setBackgroundColor(bgColor, () => {
      // Then create pattern overlay
      const patternDataUrl = `data:image/svg+xml,${encodeURIComponent(patternSvg)}`;

      fabric.Image.fromURL(patternDataUrl, (patternImg) => {
        const pattern = new fabric.Pattern({
          source: patternImg.getElement() as HTMLImageElement,
          repeat: 'repeat',
        });

        const patternRect = new fabric.Rect({
          left: 0,
          top: 0,
          width: canvas.getWidth(),
          height: canvas.getHeight(),
          fill: pattern,
          selectable: false,
          evented: false,
        });

        // Remove existing background
        const existingBg = canvas.getObjects().find((obj) => (obj as fabric.Object & { isBackground?: boolean }).isBackground);
        if (existingBg) {
          canvas.remove(existingBg);
        }

        (patternRect as fabric.Object & { isBackground?: boolean }).isBackground = true;
        canvas.add(patternRect);
        canvas.sendToBack(patternRect);
        canvas.renderAll();
      });
    });
  };

  const removeBackground = () => {
    if (!canvas) return;
    const existingBg = canvas.getObjects().find((obj) => (obj as fabric.Object & { isBackground?: boolean }).isBackground);
    if (existingBg) {
      canvas.remove(existingBg);
    }
    canvas.setBackgroundColor('#ffffff', () => {
      canvas.renderAll();
    });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Tab Headers */}
      <div className="flex border-b border-slate-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 py-3 px-2 text-xs font-medium flex flex-col items-center gap-1 transition-colors',
              activeTab === tab.id
                ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Reset Background Button */}
      <div className="p-3 border-b border-slate-200">
        <button
          onClick={removeBackground}
          className="w-full py-2 px-3 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
        >
          {locale === 'ar' ? 'إزالة الخلفية' : 'Reset Background'}
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === 'colors' && (
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              {locale === 'ar' ? 'ألوان صلبة' : 'Solid Colors'}
            </h3>
            <div className="grid grid-cols-6 gap-2">
              {solidColors.map((color) => (
                <button
                  key={color}
                  onClick={() => setBackgroundColor(color)}
                  className={cn(
                    'aspect-square rounded-lg border-2 transition-transform hover:scale-105 relative',
                    selectedColor === color ? 'border-indigo-600 ring-2 ring-indigo-600 ring-offset-1' : 'border-slate-200',
                    color === '#ffffff' && 'border-slate-300'
                  )}
                  style={{ backgroundColor: color }}
                >
                  {selectedColor === color && (
                    <Check className="w-3 h-3 absolute inset-0 m-auto text-indigo-600" />
                  )}
                </button>
              ))}
            </div>

            {/* Custom Color Picker */}
            <div className="mt-4">
              <h4 className="text-xs font-medium text-slate-500 mb-2">
                {locale === 'ar' ? 'لون مخصص' : 'Custom Color'}
              </h4>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={selectedColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-10 h-10 rounded-lg border-0 cursor-pointer"
                />
                <input
                  type="text"
                  value={selectedColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="flex-1 p-2 border border-slate-200 rounded-lg text-sm uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gradients' && (
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              {locale === 'ar' ? 'تدرجات جاهزة' : 'Gradient Presets'}
            </h3>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {gradientPresets.map((gradient) => (
                <button
                  key={gradient.id}
                  onClick={() => setBackgroundGradient(gradient.colors)}
                  className="aspect-square rounded-lg border border-slate-200 hover:border-indigo-400 transition-colors overflow-hidden"
                  style={{
                    background: `linear-gradient(${gradientAngle}deg, ${gradient.colors.join(', ')})`,
                  }}
                  title={gradient.name[locale as 'ar' | 'en']}
                />
              ))}
            </div>

            {/* Gradient Angle */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-medium text-slate-500">
                  {locale === 'ar' ? 'زاوية التدرج' : 'Gradient Angle'}
                </h4>
                <span className="text-xs text-slate-400">{gradientAngle}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={gradientAngle}
                onChange={(e) => {
                  setGradientAngle(Number(e.target.value));
                  setBackgroundGradient(customGradientColors, Number(e.target.value));
                }}
                className="w-full"
              />
            </div>

            {/* Custom Gradient */}
            <div className="mt-4">
              <h4 className="text-xs font-medium text-slate-500 mb-2">
                {locale === 'ar' ? 'تدرج مخصص' : 'Custom Gradient'}
              </h4>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customGradientColors[0]}
                  onChange={(e) => {
                    const newColors = [e.target.value, customGradientColors[1]];
                    setCustomGradientColors(newColors);
                    setBackgroundGradient(newColors);
                  }}
                  className="w-10 h-10 rounded-lg border-0 cursor-pointer"
                />
                <div className="flex-1 h-8 rounded-lg"
                  style={{
                    background: `linear-gradient(${gradientAngle}deg, ${customGradientColors.join(', ')})`,
                  }}
                />
                <input
                  type="color"
                  value={customGradientColors[1]}
                  onChange={(e) => {
                    const newColors = [customGradientColors[0], e.target.value];
                    setCustomGradientColors(newColors);
                    setBackgroundGradient(newColors);
                  }}
                  className="w-10 h-10 rounded-lg border-0 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'images' && (
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              {locale === 'ar' ? 'صورة خلفية' : 'Background Image'}
            </h3>

            {/* Upload Image */}
            <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors bg-slate-50">
              <Upload className="w-10 h-10 text-slate-400 mb-2" />
              <span className="text-sm text-slate-500">
                {locale === 'ar' ? 'انقر لرفع صورة' : 'Click to upload image'}
              </span>
              <span className="text-xs text-slate-400 mt-1">
                PNG, JPG {locale === 'ar' ? 'أو' : 'or'} GIF
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <p className="text-xs text-slate-400 mt-3 text-center">
              {locale === 'ar'
                ? 'ستُمدد الصورة لتغطية الخلفية بالكامل'
                : 'Image will be stretched to cover the background'}
            </p>
          </div>
        )}

        {activeTab === 'patterns' && (
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              {locale === 'ar' ? 'أنماط' : 'Patterns'}
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {patternPresets.map((pattern) => (
                <button
                  key={pattern.id}
                  onClick={() => setBackgroundPattern(pattern.svg)}
                  className="aspect-square rounded-lg border border-slate-200 hover:border-indigo-400 transition-colors flex items-center justify-center p-2"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(pattern.svg)}")`,
                    backgroundRepeat: 'repeat',
                    backgroundColor: '#ffffff',
                  }}
                  title={pattern.name[locale as 'ar' | 'en']}
                >
                  <span className="text-xs text-slate-500 bg-white/80 px-2 py-1 rounded">
                    {pattern.name[locale as 'ar' | 'en']}
                  </span>
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-400 mt-4 text-center">
              {locale === 'ar'
                ? 'الأنماط شفافة وتُضاف فوق لون الخلفية'
                : 'Patterns are transparent and overlay the background color'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

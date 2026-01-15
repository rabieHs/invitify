'use client';

import React, { useState } from 'react';
import { fabric } from 'fabric';
import {
  Upload,
  Link,
  ImageIcon,
  Crop,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImagePanelProps {
  locale: string;
  canvas: fabric.Canvas | null;
}

// Sample stock images for quick use
const stockImages = [
  {
    id: 'flowers-1',
    name: { ar: 'زهور', en: 'Flowers' },
    url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400',
    thumbnail: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=100',
  },
  {
    id: 'confetti',
    name: { ar: 'قصاصات', en: 'Confetti' },
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400',
    thumbnail: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=100',
  },
  {
    id: 'balloons',
    name: { ar: 'بالونات', en: 'Balloons' },
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
    thumbnail: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=100',
  },
  {
    id: 'wedding-rings',
    name: { ar: 'خواتم زفاف', en: 'Wedding Rings' },
    url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400',
    thumbnail: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=100',
  },
  {
    id: 'cake',
    name: { ar: 'كعكة', en: 'Cake' },
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    thumbnail: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100',
  },
  {
    id: 'lanterns',
    name: { ar: 'فوانيس', en: 'Lanterns' },
    url: 'https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?w=400',
    thumbnail: 'https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?w=100',
  },
];

// Decorative frames/borders
const decorativeFrames = [
  {
    id: 'gold-ornate',
    name: { ar: 'إطار ذهبي مزخرف', en: 'Gold Ornate Frame' },
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="180" height="180" fill="none" stroke="#D4AF37" stroke-width="4"/>
      <rect x="20" y="20" width="160" height="160" fill="none" stroke="#D4AF37" stroke-width="2"/>
      <circle cx="10" cy="10" r="8" fill="#D4AF37"/>
      <circle cx="190" cy="10" r="8" fill="#D4AF37"/>
      <circle cx="10" cy="190" r="8" fill="#D4AF37"/>
      <circle cx="190" cy="190" r="8" fill="#D4AF37"/>
    </svg>`,
  },
  {
    id: 'floral-corners',
    name: { ar: 'زوايا زهرية', en: 'Floral Corners' },
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M10,30 Q30,10 50,30 Q30,50 10,30" fill="#D4AF37"/>
      <path d="M150,30 Q170,10 190,30 Q170,50 150,30" fill="#D4AF37"/>
      <path d="M10,170 Q30,150 50,170 Q30,190 10,170" fill="#D4AF37"/>
      <path d="M150,170 Q170,150 190,170 Q170,190 150,170" fill="#D4AF37"/>
    </svg>`,
  },
  {
    id: 'simple-border',
    name: { ar: 'حدود بسيطة', en: 'Simple Border' },
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="5" width="190" height="190" fill="none" stroke="#333" stroke-width="3"/>
      <rect x="15" y="15" width="170" height="170" fill="none" stroke="#333" stroke-width="1"/>
    </svg>`,
  },
  {
    id: 'dashed-border',
    name: { ar: 'حدود متقطعة', en: 'Dashed Border' },
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="180" height="180" fill="none" stroke="#666" stroke-width="2" stroke-dasharray="10,5"/>
    </svg>`,
  },
];

export function ImagePanel({ locale, canvas }: ImagePanelProps) {
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !canvas) return;

    setIsLoading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const imgUrl = event.target?.result as string;
      addImageToCanvas(imgUrl);
    };
    reader.readAsDataURL(file);
  };

  const addImageToCanvas = (url: string) => {
    if (!canvas) return;

    setIsLoading(true);
    fabric.Image.fromURL(
      url,
      (img) => {
        // Scale image to fit nicely on canvas
        const maxWidth = canvas.getWidth() * 0.6;
        const maxHeight = canvas.getHeight() * 0.6;
        const scale = Math.min(maxWidth / (img.width || 1), maxHeight / (img.height || 1));

        img.set({
          scaleX: scale,
          scaleY: scale,
          left: canvas.getWidth() / 2,
          top: canvas.getHeight() / 2,
          originX: 'center',
          originY: 'center',
        });

        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
        setIsLoading(false);
      },
      { crossOrigin: 'anonymous' }
    );
  };

  const addImageFromUrl = () => {
    if (!imageUrl.trim()) return;
    addImageToCanvas(imageUrl);
    setImageUrl('');
  };

  const addDecorativeFrame = (svg: string) => {
    if (!canvas) return;

    fabric.loadSVGFromString(svg, (objects, options) => {
      const frame = fabric.util.groupSVGElements(objects, options);

      // Scale to canvas size
      const scale = Math.min(
        canvas.getWidth() / (frame.width || 200),
        canvas.getHeight() / (frame.height || 200)
      ) * 0.9;

      frame.set({
        scaleX: scale,
        scaleY: scale,
        left: canvas.getWidth() / 2,
        top: canvas.getHeight() / 2,
        originX: 'center',
        originY: 'center',
      });

      canvas.add(frame);
      canvas.setActiveObject(frame);
      canvas.renderAll();
    });
  };

  return (
    <div className="h-full flex flex-col overflow-y-auto">
      {/* Upload Section */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'رفع صورة' : 'Upload Image'}
        </h3>
        <label className={cn(
          'flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors bg-slate-50',
          isLoading && 'opacity-50 pointer-events-none'
        )}>
          {isLoading ? (
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600" />
          ) : (
            <>
              <Upload className="w-8 h-8 text-slate-400 mb-2" />
              <span className="text-sm text-slate-500">
                {locale === 'ar' ? 'انقر لرفع صورة' : 'Click to upload'}
              </span>
              <span className="text-xs text-slate-400 mt-1">PNG, JPG, GIF, SVG</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            disabled={isLoading}
          />
        </label>
      </div>

      {/* URL Input */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'من رابط' : 'From URL'}
        </h3>
        <div className="flex gap-2">
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder={locale === 'ar' ? 'أدخل رابط الصورة...' : 'Enter image URL...'}
            className="flex-1 p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            onClick={addImageFromUrl}
            disabled={!imageUrl.trim() || isLoading}
            className="px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Link className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Decorative Frames */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'إطارات زخرفية' : 'Decorative Frames'}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {decorativeFrames.map((frame) => (
            <button
              key={frame.id}
              onClick={() => addDecorativeFrame(frame.svg)}
              className="aspect-square p-2 rounded-lg border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 transition-colors"
              title={frame.name[locale as 'ar' | 'en']}
            >
              <div
                className="w-full h-full"
                dangerouslySetInnerHTML={{ __html: frame.svg }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Stock Images */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'صور جاهزة' : 'Stock Images'}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {stockImages.map((image) => (
            <button
              key={image.id}
              onClick={() => addImageToCanvas(image.url)}
              className="aspect-video rounded-lg border border-slate-200 hover:border-indigo-400 overflow-hidden transition-colors relative group"
              title={image.name[locale as 'ar' | 'en']}
            >
              <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                <ImageIcon className="w-8 h-8 text-slate-300" />
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-medium">
                  {image.name[locale as 'ar' | 'en']}
                </span>
              </div>
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-3 text-center">
          {locale === 'ar'
            ? 'الصور من Unsplash - مجانية للاستخدام'
            : 'Images from Unsplash - free to use'}
        </p>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import {
  X,
  Upload,
  Palette,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Trash2,
  Copy,
  Lock,
  Unlock,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { fabric } from 'fabric';
import { cn } from '@/lib/utils';

interface EditorSidebarProps {
  locale: string;
  selectedObject: fabric.Object | null;
  canvas: fabric.Canvas | null;
  onClose: () => void;
  activeTool: string | null;
}

const fonts = [
  { name: 'Cairo', ar: 'القاهرة' },
  { name: 'Tajawal', ar: 'تجول' },
  { name: 'Amiri', ar: 'أميري' },
  { name: 'Lateef', ar: 'لطيف' },
  { name: 'Inter', ar: 'إنتر' },
  { name: 'Arial', ar: 'أريال' },
  { name: 'Georgia', ar: 'جورجيا' },
];

const colors = [
  '#000000', '#ffffff', '#ef4444', '#f97316', '#f59e0b',
  '#84cc16', '#22c55e', '#10b981', '#14b8a6', '#06b6d4',
  '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7',
  '#d946ef', '#ec4899', '#f43f5e', '#64748b', '#475569',
];

export function EditorSidebar({
  locale,
  selectedObject,
  canvas,
  onClose,
  activeTool,
}: EditorSidebarProps) {
  const [textContent, setTextContent] = useState('');
  const [fontSize, setFontSize] = useState(24);
  const [fontFamily, setFontFamily] = useState('Cairo');
  const [textColor, setTextColor] = useState('#000000');
  const [fillColor, setFillColor] = useState('#6366f1');

  const addText = () => {
    if (!canvas) return;

    const text = new fabric.IText(textContent || (locale === 'ar' ? 'نص جديد' : 'New Text'), {
      left: 100,
      top: 100,
      fontFamily,
      fontSize,
      fill: textColor,
      direction: locale === 'ar' ? 'rtl' : 'ltr',
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
  };

  const addShape = (type: string) => {
    if (!canvas) return;

    let shape: fabric.Object;

    switch (type) {
      case 'rectangle':
        shape = new fabric.Rect({
          left: 100,
          top: 100,
          width: 150,
          height: 100,
          fill: fillColor,
          stroke: '#000000',
          strokeWidth: 0,
        });
        break;
      case 'circle':
        shape = new fabric.Circle({
          left: 100,
          top: 100,
          radius: 50,
          fill: fillColor,
          stroke: '#000000',
          strokeWidth: 0,
        });
        break;
      case 'triangle':
        shape = new fabric.Triangle({
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          fill: fillColor,
          stroke: '#000000',
          strokeWidth: 0,
        });
        break;
      case 'line':
        shape = new fabric.Line([50, 50, 200, 50], {
          stroke: fillColor,
          strokeWidth: 3,
        });
        break;
      default:
        return;
    }

    canvas.add(shape);
    canvas.setActiveObject(shape);
    canvas.renderAll();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !canvas) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imgUrl = event.target?.result as string;
      fabric.Image.fromURL(imgUrl, (img) => {
        img.scaleToWidth(200);
        img.set({ left: 100, top: 100 });
        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
      });
    };
    reader.readAsDataURL(file);
  };

  const updateSelectedObject = (property: string, value: unknown) => {
    if (!selectedObject || !canvas) return;
    selectedObject.set(property as keyof fabric.Object, value);
    canvas.renderAll();
  };

  const deleteSelectedObject = () => {
    if (!selectedObject || !canvas) return;
    canvas.remove(selectedObject);
    canvas.renderAll();
  };

  const duplicateSelectedObject = () => {
    if (!selectedObject || !canvas) return;
    selectedObject.clone((cloned: fabric.Object) => {
      cloned.set({
        left: (selectedObject.left || 0) + 20,
        top: (selectedObject.top || 0) + 20,
      });
      canvas.add(cloned);
      canvas.setActiveObject(cloned);
      canvas.renderAll();
    });
  };

  const bringForward = () => {
    if (!selectedObject || !canvas) return;
    canvas.bringForward(selectedObject);
    canvas.renderAll();
  };

  const sendBackward = () => {
    if (!selectedObject || !canvas) return;
    canvas.sendBackwards(selectedObject);
    canvas.renderAll();
  };

  const renderToolPanel = () => {
    switch (activeTool) {
      case 'text':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">
              {locale === 'ar' ? 'إضافة نص' : 'Add Text'}
            </h3>
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder={locale === 'ar' ? 'أدخل النص هنا...' : 'Enter text here...'}
              className="w-full p-3 border border-slate-200 rounded-lg resize-none h-24 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
            />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {locale === 'ar' ? 'الخط' : 'Font'}
              </label>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {fonts.map((font) => (
                  <option key={font.name} value={font.name}>
                    {locale === 'ar' ? font.ar : font.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {locale === 'ar' ? 'الحجم' : 'Size'}
              </label>
              <input
                type="number"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                min={8}
                max={200}
                className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {locale === 'ar' ? 'اللون' : 'Color'}
              </label>
              <div className="grid grid-cols-10 gap-1">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setTextColor(color)}
                    className={cn(
                      'w-6 h-6 rounded border-2 transition-transform hover:scale-110',
                      textColor === color ? 'border-indigo-600' : 'border-transparent'
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={addText}
              className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {locale === 'ar' ? 'إضافة النص' : 'Add Text'}
            </button>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">
              {locale === 'ar' ? 'إضافة صورة' : 'Add Image'}
            </h3>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors">
              <Upload className="w-8 h-8 text-slate-400 mb-2" />
              <span className="text-sm text-slate-500">
                {locale === 'ar' ? 'انقر لرفع صورة' : 'Click to upload'}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        );

      case 'rectangle':
      case 'circle':
      case 'triangle':
      case 'line':
        return (
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900">
              {locale === 'ar' ? 'إضافة شكل' : 'Add Shape'}
            </h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                {locale === 'ar' ? 'اللون' : 'Color'}
              </label>
              <div className="grid grid-cols-10 gap-1">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setFillColor(color)}
                    className={cn(
                      'w-6 h-6 rounded border-2 transition-transform hover:scale-110',
                      fillColor === color ? 'border-indigo-600' : 'border-transparent'
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={() => addShape(activeTool)}
              className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {locale === 'ar' ? 'إضافة الشكل' : 'Add Shape'}
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  const renderObjectProperties = () => {
    if (!selectedObject) return null;

    const isText = selectedObject.type === 'i-text' || selectedObject.type === 'text';

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">
            {locale === 'ar' ? 'خصائص العنصر' : 'Object Properties'}
          </h3>
          <div className="flex items-center gap-1">
            <button
              onClick={duplicateSelectedObject}
              className="p-1.5 hover:bg-slate-100 rounded"
              title={locale === 'ar' ? 'تكرار' : 'Duplicate'}
            >
              <Copy className="w-4 h-4 text-slate-600" />
            </button>
            <button
              onClick={deleteSelectedObject}
              className="p-1.5 hover:bg-red-100 rounded"
              title={locale === 'ar' ? 'حذف' : 'Delete'}
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>

        {/* Position */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-slate-500 mb-1">X</label>
            <input
              type="number"
              value={Math.round(selectedObject.left || 0)}
              onChange={(e) => updateSelectedObject('left', Number(e.target.value))}
              className="w-full p-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Y</label>
            <input
              type="number"
              value={Math.round(selectedObject.top || 0)}
              onChange={(e) => updateSelectedObject('top', Number(e.target.value))}
              className="w-full p-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Size */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              {locale === 'ar' ? 'العرض' : 'Width'}
            </label>
            <input
              type="number"
              value={Math.round((selectedObject.width || 0) * (selectedObject.scaleX || 1))}
              onChange={(e) => {
                const newWidth = Number(e.target.value);
                updateSelectedObject('scaleX', newWidth / (selectedObject.width || 1));
              }}
              className="w-full p-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              {locale === 'ar' ? 'الارتفاع' : 'Height'}
            </label>
            <input
              type="number"
              value={Math.round((selectedObject.height || 0) * (selectedObject.scaleY || 1))}
              onChange={(e) => {
                const newHeight = Number(e.target.value);
                updateSelectedObject('scaleY', newHeight / (selectedObject.height || 1));
              }}
              className="w-full p-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Opacity */}
        <div>
          <label className="block text-xs text-slate-500 mb-1">
            {locale === 'ar' ? 'الشفافية' : 'Opacity'}
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={(selectedObject.opacity || 1) * 100}
            onChange={(e) => updateSelectedObject('opacity', Number(e.target.value) / 100)}
            className="w-full"
          />
        </div>

        {/* Rotation */}
        <div>
          <label className="block text-xs text-slate-500 mb-1">
            {locale === 'ar' ? 'الدوران' : 'Rotation'}
          </label>
          <input
            type="range"
            min={0}
            max={360}
            value={selectedObject.angle || 0}
            onChange={(e) => updateSelectedObject('angle', Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Text-specific properties */}
        {isText && (
          <>
            <div className="border-t border-slate-200 pt-4">
              <label className="block text-xs text-slate-500 mb-1">
                {locale === 'ar' ? 'الخط' : 'Font'}
              </label>
              <select
                value={(selectedObject as fabric.IText).fontFamily}
                onChange={(e) => updateSelectedObject('fontFamily', e.target.value)}
                className="w-full p-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {fonts.map((font) => (
                  <option key={font.name} value={font.name}>
                    {font.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  updateSelectedObject(
                    'fontWeight',
                    (selectedObject as fabric.IText).fontWeight === 'bold' ? 'normal' : 'bold'
                  )
                }
                className={cn(
                  'p-2 rounded border',
                  (selectedObject as fabric.IText).fontWeight === 'bold'
                    ? 'bg-indigo-100 border-indigo-300'
                    : 'border-slate-200'
                )}
              >
                <Bold className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  updateSelectedObject(
                    'fontStyle',
                    (selectedObject as fabric.IText).fontStyle === 'italic' ? 'normal' : 'italic'
                  )
                }
                className={cn(
                  'p-2 rounded border',
                  (selectedObject as fabric.IText).fontStyle === 'italic'
                    ? 'bg-indigo-100 border-indigo-300'
                    : 'border-slate-200'
                )}
              >
                <Italic className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  updateSelectedObject(
                    'underline',
                    !(selectedObject as fabric.IText).underline
                  )
                }
                className={cn(
                  'p-2 rounded border',
                  (selectedObject as fabric.IText).underline
                    ? 'bg-indigo-100 border-indigo-300'
                    : 'border-slate-200'
                )}
              >
                <Underline className="w-4 h-4" />
              </button>
              <div className="flex-1" />
              <button
                onClick={() => updateSelectedObject('textAlign', 'left')}
                className={cn(
                  'p-2 rounded border',
                  (selectedObject as fabric.IText).textAlign === 'left'
                    ? 'bg-indigo-100 border-indigo-300'
                    : 'border-slate-200'
                )}
              >
                <AlignLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => updateSelectedObject('textAlign', 'center')}
                className={cn(
                  'p-2 rounded border',
                  (selectedObject as fabric.IText).textAlign === 'center'
                    ? 'bg-indigo-100 border-indigo-300'
                    : 'border-slate-200'
                )}
              >
                <AlignCenter className="w-4 h-4" />
              </button>
              <button
                onClick={() => updateSelectedObject('textAlign', 'right')}
                className={cn(
                  'p-2 rounded border',
                  (selectedObject as fabric.IText).textAlign === 'right'
                    ? 'bg-indigo-100 border-indigo-300'
                    : 'border-slate-200'
                )}
              >
                <AlignRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}

        {/* Layer controls */}
        <div className="border-t border-slate-200 pt-4 flex items-center gap-2">
          <button
            onClick={bringForward}
            className="flex-1 py-2 px-3 border border-slate-200 rounded-lg text-sm flex items-center justify-center gap-1 hover:bg-slate-50"
          >
            <ChevronUp className="w-4 h-4" />
            {locale === 'ar' ? 'للأمام' : 'Forward'}
          </button>
          <button
            onClick={sendBackward}
            className="flex-1 py-2 px-3 border border-slate-200 rounded-lg text-sm flex items-center justify-center gap-1 hover:bg-slate-50"
          >
            <ChevronDown className="w-4 h-4" />
            {locale === 'ar' ? 'للخلف' : 'Backward'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="w-72 bg-white border-s border-slate-200 flex flex-col">
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <h2 className="font-semibold text-slate-900">
          {locale === 'ar' ? 'خصائص' : 'Properties'}
        </h2>
        <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded">
          <X className="w-5 h-5 text-slate-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {selectedObject ? renderObjectProperties() : renderToolPanel()}
      </div>
    </div>
  );
}

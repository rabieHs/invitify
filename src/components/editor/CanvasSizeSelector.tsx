'use client';

import React, { useState } from 'react';
import { ChevronDown, Check, Maximize2 } from 'lucide-react';
import { canvasSizes, canvasSizeCategories, CanvasSize, getDefaultCanvasSize } from '@/data/canvasSizes';
import { cn } from '@/lib/utils';

interface CanvasSizeSelectorProps {
  locale: string;
  currentSize: CanvasSize;
  onSizeChange: (size: CanvasSize) => void;
}

export function CanvasSizeSelector({ locale, currentSize, onSizeChange }: CanvasSizeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>(currentSize.category);

  const isArabic = locale === 'ar';

  const filteredSizes = canvasSizes.filter((size) => size.category === activeCategory);

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-sm"
      >
        <Maximize2 className="w-4 h-4 text-slate-500" />
        <span className="text-slate-700">
          {currentSize.name[isArabic ? 'ar' : 'en']}
        </span>
        <span className="text-slate-400 text-xs">
          {currentSize.width} × {currentSize.height}
        </span>
        <ChevronDown className={cn('w-4 h-4 text-slate-400 transition-transform', isOpen && 'rotate-180')} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown Panel */}
          <div className="absolute top-full mt-2 start-0 z-50 bg-white rounded-xl shadow-xl border border-slate-200 w-[400px] overflow-hidden">
            {/* Category Tabs */}
            <div className="flex border-b border-slate-200 overflow-x-auto">
              {canvasSizeCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    'flex-1 min-w-[80px] px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors',
                    activeCategory === category.id
                      ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600'
                      : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {category.name[isArabic ? 'ar' : 'en']}
                </button>
              ))}
            </div>

            {/* Size Options */}
            <div className="p-3 max-h-[300px] overflow-y-auto">
              <div className="grid grid-cols-2 gap-2">
                {filteredSizes.map((size) => {
                  const isSelected = currentSize.id === size.id;

                  // Calculate preview dimensions (max 60px)
                  const maxPreviewSize = 50;
                  const ratio = size.width / size.height;
                  let previewWidth, previewHeight;

                  if (ratio > 1) {
                    previewWidth = maxPreviewSize;
                    previewHeight = maxPreviewSize / ratio;
                  } else {
                    previewHeight = maxPreviewSize;
                    previewWidth = maxPreviewSize * ratio;
                  }

                  return (
                    <button
                      key={size.id}
                      onClick={() => {
                        onSizeChange(size);
                        setIsOpen(false);
                      }}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-lg border transition-all text-start',
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500'
                          : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                      )}
                    >
                      {/* Size Preview */}
                      <div
                        className={cn(
                          'flex-shrink-0 bg-white border-2 rounded-sm flex items-center justify-center',
                          isSelected ? 'border-indigo-400' : 'border-slate-300'
                        )}
                        style={{
                          width: previewWidth,
                          height: previewHeight,
                        }}
                      >
                        <Maximize2 className="w-3 h-3 text-slate-400" />
                      </div>

                      {/* Size Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span className={cn(
                            'text-sm font-medium truncate',
                            isSelected ? 'text-indigo-700' : 'text-slate-700'
                          )}>
                            {size.name[isArabic ? 'ar' : 'en']}
                          </span>
                          {isSelected && (
                            <Check className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-slate-500">
                          {size.width} × {size.height}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Size Option */}
            <div className="p-3 border-t border-slate-200 bg-slate-50">
              <button
                onClick={() => {
                  // TODO: Open custom size modal
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                {isArabic ? 'حجم مخصص...' : 'Custom size...'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CanvasSizeSelector;

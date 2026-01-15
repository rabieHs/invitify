'use client';

import React from 'react';
import {
  Type,
  Image,
  Square,
  Circle,
  Minus,
  Triangle,
  Sticker,
  Music,
  Layers,
  Undo2,
  Redo2,
  Download,
  Save,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ToolbarItem {
  id: string;
  icon: React.ElementType;
  label: string;
  labelAr: string;
}

const tools: ToolbarItem[] = [
  { id: 'text', icon: Type, label: 'Text', labelAr: 'نص' },
  { id: 'image', icon: Image, label: 'Image', labelAr: 'صورة' },
  { id: 'rectangle', icon: Square, label: 'Rectangle', labelAr: 'مستطيل' },
  { id: 'circle', icon: Circle, label: 'Circle', labelAr: 'دائرة' },
  { id: 'line', icon: Minus, label: 'Line', labelAr: 'خط' },
  { id: 'triangle', icon: Triangle, label: 'Triangle', labelAr: 'مثلث' },
  { id: 'sticker', icon: Sticker, label: 'Sticker', labelAr: 'ملصق' },
  { id: 'audio', icon: Music, label: 'Audio', labelAr: 'صوت' },
];

interface EditorToolbarProps {
  locale: string;
  activeTool: string | null;
  onToolSelect: (toolId: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  onPreview: () => void;
  onExport: () => void;
  canUndo?: boolean;
  canRedo?: boolean;
}

export function EditorToolbar({
  locale,
  activeTool,
  onToolSelect,
  onUndo,
  onRedo,
  onSave,
  onPreview,
  onExport,
  canUndo = false,
  canRedo = false,
}: EditorToolbarProps) {
  return (
    <div className="w-16 bg-white border-e border-slate-200 flex flex-col">
      {/* Tools */}
      <div className="flex-1 p-2 space-y-1">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onToolSelect(tool.id)}
            className={cn(
              'w-full aspect-square rounded-lg flex flex-col items-center justify-center gap-1 transition-colors',
              activeTool === tool.id
                ? 'bg-indigo-100 text-indigo-600'
                : 'text-slate-600 hover:bg-slate-100'
            )}
            title={locale === 'ar' ? tool.labelAr : tool.label}
          >
            <tool.icon className="w-5 h-5" />
            <span className="text-[10px]">{locale === 'ar' ? tool.labelAr : tool.label}</span>
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200 mx-2" />

      {/* Actions */}
      <div className="p-2 space-y-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={cn(
            'w-full aspect-square rounded-lg flex items-center justify-center transition-colors',
            canUndo
              ? 'text-slate-600 hover:bg-slate-100'
              : 'text-slate-300 cursor-not-allowed'
          )}
          title={locale === 'ar' ? 'تراجع' : 'Undo'}
        >
          <Undo2 className="w-5 h-5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className={cn(
            'w-full aspect-square rounded-lg flex items-center justify-center transition-colors',
            canRedo
              ? 'text-slate-600 hover:bg-slate-100'
              : 'text-slate-300 cursor-not-allowed'
          )}
          title={locale === 'ar' ? 'إعادة' : 'Redo'}
        >
          <Redo2 className="w-5 h-5" />
        </button>

        <div className="border-t border-slate-200 my-2" />

        <button
          onClick={onSave}
          className="w-full aspect-square rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          title={locale === 'ar' ? 'حفظ' : 'Save'}
        >
          <Save className="w-5 h-5" />
        </button>
        <button
          onClick={onPreview}
          className="w-full aspect-square rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          title={locale === 'ar' ? 'معاينة' : 'Preview'}
        >
          <Eye className="w-5 h-5" />
        </button>
        <button
          onClick={onExport}
          className="w-full aspect-square rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          title={locale === 'ar' ? 'تحميل' : 'Export'}
        >
          <Download className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { fabric } from 'fabric';
import {
  Trash2,
  Copy,
  ChevronUp,
  ChevronDown,
  Lock,
  Unlock,
  FlipHorizontal,
  FlipVertical,
  RotateCw,
  Move,
  Maximize2,
  Palette,
  Layers,
  Eye,
  EyeOff,
  ChevronsUp,
  ChevronsDown,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Type,
  Search,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  GradientPicker,
  GradientConfig,
  gradientToFabric,
  isGradientFill,
  fabricToGradientConfig,
} from '../GradientPicker';

interface PropertiesPanelProps {
  locale: string;
  selectedObject: fabric.Object | null;
  canvas: fabric.Canvas | null;
}

const colors = [
  '#000000', '#ffffff', '#374151', '#6b7280', '#9ca3af',
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#D4AF37', '#B8860B', '#8B4513',
];

// Extended font list with Arabic and English fonts
// Arabic fonts always show Arabic preview text regardless of UI language
const fonts = [
  // Arabic Fonts - Traditional/Formal
  { name: 'Cairo', label: 'Cairo', labelAr: 'القاهرة', arabic: true, sample: 'دعوة زفاف سعيدة', category: 'modern' },
  { name: 'Tajawal', label: 'Tajawal', labelAr: 'تجوال', arabic: true, sample: 'أهلاً وسهلاً بكم', category: 'modern' },
  { name: 'Amiri', label: 'Amiri', labelAr: 'أميري', arabic: true, sample: 'بسم الله الرحمن الرحيم', category: 'traditional' },
  { name: 'Almarai', label: 'Almarai', labelAr: 'المراعي', arabic: true, sample: 'تشرفنا بحضوركم', category: 'modern' },
  { name: 'Changa', label: 'Changa', labelAr: 'تشانجا', arabic: true, sample: 'مبروك للعروسين', category: 'display' },
  { name: 'Lateef', label: 'Lateef', labelAr: 'لطيف', arabic: true, sample: 'يسعدنا دعوتكم', category: 'traditional' },
  { name: 'Scheherazade New', label: 'Scheherazade', labelAr: 'شهرزاد', arabic: true, sample: 'ألف مبروك وعقبال', category: 'traditional' },
  { name: 'Noto Naskh Arabic', label: 'Noto Naskh', labelAr: 'نوتو نسخ', arabic: true, sample: 'حفل زفاف مبارك', category: 'traditional' },
  { name: 'Aref Ruqaa', label: 'Aref Ruqaa', labelAr: 'عارف رقعة', arabic: true, sample: 'بطاقة دعوة خاصة', category: 'calligraphy' },
  { name: 'Reem Kufi', label: 'Reem Kufi', labelAr: 'ريم كوفي', arabic: true, sample: 'عيد ميلاد سعيد', category: 'kufi' },
  { name: 'Harmattan', label: 'Harmattan', labelAr: 'هرمتان', arabic: true, sample: 'نتشرف بدعوتكم', category: 'modern' },
  { name: 'Mada', label: 'Mada', labelAr: 'مدى', arabic: true, sample: 'حفل التخرج السنوي', category: 'modern' },
  { name: 'Markazi Text', label: 'Markazi', labelAr: 'مركزي', arabic: true, sample: 'مؤتمر دولي هام', category: 'modern' },
  { name: 'Mirza', label: 'Mirza', labelAr: 'ميرزا', arabic: true, sample: 'ليلة العمر الجميلة', category: 'display' },
  { name: 'Rakkas', label: 'Rakkas', labelAr: 'رقاص', arabic: true, sample: 'فرحة كبيرة', category: 'display' },
  // Arabic Fonts - Additional
  { name: 'El Messiri', label: 'El Messiri', labelAr: 'المسيري', arabic: true, sample: 'الحب والسعادة', category: 'modern' },
  { name: 'Lalezar', label: 'Lalezar', labelAr: 'لاله زار', arabic: true, sample: 'احتفال مميز', category: 'display' },
  { name: 'Lemonada', label: 'Lemonada', labelAr: 'ليمونادة', arabic: true, sample: 'حفلة ممتعة', category: 'display' },
  { name: 'Readex Pro', label: 'Readex Pro', labelAr: 'ريدكس برو', arabic: true, sample: 'دعوة رسمية', category: 'modern' },
  { name: 'Noto Kufi Arabic', label: 'Noto Kufi', labelAr: 'نوتو كوفي', arabic: true, sample: 'خط كوفي جميل', category: 'kufi' },
  { name: 'Baloo Bhaijaan 2', label: 'Baloo Bhaijaan', labelAr: 'بالو بهايجان', arabic: true, sample: 'مرحباً بالجميع', category: 'display' },
  { name: 'IBM Plex Sans Arabic', label: 'IBM Plex Arabic', labelAr: 'آي بي إم بلكس', arabic: true, sample: 'تصميم عصري', category: 'modern' },
  { name: 'Vazirmatn', label: 'Vazirmatn', labelAr: 'وزير متن', arabic: true, sample: 'نص عربي أنيق', category: 'modern' },
  { name: 'Gulzar', label: 'Gulzar', labelAr: 'جلزار', arabic: true, sample: 'حديقة الورود', category: 'traditional' },
  { name: 'Noto Sans Arabic', label: 'Noto Sans Arabic', labelAr: 'نوتو سانس', arabic: true, sample: 'خط حديث ونظيف', category: 'modern' },
  // English/Latin Fonts - Script/Handwriting
  { name: 'Great Vibes', label: 'Great Vibes', labelAr: 'جريت فايبز', arabic: false, sample: 'Wedding Invitation', category: 'script' },
  { name: 'Dancing Script', label: 'Dancing Script', labelAr: 'دانسنج سكربت', arabic: false, sample: 'Celebrate Love', category: 'script' },
  { name: 'Pacifico', label: 'Pacifico', labelAr: 'باسيفيكو', arabic: false, sample: 'Happy Birthday', category: 'script' },
  { name: 'Satisfy', label: 'Satisfy', labelAr: 'ساتسفاي', arabic: false, sample: 'Special Event', category: 'script' },
  { name: 'Sacramento', label: 'Sacramento', labelAr: 'ساكرامنتو', arabic: false, sample: 'Save the Date', category: 'script' },
  { name: 'Allura', label: 'Allura', labelAr: 'ألورا', arabic: false, sample: 'Forever Together', category: 'script' },
  { name: 'Alex Brush', label: 'Alex Brush', labelAr: 'أليكس براش', arabic: false, sample: 'With Love', category: 'script' },
  // English/Latin Fonts - Elegant/Serif
  { name: 'Playfair Display', label: 'Playfair Display', labelAr: 'بلايفير', arabic: false, sample: 'Elegant Affair', category: 'serif' },
  { name: 'Lora', label: 'Lora', labelAr: 'لورا', arabic: false, sample: 'Classic Style', category: 'serif' },
  { name: 'Cormorant Garamond', label: 'Cormorant', labelAr: 'كورمورانت', arabic: false, sample: 'Timeless Beauty', category: 'serif' },
  { name: 'Libre Baskerville', label: 'Libre Baskerville', labelAr: 'ليبر باسكرفيل', arabic: false, sample: 'Formal Event', category: 'serif' },
  // English/Latin Fonts - Modern/Sans
  { name: 'Inter', label: 'Inter', labelAr: 'إنتر', arabic: false, sample: 'Modern Design', category: 'sans' },
  { name: 'Montserrat', label: 'Montserrat', labelAr: 'مونتسيرات', arabic: false, sample: 'Clean & Bold', category: 'sans' },
  { name: 'Poppins', label: 'Poppins', labelAr: 'بوبينز', arabic: false, sample: 'Contemporary', category: 'sans' },
  { name: 'Roboto', label: 'Roboto', labelAr: 'روبوتو', arabic: false, sample: 'Professional', category: 'sans' },
  { name: 'Open Sans', label: 'Open Sans', labelAr: 'أوبن سانس', arabic: false, sample: 'Friendly Text', category: 'sans' },
  { name: 'Raleway', label: 'Raleway', labelAr: 'راليواي', arabic: false, sample: 'Sleek Design', category: 'sans' },
  { name: 'Quicksand', label: 'Quicksand', labelAr: 'كويك ساند', arabic: false, sample: 'Soft & Round', category: 'sans' },
];

// Stroke dash patterns
const strokeDashPatterns = [
  { name: 'solid', label: 'Solid', labelAr: 'متصل', value: [] },
  { name: 'dashed', label: 'Dashed', labelAr: 'متقطع', value: [10, 5] },
  { name: 'dotted', label: 'Dotted', labelAr: 'منقط', value: [2, 4] },
  { name: 'dash-dot', label: 'Dash-Dot', labelAr: 'شرطة-نقطة', value: [10, 5, 2, 5] },
];

export function PropertiesPanel({ locale, selectedObject, canvas }: PropertiesPanelProps) {
  const [objectProps, setObjectProps] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    angle: 0,
    opacity: 100,
    fill: '#000000',
    stroke: '',
    strokeWidth: 0,
    strokeDashArray: [] as number[],
    shadow: false,
    shadowColor: '#000000',
    shadowBlur: 10,
    shadowOffsetX: 5,
    shadowOffsetY: 5,
    locked: false,
    visible: true,
    // Text properties
    textContent: '',
    fontFamily: 'Cairo',
    fontSize: 24,
    fontWeight: 'normal',
    fontStyle: 'normal',
    underline: false,
    textAlign: 'left',
    lineHeight: 1.2,
    charSpacing: 0,
  });

  const [showFontPicker, setShowFontPicker] = useState(false);
  const [fontFilter, setFontFilter] = useState<'all' | 'arabic' | 'english'>('all');
  const [fontSearch, setFontSearch] = useState('');
  const [gradientConfig, setGradientConfig] = useState<GradientConfig | null>(null);

  const isText = selectedObject?.type === 'i-text' || selectedObject?.type === 'text';

  const updatePropsFromObject = useCallback(() => {
    if (!selectedObject) return;

    const scaledWidth = (selectedObject.width || 0) * (selectedObject.scaleX || 1);
    const scaledHeight = (selectedObject.height || 0) * (selectedObject.scaleY || 1);

    // Get fill color - handle groups and paths
    let fillColor = '#000000';
    let strokeColor = '';
    let strokeWidth = 0;
    let strokeDash: number[] = [];
    let detectedGradient: GradientConfig | null = null;

    if (selectedObject.type === 'group') {
      const group = selectedObject as fabric.Group;
      const objects = group.getObjects();
      if (objects.length > 0) {
        const firstObj = objects[0];
        if (firstObj.fill) {
          if (isGradientFill(firstObj.fill)) {
            detectedGradient = fabricToGradientConfig(firstObj.fill as fabric.Gradient);
            fillColor = detectedGradient?.stops[0]?.color || '#000000';
          } else {
            fillColor = firstObj.fill as string;
          }
        }
        if (firstObj.stroke) {
          strokeColor = firstObj.stroke as string;
        }
        if (firstObj.strokeWidth) {
          strokeWidth = firstObj.strokeWidth;
        }
        if (firstObj.strokeDashArray) {
          strokeDash = firstObj.strokeDashArray as number[];
        }
      }
    } else {
      if (selectedObject.fill) {
        if (isGradientFill(selectedObject.fill)) {
          detectedGradient = fabricToGradientConfig(selectedObject.fill as fabric.Gradient);
          fillColor = detectedGradient?.stops[0]?.color || '#000000';
        } else {
          fillColor = selectedObject.fill as string;
        }
      }
      if (selectedObject.stroke) {
        strokeColor = selectedObject.stroke as string;
      }
      if (selectedObject.strokeWidth) {
        strokeWidth = selectedObject.strokeWidth;
      }
      if (selectedObject.strokeDashArray) {
        strokeDash = selectedObject.strokeDashArray as number[];
      }
    }

    // Update gradient state
    setGradientConfig(detectedGradient);

    setObjectProps({
      left: Math.round(selectedObject.left || 0),
      top: Math.round(selectedObject.top || 0),
      width: Math.round(scaledWidth),
      height: Math.round(scaledHeight),
      angle: Math.round(selectedObject.angle || 0),
      opacity: Math.round((selectedObject.opacity || 1) * 100),
      fill: fillColor,
      stroke: strokeColor,
      strokeWidth: strokeWidth,
      strokeDashArray: strokeDash,
      shadow: !!selectedObject.shadow,
      shadowColor: (selectedObject.shadow as fabric.Shadow)?.color || '#000000',
      shadowBlur: (selectedObject.shadow as fabric.Shadow)?.blur || 10,
      shadowOffsetX: (selectedObject.shadow as fabric.Shadow)?.offsetX || 5,
      shadowOffsetY: (selectedObject.shadow as fabric.Shadow)?.offsetY || 5,
      locked: selectedObject.lockMovementX || false,
      visible: selectedObject.visible !== false,
      // Text properties
      textContent: (selectedObject as fabric.IText).text || '',
      fontFamily: (selectedObject as fabric.IText).fontFamily || 'Cairo',
      fontSize: (selectedObject as fabric.IText).fontSize || 24,
      fontWeight: (selectedObject as fabric.IText).fontWeight as string || 'normal',
      fontStyle: (selectedObject as fabric.IText).fontStyle || 'normal',
      underline: (selectedObject as fabric.IText).underline || false,
      textAlign: (selectedObject as fabric.IText).textAlign || 'left',
      lineHeight: (selectedObject as fabric.IText).lineHeight || 1.2,
      charSpacing: ((selectedObject as fabric.IText).charSpacing || 0) / 10,
    });
  }, [selectedObject]);

  useEffect(() => {
    updatePropsFromObject();
  }, [selectedObject, updatePropsFromObject]);

  const updateObject = (property: string, value: unknown) => {
    if (!selectedObject || !canvas) return;

    if (property === 'width') {
      const newScale = (value as number) / (selectedObject.width || 1);
      selectedObject.set('scaleX', newScale);
    } else if (property === 'height') {
      const newScale = (value as number) / (selectedObject.height || 1);
      selectedObject.set('scaleY', newScale);
    } else if (property === 'opacity') {
      selectedObject.set('opacity', (value as number) / 100);
    } else if (property === 'fill') {
      // Handle fill for groups, paths, and regular objects
      if (selectedObject.type === 'group') {
        const group = selectedObject as fabric.Group;
        group.getObjects().forEach((obj) => {
          obj.set('fill', value as string);
        });
      } else if (selectedObject.type === 'path') {
        selectedObject.set('fill', value as string);
      } else {
        selectedObject.set('fill', value as string);
      }
      // Clear gradient when setting solid color
      setGradientConfig(null);
    } else if (property === 'gradient') {
      // Handle gradient fill
      const gradient = value as GradientConfig;
      const objWidth = (selectedObject.width || 100) * (selectedObject.scaleX || 1);
      const objHeight = (selectedObject.height || 100) * (selectedObject.scaleY || 1);
      const fabricGradient = gradientToFabric(gradient, objWidth, objHeight);

      if (selectedObject.type === 'group') {
        const group = selectedObject as fabric.Group;
        group.getObjects().forEach((obj) => {
          const w = (obj.width || 100) * (obj.scaleX || 1);
          const h = (obj.height || 100) * (obj.scaleY || 1);
          obj.set('fill', gradientToFabric(gradient, w, h));
        });
      } else {
        selectedObject.set('fill', fabricGradient);
      }
      setGradientConfig(gradient);
    } else if (property === 'stroke') {
      // Handle stroke for groups
      if (selectedObject.type === 'group') {
        const group = selectedObject as fabric.Group;
        group.getObjects().forEach((obj) => {
          obj.set('stroke', value as string);
        });
      } else {
        selectedObject.set('stroke', value as string);
      }
    } else if (property === 'strokeWidth') {
      // Handle strokeWidth for groups
      if (selectedObject.type === 'group') {
        const group = selectedObject as fabric.Group;
        group.getObjects().forEach((obj) => {
          obj.set('strokeWidth', value as number);
        });
      } else {
        selectedObject.set('strokeWidth', value as number);
      }
    } else if (property === 'strokeDashArray') {
      // Handle strokeDashArray for groups
      if (selectedObject.type === 'group') {
        const group = selectedObject as fabric.Group;
        group.getObjects().forEach((obj) => {
          obj.set('strokeDashArray', value as number[]);
        });
      } else {
        selectedObject.set('strokeDashArray', value as number[]);
      }
    } else if (property === 'shadow') {
      if (value) {
        selectedObject.set('shadow', new fabric.Shadow({
          color: objectProps.shadowColor,
          blur: objectProps.shadowBlur,
          offsetX: objectProps.shadowOffsetX,
          offsetY: objectProps.shadowOffsetY,
        }));
      } else {
        selectedObject.set('shadow', undefined);
      }
    } else if (property.startsWith('shadow')) {
      if (selectedObject.shadow) {
        const shadow = selectedObject.shadow as fabric.Shadow;
        const prop = property.replace('shadow', '').toLowerCase();
        if (prop === 'color') shadow.color = value as string;
        else if (prop === 'blur') shadow.blur = value as number;
        else if (prop === 'offsetx') shadow.offsetX = value as number;
        else if (prop === 'offsety') shadow.offsetY = value as number;
        selectedObject.set('shadow', shadow);
      }
    } else if (property === 'locked') {
      selectedObject.set({
        lockMovementX: value as boolean,
        lockMovementY: value as boolean,
        lockRotation: value as boolean,
        lockScalingX: value as boolean,
        lockScalingY: value as boolean,
      });
    } else if (property === 'charSpacing') {
      (selectedObject as fabric.IText).set('charSpacing', (value as number) * 10);
    } else if (property === 'textContent') {
      (selectedObject as fabric.IText).set('text', value as string);
    } else {
      selectedObject.set(property as keyof fabric.Object, value);
    }

    canvas.renderAll();
    updatePropsFromObject();
  };

  const deleteObject = () => {
    if (!selectedObject || !canvas) return;
    canvas.remove(selectedObject);
    canvas.renderAll();
  };

  const duplicateObject = () => {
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

  const bringToFront = () => {
    if (!selectedObject || !canvas) return;
    canvas.bringToFront(selectedObject);
    canvas.renderAll();
  };

  const sendToBack = () => {
    if (!selectedObject || !canvas) return;
    canvas.sendToBack(selectedObject);
    canvas.renderAll();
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

  const flipHorizontal = () => {
    if (!selectedObject || !canvas) return;
    selectedObject.set('flipX', !selectedObject.flipX);
    canvas.renderAll();
  };

  const flipVertical = () => {
    if (!selectedObject || !canvas) return;
    selectedObject.set('flipY', !selectedObject.flipY);
    canvas.renderAll();
  };

  const rotate90 = () => {
    if (!selectedObject || !canvas) return;
    selectedObject.set('angle', ((selectedObject.angle || 0) + 90) % 360);
    canvas.renderAll();
    updatePropsFromObject();
  };

  if (!selectedObject) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-center">
        <div className="text-slate-400">
          <Move className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-sm">
            {locale === 'ar'
              ? 'اختر عنصراً لتعديل خصائصه'
              : 'Select an element to edit its properties'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col overflow-y-auto">
      {/* Quick Actions */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            {locale === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
          </h3>
          <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
            {selectedObject.type}
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          <button
            onClick={duplicateObject}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-colors"
            title={locale === 'ar' ? 'تكرار' : 'Duplicate'}
          >
            <Copy className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={deleteObject}
            className="p-2 rounded-lg border border-red-200 hover:bg-red-50 hover:border-red-300 transition-colors"
            title={locale === 'ar' ? 'حذف' : 'Delete'}
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
          <button
            onClick={() => updateObject('locked', !objectProps.locked)}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              objectProps.locked
                ? 'border-amber-300 bg-amber-50 text-amber-600'
                : 'border-slate-200 hover:bg-slate-50 text-slate-600'
            )}
            title={locale === 'ar' ? (objectProps.locked ? 'فتح القفل' : 'قفل') : (objectProps.locked ? 'Unlock' : 'Lock')}
          >
            {objectProps.locked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
          </button>
          <button
            onClick={() => updateObject('visible', !objectProps.visible)}
            className={cn(
              'p-2 rounded-lg border transition-colors',
              !objectProps.visible
                ? 'border-slate-300 bg-slate-100 text-slate-400'
                : 'border-slate-200 hover:bg-slate-50 text-slate-600'
            )}
            title={locale === 'ar' ? (objectProps.visible ? 'إخفاء' : 'إظهار') : (objectProps.visible ? 'Hide' : 'Show')}
          >
            {objectProps.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
          <div className="w-px h-8 bg-slate-200 mx-1" />
          <button
            onClick={flipHorizontal}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-colors"
            title={locale === 'ar' ? 'قلب أفقي' : 'Flip Horizontal'}
          >
            <FlipHorizontal className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={flipVertical}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-colors"
            title={locale === 'ar' ? 'قلب عمودي' : 'Flip Vertical'}
          >
            <FlipVertical className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={rotate90}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-colors"
            title={locale === 'ar' ? 'تدوير 90°' : 'Rotate 90°'}
          >
            <RotateCw className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      {/* Layer Order */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          {locale === 'ar' ? 'ترتيب الطبقات' : 'Layer Order'}
        </h3>
        <div className="grid grid-cols-4 gap-1">
          <button
            onClick={bringToFront}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs flex flex-col items-center gap-1"
            title={locale === 'ar' ? 'للأمام' : 'To Front'}
          >
            <ChevronsUp className="w-4 h-4 text-slate-600" />
            <span className="text-slate-500">{locale === 'ar' ? 'أمام' : 'Front'}</span>
          </button>
          <button
            onClick={bringForward}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs flex flex-col items-center gap-1"
            title={locale === 'ar' ? 'للأمام' : 'Forward'}
          >
            <ChevronUp className="w-4 h-4 text-slate-600" />
            <span className="text-slate-500">{locale === 'ar' ? 'قدم' : 'Up'}</span>
          </button>
          <button
            onClick={sendBackward}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs flex flex-col items-center gap-1"
            title={locale === 'ar' ? 'للخلف' : 'Backward'}
          >
            <ChevronDown className="w-4 h-4 text-slate-600" />
            <span className="text-slate-500">{locale === 'ar' ? 'خلف' : 'Down'}</span>
          </button>
          <button
            onClick={sendToBack}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs flex flex-col items-center gap-1"
            title={locale === 'ar' ? 'للخلف' : 'To Back'}
          >
            <ChevronsDown className="w-4 h-4 text-slate-600" />
            <span className="text-slate-500">{locale === 'ar' ? 'آخر' : 'Back'}</span>
          </button>
        </div>
      </div>

      {/* Position & Size */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <Maximize2 className="w-4 h-4" />
          {locale === 'ar' ? 'الموضع والحجم' : 'Position & Size'}
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-500 mb-1">X</label>
            <input
              type="number"
              value={objectProps.left}
              onChange={(e) => updateObject('left', Number(e.target.value))}
              className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Y</label>
            <input
              type="number"
              value={objectProps.top}
              onChange={(e) => updateObject('top', Number(e.target.value))}
              className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">{locale === 'ar' ? 'العرض' : 'Width'}</label>
            <input
              type="number"
              value={objectProps.width}
              onChange={(e) => updateObject('width', Number(e.target.value))}
              className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">{locale === 'ar' ? 'الارتفاع' : 'Height'}</label>
            <input
              type="number"
              value={objectProps.height}
              onChange={(e) => updateObject('height', Number(e.target.value))}
              className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs text-slate-500">{locale === 'ar' ? 'الدوران' : 'Rotation'}</label>
            <span className="text-xs text-slate-400">{objectProps.angle}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            value={objectProps.angle}
            onChange={(e) => updateObject('angle', Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Text Properties (only for text objects) */}
      {isText && (
        <div className="p-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Type className="w-4 h-4" />
            {locale === 'ar' ? 'خصائص النص' : 'Text Properties'}
          </h3>

          {/* Text Content */}
          <div className="mb-4">
            <label className="block text-xs text-slate-500 mb-1">
              {locale === 'ar' ? 'محتوى النص' : 'Text Content'}
            </label>
            <textarea
              value={objectProps.textContent}
              onChange={(e) => updateObject('textContent', e.target.value)}
              placeholder={locale === 'ar' ? 'أدخل النص هنا...' : 'Enter text here...'}
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none min-h-[80px]"
              dir="auto"
            />
          </div>

          {/* Font Family - Visual Picker */}
          <div className="mb-3 relative">
            <label className="block text-xs text-slate-500 mb-1">{locale === 'ar' ? 'الخط' : 'Font'}</label>
            <button
              onClick={() => setShowFontPicker(!showFontPicker)}
              className="w-full p-2.5 border border-slate-200 rounded-lg text-sm text-left hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 flex items-center justify-between bg-white"
            >
              {(() => {
                const selectedFont = fonts.find(f => f.name === objectProps.fontFamily);
                return (
                  <>
                    <span
                      style={{ fontFamily: objectProps.fontFamily }}
                      dir={selectedFont?.arabic ? 'rtl' : 'ltr'}
                      className="truncate flex-1"
                    >
                      {selectedFont?.sample || objectProps.fontFamily}
                    </span>
                    <span className="text-xs text-slate-400 ms-2 shrink-0">
                      {selectedFont ? (locale === 'ar' ? selectedFont.labelAr : selectedFont.label) : objectProps.fontFamily}
                    </span>
                  </>
                );
              })()}
            </button>

            {showFontPicker && (
              <div className="absolute top-full left-0 right-0 mt-1 border border-slate-200 rounded-lg bg-white shadow-lg max-h-[400px] overflow-hidden z-50">
                {/* Search and Close */}
                <div className="p-2 border-b border-slate-200 sticky top-0 bg-white z-20">
                  <div className="relative">
                    <Search className={cn("absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400", locale === 'ar' ? 'right-2' : 'left-2')} />
                    <input
                      type="text"
                      value={fontSearch}
                      onChange={(e) => setFontSearch(e.target.value)}
                      placeholder={locale === 'ar' ? 'ابحث عن خط...' : 'Search fonts...'}
                      className={cn(
                        "w-full py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                        locale === 'ar' ? 'pr-8 pl-8' : 'pl-8 pr-8'
                      )}
                      dir="auto"
                    />
                    {fontSearch && (
                      <button
                        onClick={() => setFontSearch('')}
                        className={cn("absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600", locale === 'ar' ? 'left-2' : 'right-2')}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Font Filter Tabs */}
                <div className="flex border-b border-slate-200 sticky top-[52px] bg-white z-10">
                  <button
                    onClick={() => setFontFilter('all')}
                    className={cn(
                      'flex-1 px-3 py-2 text-xs font-medium transition-colors',
                      fontFilter === 'all'
                        ? 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-600'
                        : 'text-slate-500 hover:bg-slate-50'
                    )}
                  >
                    {locale === 'ar' ? 'الكل' : 'All'} ({fonts.length})
                  </button>
                  <button
                    onClick={() => setFontFilter('arabic')}
                    className={cn(
                      'flex-1 px-3 py-2 text-xs font-medium transition-colors',
                      fontFilter === 'arabic'
                        ? 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-600'
                        : 'text-slate-500 hover:bg-slate-50'
                    )}
                  >
                    {locale === 'ar' ? 'عربي' : 'Arabic'} ({fonts.filter(f => f.arabic).length})
                  </button>
                  <button
                    onClick={() => setFontFilter('english')}
                    className={cn(
                      'flex-1 px-3 py-2 text-xs font-medium transition-colors',
                      fontFilter === 'english'
                        ? 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-600'
                        : 'text-slate-500 hover:bg-slate-50'
                    )}
                  >
                    {locale === 'ar' ? 'إنجليزي' : 'English'} ({fonts.filter(f => !f.arabic).length})
                  </button>
                </div>

                {/* Font List */}
                <div className="overflow-y-auto max-h-[280px]">
                  {fonts
                    .filter(font => {
                      // Apply language filter
                      if (fontFilter === 'arabic' && !font.arabic) return false;
                      if (fontFilter === 'english' && font.arabic) return false;
                      // Apply search filter
                      if (fontSearch) {
                        const search = fontSearch.toLowerCase();
                        return font.name.toLowerCase().includes(search) ||
                               font.label.toLowerCase().includes(search) ||
                               font.labelAr.includes(fontSearch);
                      }
                      return true;
                    })
                    .map((font) => (
                      <button
                        key={font.name}
                        onClick={() => {
                          updateObject('fontFamily', font.name);
                          setShowFontPicker(false);
                          setFontSearch('');
                        }}
                        className={cn(
                          'w-full px-3 py-3 text-left hover:bg-slate-50 flex items-center justify-between border-b border-slate-100 last:border-0 transition-colors group',
                          objectProps.fontFamily === font.name && 'bg-indigo-50 border-indigo-100'
                        )}
                      >
                        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                          <span
                            className="text-lg leading-tight truncate"
                            style={{ fontFamily: font.name }}
                            dir={font.arabic ? 'rtl' : 'ltr'}
                          >
                            {font.sample}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {locale === 'ar' ? font.labelAr : font.label}
                            {font.arabic && locale !== 'ar' && <span className="ms-1 text-indigo-400">(عربي)</span>}
                            {!font.arabic && locale === 'ar' && <span className="ms-1 text-indigo-400">(English)</span>}
                          </span>
                        </div>
                        {objectProps.fontFamily === font.name && (
                          <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0 ms-2" />
                        )}
                      </button>
                    ))}
                </div>

                {/* Close button at bottom */}
                <div className="p-2 border-t border-slate-200 bg-slate-50">
                  <button
                    onClick={() => {
                      setShowFontPicker(false);
                      setFontSearch('');
                    }}
                    className="w-full py-1.5 text-xs text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    {locale === 'ar' ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Font Size */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-slate-500">{locale === 'ar' ? 'الحجم' : 'Size'}</label>
              <span className="text-xs text-slate-400">{objectProps.fontSize}px</span>
            </div>
            <input
              type="range"
              min={8}
              max={200}
              value={objectProps.fontSize}
              onChange={(e) => updateObject('fontSize', Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Text Formatting */}
          <div className="flex items-center gap-1 mb-3">
            <button
              onClick={() => updateObject('fontWeight', objectProps.fontWeight === 'bold' ? 'normal' : 'bold')}
              className={cn(
                'p-2 rounded-lg border transition-colors',
                objectProps.fontWeight === 'bold'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <Bold className="w-4 h-4" />
            </button>
            <button
              onClick={() => updateObject('fontStyle', objectProps.fontStyle === 'italic' ? 'normal' : 'italic')}
              className={cn(
                'p-2 rounded-lg border transition-colors',
                objectProps.fontStyle === 'italic'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <Italic className="w-4 h-4" />
            </button>
            <button
              onClick={() => updateObject('underline', !objectProps.underline)}
              className={cn(
                'p-2 rounded-lg border transition-colors',
                objectProps.underline
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <Underline className="w-4 h-4" />
            </button>
            <div className="w-px h-6 bg-slate-200 mx-1" />
            <button
              onClick={() => updateObject('textAlign', 'left')}
              className={cn(
                'p-2 rounded-lg border transition-colors',
                objectProps.textAlign === 'left'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <AlignLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => updateObject('textAlign', 'center')}
              className={cn(
                'p-2 rounded-lg border transition-colors',
                objectProps.textAlign === 'center'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <AlignCenter className="w-4 h-4" />
            </button>
            <button
              onClick={() => updateObject('textAlign', 'right')}
              className={cn(
                'p-2 rounded-lg border transition-colors',
                objectProps.textAlign === 'right'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-600'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <AlignRight className="w-4 h-4" />
            </button>
          </div>

          {/* Letter Spacing */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-slate-500">{locale === 'ar' ? 'تباعد الحروف' : 'Letter Spacing'}</label>
              <span className="text-xs text-slate-400">{objectProps.charSpacing}</span>
            </div>
            <input
              type="range"
              min={-5}
              max={50}
              value={objectProps.charSpacing}
              onChange={(e) => updateObject('charSpacing', Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Line Height */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-slate-500">{locale === 'ar' ? 'ارتفاع السطر' : 'Line Height'}</label>
              <span className="text-xs text-slate-400">{objectProps.lineHeight.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={3}
              step={0.1}
              value={objectProps.lineHeight}
              onChange={(e) => updateObject('lineHeight', Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      )}

      {/* Fill Color */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <Palette className="w-4 h-4" />
          {locale === 'ar' ? 'لون التعبئة' : 'Fill Color'}
        </h3>

        <GradientPicker
          locale={locale}
          value={gradientConfig}
          onChange={(gradient) => {
            if (gradient) {
              updateObject('gradient', gradient);
            } else {
              updateObject('fill', objectProps.fill);
            }
          }}
          onSolidColor={(color) => updateObject('fill', color)}
          currentSolidColor={objectProps.fill}
        />

        {/* Quick color palette - only show when in solid mode */}
        {!gradientConfig && (
          <div className="mt-3">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => updateObject('fill', color)}
                  className={cn(
                    'w-6 h-6 rounded border-2 transition-transform hover:scale-110',
                    objectProps.fill === color ? 'border-indigo-600 ring-1 ring-indigo-600' : 'border-slate-200',
                    color === '#ffffff' && 'border-slate-300'
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={objectProps.fill}
                onChange={(e) => updateObject('fill', e.target.value)}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
              <input
                type="text"
                value={objectProps.fill}
                onChange={(e) => updateObject('fill', e.target.value)}
                className="flex-1 p-2 border border-slate-200 rounded-lg text-sm uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>
        )}
      </div>

      {/* Stroke */}
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">
          {locale === 'ar' ? 'الحدود' : 'Stroke'}
        </h3>
        <div className="space-y-3">
          {/* Stroke Color */}
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              {locale === 'ar' ? 'لون الحدود' : 'Stroke Color'}
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {colors.slice(0, 15).map((color) => (
                <button
                  key={color}
                  onClick={() => updateObject('stroke', color)}
                  className={cn(
                    'w-5 h-5 rounded border-2 transition-transform hover:scale-110',
                    objectProps.stroke === color ? 'border-indigo-600 ring-1 ring-indigo-600' : 'border-slate-200',
                    color === '#ffffff' && 'border-slate-300'
                  )}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={objectProps.stroke || '#000000'}
                onChange={(e) => updateObject('stroke', e.target.value)}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
              <input
                type="text"
                value={objectProps.stroke || ''}
                onChange={(e) => updateObject('stroke', e.target.value)}
                placeholder={locale === 'ar' ? 'بدون حدود' : 'No stroke'}
                className="flex-1 p-2 border border-slate-200 rounded-lg text-sm uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <button
                onClick={() => updateObject('stroke', '')}
                className="px-2 py-2 text-xs text-slate-500 hover:text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                {locale === 'ar' ? 'إزالة' : 'Clear'}
              </button>
            </div>
          </div>

          {/* Stroke Width */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs text-slate-500">{locale === 'ar' ? 'سمك الحدود' : 'Stroke Width'}</label>
              <span className="text-xs text-slate-400">{objectProps.strokeWidth}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              value={objectProps.strokeWidth}
              onChange={(e) => updateObject('strokeWidth', Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Stroke Style */}
          <div>
            <label className="block text-xs text-slate-500 mb-2">
              {locale === 'ar' ? 'نمط الحدود' : 'Stroke Style'}
            </label>
            <div className="grid grid-cols-4 gap-1">
              {strokeDashPatterns.map((pattern) => {
                const isSelected = JSON.stringify(objectProps.strokeDashArray) === JSON.stringify(pattern.value);
                return (
                  <button
                    key={pattern.name}
                    onClick={() => updateObject('strokeDashArray', pattern.value)}
                    className={cn(
                      'p-2 rounded-lg border text-xs flex flex-col items-center gap-1 transition-colors',
                      isSelected
                        ? 'bg-indigo-100 border-indigo-300 text-indigo-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    )}
                    title={locale === 'ar' ? pattern.labelAr : pattern.label}
                  >
                    <svg width="24" height="4" viewBox="0 0 24 4" className="overflow-visible">
                      <line
                        x1="0"
                        y1="2"
                        x2="24"
                        y2="2"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray={pattern.value.join(' ') || 'none'}
                      />
                    </svg>
                    <span className="text-[10px]">{locale === 'ar' ? pattern.labelAr : pattern.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Opacity */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-slate-900">
            {locale === 'ar' ? 'الشفافية' : 'Opacity'}
          </h3>
          <span className="text-xs text-slate-400">{objectProps.opacity}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={objectProps.opacity}
          onChange={(e) => updateObject('opacity', Number(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Shadow */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            {locale === 'ar' ? 'الظل' : 'Shadow'}
          </h3>
          <button
            onClick={() => updateObject('shadow', !objectProps.shadow)}
            className={cn(
              'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
              objectProps.shadow ? 'bg-indigo-600' : 'bg-slate-200'
            )}
          >
            <span
              className={cn(
                'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                objectProps.shadow ? 'translate-x-6' : 'translate-x-1'
              )}
            />
          </button>
        </div>
        {objectProps.shadow && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-500 w-16">{locale === 'ar' ? 'اللون' : 'Color'}</label>
              <input
                type="color"
                value={objectProps.shadowColor}
                onChange={(e) => updateObject('shadowColor', e.target.value)}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs text-slate-500">{locale === 'ar' ? 'التمويه' : 'Blur'}</label>
                <span className="text-xs text-slate-400">{objectProps.shadowBlur}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={objectProps.shadowBlur}
                onChange={(e) => updateObject('shadowBlur', Number(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs text-slate-500 mb-1">{locale === 'ar' ? 'إزاحة X' : 'Offset X'}</label>
                <input
                  type="number"
                  value={objectProps.shadowOffsetX}
                  onChange={(e) => updateObject('shadowOffsetX', Number(e.target.value))}
                  className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1">{locale === 'ar' ? 'إزاحة Y' : 'Offset Y'}</label>
                <input
                  type="number"
                  value={objectProps.shadowOffsetY}
                  onChange={(e) => updateObject('shadowOffsetY', Number(e.target.value))}
                  className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

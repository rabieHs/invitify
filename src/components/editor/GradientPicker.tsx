'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Plus, X, RotateCw } from 'lucide-react';

export type GradientType = 'linear' | 'radial';

export interface GradientStop {
  offset: number;
  color: string;
}

export interface GradientConfig {
  type: GradientType;
  angle: number; // For linear gradients (0-360)
  stops: GradientStop[];
}

interface GradientPickerProps {
  locale: string;
  value: GradientConfig | null;
  onChange: (gradient: GradientConfig | null) => void;
  onSolidColor?: (color: string) => void;
  currentSolidColor?: string;
}

const presetGradients: GradientConfig[] = [
  // Warm gradients
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#FF6B6B' }, { offset: 1, color: '#FFE66D' }] },
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#F093FB' }, { offset: 1, color: '#F5576C' }] },
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#FFA07A' }, { offset: 1, color: '#FF6347' }] },
  // Cool gradients
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#667EEA' }, { offset: 1, color: '#764BA2' }] },
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#5EE7DF' }, { offset: 1, color: '#B490CA' }] },
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#00C9FF' }, { offset: 1, color: '#92FE9D' }] },
  // Elegant gradients
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#D4AF37' }, { offset: 1, color: '#8B6914' }] },
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#1A1A2E' }, { offset: 1, color: '#4A4A6A' }] },
  { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#C48B9F' }, { offset: 1, color: '#5D4037' }] },
  // Radial gradients
  { type: 'radial', angle: 0, stops: [{ offset: 0, color: '#FFFFFF' }, { offset: 1, color: '#6366F1' }] },
  { type: 'radial', angle: 0, stops: [{ offset: 0, color: '#FFE66D' }, { offset: 1, color: '#FF6B6B' }] },
  { type: 'radial', angle: 0, stops: [{ offset: 0, color: '#FFFFFF' }, { offset: 1, color: '#22C55E' }] },
];

export function GradientPicker({
  locale,
  value,
  onChange,
  onSolidColor,
  currentSolidColor = '#6366f1',
}: GradientPickerProps) {
  const [mode, setMode] = useState<'solid' | 'gradient'>(value ? 'gradient' : 'solid');
  const [localGradient, setLocalGradient] = useState<GradientConfig>(
    value || { type: 'linear', angle: 135, stops: [{ offset: 0, color: '#6366F1' }, { offset: 1, color: '#A855F7' }] }
  );
  const [selectedStopIndex, setSelectedStopIndex] = useState(0);

  useEffect(() => {
    if (value) {
      setMode('gradient');
      setLocalGradient(value);
    }
  }, [value]);

  const handleModeChange = (newMode: 'solid' | 'gradient') => {
    setMode(newMode);
    if (newMode === 'solid') {
      onChange(null);
      onSolidColor?.(currentSolidColor);
    } else {
      onChange(localGradient);
    }
  };

  const updateGradient = (updates: Partial<GradientConfig>) => {
    const newGradient = { ...localGradient, ...updates };
    setLocalGradient(newGradient);
    onChange(newGradient);
  };

  const updateStop = (index: number, updates: Partial<GradientStop>) => {
    const newStops = [...localGradient.stops];
    newStops[index] = { ...newStops[index], ...updates };
    updateGradient({ stops: newStops });
  };

  const addStop = () => {
    if (localGradient.stops.length >= 5) return;
    const newStops = [...localGradient.stops];
    // Add a stop in the middle
    const midOffset = 0.5;
    const midColor = localGradient.stops[0].color;
    newStops.push({ offset: midOffset, color: midColor });
    newStops.sort((a, b) => a.offset - b.offset);
    updateGradient({ stops: newStops });
    setSelectedStopIndex(newStops.findIndex(s => s.offset === midOffset));
  };

  const removeStop = (index: number) => {
    if (localGradient.stops.length <= 2) return;
    const newStops = localGradient.stops.filter((_, i) => i !== index);
    updateGradient({ stops: newStops });
    setSelectedStopIndex(Math.min(selectedStopIndex, newStops.length - 1));
  };

  const getGradientCSS = (gradient: GradientConfig): string => {
    const stopsStr = gradient.stops
      .map(s => `${s.color} ${s.offset * 100}%`)
      .join(', ');

    if (gradient.type === 'radial') {
      return `radial-gradient(circle, ${stopsStr})`;
    }
    return `linear-gradient(${gradient.angle}deg, ${stopsStr})`;
  };

  return (
    <div className="space-y-3">
      {/* Mode Toggle */}
      <div className="flex rounded-lg bg-slate-100 p-1">
        <button
          onClick={() => handleModeChange('solid')}
          className={cn(
            'flex-1 py-1.5 px-3 text-xs font-medium rounded-md transition-colors',
            mode === 'solid'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          )}
        >
          {locale === 'ar' ? 'لون موحد' : 'Solid'}
        </button>
        <button
          onClick={() => handleModeChange('gradient')}
          className={cn(
            'flex-1 py-1.5 px-3 text-xs font-medium rounded-md transition-colors',
            mode === 'gradient'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          )}
        >
          {locale === 'ar' ? 'تدرج' : 'Gradient'}
        </button>
      </div>

      {mode === 'gradient' && (
        <>
          {/* Current Gradient Preview */}
          <div
            className="h-12 rounded-lg border border-slate-200"
            style={{ background: getGradientCSS(localGradient) }}
          />

          {/* Gradient Type Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => updateGradient({ type: 'linear' })}
              className={cn(
                'flex-1 py-2 text-xs font-medium rounded-lg border transition-colors',
                localGradient.type === 'linear'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              {locale === 'ar' ? 'خطي' : 'Linear'}
            </button>
            <button
              onClick={() => updateGradient({ type: 'radial' })}
              className={cn(
                'flex-1 py-2 text-xs font-medium rounded-lg border transition-colors',
                localGradient.type === 'radial'
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              {locale === 'ar' ? 'دائري' : 'Radial'}
            </button>
          </div>

          {/* Angle Slider (Linear only) */}
          {localGradient.type === 'linear' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs text-slate-500">
                  {locale === 'ar' ? 'الزاوية' : 'Angle'}
                </label>
                <span className="text-xs text-slate-400">{localGradient.angle}°</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={localGradient.angle}
                  onChange={(e) => updateGradient({ angle: Number(e.target.value) })}
                  className="flex-1"
                />
                <button
                  onClick={() => updateGradient({ angle: (localGradient.angle + 45) % 360 })}
                  className="p-1.5 rounded border border-slate-200 hover:bg-slate-50"
                  title={locale === 'ar' ? 'تدوير 45°' : 'Rotate 45°'}
                >
                  <RotateCw className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </div>
            </div>
          )}

          {/* Color Stops */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-slate-500">
                {locale === 'ar' ? 'نقاط اللون' : 'Color Stops'}
              </label>
              {localGradient.stops.length < 5 && (
                <button
                  onClick={addStop}
                  className="p-1 rounded border border-slate-200 hover:bg-slate-50"
                  title={locale === 'ar' ? 'إضافة نقطة' : 'Add Stop'}
                >
                  <Plus className="w-3.5 h-3.5 text-slate-500" />
                </button>
              )}
            </div>

            {/* Stop Bar */}
            <div
              className="relative h-6 rounded border border-slate-200 mb-2"
              style={{ background: getGradientCSS(localGradient) }}
            >
              {localGradient.stops.map((stop, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedStopIndex(index)}
                  className={cn(
                    'absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 transform -translate-x-1/2 transition-transform hover:scale-110',
                    selectedStopIndex === index
                      ? 'border-indigo-600 ring-2 ring-indigo-200'
                      : 'border-white shadow-md'
                  )}
                  style={{
                    left: `${stop.offset * 100}%`,
                    backgroundColor: stop.color,
                  }}
                />
              ))}
            </div>

            {/* Selected Stop Controls */}
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={localGradient.stops[selectedStopIndex]?.color || '#000000'}
                onChange={(e) => updateStop(selectedStopIndex, { color: e.target.value })}
                className="w-8 h-8 rounded border-0 cursor-pointer"
              />
              <input
                type="text"
                value={localGradient.stops[selectedStopIndex]?.color || ''}
                onChange={(e) => updateStop(selectedStopIndex, { color: e.target.value })}
                className="flex-1 p-2 border border-slate-200 rounded-lg text-xs uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <input
                type="number"
                min={0}
                max={100}
                value={Math.round((localGradient.stops[selectedStopIndex]?.offset || 0) * 100)}
                onChange={(e) => updateStop(selectedStopIndex, { offset: Number(e.target.value) / 100 })}
                className="w-16 p-2 border border-slate-200 rounded-lg text-xs text-center focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              <span className="text-xs text-slate-400">%</span>
              {localGradient.stops.length > 2 && (
                <button
                  onClick={() => removeStop(selectedStopIndex)}
                  className="p-1.5 rounded border border-red-200 hover:bg-red-50"
                  title={locale === 'ar' ? 'حذف' : 'Remove'}
                >
                  <X className="w-3.5 h-3.5 text-red-500" />
                </button>
              )}
            </div>
          </div>

          {/* Preset Gradients */}
          <div>
            <label className="block text-xs text-slate-500 mb-2">
              {locale === 'ar' ? 'تدرجات جاهزة' : 'Presets'}
            </label>
            <div className="grid grid-cols-6 gap-1.5">
              {presetGradients.map((preset, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setLocalGradient(preset);
                    onChange(preset);
                  }}
                  className="w-8 h-8 rounded-lg border-2 border-slate-200 hover:border-indigo-400 transition-colors"
                  style={{ background: getGradientCSS(preset) }}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Helper to convert GradientConfig to Fabric.js gradient
export function gradientToFabric(
  gradient: GradientConfig,
  width: number,
  height: number
): fabric.Gradient {
  const { fabric } = require('fabric');

  if (gradient.type === 'radial') {
    return new fabric.Gradient({
      type: 'radial',
      coords: {
        x1: width / 2,
        y1: height / 2,
        r1: 0,
        x2: width / 2,
        y2: height / 2,
        r2: Math.max(width, height) / 2,
      },
      colorStops: gradient.stops.map(stop => ({
        offset: stop.offset,
        color: stop.color,
      })),
    });
  }

  // Calculate linear gradient coordinates based on angle
  const angleRad = (gradient.angle * Math.PI) / 180;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);

  // Normalize to cover the full shape
  const halfDiag = Math.sqrt(width * width + height * height) / 2;
  const centerX = width / 2;
  const centerY = height / 2;

  return new fabric.Gradient({
    type: 'linear',
    coords: {
      x1: centerX - cos * halfDiag,
      y1: centerY - sin * halfDiag,
      x2: centerX + cos * halfDiag,
      y2: centerY + sin * halfDiag,
    },
    colorStops: gradient.stops.map(stop => ({
      offset: stop.offset,
      color: stop.color,
    })),
  });
}

// Helper to detect if fill is a gradient
export function isGradientFill(fill: unknown): boolean {
  return fill !== null && typeof fill === 'object' && 'type' in (fill as object);
}

// Helper to convert Fabric gradient back to GradientConfig
export function fabricToGradientConfig(fabricGradient: fabric.Gradient): GradientConfig | null {
  if (!fabricGradient || !fabricGradient.colorStops) return null;

  const type = fabricGradient.type === 'radial' ? 'radial' : 'linear';
  const coords = fabricGradient.coords as { x1: number; y1: number; x2: number; y2: number };

  // Calculate angle from coordinates for linear gradients
  let angle = 135;
  if (type === 'linear' && coords) {
    const dx = coords.x2 - coords.x1;
    const dy = coords.y2 - coords.y1;
    angle = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
    if (angle < 0) angle += 360;
  }

  return {
    type,
    angle,
    stops: fabricGradient.colorStops.map((stop: { offset: number; color: string }) => ({
      offset: stop.offset,
      color: stop.color,
    })),
  };
}

export default GradientPicker;

'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { fabric } from 'fabric';
import {
  ZoomIn,
  ZoomOut,
  Maximize,
  Move,
  Grid3X3,
  MousePointer,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorCanvasProps {
  width?: number;
  height?: number;
  backgroundColor?: string;
  onCanvasReady?: (canvas: fabric.Canvas) => void;
  onObjectSelected?: (object: fabric.Object | null) => void;
  onCanvasModified?: () => void;
}

export function EditorCanvas({
  width = 600,
  height = 800,
  backgroundColor = '#ffffff',
  onCanvasReady,
  onObjectSelected,
  onCanvasModified,
}: EditorCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [showGrid, setShowGrid] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [canvasPosition, setCanvasPosition] = useState({ x: 0, y: 0 });

  // Calculate initial zoom to fit canvas in viewport
  const calculateFitZoom = useCallback(() => {
    if (!wrapperRef.current) return 1;
    const wrapperRect = wrapperRef.current.getBoundingClientRect();
    const padding = 80;
    const availableWidth = wrapperRect.width - padding;
    const availableHeight = wrapperRect.height - padding;
    const scaleX = availableWidth / width;
    const scaleY = availableHeight / height;
    return Math.min(scaleX, scaleY, 1);
  }, [width, height]);

  const initCanvas = useCallback(() => {
    if (!canvasRef.current) return;

    // Don't reinitialize if canvas already exists
    if (fabricRef.current) {
      return;
    }

    const canvas = new fabric.Canvas(canvasRef.current, {
      width,
      height,
      backgroundColor,
      preserveObjectStacking: true,
      selection: true,
      centeredScaling: true,
      centeredRotation: true,
      snapAngle: 45,
      snapThreshold: 5,
    });

    // Improve selection styling
    fabric.Object.prototype.set({
      transparentCorners: false,
      cornerColor: '#6366f1',
      cornerStyle: 'circle',
      cornerSize: 10,
      borderColor: '#6366f1',
      borderScaleFactor: 2,
      padding: 5,
    });

    // Set up event listeners
    canvas.on('selection:created', (e) => {
      onObjectSelected?.(e.selected?.[0] || null);
    });

    canvas.on('selection:updated', (e) => {
      onObjectSelected?.(e.selected?.[0] || null);
    });

    canvas.on('selection:cleared', () => {
      onObjectSelected?.(null);
    });

    canvas.on('object:modified', () => {
      onCanvasModified?.();
    });

    canvas.on('object:added', () => {
      onCanvasModified?.();
    });

    canvas.on('object:removed', () => {
      onCanvasModified?.();
    });

    // Enable text editing on double-click
    canvas.on('mouse:dblclick', (e) => {
      const target = e.target;
      if (target && (target.type === 'i-text' || target.type === 'text')) {
        // Convert text to i-text if needed and enter editing mode
        if (target.type === 'text') {
          // Convert regular text to i-text for editing
          const itext = new fabric.IText((target as fabric.Text).text || '', {
            ...target.toObject(),
            left: target.left,
            top: target.top,
          });
          canvas.remove(target);
          canvas.add(itext);
          canvas.setActiveObject(itext);
          itext.enterEditing();
          itext.selectAll();
        } else {
          // Already i-text, just enter editing mode
          (target as fabric.IText).enterEditing();
          (target as fabric.IText).selectAll();
        }
        canvas.renderAll();
      }
    });

    // Keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!canvas) return;

      // Ignore keyboard shortcuts when focus is on form elements
      const target = e.target as HTMLElement;
      const tagName = target.tagName.toUpperCase();
      if (
        tagName === 'INPUT' ||
        tagName === 'TEXTAREA' ||
        tagName === 'SELECT' ||
        target.isContentEditable ||
        target.closest('[contenteditable="true"]')
      ) {
        return;
      }

      const activeObject = canvas.getActiveObject();
      if (!activeObject) return;

      // Delete key - only delete if not editing text on canvas
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const isTextEditing = activeObject.type === 'i-text' && (activeObject as fabric.IText).isEditing;
        if (!isTextEditing) {
          e.preventDefault();
          canvas.remove(activeObject);
          canvas.renderAll();
        }
      }

      // Duplicate with Ctrl/Cmd + D
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        activeObject.clone((cloned: fabric.Object) => {
          cloned.set({
            left: (activeObject.left || 0) + 20,
            top: (activeObject.top || 0) + 20,
          });
          canvas.add(cloned);
          canvas.setActiveObject(cloned);
          canvas.renderAll();
        });
      }

      // Arrow keys for nudging
      const nudgeAmount = e.shiftKey ? 10 : 1;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeObject.set('top', (activeObject.top || 0) - nudgeAmount);
        canvas.renderAll();
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeObject.set('top', (activeObject.top || 0) + nudgeAmount);
        canvas.renderAll();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activeObject.set('left', (activeObject.left || 0) - nudgeAmount);
        canvas.renderAll();
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        activeObject.set('left', (activeObject.left || 0) + nudgeAmount);
        canvas.renderAll();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    fabricRef.current = canvas;
    onCanvasReady?.(canvas);

    // Set initial zoom
    const initialZoom = calculateFitZoom();
    setZoom(initialZoom);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      canvas.dispose();
      fabricRef.current = null;
    };
  }, [width, height, backgroundColor, onCanvasReady, onObjectSelected, onCanvasModified, calculateFitZoom]);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  // Update canvas size when dimensions change
  useEffect(() => {
    if (fabricRef.current) {
      fabricRef.current.setWidth(width);
      fabricRef.current.setHeight(height);
      fabricRef.current.setBackgroundColor(backgroundColor, () => {
        fabricRef.current?.renderAll();
      });
    }
  }, [width, height, backgroundColor]);

  // Handle zoom
  const handleZoom = (delta: number) => {
    const newZoom = Math.max(0.1, Math.min(3, zoom + delta));
    setZoom(newZoom);
  };

  const handleFitToScreen = () => {
    const fitZoom = calculateFitZoom();
    setZoom(fitZoom);
    setCanvasPosition({ x: 0, y: 0 });
  };

  const handleResetZoom = () => {
    setZoom(1);
    setCanvasPosition({ x: 0, y: 0 });
  };

  // Draw grid overlay
  const renderGrid = () => {
    if (!showGrid) return null;

    const gridSize = 20;
    const lines = [];

    for (let i = 0; i <= width / gridSize; i++) {
      lines.push(
        <line
          key={`v-${i}`}
          x1={i * gridSize}
          y1={0}
          x2={i * gridSize}
          y2={height}
          stroke="#e2e8f0"
          strokeWidth={i % 5 === 0 ? 1 : 0.5}
        />
      );
    }

    for (let i = 0; i <= height / gridSize; i++) {
      lines.push(
        <line
          key={`h-${i}`}
          x1={0}
          y1={i * gridSize}
          x2={width}
          y2={i * gridSize}
          stroke="#e2e8f0"
          strokeWidth={i % 5 === 0 ? 1 : 0.5}
        />
      );
    }

    return (
      <svg
        className="absolute inset-0 pointer-events-none"
        width={width}
        height={height}
        style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
      >
        {lines}
      </svg>
    );
  };

  // Handle wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      handleZoom(delta);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative flex-1 overflow-hidden bg-slate-200"
      style={{
        backgroundImage: `
          linear-gradient(45deg, #cbd5e1 25%, transparent 25%),
          linear-gradient(-45deg, #cbd5e1 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, #cbd5e1 75%),
          linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)
        `,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
      }}
      onWheel={handleWheel}
    >
      {/* Top Controls Bar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white rounded-xl shadow-lg border border-slate-200 p-1.5">
        {/* Zoom Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleZoom(-0.1)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={handleResetZoom}
            className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors min-w-[60px]"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={() => handleZoom(0.1)}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4 text-slate-600" />
          </button>
        </div>

        <div className="w-px h-6 bg-slate-200" />

        {/* Fit to Screen */}
        <button
          onClick={handleFitToScreen}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          title="Fit to Screen"
        >
          <Maximize className="w-4 h-4 text-slate-600" />
        </button>

        {/* Grid Toggle */}
        <button
          onClick={() => setShowGrid(!showGrid)}
          className={cn(
            'p-2 rounded-lg transition-colors',
            showGrid ? 'bg-indigo-100 text-indigo-600' : 'hover:bg-slate-100 text-slate-600'
          )}
          title="Toggle Grid"
        >
          <Grid3X3 className="w-4 h-4" />
        </button>
      </div>

      {/* Canvas Size Indicator */}
      <div className="absolute bottom-4 left-4 z-10 text-xs text-slate-500 bg-white/80 px-2 py-1 rounded">
        {width} x {height}px
      </div>

      {/* Canvas Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 flex items-center justify-center overflow-auto p-8"
        style={{
          transform: `translate(${canvasPosition.x}px, ${canvasPosition.y}px)`,
        }}
      >
        <div
          className="relative shadow-2xl rounded-lg"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center',
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* Grid Overlay */}
          <div
            className="absolute inset-0 pointer-events-none z-10"
            style={{ display: showGrid ? 'block' : 'none' }}
          >
            <svg
              width={width}
              height={height}
            >
              {Array.from({ length: Math.ceil(width / 20) + 1 }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={i * 20}
                  y1={0}
                  x2={i * 20}
                  y2={height}
                  stroke={i % 5 === 0 ? '#94a3b8' : '#cbd5e1'}
                  strokeWidth={i % 5 === 0 ? 0.5 : 0.25}
                />
              ))}
              {Array.from({ length: Math.ceil(height / 20) + 1 }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1={0}
                  y1={i * 20}
                  x2={width}
                  y2={i * 20}
                  stroke={i % 5 === 0 ? '#94a3b8' : '#cbd5e1'}
                  strokeWidth={i % 5 === 0 ? 0.5 : 0.25}
                />
              ))}
            </svg>
          </div>

          {/* Canvas Element */}
          <canvas
            ref={canvasRef}
            className="rounded-lg"
          />
        </div>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="absolute bottom-4 right-4 z-10 text-xs text-slate-400 bg-white/80 px-2 py-1 rounded">
        <span className="hidden md:inline">
          Ctrl+Scroll: Zoom | Arrows: Nudge | Del: Delete | Ctrl+D: Duplicate
        </span>
      </div>
    </div>
  );
}

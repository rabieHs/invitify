'use client';

import { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';
import { Mail } from 'lucide-react';

interface CanvasObjectData {
  objects?: CanvasObjectData[];
  [key: string]: unknown;
}

interface CanvasPreviewProps {
  designData: string | object;
  className?: string;
  maxWidth?: number;
  maxHeight?: number;
}

export function CanvasPreview({
  designData,
  className = '',
  maxWidth = 400,
  maxHeight = 300,
}: CanvasPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Track if this effect is still active
    let isActive = true;

    if (!canvasRef.current || !designData) {
      setError(true);
      return;
    }

    // Clean up any previous canvas
    if (fabricCanvasRef.current) {
      try {
        fabricCanvasRef.current.dispose();
      } catch {
        // Ignore disposal errors
      }
      fabricCanvasRef.current = null;
    }

    try {
      // Handle both string and object formats
      const data = typeof designData === 'string' ? JSON.parse(designData) : designData;

      if (!data || !data.objects || data.objects.length === 0) {
        console.warn('PREVIEW: No objects to display!');
        setError(true);
        return;
      }

      // Recursively strip interactive properties from all objects (including nested group children)
      const stripInteractiveProps = (obj: CanvasObjectData): CanvasObjectData => {
        const cleaned: CanvasObjectData = {
          ...obj,
          hasControls: false,
          hasBorders: false,
          selectable: false,
          evented: false,
          lockMovementX: true,
          lockMovementY: true,
        };

        // Handle nested objects in groups
        if (cleaned.objects && Array.isArray(cleaned.objects)) {
          cleaned.objects = cleaned.objects.map(stripInteractiveProps);
        }

        return cleaned;
      };

      const cleanedData = {
        ...data,
        objects: data.objects.map(stripInteractiveProps),
      };

      // Get original dimensions
      const originalWidth = data.width || 600;
      const originalHeight = data.height || 800;

      // Calculate scale to fit in preview area
      const scale = Math.min(maxWidth / originalWidth, maxHeight / originalHeight);
      const scaledWidth = originalWidth * scale;
      const scaledHeight = originalHeight * scale;

      // Use regular Canvas instead of StaticCanvas to avoid drawControls errors
      // StaticCanvas doesn't have all methods that objects expect during deserialization
      const canvas = new fabric.Canvas(canvasRef.current, {
        width: originalWidth,
        height: originalHeight,
        backgroundColor: data.background || data.backgroundColor || '#ffffff',
        selection: false,
        interactive: false,
        renderOnAddRemove: false,
      });

      // Store reference for cleanup
      fabricCanvasRef.current = canvas;

      // Track if loaded callback was called
      let loadedCalled = false;

      // Load from cleaned JSON (with interactive properties disabled)
      canvas.loadFromJSON(
        cleanedData,
        () => {
          loadedCalled = true;
          // Check if still active before proceeding
          if (!isActive || fabricCanvasRef.current !== canvas) return;

          // Apply zoom to scale down
          canvas.setZoom(scale);
          canvas.setWidth(scaledWidth);
          canvas.setHeight(scaledHeight);
          canvas.renderAll();
          setLoaded(true);
          setError(false);

          // Re-render after delays for fonts/images (check canvas still exists)
          setTimeout(() => {
            if (isActive && fabricCanvasRef.current === canvas) {
              try {
                canvas.renderAll();
              } catch {
                // Canvas may have been disposed
              }
            }
          }, 100);
          setTimeout(() => {
            if (isActive && fabricCanvasRef.current === canvas) {
              try {
                canvas.renderAll();
              } catch {
                // Canvas may have been disposed
              }
            }
          }, 300);
        },
        // Reviver function for custom object handling
        (o: unknown, object: unknown) => {
          if (!object) {
            console.warn('CanvasPreview: Failed to deserialize object:', o);
          }
        }
      );

      // Fallback: If loadFromJSON callback doesn't fire within 2 seconds, force render
      setTimeout(() => {
        if (isActive && fabricCanvasRef.current === canvas && !loadedCalled) {
          console.warn('CanvasPreview: loadFromJSON callback did not fire, forcing render');
          canvas.setZoom(scale);
          canvas.setWidth(scaledWidth);
          canvas.setHeight(scaledHeight);
          canvas.renderAll();
          setLoaded(true);
          setError(false);
        }
      }, 2000);
    } catch (e) {
      console.error('Error loading canvas preview:', e);
      setError(true);
    }

    return () => {
      isActive = false;
      if (fabricCanvasRef.current) {
        try {
          fabricCanvasRef.current.dispose();
        } catch {
          // Ignore disposal errors
        }
        fabricCanvasRef.current = null;
      }
    };
  }, [designData, maxWidth, maxHeight]);

  if (error || !designData) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 ${className}`}>
        <Mail className="w-12 h-12 text-indigo-300" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className={`max-w-full max-h-full transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
          <div className="animate-pulse">
            <Mail className="w-12 h-12 text-indigo-300" />
          </div>
        </div>
      )}
    </div>
  );
}

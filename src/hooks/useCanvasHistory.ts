'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { fabric } from 'fabric';

interface UseCanvasHistoryProps {
  canvas: fabric.Canvas | null;
  maxHistorySize?: number;
}

interface UseCanvasHistoryReturn {
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  saveState: () => void;
  clearHistory: () => void;
}

export function useCanvasHistory({
  canvas,
  maxHistorySize = 50,
}: UseCanvasHistoryProps): UseCanvasHistoryReturn {
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [historyLength, setHistoryLength] = useState(0);
  const historyRef = useRef<string[]>([]);
  const isRestoringRef = useRef(false);
  const isInitializedRef = useRef(false);

  const saveState = useCallback(() => {
    if (!canvas || isRestoringRef.current) return;

    try {
      // Ensure canvas is fully initialized
      if (typeof canvas.getObjects !== 'function') return;

      // Build canvas data manually to avoid Fabric.js toJSON issues
      const objects = canvas.getObjects();
      if (!objects || !Array.isArray(objects)) return;

      const serializedObjects: object[] = [];
      for (const obj of objects) {
        if (obj && typeof obj.toObject === 'function') {
          try {
            serializedObjects.push(obj.toObject());
          } catch {
            // Skip objects that fail to serialize
          }
        }
      }

      const canvasData = {
        version: '5.3.0',
        objects: serializedObjects,
        background: canvas.backgroundColor || '#ffffff',
      };

      const currentState = JSON.stringify(canvasData);
      const currentIndex = historyRef.current.length - 1;

      // Don't save if it's the same as the last state
      if (historyRef.current.length > 0 && historyRef.current[currentIndex] === currentState) {
        return;
      }

      // If we're not at the end of history, remove future states
      const actualIndex = Math.max(0, historyIndex);
      if (historyRef.current.length > 0 && actualIndex < historyRef.current.length - 1) {
        historyRef.current = historyRef.current.slice(0, actualIndex + 1);
      }

      // Add new state
      historyRef.current.push(currentState);

      // Limit history size
      if (historyRef.current.length > maxHistorySize) {
        historyRef.current.shift();
      }

      const newIndex = historyRef.current.length - 1;
      setHistoryIndex(newIndex);
      setHistoryLength(historyRef.current.length);
    } catch (error) {
      // Canvas might not be fully initialized yet
      console.warn('Failed to save canvas state:', error);
    }
  }, [canvas, historyIndex, maxHistorySize]);

  const undo = useCallback(() => {
    if (!canvas || historyIndex <= 0 || historyRef.current.length === 0) return;

    isRestoringRef.current = true;
    const newIndex = historyIndex - 1;
    const state = historyRef.current[newIndex];

    if (!state) {
      isRestoringRef.current = false;
      return;
    }

    canvas.loadFromJSON(JSON.parse(state), () => {
      canvas.renderAll();
      setHistoryIndex(newIndex);
      isRestoringRef.current = false;
    });
  }, [canvas, historyIndex]);

  const redo = useCallback(() => {
    if (!canvas || historyIndex >= historyRef.current.length - 1) return;

    isRestoringRef.current = true;
    const newIndex = historyIndex + 1;
    const state = historyRef.current[newIndex];

    if (!state) {
      isRestoringRef.current = false;
      return;
    }

    canvas.loadFromJSON(JSON.parse(state), () => {
      canvas.renderAll();
      setHistoryIndex(newIndex);
      isRestoringRef.current = false;
    });
  }, [canvas, historyIndex]);

  const clearHistory = useCallback(() => {
    historyRef.current = [];
    setHistoryIndex(-1);
    setHistoryLength(0);
    isInitializedRef.current = false;
  }, []);

  // Save initial state when canvas is ready
  useEffect(() => {
    if (canvas && !isInitializedRef.current) {
      // Delay to ensure canvas is fully initialized
      const timer = setTimeout(() => {
        if (!isInitializedRef.current) {
          isInitializedRef.current = true;
          saveState();
        }
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [canvas, saveState]);

  // Listen for canvas modifications
  useEffect(() => {
    if (!canvas) return;

    const handleModification = () => {
      if (!isRestoringRef.current) {
        // Debounce to avoid saving too frequently
        setTimeout(() => {
          if (!isRestoringRef.current) {
            saveState();
          }
        }, 100);
      }
    };

    canvas.on('object:added', handleModification);
    canvas.on('object:removed', handleModification);
    canvas.on('object:modified', handleModification);

    return () => {
      canvas.off('object:added', handleModification);
      canvas.off('object:removed', handleModification);
      canvas.off('object:modified', handleModification);
    };
  }, [canvas, saveState]);

  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore when focus is on form elements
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

      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          redo();
        } else {
          e.preventDefault();
          undo();
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        redo();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return {
    canUndo: historyIndex > 0,
    canRedo: historyIndex < historyLength - 1 && historyLength > 0,
    undo,
    redo,
    saveState,
    clearHistory,
  };
}

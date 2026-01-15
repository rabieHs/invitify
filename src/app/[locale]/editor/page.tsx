'use client';

import React, { useState, useCallback, Suspense, useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { fabric } from 'fabric';
import {
  Sparkles,
  Save,
  Eye,
  Send,
  Download,
  Undo2,
  Redo2,
  Type,
  Image,
  Shapes,
  Palette,
  X,
  PanelRightClose,
  PanelRightOpen,
  Maximize2,
} from 'lucide-react';
import { CanvasSizeSelector } from '@/components/editor/CanvasSizeSelector';
import { CanvasSize, getDefaultCanvasSize, getCanvasSizeById } from '@/data/canvasSizes';
import toast from 'react-hot-toast';
import { collection, addDoc, doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { EditorCanvas } from '@/components/editor/EditorCanvas';
import {
  ElementsPanel,
  TextPanel,
  PropertiesPanel,
  BackgroundPanel,
  ImagePanel,
} from '@/components/editor/panels';
import { generateShortCode, cn } from '@/lib/utils';
import { getInvitationUrl } from '@/lib/url';
import { getCategoryById, getEventTypeById } from '@/data/categories';
import { getTemplateById } from '@/data/templates';
import { useCanvasHistory } from '@/hooks/useCanvasHistory';

type LeftPanelType = 'elements' | 'text' | 'images' | 'background' | null;

function EditorPageContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = params.locale as string;
  const t = useTranslations('editor');
  const tCommon = useTranslations('common');
  const tApp = useTranslations('app');

  const categoryId = searchParams.get('category') || '';
  const eventId = searchParams.get('event') || '';
  const templateId = searchParams.get('template') || '';
  const sizeId = searchParams.get('size') || '';
  const editId = searchParams.get('edit') || ''; // ID of existing invitation to edit

  const category = getCategoryById(categoryId);
  const eventType = getEventTypeById(eventId);
  const template = templateId ? getTemplateById(templateId) : null;

  // Get initial canvas size from URL parameter or default
  const getInitialCanvasSize = (): CanvasSize => {
    if (sizeId) {
      const size = getCanvasSizeById(sizeId);
      if (size) return size;
    }
    return getDefaultCanvasSize();
  };

  const { user, loading } = useAuth();
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [selectedObject, setSelectedObject] = useState<fabric.Object | null>(null);
  const [activeLeftPanel, setActiveLeftPanel] = useState<LeftPanelType>('elements');
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [saving, setSaving] = useState(false);
  const [templateLoaded, setTemplateLoaded] = useState(false);
  const [existingInvitationLoaded, setExistingInvitationLoaded] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [existingInvitation, setExistingInvitation] = useState<{
    id: string;
    title: string;
    categoryId: string;
    eventTypeId: string;
    shortCode: string;
  } | null>(null);
  const [title, setTitle] = useState(
    eventType?.name[locale as keyof typeof eventType.name] ||
    (locale === 'ar' ? 'دعوة جديدة' : 'New Invitation')
  );
  const [canvasSize, setCanvasSize] = useState<CanvasSize>(getInitialCanvasSize());

  // Redirect if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      router.push(`/${locale}/auth/login`);
    }
  }, [user, loading, router, locale]);

  // Top toolbar tools
  const toolbarItems = [
    { id: 'elements' as LeftPanelType, icon: Shapes, label: locale === 'ar' ? 'عناصر' : 'Elements' },
    { id: 'text' as LeftPanelType, icon: Type, label: locale === 'ar' ? 'نص' : 'Text' },
    { id: 'images' as LeftPanelType, icon: Image, label: locale === 'ar' ? 'صور' : 'Images' },
    { id: 'background' as LeftPanelType, icon: Palette, label: locale === 'ar' ? 'خلفية' : 'Background' },
  ];

  const handleCanvasReady = useCallback((c: fabric.Canvas) => {
    setCanvas(c);
  }, []);

  // Handle canvas size change
  const handleCanvasSizeChange = useCallback((newSize: CanvasSize) => {
    setCanvasSize(newSize);
    if (canvas) {
      canvas.setWidth(newSize.width);
      canvas.setHeight(newSize.height);
      canvas.renderAll();
      setHasChanges(true);
      toast.success(
        locale === 'ar'
          ? `تم تغيير الحجم إلى ${newSize.name.ar}`
          : `Changed size to ${newSize.name.en}`
      );
    }
  }, [canvas, locale]);

  const handleCanvasModified = useCallback(() => {
    setHasChanges(true);
  }, []);

  // Load template when canvas is ready
  useEffect(() => {
    if (canvas && template && !templateLoaded) {
      try {
        const fabricData = JSON.parse(template.fabricJson);
        canvas.loadFromJSON(fabricData, () => {
          canvas.renderAll();
          setTemplateLoaded(true);
          toast.success(
            locale === 'ar'
              ? `تم تحميل قالب "${template.name.ar}"`
              : `Loaded template "${template.name.en}"`
          );
        });
      } catch (error) {
        console.error('Error loading template:', error);
        toast.error(locale === 'ar' ? 'فشل تحميل القالب' : 'Failed to load template');
      }
    }
  }, [canvas, template, templateLoaded, locale]);

  // Load existing invitation when editing
  useEffect(() => {
    if (canvas && editId && user && !existingInvitationLoaded) {
      const loadExistingInvitation = async () => {
        try {
          const docRef = doc(db, 'invitations', editId);
          const docSnap = await getDoc(docRef);

          if (!docSnap.exists()) {
            toast.error(locale === 'ar' ? 'الدعوة غير موجودة' : 'Invitation not found');
            router.push(`/${locale}/invitations`);
            return;
          }

          const data = docSnap.data();

          // Check if user owns this invitation
          if (data.userId !== user.uid) {
            toast.error(locale === 'ar' ? 'غير مصرح' : 'Unauthorized');
            router.push(`/${locale}/invitations`);
            return;
          }

          // Store existing invitation data for updating
          setExistingInvitation({
            id: docSnap.id,
            title: data.title,
            categoryId: data.categoryId,
            eventTypeId: data.eventTypeId,
            shortCode: data.shortCode,
          });

          // Set title
          setTitle(data.title);

          // Load saved canvas size
          if (data.canvasSizeId) {
            const savedSize = getCanvasSizeById(data.canvasSizeId);
            if (savedSize) {
              setCanvasSize(savedSize);
              // Update canvas dimensions
              canvas.setWidth(savedSize.width);
              canvas.setHeight(savedSize.height);
            }
          }

          // Load design data into canvas
          if (data.designData) {
            try {
              const designData = JSON.parse(data.designData);
              console.log('Loading design data:', designData);

              // Ensure we have valid design data
              if (designData && typeof designData === 'object') {
                canvas.loadFromJSON(designData, () => {
                  canvas.renderAll();
                  setExistingInvitationLoaded(true);
                  toast.success(
                    locale === 'ar'
                      ? 'تم تحميل الدعوة'
                      : 'Invitation loaded'
                  );
                });
              } else {
                setExistingInvitationLoaded(true);
              }
            } catch (parseError) {
              console.error('Error parsing design data:', parseError);
              setExistingInvitationLoaded(true);
            }
          } else {
            setExistingInvitationLoaded(true);
          }
        } catch (error) {
          console.error('Error loading invitation:', error);
          toast.error(locale === 'ar' ? 'فشل تحميل الدعوة' : 'Failed to load invitation');
        }
      };

      loadExistingInvitation();
    }
  }, [canvas, editId, user, existingInvitationLoaded, locale, router]);

  const handleObjectSelected = useCallback((obj: fabric.Object | null) => {
    setSelectedObject(obj);
    if (obj) {
      setShowRightPanel(true);
    }
  }, []);

  // Undo/Redo history
  const { canUndo, canRedo, undo, redo } = useCanvasHistory({ canvas });

  const handleUndo = () => {
    if (canUndo) {
      undo();
      toast.success(locale === 'ar' ? 'تم التراجع' : 'Undone');
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      redo();
      toast.success(locale === 'ar' ? 'تمت الإعادة' : 'Redone');
    }
  };

  // Helper function to sanitize fabric objects before serialization
  const sanitizeObject = useCallback((obj: fabric.Object): boolean => {
    if (!obj) return false;

    // Fix text objects with corrupted styles property
    // The error "Cannot read properties of undefined (reading '0')" happens in stylesToArray
    if (obj.type === 'i-text' || obj.type === 'text' || obj.type === 'textbox') {
      const textObj = obj as fabric.IText;
      // Reset styles if they're corrupted - styles should be an object with line indices as keys
      if (textObj.styles) {
        try {
          // Check if styles is valid - it should be an object where each value is also an object
          if (typeof textObj.styles !== 'object' || Array.isArray(textObj.styles)) {
            console.warn('Text object has invalid styles format, resetting');
            textObj.styles = {};
          } else {
            // Check each line's styles
            for (const lineKey of Object.keys(textObj.styles)) {
              const lineStyles = textObj.styles[lineKey as unknown as number];
              if (!lineStyles || typeof lineStyles !== 'object') {
                console.warn(`Line ${lineKey} has invalid styles, removing`);
                delete textObj.styles[lineKey as unknown as number];
              }
            }
          }
        } catch {
          console.warn('Error checking text styles, resetting');
          textObj.styles = {};
        }
      }
    }

    // Fix path objects with empty or invalid path data
    if (obj.type === 'path') {
      const pathObj = obj as fabric.Path;
      if (!pathObj.path || !Array.isArray(pathObj.path) || pathObj.path.length === 0) {
        console.warn('Found path with empty/invalid path data, removing');
        return false;
      }
      // Check each path command
      for (let i = 0; i < pathObj.path.length; i++) {
        const cmd = pathObj.path[i];
        if (!cmd || !Array.isArray(cmd) || cmd.length === 0) {
          console.warn(`Path command ${i} is invalid, removing object`);
          return false;
        }
      }
    }

    // Recursively sanitize group children
    if (obj.type === 'group' && '_objects' in obj) {
      const group = obj as fabric.Group;
      if (group._objects) {
        // Filter out invalid children
        const validChildren = group._objects.filter(child => sanitizeObject(child));
        if (validChildren.length === 0) {
          console.warn('Group has no valid children, removing');
          return false;
        }
        // Replace children with only valid ones
        group._objects = validChildren;
      }
    }

    return true;
  }, []);

  const handleSave = useCallback(async () => {
    if (!canvas) {
      toast.error(locale === 'ar' ? 'المحرر غير جاهز' : 'Editor not ready');
      return;
    }

    // Check if canvas is properly initialized
    if (typeof canvas.toJSON !== 'function' || typeof canvas.getObjects !== 'function') {
      toast.error(locale === 'ar' ? 'المحرر غير جاهز' : 'Editor not ready');
      return;
    }

    // Ensure canvas is rendered before serialization
    canvas.renderAll();

    if (!user) {
      toast.error(locale === 'ar' ? 'يرجى تسجيل الدخول' : 'Please sign in');
      return;
    }

    setSaving(true);
    try {
      // ========== SANITIZE OBJECTS BEFORE SERIALIZATION ==========
      const canvasObjects = canvas.getObjects();
      console.log('=== SAVE DEBUG START ===');
      console.log('Total objects on canvas before sanitization:', canvasObjects.length);

      // Remove invalid objects from canvas before serialization
      const objectsToRemove: fabric.Object[] = [];
      canvasObjects.forEach((obj, index) => {
        if (!sanitizeObject(obj)) {
          console.warn(`Object ${index} failed sanitization, will be removed`);
          objectsToRemove.push(obj);
        }
      });

      // Remove invalid objects
      objectsToRemove.forEach(obj => {
        canvas.remove(obj);
      });

      if (objectsToRemove.length > 0) {
        console.log(`Removed ${objectsToRemove.length} invalid objects`);
        canvas.renderAll();
      }

      // Get fresh list of objects after sanitization
      const validObjects = canvas.getObjects();
      console.log('Objects after sanitization:', validObjects.length);

      // Log each object with details
      validObjects.forEach((obj, index) => {
        const objInfo = {
          index,
          type: obj.type,
          left: obj.left,
          top: obj.top,
          width: obj.width,
          height: obj.height,
          scaleX: obj.scaleX,
          scaleY: obj.scaleY,
          visible: obj.visible,
          opacity: obj.opacity,
        };

        // For groups, log children count
        if (obj.type === 'group' && '_objects' in obj) {
          const group = obj as fabric.Group;
          console.log(`Object ${index}:`, { ...objInfo, childrenCount: group._objects?.length || 0 });
        } else if (obj.type === 'i-text' || obj.type === 'text' || obj.type === 'textbox') {
          const textObj = obj as fabric.IText;
          console.log(`Object ${index}:`, { ...objInfo, text: textObj.text?.substring(0, 30) });
        } else {
          console.log(`Object ${index}:`, objInfo);
        }
      });

      // Additional properties to include in serialization
      const additionalProps = [
        'id', 'name', 'selectable', 'hasControls', 'evented',
        'lockMovementX', 'lockMovementY', 'lockRotation',
        'lockScalingX', 'lockScalingY', 'lockSkewingX', 'lockSkewingY',
        'editable', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'textAlign',
        'lineHeight', 'charSpacing', 'underline', 'overline', 'linethrough',
        'src', 'crossOrigin', 'filters', 'clipPath',
        'sourcePath', 'svgUid', 'subTargetCheck', 'interactive',
      ];

      // Try canvas.toJSON first, fall back to manual serialization if it fails
      let canvasJson: { version: string; objects: object[]; background?: string };

      try {
        console.log('Attempting canvas.toJSON()...');
        canvasJson = canvas.toJSON(additionalProps) as typeof canvasJson;
        console.log('canvas.toJSON() SUCCESS - objects serialized:', canvasJson.objects.length);

        // Log each serialized object type
        canvasJson.objects.forEach((obj: { type?: string }, idx: number) => {
          console.log(`Serialized object ${idx}: type=${obj.type}`);
        });
      } catch (jsonError) {
        console.error('canvas.toJSON() FAILED:', jsonError);

        // Manual serialization - serialize each object individually with deep cloning for groups
        const objects = canvas.getObjects();
        const serializedObjects: object[] = [];

        const serializeObjectSafely = (obj: fabric.Object, depth = 0): object | null => {
          if (!obj || depth > 10) return null; // Prevent infinite recursion

          // Common base properties for all objects
          const getBaseProps = (o: fabric.Object) => ({
            type: o.type,
            version: '5.3.0',
            originX: o.originX || 'left',
            originY: o.originY || 'top',
            left: o.left,
            top: o.top,
            width: o.width,
            height: o.height,
            fill: o.fill,
            stroke: o.stroke,
            strokeWidth: o.strokeWidth,
            strokeDashArray: o.strokeDashArray,
            strokeLineCap: o.strokeLineCap,
            strokeDashOffset: o.strokeDashOffset,
            strokeLineJoin: o.strokeLineJoin,
            strokeUniform: o.strokeUniform,
            strokeMiterLimit: o.strokeMiterLimit,
            scaleX: o.scaleX,
            scaleY: o.scaleY,
            angle: o.angle,
            flipX: o.flipX,
            flipY: o.flipY,
            opacity: o.opacity,
            shadow: o.shadow,
            visible: o.visible,
            backgroundColor: o.backgroundColor,
            fillRule: o.fillRule,
            paintFirst: o.paintFirst,
            globalCompositeOperation: o.globalCompositeOperation,
            skewX: o.skewX,
            skewY: o.skewY,
          });

          try {
            // For groups, serialize manually with children
            if (obj.type === 'group' && '_objects' in obj) {
              const group = obj as fabric.Group;
              const baseObj = {
                ...getBaseProps(obj),
                objects: [] as object[],
              };

              if (group._objects) {
                for (const child of group._objects) {
                  const serializedChild = serializeObjectSafely(child, depth + 1);
                  if (serializedChild) {
                    baseObj.objects.push(serializedChild);
                  }
                }
              }
              return baseObj;
            }

            // For text objects, try toObject but fall back to manual serialization if styles are corrupted
            if (obj.type === 'i-text' || obj.type === 'text' || obj.type === 'textbox') {
              const textObj = obj as fabric.IText;
              try {
                // First try normal serialization
                return obj.toObject(additionalProps);
              } catch {
                // If it fails, serialize manually without the problematic styles
                console.warn(`Text serialization failed, using manual fallback for ${obj.type}`);
                return {
                  ...getBaseProps(obj),
                  text: textObj.text,
                  fontSize: textObj.fontSize,
                  fontFamily: textObj.fontFamily,
                  fontWeight: textObj.fontWeight,
                  fontStyle: textObj.fontStyle,
                  textAlign: textObj.textAlign,
                  lineHeight: textObj.lineHeight,
                  charSpacing: textObj.charSpacing,
                  underline: textObj.underline,
                  overline: textObj.overline,
                  linethrough: textObj.linethrough,
                  textBackgroundColor: textObj.textBackgroundColor,
                  direction: textObj.direction,
                  // Omit styles to avoid the serialization error
                  styles: {},
                };
              }
            }

            // For path objects, include path data
            if (obj.type === 'path') {
              const pathObj = obj as fabric.Path;
              try {
                return obj.toObject(additionalProps);
              } catch {
                return {
                  ...getBaseProps(obj),
                  path: pathObj.path,
                };
              }
            }

            // For other objects, use toObject
            return obj.toObject(additionalProps);
          } catch (e) {
            console.error(`Failed to serialize object (${obj.type}):`, e);
            // Last resort - return basic properties
            try {
              return getBaseProps(obj);
            } catch {
              return null;
            }
          }
        };

        for (let i = 0; i < objects.length; i++) {
          const obj = objects[i];
          if (!obj) {
            console.warn(`Object ${i} is null/undefined, skipping`);
            continue;
          }
          console.log(`Manually serializing object ${i} (${obj.type})...`);
          const serialized = serializeObjectSafely(obj);
          if (serialized) {
            serializedObjects.push(serialized);
            console.log(`Object ${i} serialized successfully`);
          } else {
            console.warn(`Object ${i} serialization returned null`);
          }
        }

        canvasJson = {
          version: '5.3.0',
          objects: serializedObjects,
          background: (canvas.backgroundColor as string) || '#ffffff',
        };
        console.log('Manual serialization complete. Objects saved:', serializedObjects.length);
      }

      // Ensure we have the correct dimensions
      const designData = {
        ...canvasJson,
        width: canvas.getWidth() || 600,
        height: canvas.getHeight() || 800,
      };

      console.log('=== FINAL SAVE DATA ===');
      console.log('Objects to save:', designData.objects?.length || 0);
      console.log('Canvas dimensions:', designData.width, 'x', designData.height);
      console.log('Background:', designData.background);
      console.log('=== SAVE DEBUG END ===');

      // If editing existing invitation, update it
      if (existingInvitation) {
        console.log('Updating existing invitation:', existingInvitation.id);
        const updateData = {
          title,
          canvasSizeId: canvasSize.id,
          designData: JSON.stringify(designData),
          updatedAt: serverTimestamp(),
        };
        console.log('Update data:', updateData);

        await updateDoc(doc(db, 'invitations', existingInvitation.id), updateData);
        console.log('Update successful!');

        toast.success(locale === 'ar' ? 'تم حفظ التغييرات' : 'Changes saved');
        setHasChanges(false);
      } else {
        // Create new invitation
        const shortCode = generateShortCode();
        console.log('Creating new invitation with shortCode:', shortCode);

        const invitationData = {
          userId: user.uid,
          title,
          categoryId,
          eventTypeId: eventId,
          canvasSizeId: canvasSize.id,
          designData: JSON.stringify(designData),
          eventDetails: {
            date: null,
            venue: '',
            address: '',
          },
          contactInfo: {},
          links: {},
          settings: {
            allowRSVP: true,
            allowMessages: true,
            showGuestCount: false,
            requireAuth: false,
            language: locale,
          },
          stats: {
            views: 0,
            accepted: 0,
            declined: 0,
            pending: 0,
            messagesReceived: 0,
          },
          status: 'draft',
          shortCode,
          shareUrl: getInvitationUrl(shortCode),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        console.log('Invitation data to save:', invitationData);

        const docRef = await addDoc(collection(db, 'invitations'), invitationData);
        console.log('Document created with ID:', docRef.id);

        toast.success(locale === 'ar' ? 'تم حفظ الدعوة' : 'Invitation saved');
        setHasChanges(false);
        // Set as existing invitation so future saves update instead of create
        setExistingInvitation({
          id: docRef.id,
          title,
          categoryId,
          eventTypeId: eventId,
          shortCode,
        });
        // Update URL without navigation to reflect the new invitation ID
        window.history.replaceState({}, '', `/${locale}/editor?edit=${docRef.id}`);
      }
    } catch (error: unknown) {
      console.error('Error saving invitation:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      toast.error(
        locale === 'ar'
          ? `حدث خطأ أثناء الحفظ: ${errorMessage}`
          : `Error saving invitation: ${errorMessage}`
      );
    } finally {
      setSaving(false);
    }
  }, [canvas, user, locale, title, categoryId, eventId, existingInvitation, canvasSize.id, sanitizeObject]);

  // Keyboard shortcut for save (Ctrl+S)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleSave]);

  // Publish invitation - save and make it public, then redirect
  const [publishing, setPublishing] = useState(false);

  const handlePublish = useCallback(async () => {
    if (!canvas) {
      toast.error(locale === 'ar' ? 'المحرر غير جاهز' : 'Editor not ready');
      return;
    }

    // Check if canvas is properly initialized
    if (typeof canvas.toJSON !== 'function' || typeof canvas.getObjects !== 'function') {
      toast.error(locale === 'ar' ? 'المحرر غير جاهز' : 'Editor not ready');
      return;
    }

    // Ensure canvas is rendered before serialization
    canvas.renderAll();

    if (!user) {
      toast.error(locale === 'ar' ? 'يرجى تسجيل الدخول' : 'Please sign in');
      return;
    }

    setPublishing(true);
    try {
      // ========== SANITIZE OBJECTS BEFORE SERIALIZATION ==========
      const canvasObjects = canvas.getObjects();
      console.log('=== PUBLISH DEBUG START ===');
      console.log('Total objects on canvas before sanitization:', canvasObjects.length);

      // Remove invalid objects from canvas before serialization
      const objectsToRemove: fabric.Object[] = [];
      canvasObjects.forEach((obj, index) => {
        if (!sanitizeObject(obj)) {
          console.warn(`Object ${index} failed sanitization, will be removed`);
          objectsToRemove.push(obj);
        }
      });

      // Remove invalid objects
      objectsToRemove.forEach(obj => {
        canvas.remove(obj);
      });

      if (objectsToRemove.length > 0) {
        console.log(`Removed ${objectsToRemove.length} invalid objects`);
        canvas.renderAll();
      }

      // Additional properties to include in serialization
      const additionalProps = [
        'id', 'name', 'selectable', 'hasControls', 'evented',
        'lockMovementX', 'lockMovementY', 'lockRotation',
        'lockScalingX', 'lockScalingY', 'lockSkewingX', 'lockSkewingY',
        'editable', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'textAlign',
        'lineHeight', 'charSpacing', 'underline', 'overline', 'linethrough',
        'src', 'crossOrigin', 'filters', 'clipPath',
        'sourcePath', 'svgUid', 'subTargetCheck', 'interactive',
      ];

      // Try canvas.toJSON first, fall back to manual serialization if it fails
      let canvasJson: { version: string; objects: object[]; background?: string };

      try {
        canvasJson = canvas.toJSON(additionalProps) as typeof canvasJson;
        console.log('canvas.toJSON() SUCCESS - objects serialized:', canvasJson.objects.length);
      } catch (jsonError) {
        console.warn('canvas.toJSON failed, using manual serialization:', jsonError);

        // Manual serialization with safe handling for groups
        const objects = canvas.getObjects();
        const serializedObjects: object[] = [];

        const serializeObjectSafely = (obj: fabric.Object, depth = 0): object | null => {
          if (!obj || depth > 10) return null;

          // Common base properties for all objects
          const getBaseProps = (o: fabric.Object) => ({
            type: o.type,
            version: '5.3.0',
            originX: o.originX || 'left',
            originY: o.originY || 'top',
            left: o.left,
            top: o.top,
            width: o.width,
            height: o.height,
            fill: o.fill,
            stroke: o.stroke,
            strokeWidth: o.strokeWidth,
            strokeDashArray: o.strokeDashArray,
            strokeLineCap: o.strokeLineCap,
            strokeDashOffset: o.strokeDashOffset,
            strokeLineJoin: o.strokeLineJoin,
            strokeUniform: o.strokeUniform,
            strokeMiterLimit: o.strokeMiterLimit,
            scaleX: o.scaleX,
            scaleY: o.scaleY,
            angle: o.angle,
            flipX: o.flipX,
            flipY: o.flipY,
            opacity: o.opacity,
            shadow: o.shadow,
            visible: o.visible,
            backgroundColor: o.backgroundColor,
            fillRule: o.fillRule,
            paintFirst: o.paintFirst,
            globalCompositeOperation: o.globalCompositeOperation,
            skewX: o.skewX,
            skewY: o.skewY,
          });

          try {
            if (obj.type === 'group' && '_objects' in obj) {
              const group = obj as fabric.Group;
              const baseObj = {
                ...getBaseProps(obj),
                objects: [] as object[],
              };

              if (group._objects) {
                for (const child of group._objects) {
                  const serializedChild = serializeObjectSafely(child, depth + 1);
                  if (serializedChild) {
                    baseObj.objects.push(serializedChild);
                  }
                }
              }
              return baseObj;
            }

            // For text objects, try toObject but fall back to manual serialization if styles are corrupted
            if (obj.type === 'i-text' || obj.type === 'text' || obj.type === 'textbox') {
              const textObj = obj as fabric.IText;
              try {
                return obj.toObject(additionalProps);
              } catch {
                console.warn(`Text serialization failed, using manual fallback for ${obj.type}`);
                return {
                  ...getBaseProps(obj),
                  text: textObj.text,
                  fontSize: textObj.fontSize,
                  fontFamily: textObj.fontFamily,
                  fontWeight: textObj.fontWeight,
                  fontStyle: textObj.fontStyle,
                  textAlign: textObj.textAlign,
                  lineHeight: textObj.lineHeight,
                  charSpacing: textObj.charSpacing,
                  underline: textObj.underline,
                  overline: textObj.overline,
                  linethrough: textObj.linethrough,
                  textBackgroundColor: textObj.textBackgroundColor,
                  direction: textObj.direction,
                  styles: {},
                };
              }
            }

            // For path objects, include path data
            if (obj.type === 'path') {
              const pathObj = obj as fabric.Path;
              try {
                return obj.toObject(additionalProps);
              } catch {
                return {
                  ...getBaseProps(obj),
                  path: pathObj.path,
                };
              }
            }

            return obj.toObject(additionalProps);
          } catch (e) {
            console.error(`Failed to serialize object (${obj.type}):`, e);
            // Last resort - return basic properties
            try {
              return getBaseProps(obj);
            } catch {
              return null;
            }
          }
        };

        for (const obj of objects) {
          if (!obj) continue;
          const serialized = serializeObjectSafely(obj);
          if (serialized) {
            serializedObjects.push(serialized);
          }
        }

        canvasJson = {
          version: '5.3.0',
          objects: serializedObjects,
          background: (canvas.backgroundColor as string) || '#ffffff',
        };
        console.log('Manual serialization complete. Objects saved:', serializedObjects.length);
      }

      // Ensure we have the correct dimensions
      const designData = {
        ...canvasJson,
        width: canvas.getWidth() || 600,
        height: canvas.getHeight() || 800,
      };

      console.log('Canvas data to publish:', {
        objectCount: designData.objects?.length || 0,
        width: designData.width,
        height: designData.height,
      });

      let invitationId: string;

      if (existingInvitation) {
        // Update existing invitation and publish
        const updateData = {
          title,
          canvasSizeId: canvasSize.id,
          designData: JSON.stringify(designData),
          status: 'published',
          publishedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        await updateDoc(doc(db, 'invitations', existingInvitation.id), updateData);
        invitationId = existingInvitation.id;
      } else {
        // Create new invitation as published
        const shortCode = generateShortCode();

        const invitationData = {
          userId: user.uid,
          title,
          categoryId,
          eventTypeId: eventId,
          canvasSizeId: canvasSize.id,
          designData: JSON.stringify(designData),
          eventDetails: {
            date: null,
            venue: '',
            address: '',
          },
          contactInfo: {},
          links: {},
          settings: {
            allowRSVP: true,
            allowMessages: true,
            showGuestCount: false,
            requireAuth: false,
            language: locale,
          },
          stats: {
            views: 0,
            accepted: 0,
            declined: 0,
            pending: 0,
            messagesReceived: 0,
          },
          status: 'published',
          shortCode,
          shareUrl: getInvitationUrl(shortCode),
          publishedAt: serverTimestamp(),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        const docRef = await addDoc(collection(db, 'invitations'), invitationData);
        invitationId = docRef.id;
      }

      toast.success(locale === 'ar' ? 'تم نشر الدعوة بنجاح!' : 'Invitation published!');
      // Redirect to the invitation details/share page
      router.push(`/${locale}/invitations/${invitationId}`);
    } catch (error: unknown) {
      console.error('Error publishing invitation:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      toast.error(
        locale === 'ar'
          ? `حدث خطأ أثناء النشر: ${errorMessage}`
          : `Error publishing: ${errorMessage}`
      );
    } finally {
      setPublishing(false);
    }
  }, [canvas, user, locale, title, categoryId, eventId, router, existingInvitation, canvasSize.id, sanitizeObject]);

  const handlePreview = () => {
    toast.error(locale === 'ar' ? 'قريباً' : 'Coming soon');
  };

  const handleExport = () => {
    if (!canvas) return;

    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2,
    });

    const link = document.createElement('a');
    link.download = `${title}.png`;
    link.href = dataURL;
    link.click();

    toast.success(locale === 'ar' ? 'تم تصدير الصورة' : 'Image exported');
  };

  const renderLeftPanel = () => {
    if (!activeLeftPanel) return null;

    switch (activeLeftPanel) {
      case 'elements':
        return <ElementsPanel locale={locale} canvas={canvas} />;
      case 'text':
        return <TextPanel locale={locale} canvas={canvas} />;
      case 'images':
        return <ImagePanel locale={locale} canvas={canvas} />;
      case 'background':
        return <BackgroundPanel locale={locale} canvas={canvas} />;
      default:
        return null;
    }
  };

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="fixed inset-0 bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-slate-100 flex flex-col z-50">
      {/* Header with integrated toolbar */}
      <header className="bg-white border-b border-slate-200 shrink-0">
        {/* Top row - Logo, Title and actions */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-slate-100">
          <div className="flex items-center gap-4">
            {/* App Logo - Links to Dashboard */}
            <Link
              href={`/${locale}/dashboard`}
              className="flex items-center gap-2 px-2 py-1.5 -ms-2 hover:bg-slate-100 rounded-lg transition-colors"
              title={locale === 'ar' ? 'العودة للوحة التحكم' : 'Back to Dashboard'}
            >
              <Sparkles className="w-7 h-7 text-indigo-600" />
              <span className="text-lg font-bold text-slate-900 hidden sm:inline">
                {tApp('name')}
              </span>
            </Link>

            <div className="h-6 w-px bg-slate-200" />

            {/* Title Input */}
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-base font-semibold text-slate-900 bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 rounded px-2 py-1 max-w-[200px]"
            />

            {category && eventType && (
              <span className="text-xs text-slate-500 hidden md:inline">
                {category.name[locale as keyof typeof category.name]} • {eventType.name[locale as keyof typeof eventType.name]}
              </span>
            )}

            {hasChanges && (
              <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                {locale === 'ar' ? 'غير محفوظ' : 'Unsaved'}
              </span>
            )}

            {/* Canvas Size Selector */}
            <div className="hidden md:block">
              <CanvasSizeSelector
                locale={locale}
                currentSize={canvasSize}
                onSizeChange={handleCanvasSizeChange}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Undo/Redo */}
            <div className="hidden sm:flex items-center gap-0.5 me-1">
              <button
                onClick={handleUndo}
                disabled={!canUndo}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  canUndo
                    ? 'hover:bg-slate-100 text-slate-600'
                    : 'text-slate-300 cursor-not-allowed'
                )}
                title={locale === 'ar' ? 'تراجع (Ctrl+Z)' : 'Undo (Ctrl+Z)'}
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleRedo}
                disabled={!canRedo}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  canRedo
                    ? 'hover:bg-slate-100 text-slate-600'
                    : 'text-slate-300 cursor-not-allowed'
                )}
                title={locale === 'ar' ? 'إعادة (Ctrl+Shift+Z)' : 'Redo (Ctrl+Shift+Z)'}
              >
                <Redo2 className="w-4 h-4" />
              </button>
            </div>

            <div className="h-5 w-px bg-slate-200 hidden sm:block" />

            <button
              onClick={handleExport}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
              title={locale === 'ar' ? 'تحميل' : 'Export'}
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={handlePreview}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
              title={locale === 'ar' ? 'معاينة' : 'Preview'}
            >
              <Eye className="w-4 h-4" />
            </button>

            <div className="h-5 w-px bg-slate-200" />

            <Button variant="secondary" size="sm" onClick={handleSave} loading={saving}>
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">{tCommon('save')}</span>
            </Button>
            <Button size="sm" onClick={handlePublish} loading={publishing}>
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{tCommon('publish')}</span>
            </Button>
          </div>
        </div>

        {/* Bottom row - Tool tabs */}
        <div className="h-11 flex items-center justify-between px-4">
          <div className="flex items-center gap-1">
            {toolbarItems.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  if (activeLeftPanel === tool.id) {
                    setActiveLeftPanel(null);
                  } else {
                    setActiveLeftPanel(tool.id);
                  }
                }}
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  activeLeftPanel === tool.id
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                <tool.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tool.label}</span>
              </button>
            ))}
          </div>

          {/* Right panel toggle */}
          <button
            onClick={() => setShowRightPanel(!showRightPanel)}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
              showRightPanel
                ? 'bg-indigo-100 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100'
            )}
            title={locale === 'ar' ? 'خصائص' : 'Properties'}
          >
            {showRightPanel ? (
              <PanelRightClose className="w-4 h-4" />
            ) : (
              <PanelRightOpen className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">
              {locale === 'ar' ? 'خصائص' : 'Properties'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel Content */}
        {activeLeftPanel && (
          <div className="w-72 bg-white border-e border-slate-200 flex flex-col shrink-0">
            {/* Panel Header */}
            <div className="h-11 px-4 flex items-center justify-between border-b border-slate-200 shrink-0">
              <h2 className="font-semibold text-slate-900 text-sm">
                {toolbarItems.find((t) => t.id === activeLeftPanel)?.label}
              </h2>
              <button
                onClick={() => setActiveLeftPanel(null)}
                className="p-1 hover:bg-slate-100 rounded transition-colors"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-hidden">
              {renderLeftPanel()}
            </div>
          </div>
        )}

        {/* Canvas Area */}
        <EditorCanvas
          width={canvasSize.width}
          height={canvasSize.height}
          backgroundColor="#ffffff"
          onCanvasReady={handleCanvasReady}
          onObjectSelected={handleObjectSelected}
          onCanvasModified={handleCanvasModified}
        />

        {/* Right Panel - Properties */}
        {showRightPanel && (
          <div className="w-72 bg-white border-s border-slate-200 flex flex-col shrink-0">
            {/* Panel Header */}
            <div className="h-11 px-4 flex items-center justify-between border-b border-slate-200 shrink-0">
              <h2 className="font-semibold text-slate-900 text-sm">
                {locale === 'ar' ? 'خصائص' : 'Properties'}
              </h2>
              <button
                onClick={() => setShowRightPanel(false)}
                className="p-1 hover:bg-slate-100 rounded transition-colors"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Properties Panel */}
            <div className="flex-1 overflow-hidden">
              <PropertiesPanel
                locale={locale}
                selectedObject={selectedObject}
                canvas={canvas}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={
      <div className="fixed inset-0 bg-slate-100 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-500">Loading editor...</p>
        </div>
      </div>
    }>
      <EditorPageContent />
    </Suspense>
  );
}

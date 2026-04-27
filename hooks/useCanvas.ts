'use client';

import { useEffect, useRef, useCallback } from 'react';
import { 
  useCanvasStore, 
  useSelectionStore, 
  useHistoryStore, 
  useUIStore 
} from '@/store/useEditorStore';
import { EditorEngine } from '@/lib/editor/engine';
import { AddObjectCommand, UpdateObjectCommand, DeleteObjectCommand } from '@/lib/editor/commands/objectCommands';
import { fileToDataURL, exportCanvasAsImage } from '@/utils/exportImage';
import { DEFAULT_TEXT_PROPS, DEFAULT_SHAPE_PROPS } from '@/utils/constants';
import { ExportOptions } from '@/types/editor.types';
import { saveDesign } from '@/lib/db';
import type { FabricObject } from 'fabric';

export function useCanvas(canvasElId: string) {
  const engineRef = useRef<EditorEngine | null>(null);
  const isInitialized = useRef(false);

  const { canvasSize, backgroundColor, zoom } = useCanvasStore();
  const { setActiveObjectId, setActiveObjectProps } = useSelectionStore();
  const { setHistoryState } = useHistoryStore();
  const { setActiveTool, filename } = useUIStore();

  /* ---- sync active-object props to store --------------------------- */
  const syncActiveProps = useCallback(
    (obj: FabricObject | null) => {
      if (!obj) {
        setActiveObjectId(null);
        setActiveObjectProps({});
        return;
      }
      
      const raw = obj as any;
      setActiveObjectId(raw.id ?? null);
      setActiveObjectProps({
        type: obj.type,
        left: Math.round(obj.left ?? 0),
        top: Math.round(obj.top ?? 0),
        width: Math.round((obj.width ?? 0) * (obj.scaleX ?? 1)),
        height: Math.round((obj.height ?? 0) * (obj.scaleY ?? 1)),
        angle: Math.round(obj.angle ?? 0),
        opacity: obj.opacity ?? 1,
        fill: raw.fill ?? '',
        stroke: raw.stroke ?? '',
        strokeWidth: raw.strokeWidth ?? 0,
        text: raw.text ?? '',
        fontFamily: raw.fontFamily ?? '',
        fontSize: raw.fontSize ?? 16,
        fontWeight: raw.fontWeight ?? 'normal',
        fontStyle: raw.fontStyle ?? 'normal',
        textAlign: raw.textAlign ?? 'left',
        underline: raw.underline ?? false,
        linethrough: raw.linethrough ?? false,
        charSpacing: raw.charSpacing ?? 0,
        lineHeight: raw.lineHeight ?? 1.2,
      });
    },
    [setActiveObjectId, setActiveObjectProps]
  );

  /* ---- auto-save to IndexedDB -------------------------------------- */
  const persistDesign = useCallback(() => {
    if (!engineRef.current) return;
    const json = engineRef.current.canvas.toObject(['id', 'name']);
    saveDesign({
      name: filename,
      data: json,
      width: canvasSize.width,
      height: canvasSize.height
    });
  }, [filename, canvasSize]);

  /* ---- on state change callback ------------------------------------ */
  const onStateChange = useCallback(() => {
    if (!engineRef.current) return;
    setHistoryState(engineRef.current.commands.canUndo, engineRef.current.commands.canRedo);
    persistDesign();
  }, [setHistoryState, persistDesign]);

  /* ---- initialise Engine ------------------------------------------- */
  useEffect(() => {
    if (isInitialized.current) return;

    let isMounted = true;

    (async () => {
      const fabric = await import('fabric');
      if (!isMounted) return;

      const el = document.getElementById(canvasElId) as HTMLCanvasElement | null;
      if (!el) return;

      const canvas = new fabric.Canvas(el, {
        width: canvasSize.width,
        height: canvasSize.height,
        backgroundColor: backgroundColor,
        preserveObjectStacking: true,
      });

      if (!isMounted) {
        canvas.dispose();
        return;
      }

      const engine = new EditorEngine(canvas, onStateChange);
      engineRef.current = engine;
      isInitialized.current = true;

      /* ---- event bindings ---------------------------------------- */
      canvas.on('selection:created', (e) => syncActiveProps(e.selected?.[0] ?? null));
      canvas.on('selection:updated', (e) => syncActiveProps(e.selected?.[0] ?? null));
      canvas.on('selection:cleared', () => syncActiveProps(null));

      canvas.on('object:modified', () => {
        syncActiveProps(canvas.getActiveObject() ?? null);
        onStateChange();
      });
    })();

    return () => {
      isMounted = false;
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
        isInitialized.current = false;
      }
    };
  }, [canvasElId, onStateChange]);

  /* ---- sync visual state ------------------------------------------- */
  useEffect(() => {
    if (!engineRef.current) return;
    const canvas = engineRef.current.canvas;
    canvas.set({ backgroundColor });
    canvas.setZoom(zoom / 100);
    canvas.setDimensions({
      width: canvasSize.width * (zoom / 100),
      height: canvasSize.height * (zoom / 100)
    });
    canvas.renderAll();
  }, [backgroundColor, zoom, canvasSize]);

  /* ================================================================ */
  /* Public API — Command Driven                                       */
  /* ================================================================ */

  const addText = useCallback(async () => {
    const fabric = await import('fabric');
    if (!engineRef.current) return;

    const text = new fabric.IText('Double-click to edit', {
      ...DEFAULT_TEXT_PROPS,
      left: canvasSize.width / 2 - 120,
      top: canvasSize.height / 2 - 20,
    });
    (text as any).id = `text-${Date.now()}`;

    await engineRef.current.commands.execute(new AddObjectCommand(text));
    setActiveTool('select');
  }, [canvasSize, setActiveTool]);

  const addImage = useCallback(async (file: File) => {
    const fabric = await import('fabric');
    if (!engineRef.current) return;

    const dataUrl = await fileToDataURL(file);
    const img = await fabric.FabricImage.fromURL(dataUrl);
    
    const maxW = canvasSize.width * 0.6;
    const maxH = canvasSize.height * 0.6;
    const scale = Math.min(maxW / (img.width ?? 1), maxH / (img.height ?? 1), 1);

    img.set({
      left: canvasSize.width / 2 - ((img.width ?? 0) * scale) / 2,
      top: canvasSize.height / 2 - ((img.height ?? 0) * scale) / 2,
      scaleX: scale,
      scaleY: scale,
    });
    (img as any).id = `image-${Date.now()}`;

    await engineRef.current.commands.execute(new AddObjectCommand(img));
    setActiveTool('select');
  }, [canvasSize, setActiveTool]);

  const addShape = useCallback(async (shape: 'rectangle' | 'circle' | 'triangle') => {
    const fabric = await import('fabric');
    if (!engineRef.current) return;

    const cx = canvasSize.width / 2;
    const cy = canvasSize.height / 2;
    const common = {
      ...DEFAULT_SHAPE_PROPS,
      left: cx - 75,
      top: cy - 75,
    };

    let obj: FabricObject;
    if (shape === 'rectangle') {
      obj = new fabric.Rect({ ...common, width: 150, height: 100, rx: 8, ry: 8 });
    } else if (shape === 'circle') {
      obj = new fabric.Circle({ ...common, radius: 75 });
    } else {
      obj = new fabric.Triangle({ ...common, width: 150, height: 130 });
    }
    (obj as any).id = `${shape}-${Date.now()}`;

    await engineRef.current.commands.execute(new AddObjectCommand(obj));
    setActiveTool('select');
  }, [canvasSize, setActiveTool]);

  const deleteActiveObject = useCallback(async () => {
    if (!engineRef.current) return;
    const obj = engineRef.current.canvas.getActiveObject();
    if (!obj) return;
    await engineRef.current.commands.execute(new DeleteObjectCommand(obj));
  }, []);

  const updateActiveObject = useCallback(async (props: Record<string, any>) => {
    if (!engineRef.current) return;
    const obj = engineRef.current.canvas.getActiveObject();
    if (!obj) return;
    await engineRef.current.commands.execute(new UpdateObjectCommand(obj, props));
    syncActiveProps(obj);
  }, [syncActiveProps]);

  const duplicateActiveObject = useCallback(async () => {
    if (!engineRef.current) return;
    const obj = engineRef.current.canvas.getActiveObject();
    if (!obj) return;

    const cloned = await obj.clone(['id', 'name']);
    cloned.set({ 
      left: (obj.left ?? 0) + 20, 
      top: (obj.top ?? 0) + 20, 
    });
    (cloned as any).id = `clone-${Date.now()}`;
    await engineRef.current.commands.execute(new AddObjectCommand(cloned));
  }, []);

  const undo = useCallback(() => engineRef.current?.commands.undo(), []);
  const redo = useCallback(() => engineRef.current?.commands.redo(), []);

  const exportImage = useCallback(
    async (options: ExportOptions) => {
      if (!engineRef.current) return;
      await exportCanvasAsImage(engineRef.current.canvas, filename, options);
    },
    [filename]
  );

  const generateAI = useCallback(async (prompt: string, style?: any) => {
    if (!engineRef.current) return;
    try {
      const { getGeminiDesign, GenerateAIDesignCommand } = await import('@/lib/editor/plugins/ai-module');
      const theme = await getGeminiDesign(prompt, style);
      await engineRef.current.commands.execute(new GenerateAIDesignCommand(theme));
      onStateChange();
    } catch (err: any) {
      console.error('AI Generation Error:', err);
      alert(err.message || 'AI Generation failed. Please try again.');
    }
  }, [onStateChange]);

  const applyTemplate = useCallback(async (template: any) => {
    if (!engineRef.current) return;
    const canvas = engineRef.current.canvas;
    
    // Use the native loadFromJSON for Pro templates if they have the 'data' field
    if (template.data) {
      canvas.clear();
      await canvas.loadFromJSON(template.data);
      canvas.renderAll();
    } else {
      // Fallback for AI blueprints
      const { GenerateAIDesignCommand } = await import('@/lib/editor/plugins/ai-module');
      await engineRef.current.commands.execute(new GenerateAIDesignCommand(template));
    }
    onStateChange();
  }, [onStateChange]);

  const loadJSON = useCallback(async (json: any) => {
    if (!engineRef.current) return;
    await engineRef.current.canvas.loadFromJSON(json);
    engineRef.current.canvas.renderAll();
    onStateChange();
  }, [onStateChange]);

  const saveAsTemplate = useCallback(async (name: string) => {
    if (!engineRef.current) return;
    const { saveAsTemplate: dbSave } = await import('@/lib/db');
    const json = engineRef.current.canvas.toObject(['data', 'id', 'name']);
    const thumb = engineRef.current.canvas.toDataURL({ format: 'png', quality: 0.5, multiplier: 0.2 });
    await dbSave(name, json, thumb);
    alert('Design saved as template!');
  }, []);

  return {
    engineRef,
    addText,
    addImage,
    addShape,
    deleteActiveObject,
    updateActiveObject,
    duplicateActiveObject,
    undo,
    redo,
    exportImage,
    generateAI,
    applyTemplate,
    loadJSON,
    saveAsTemplate,
  };
}

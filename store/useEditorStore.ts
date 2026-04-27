import { create } from 'zustand';
import { CanvasSize, ToolType } from '@/types/editor.types';
import { DEFAULT_CANVAS_SIZE } from '@/utils/constants';

interface CanvasState {
  canvasSize: CanvasSize;
  backgroundColor: string;
  zoom: number;
  setCanvasSize: (size: CanvasSize) => void;
  setBackgroundColor: (color: string) => void;
  setZoom: (zoom: number) => void;
}

interface SelectionState {
  activeObjectId: string | null;
  activeObjectProps: Record<string, any>;
  setActiveObjectId: (id: string | null) => void;
  setActiveObjectProps: (props: Record<string, any>) => void;
}

interface HistoryState {
  canUndo: boolean;
  canRedo: boolean;
  setHistoryState: (canUndo: boolean, canRedo: boolean) => void;
}

interface UIState {
  activeTool: ToolType;
  filename: string;
  setActiveTool: (tool: ToolType) => void;
  setFilename: (name: string) => void;
}

export const useCanvasStore = create<CanvasState>((set) => ({
  canvasSize: DEFAULT_CANVAS_SIZE,
  backgroundColor: '#ffffff',
  zoom: 100,
  setCanvasSize: (size) => set({ canvasSize: size }),
  setBackgroundColor: (color) => set({ backgroundColor: color }),
  setZoom: (zoom) => set({ zoom }),
}));

export const useSelectionStore = create<SelectionState>((set) => ({
  activeObjectId: null,
  activeObjectProps: {},
  setActiveObjectId: (id) => set({ activeObjectId: id }),
  setActiveObjectProps: (props) => set({ activeObjectProps: props }),
}));

export const useHistoryStore = create<HistoryState>((set) => ({
  canUndo: false,
  canRedo: false,
  setHistoryState: (canUndo, canRedo) => set({ canUndo, canRedo }),
}));

export const useUIStore = create<UIState>((set) => ({
  activeTool: 'select',
  filename: 'my-pro-design',
  setActiveTool: (tool) => set({ activeTool: tool }),
  setFilename: (name) => set({ filename: name }),
}));

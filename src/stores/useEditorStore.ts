import { create } from 'zustand';
import { AppState, Tool, BrushSettings } from '@/types';

interface EditorStore extends AppState {
  // Actions
  setCurrentTool: (tool: Tool) => void;
  setBrushSize: (size: number) => void;
  setBrushColor: (color: string) => void;
  setBrushOpacity: (opacity: number) => void;
  setCanvas: (canvas: HTMLCanvasElement) => void;
  setOriginalImage: (image: HTMLImageElement) => void;
  setIsDrawing: (drawing: boolean) => void;
  setIsModified: (modified: boolean) => void;
  addToHistory: (imageData: ImageData) => void;
  undo: () => void;
  redo: () => void;
  resetEditor: () => void;
}

const initialBrushSettings: BrushSettings = {
  size: 10,
  color: '#000000',
  opacity: 1,
};

export const useEditorStore = create<EditorStore>((set, get) => ({
  // Initial state
  currentTool: 'brush',
  brushSettings: initialBrushSettings,
  imageState: {
    canvas: null,
    context: null,
    originalImage: null,
    isModified: false,
  },
  isDrawing: false,
  history: [],
  historyStep: -1,

  // Actions
  setCurrentTool: (tool) => set({ currentTool: tool }),
  
  setBrushSize: (size) => set((state) => ({
    brushSettings: { ...state.brushSettings, size }
  })),
  
  setBrushColor: (color) => set((state) => ({
    brushSettings: { ...state.brushSettings, color }
  })),
  
  setBrushOpacity: (opacity) => set((state) => ({
    brushSettings: { ...state.brushSettings, opacity }
  })),
  
  setCanvas: (canvas) => set((state) => ({
    imageState: {
      ...state.imageState,
      canvas,
      context: canvas.getContext('2d'),
    }
  })),
  
  setOriginalImage: (image) => set((state) => ({
    imageState: { ...state.imageState, originalImage: image }
  })),
  
  setIsDrawing: (drawing) => set({ isDrawing: drawing }),
  
  setIsModified: (modified) => set((state) => ({
    imageState: { ...state.imageState, isModified: modified }
  })),
  
  addToHistory: (imageData) => {
    const { history, historyStep } = get();
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(imageData);
    
    set({
      history: newHistory,
      historyStep: newHistory.length - 1,
    });
  },
  
  undo: () => {
    const { history, historyStep, imageState } = get();
    if (historyStep > 0) {
      const previousData = history[historyStep - 1];
      imageState.context?.putImageData(previousData, 0, 0);
      set({ historyStep: historyStep - 1 });
    }
  },
  
  redo: () => {
    const { history, historyStep, imageState } = get();
    if (historyStep < history.length - 1) {
      const nextData = history[historyStep + 1];
      imageState.context?.putImageData(nextData, 0, 0);
      set({ historyStep: historyStep + 1 });
    }
  },
  
  resetEditor: () => set({
    currentTool: 'brush',
    brushSettings: initialBrushSettings,
    imageState: {
      canvas: null,
      context: null,
      originalImage: null,
      isModified: false,
    },
    isDrawing: false,
    history: [],
    historyStep: -1,
  }),
}));
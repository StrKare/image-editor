// 도구 타입
export type Tool = 'brush' | 'eraser' | 'colorPicker' | 'move';

// 필터 타입
export type Filter = 'none' | 'grayscale' | 'blur' | 'brightness' | 'contrast';

// 브러시 설정
export interface BrushSettings {
  size: number;
  color: string;
  opacity: number;
}

// 이미지 상태
export interface ImageState {
  canvas: HTMLCanvasElement | null;
  context: CanvasRenderingContext2D | null;
  originalImage: HTMLImageElement | null;
  isModified: boolean;
}

// 앱 상태
export interface AppState {
  currentTool: Tool;
  brushSettings: BrushSettings;
  imageState: ImageState;
  isDrawing: boolean;
  history: ImageData[];
  historyStep: number;
}

// 마우스 이벤트 위치
export interface MousePosition {
  x: number;
  y: number;
}
# 🔧 API 참조 문서

## 상태 관리 (Zustand Store)

### useEditorStore

이미지 편집기의 전체 상태를 관리하는 메인 스토어입니다.

#### 상태 구조

```typescript
interface EditorStore {
  // 상태
  currentTool: Tool;
  brushSettings: BrushSettings;
  imageState: ImageState;
  isDrawing: boolean;
  history: ImageData[];
  historyStep: number;
  
  // 액션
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
```

#### 주요 액션 메서드

##### `setCurrentTool(tool: Tool)`
현재 선택된 도구를 변경합니다.

**매개변수:**
- `tool`: `'brush' | 'eraser' | 'colorPicker' | 'move'`

**예시:**
```typescript
const { setCurrentTool } = useEditorStore();
setCurrentTool('brush');
```

##### `setBrushSize(size: number)`
브러시 크기를 설정합니다.

**매개변수:**
- `size`: 1-50 범위의 픽셀 값

**예시:**
```typescript
const { setBrushSize } = useEditorStore();
setBrushSize(15);
```

##### `setBrushColor(color: string)`
브러시 색상을 설정합니다.

**매개변수:**
- `color`: 16진수 색상 코드 (예: '#FF0000')

**예시:**
```typescript
const { setBrushColor } = useEditorStore();
setBrushColor('#FF0000');
```

##### `setBrushOpacity(opacity: number)`
브러시 투명도를 설정합니다.

**매개변수:**
- `opacity`: 0.1-1.0 범위의 투명도 값

**예시:**
```typescript
const { setBrushOpacity } = useEditorStore();
setBrushOpacity(0.7);
```

##### `addToHistory(imageData: ImageData)`
현재 캔버스 상태를 히스토리에 추가합니다.

**매개변수:**
- `imageData`: Canvas ImageData 객체

**예시:**
```typescript
const { addToHistory, imageState } = useEditorStore();
const imageData = imageState.context?.getImageData(0, 0, canvas.width, canvas.height);
if (imageData) addToHistory(imageData);
```

##### `undo()` / `redo()`
실행 취소 및 다시 실행을 수행합니다.

**예시:**
```typescript
const { undo, redo } = useEditorStore();
undo(); // 이전 상태로 복원
redo(); // 다음 상태로 복원
```

---

## 타입 정의

### Tool
```typescript
type Tool = 'brush' | 'eraser' | 'colorPicker' | 'move';
```

### Filter
```typescript
type Filter = 'none' | 'grayscale' | 'blur' | 'brightness' | 'contrast';
```

### BrushSettings
```typescript
interface BrushSettings {
  size: number;      // 1-50
  color: string;     // 16진수 색상 코드
  opacity: number;   // 0.1-1.0
}
```

### ImageState
```typescript
interface ImageState {
  canvas: HTMLCanvasElement | null;
  context: CanvasRenderingContext2D | null;
  originalImage: HTMLImageElement | null;
  isModified: boolean;
}
```

### MousePosition
```typescript
interface MousePosition {
  x: number;
  y: number;
}
```

---

## 유틸리티 함수

### Canvas 관련 유틸리티

#### `loadImageToCanvas(file: File, canvas: HTMLCanvasElement): Promise<void>`
파일에서 이미지를 로드하여 캔버스에 그립니다.

**매개변수:**
- `file`: 이미지 파일 객체
- `canvas`: 대상 캔버스 엘리먼트

**예시:**
```typescript
import { loadImageToCanvas } from '@/utils/canvasUtils';

const handleFileLoad = async (file: File) => {
  try {
    await loadImageToCanvas(file, canvasRef.current);
  } catch (error) {
    console.error('이미지 로드 실패:', error);
  }
};
```

#### `downloadCanvas(canvas: HTMLCanvasElement, filename?: string): void`
캔버스 내용을 PNG 파일로 다운로드합니다.

**매개변수:**
- `canvas`: 다운로드할 캔버스 엘리먼트
- `filename`: 다운로드 파일명 (기본값: 'image.png')

**예시:**
```typescript
import { downloadCanvas } from '@/utils/canvasUtils';

const handleDownload = () => {
  downloadCanvas(canvasRef.current, 'my-artwork.png');
};
```

---

## 컴포넌트 Props

### Toolbar 컴포넌트

```typescript
interface ToolbarProps {
  // Props가 없는 컴포넌트 (Zustand 스토어 직접 사용)
}
```

### ImageCanvas 컴포넌트

```typescript
interface ImageCanvasProps {
  // Props가 없는 컴포넌트 (Zustand 스토어 직접 사용)
}
```

### FileManager 컴포넌트

```typescript
interface FileManagerProps {
  // Props가 없는 컴포넌트 (Zustand 스토어 직접 사용)
}
```

---

## 이벤트 핸들링

### 마우스 이벤트

#### Canvas 그리기 이벤트
```typescript
// 그리기 시작
const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  setIsDrawing(true);
  // 그리기 로직...
};

// 그리기 중
const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
  if (!isDrawing) return;
  
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  // 그리기 로직...
};

// 그리기 종료
const handleMouseUp = () => {
  setIsDrawing(false);
  // 히스토리에 추가...
};
```

---

## 성능 최적화

### requestAnimationFrame 사용
```typescript
import { rafThrottle } from '@/utils/performance';

const optimizedDrawFunction = rafThrottle((x: number, y: number) => {
  // 그리기 로직
});
```

### 메모리 관리
```typescript
// 히스토리 크기 제한 (20개)
const CANVAS_LIMITS = {
  MAX_HISTORY: 20,
  MAX_WIDTH: 4096,
  MAX_HEIGHT: 4096,
} as const;
```

---

## 에러 처리

### 파일 업로드 에러
```typescript
const ERROR_MESSAGES = {
  FILE_TOO_LARGE: '파일 크기가 너무 큽니다. (최대 10MB)',
  INVALID_FILE_TYPE: '지원하지 않는 파일 형식입니다.',
  IMAGE_TOO_LARGE: '이미지 크기가 너무 큽니다. (최대 4096x4096px)',
  CANVAS_ERROR: '캔버스 오류가 발생했습니다.',
} as const;
```

### 파일 검증
```typescript
const validateFile = (file: File): string | null => {
  if (file.size > FILE_LIMITS.MAX_SIZE) {
    return ERROR_MESSAGES.FILE_TOO_LARGE;
  }
  
  if (!FILE_LIMITS.ALLOWED_TYPES.includes(file.type)) {
    return ERROR_MESSAGES.INVALID_FILE_TYPE;
  }
  
  return null; // 유효한 파일
};
```
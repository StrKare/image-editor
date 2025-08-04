import { useRef, useEffect, useState } from 'react';
import { useEditorStore } from '@/stores/useEditorStore';
import { getCanvasPosition, drawBrush, drawEraser } from '@/utils/canvasUtils';
import { MousePosition } from '@/types';

export const ImageCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lastPosition, setLastPosition] = useState<MousePosition | null>(null);
  
  const {
    imageState,
    currentTool,
    brushSettings,
    isDrawing,
    setCanvas,
    setIsDrawing,
    setIsModified,
    addToHistory,
  } = useEditorStore();

  useEffect(() => {
    if (canvasRef.current) {
      setCanvas(canvasRef.current);
    }
  }, [setCanvas]);

  const startDrawing = (e: React.MouseEvent) => {
    if (!canvasRef.current || !imageState.context) return;
    
    setIsDrawing(true);
    const position = getCanvasPosition(canvasRef.current, e.clientX, e.clientY);
    setLastPosition(position);
    
    // 첫 점 그리기
    if (currentTool === 'brush') {
      drawBrush(
        imageState.context,
        position.x,
        position.y,
        brushSettings.size,
        brushSettings.color,
        brushSettings.opacity
      );
    } else if (currentTool === 'eraser') {
      drawEraser(imageState.context, position.x, position.y, brushSettings.size);
    }
  };

  const draw = (e: React.MouseEvent) => {
    if (!isDrawing || !canvasRef.current || !imageState.context || !lastPosition) return;
    
    const currentPosition = getCanvasPosition(canvasRef.current, e.clientX, e.clientY);
    
    // 선으로 연결하여 부드럽게 그리기
    imageState.context.beginPath();
    imageState.context.moveTo(lastPosition.x, lastPosition.y);
    imageState.context.lineTo(currentPosition.x, currentPosition.y);
    
    if (currentTool === 'brush') {
      imageState.context.globalCompositeOperation = 'source-over';
      imageState.context.strokeStyle = brushSettings.color;
      imageState.context.globalAlpha = brushSettings.opacity;
      imageState.context.lineWidth = brushSettings.size;
      imageState.context.lineCap = 'round';
      imageState.context.stroke();
    } else if (currentTool === 'eraser') {
      imageState.context.globalCompositeOperation = 'destination-out';
      imageState.context.lineWidth = brushSettings.size;
      imageState.context.lineCap = 'round';
      imageState.context.stroke();
    }
    
    setLastPosition(currentPosition);
  };

  const stopDrawing = () => {
    if (!isDrawing || !canvasRef.current) return;
    
    setIsDrawing(false);
    setLastPosition(null);
    setIsModified(true);
    
    // 히스토리에 추가
    const imageData = imageState.context?.getImageData(
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height
    );
    if (imageData) {
      addToHistory(imageData);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-100 p-4">
      <div className="relative border-2 border-gray-300 bg-white shadow-lg">
        <canvas
          ref={canvasRef}
          className="cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          style={{
            cursor: currentTool === 'brush' ? 'crosshair' : 
                   currentTool === 'eraser' ? 'grab' : 'default'
          }}
        />
      </div>
    </div>
  );
};
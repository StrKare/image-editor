import { useRef } from 'react';
import { useEditorStore } from '@/stores/useEditorStore';
import { loadImageToCanvas, canvasToDataURL } from '@/utils/canvasUtils';

export const FileManager: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { 
    imageState, 
    setOriginalImage, 
    addToHistory,
    setIsModified,
    resetEditor 
  } = useEditorStore();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        if (!imageState.canvas || !imageState.context) return;

        // 이미지를 캔버스에 로드
        loadImageToCanvas(imageState.canvas, img);
        setOriginalImage(img);
        setIsModified(false);

        // 초기 상태를 히스토리에 추가
        const imageData = imageState.context.getImageData(
          0,
          0,
          imageState.canvas.width,
          imageState.canvas.height
        );
        addToHistory(imageData);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    if (!imageState.canvas) return;

    const dataURL = canvasToDataURL(imageState.canvas);
    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = dataURL;
    link.click();
  };

  const handleNewProject = () => {
    if (confirm('현재 작업을 초기화하시겠습니까?')) {
      resetEditor();
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center space-x-4">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          이미지 업로드
        </button>

        <button
          onClick={handleDownload}
          disabled={!imageState.canvas}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          다운로드
        </button>

        <button
          onClick={handleNewProject}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
        >
          새 프로젝트
        </button>

        {imageState.isModified && (
          <span className="text-sm text-orange-600 font-medium">
            * 수정된 내용이 있습니다
          </span>
        )}
      </div>
    </div>
  );
};
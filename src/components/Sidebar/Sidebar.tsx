import { useEditorStore } from '@/stores/useEditorStore';
import { applyFilter } from '@/utils/canvasUtils';
import { Filter } from '@/types';

const filters: { id: Filter; name: string }[] = [
  { id: 'none', name: '원본' },
  { id: 'grayscale', name: '흑백' },
  { id: 'brightness', name: '밝게' },
  { id: 'contrast', name: '대비' },
];

export const Sidebar: React.FC = () => {
  const { imageState, setIsModified, addToHistory } = useEditorStore();

  const handleFilterApply = (filter: Filter) => {
    if (!imageState.canvas || !imageState.context) return;

    // 현재 상태를 히스토리에 저장
    const currentImageData = imageState.context.getImageData(
      0,
      0,
      imageState.canvas.width,
      imageState.canvas.height
    );
    addToHistory(currentImageData);

    // 필터 적용
    if (filter === 'none' && imageState.originalImage) {
      // 원본으로 복원
      imageState.context.clearRect(0, 0, imageState.canvas.width, imageState.canvas.height);
      imageState.context.drawImage(imageState.originalImage, 0, 0);
    } else {
      applyFilter(imageState.canvas, filter, 30);
    }

    setIsModified(true);
  };

  return (
    <div className="w-64 bg-gray-50 border-l border-gray-200 p-4">
      <div className="space-y-6">
        {/* 필터 섹션 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">필터</h3>
          <div className="space-y-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilterApply(filter.id)}
                className="w-full p-2 text-left text-sm bg-white hover:bg-gray-100 rounded border transition-colors"
                disabled={!imageState.canvas}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>

        {/* 이미지 정보 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">이미지 정보</h3>
          {imageState.canvas ? (
            <div className="text-sm space-y-1">
              <p>폭: {imageState.canvas.width}px</p>
              <p>높이: {imageState.canvas.height}px</p>
              <p className="text-orange-600">
                {imageState.isModified ? '수정됨' : '원본'}
              </p>
            </div>
          ) : (
            <p className="text-sm text-gray-500">이미지를 업로드하세요</p>
          )}
        </div>
      </div>
    </div>
  );
};
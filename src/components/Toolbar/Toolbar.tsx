import { useEditorStore } from '@/stores/useEditorStore';
import { Tool } from '@/types';

const tools: { id: Tool; name: string; icon: string }[] = [
  { id: 'brush', name: '브러시', icon: '🖌️' },
  { id: 'eraser', name: '지우개', icon: '🧹' },
  { id: 'colorPicker', name: '색상 선택', icon: '🎨' },
  { id: 'move', name: '이동', icon: '✋' },
];

export const Toolbar: React.FC = () => {
  const {
    currentTool,
    brushSettings,
    setCurrentTool,
    setBrushSize,
    setBrushColor,
    setBrushOpacity,
    undo,
    redo,
  } = useEditorStore();

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex items-center space-x-4">
        {/* 도구 선택 */}
        <div className="flex space-x-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setCurrentTool(tool.id)}
              className={`p-2 rounded-lg border-2 transition-colors ${
                currentTool === tool.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              title={tool.name}
            >
              <span className="text-lg">{tool.icon}</span>
            </button>
          ))}
        </div>

        <div className="w-px h-8 bg-gray-300" />

        {/* 브러시 설정 */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">크기:</label>
            <input
              type="range"
              min="1"
              max="50"
              value={brushSettings.size}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-20"
            />
            <span className="text-sm w-8">{brushSettings.size}</span>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">색상:</label>
            <input
              type="color"
              value={brushSettings.color}
              onChange={(e) => setBrushColor(e.target.value)}
              className="w-8 h-8 rounded border border-gray-300"
            />
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">투명도:</label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={brushSettings.opacity}
              onChange={(e) => setBrushOpacity(Number(e.target.value))}
              className="w-20"
            />
            <span className="text-sm w-8">{Math.round(brushSettings.opacity * 100)}%</span>
          </div>
        </div>

        <div className="w-px h-8 bg-gray-300" />

        {/* 실행 취소/다시 실행 */}
        <div className="flex space-x-2">
          <button
            onClick={undo}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded border"
          >
            실행 취소
          </button>
          <button
            onClick={redo}
            className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded border"
          >
            다시 실행
          </button>
        </div>
      </div>
    </div>
  );
};
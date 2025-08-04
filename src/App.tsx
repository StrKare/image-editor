import { FileManager } from '@/components/FileManager/FileManager';
import { Toolbar } from '@/components/Toolbar/Toolbar';
import { ImageCanvas } from '@/components/Canvas/ImageCanvas';
import { Sidebar } from '@/components/Sidebar/Sidebar';

function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 p-4">
        <h1 className="text-2xl font-bold text-gray-800">🎨 Simple Image Editor</h1>
      </header>

      {/* 파일 관리 */}
      <FileManager />

      {/* 도구 모음 */}
      <Toolbar />

      {/* 메인 콘텐츠 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 캔버스 영역 */}
        <ImageCanvas />
        
        {/* 사이드바 */}
        <Sidebar />
      </div>
    </div>
  );
}

export default App;
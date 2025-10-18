import { useState } from 'react';
import Editor from './Editor';
import CodeViewer from './CodeViewer';
import "./index.css";

export function App() {
  const [generatedCode, setGeneratedCode] = useState<string>('');

  return (
    <div className="flex flex-col w-full h-screen">
      <header className="p-4">
        <h1 className="text-2xl font-bold">Bun + React</h1>
        <p className="text-sm text-gray-400 mt-2">
          Edit <code className="bg-gray-700 px-2 py-1 rounded">src/App.tsx</code> and save to test HMR
        </p>
      </header>
      <div className="flex-1 flex flex-col overflow-hidden">
        <Editor onCodeChange={setGeneratedCode} />
        <CodeViewer code={generatedCode} />
      </div>
    </div>
  );
}

export default App;

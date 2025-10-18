import Code from 'react-shiki';

interface CodeViewerProps {
  code: string;
  language?: string;
}

export default function CodeViewer({ code, language = 'javascript' }: CodeViewerProps) {
  return (
    <div className="flex-1 flex flex-col w-full p-2">
      <div className="flex items-center justify-between mb-2 px-2">
        <h2 className="text-lg font-semibold">Generated Code</h2>
      </div>
      <div className="flex-1 overflow-auto">
        <Code
          language={language}
          theme="github-dark"
          style={{ userSelect: 'text', border: '2px solid #444',  }}
        >
          {code.trim() || '// No code generated yet'}
        </Code>
      </div>
    </div>
  );
}

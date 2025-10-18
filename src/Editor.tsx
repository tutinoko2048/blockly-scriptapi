import { useState, useEffect } from 'react';
import { BlocklyWorkspace } from 'react-blockly';
import { MY_TOOLBOX } from './blocks/toolbox';
import { darkTheme } from './blocks/theme';
import Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';
import { registerCustomBlocks } from './blocks/register';

interface EditorProps {
  onCodeChange: (code: string) => void;
}

export default function Editor({ onCodeChange }: EditorProps) {
  const [xml, setXml] = useState<string>();

  useEffect(() => {
    registerCustomBlocks();
  }, []);

  const handleWorkspaceChange = (workspace: Blockly.WorkspaceSvg) => {
    try {
      const code = javascriptGenerator.workspaceToCode(workspace);
      onCodeChange(code);
    } catch (error) {
      console.error('Error generating code:', error);
    }
  };

  return (
    <div className="flex-1 flex w-full p-2">
      <BlocklyWorkspace
        workspaceConfiguration={{
          theme: darkTheme,
          grid: {
            spacing: 20,
            length: 3,
            colour: '#444',
            snap: true,
          },
          zoom: {
            controls: true,
            wheel: true,
            startScale: 1.0,
            maxScale: 3,
            minScale: 0.3,
            scaleSpeed: 1.2,
          },
          trashcan: true,
        }}
        className="w-full h-full min-h-[500px] border-2 border-gray-600 rounded"
        toolboxConfiguration={MY_TOOLBOX}
        initialXml={xml}
        onWorkspaceChange={handleWorkspaceChange}
      />
    </div>
  )
}

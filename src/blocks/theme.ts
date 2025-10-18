import * as Blockly from 'blockly';

export const darkTheme = Blockly.Theme.defineTheme('dark', {
  name: 'dark',
  base: Blockly.Themes.Classic,
  componentStyles: {
    workspaceBackgroundColour: '#1e1e1e',
    toolboxBackgroundColour: '#252526',
    toolboxForegroundColour: '#cccccc',
    flyoutBackgroundColour: '#252526',
    flyoutForegroundColour: '#cccccc',
    flyoutOpacity: 0.9,
    scrollbarColour: '#797979',
    scrollbarOpacity: 0.4,
    insertionMarkerColour: '#ffffff',
    insertionMarkerOpacity: 0.3,
    markerColour: '#ffffff',
    cursorColour: '#d0d0d0',
    selectedGlowColour: '#ffffff',
    selectedGlowOpacity: 0.3,
    replacementGlowColour: '#ffffff',
    replacementGlowOpacity: 0.3,
  },
  fontStyle: {
    family: 'Monaco, Menlo, "Ubuntu Mono", Consolas, monospace',
    weight: 'normal',
    size: 12,
  },
});

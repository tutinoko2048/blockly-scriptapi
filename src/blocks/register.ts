import * as Blockly from 'blockly';
import { javascriptGenerator, Order } from 'blockly/javascript';

export function registerCustomBlocks() {
  // Example: Register a simple custom block
  Blockly.Blocks['console_log'] = {
    init: function () {
      this.appendValueInput('VALUE').setCheck('String').appendField('console.log');
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(160);
      this.setTooltip('Log a message to the console');
      this.setHelpUrl('');
    },
  };
  
  javascriptGenerator.forBlock['console_log'] = function (block, generator) {
    const value = generator.valueToCode(block, 'VALUE', Order.ATOMIC) || "''";
    const code = `console.log(${value});\n`;
    return code;
  };
}

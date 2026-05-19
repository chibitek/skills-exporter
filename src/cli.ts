import { Command } from 'commander';
import { exportSkill } from './index';

const program = new Command();

program
  .name('chibitek-export')
  .description('Export Chibitek Skills to different AI platforms')
  .version('1.0.0');

program
  .command('export')
  .description('Export a skill')
  .argument('<skillDir>', 'Directory containing the skill')
  .argument('<targetDir>', 'Target directory for the export')
  .option('-p, --platform <platform>', 'Target platform (chatgpt, claude, gemini, openclaw)', 'openclaw')
  .action(async (skillDir, targetDir, options) => {
    try {
      await exportSkill(skillDir, targetDir, options.platform);
      console.log(`Successfully exported to ${targetDir} for platform ${options.platform}`);
    } catch (error) {
      console.error('Export failed:', error);
      process.exit(1);
    }
  });

program.parse();

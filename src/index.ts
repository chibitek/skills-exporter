import * as fs from 'fs';
import * as path from 'path';
import { exportChatGPT } from './exporters/chatgpt';
import { exportClaude } from './exporters/claude';
import { exportGemini } from './exporters/gemini';
import { exportOpenClaw } from './exporters/openclaw';

export interface SkillManifest {
  name: string;
  description: string;
  version: string;
  tools?: any[];
  instructions?: string;
  examples?: any[];
}

export async function readSkillManifest(skillDir: string): Promise<SkillManifest> {
  const manifestPath = path.join(skillDir, 'skill.json');
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`skill.json not found in ${skillDir}`);
  }
  const content = await fs.promises.readFile(manifestPath, 'utf-8');
  return JSON.parse(content);
}

export async function exportSkill(skillDir: string, targetDir: string, platform: string): Promise<void> {
  if (!fs.existsSync(targetDir)) {
    await fs.promises.mkdir(targetDir, { recursive: true });
  }

  const manifest = await readSkillManifest(skillDir);

  switch (platform.toLowerCase()) {
    case 'chatgpt':
      await exportChatGPT(skillDir, targetDir, manifest);
      break;
    case 'claude':
      await exportClaude(skillDir, targetDir, manifest);
      break;
    case 'gemini':
      await exportGemini(skillDir, targetDir, manifest);
      break;
    case 'openclaw':
    case 'local':
      await exportOpenClaw(skillDir, targetDir, manifest);
      break;
    default:
      throw new Error(`Unsupported platform: ${platform}`);
  }
}

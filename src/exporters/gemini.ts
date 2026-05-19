import * as fs from 'fs';
import * as path from 'path';
import { SkillManifest } from '../index';

export async function exportGemini(skillDir: string, targetDir: string, manifest: SkillManifest): Promise<void> {
  const outputPath = path.join(targetDir, `${manifest.name}-gemini.gem`);
  
  // Gemini format: JSON with files embedded or specific schema
  const geminiData = {
    model: 'gemini-1.5-pro',
    systemInstruction: {
      parts: [{ text: manifest.instructions || '' }]
    },
    tools: manifest.tools ? [{ functionDeclarations: manifest.tools }] : [],
    metadata: {
      name: manifest.name,
      description: manifest.description
    }
  };

  await fs.promises.writeFile(
    outputPath,
    JSON.stringify(geminiData, null, 2)
  );
}

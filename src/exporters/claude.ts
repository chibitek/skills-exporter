import * as fs from 'fs';
import * as path from 'path';
import { SkillManifest } from '../index';

export async function exportClaude(skillDir: string, targetDir: string, manifest: SkillManifest): Promise<void> {
  const outputPath = path.join(targetDir, `${manifest.name}.gem`);
  
  // Claude format: folder-based package
  if (!fs.existsSync(outputPath)) {
    await fs.promises.mkdir(outputPath, { recursive: true });
  }

  const packageData = {
    metadata: {
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      target: 'claude'
    },
    systemPrompt: manifest.instructions || '',
    tools: manifest.tools || []
  };

  await fs.promises.writeFile(
    path.join(outputPath, 'manifest.json'),
    JSON.stringify(packageData, null, 2)
  );

  if (manifest.examples && manifest.examples.length > 0) {
    await fs.promises.writeFile(
      path.join(outputPath, 'few_shot.json'),
      JSON.stringify(manifest.examples, null, 2)
    );
  }
}

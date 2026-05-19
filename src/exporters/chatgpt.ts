import * as fs from 'fs';
import * as path from 'path';
import archiver from 'archiver';
import { SkillManifest } from '../index';

export async function exportChatGPT(skillDir: string, targetDir: string, manifest: SkillManifest): Promise<void> {
  const outputPath = path.join(targetDir, `${manifest.name}.skill.zip`);
  const output = fs.createWriteStream(outputPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  return new Promise((resolve, reject) => {
    output.on('close', () => resolve());
    archive.on('error', (err) => reject(err));

    archive.pipe(output);

    // ChatGPT format: folder with instructions.txt, tools.json, examples.md
    if (manifest.instructions) {
      archive.append(manifest.instructions, { name: 'instructions.txt' });
    }
    
    if (manifest.tools && manifest.tools.length > 0) {
      archive.append(JSON.stringify(manifest.tools, null, 2), { name: 'tools.json' });
    }

    if (manifest.examples && manifest.examples.length > 0) {
      const examplesContent = manifest.examples.map(e => `Q: ${e.input}\nA: ${e.output}`).join('\n\n');
      archive.append(examplesContent, { name: 'examples.md' });
    }

    archive.finalize();
  });
}

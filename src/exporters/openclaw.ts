import * as fs from 'fs';
import * as path from 'path';
import archiver from 'archiver';
import { SkillManifest } from '../index';

export async function exportOpenClaw(skillDir: string, targetDir: string, manifest: SkillManifest): Promise<void> {
  const outputPath = path.join(targetDir, `${manifest.name}-openclaw.zip`);
  const output = fs.createWriteStream(outputPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  return new Promise((resolve, reject) => {
    output.on('close', () => resolve());
    archive.on('error', (err) => reject(err));

    archive.pipe(output);

    // OpenClaw format: AGENTS.md + SKILL.md + tools
    let agentsMd = `# ${manifest.name}\n\n${manifest.description}\n\n`;
    if (manifest.instructions) {
      agentsMd += `## Instructions\n\n${manifest.instructions}\n`;
    }
    archive.append(agentsMd, { name: 'AGENTS.md' });

    let skillMd = `# ${manifest.name} Skill\n\n`;
    if (manifest.tools && manifest.tools.length > 0) {
      skillMd += `## Tools\n\n`;
      manifest.tools.forEach(tool => {
        skillMd += `- **${tool.name || tool.function?.name}**: ${tool.description || tool.function?.description}\n`;
      });
    }
    archive.append(skillMd, { name: 'SKILL.md' });

    // Try to include actual source files if they exist in the skillDir (e.g. index.js, tools implementations)
    // For a basic export, we just package the manifest data as tools.json
    archive.append(JSON.stringify(manifest, null, 2), { name: 'tools.json' });

    archive.finalize();
  });
}

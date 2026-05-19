import * as fs from 'fs';
import * as path from 'path';
import { exportSkill } from '../src/index';

const testSkillDir = path.join(__dirname, 'fixtures', 'test-skill');
const testOutputDir = path.join(__dirname, 'output');

beforeAll(async () => {
  await fs.promises.mkdir(testSkillDir, { recursive: true });
  await fs.promises.writeFile(
    path.join(testSkillDir, 'skill.json'),
    JSON.stringify({
      name: 'test-skill',
      description: 'A test skill',
      version: '1.0.0',
      instructions: 'You are a test assistant.',
      tools: [{ name: 'test_tool', description: 'Tests something' }],
      examples: [{ input: 'test', output: 'passed' }]
    })
  );
});

afterAll(async () => {
  await fs.promises.rm(testSkillDir, { recursive: true, force: true });
  await fs.promises.rm(testOutputDir, { recursive: true, force: true });
});

describe('Chibitek Exporters', () => {
  it('should export to ChatGPT format', async () => {
    await exportSkill(testSkillDir, testOutputDir, 'chatgpt');
    expect(fs.existsSync(path.join(testOutputDir, 'test-skill.skill.zip'))).toBe(true);
  });

  it('should export to Claude format', async () => {
    await exportSkill(testSkillDir, testOutputDir, 'claude');
    const claudeDir = path.join(testOutputDir, 'test-skill.gem');
    expect(fs.existsSync(claudeDir)).toBe(true);
    expect(fs.existsSync(path.join(claudeDir, 'manifest.json'))).toBe(true);
  });

  it('should export to Gemini format', async () => {
    await exportSkill(testSkillDir, testOutputDir, 'gemini');
    expect(fs.existsSync(path.join(testOutputDir, 'test-skill-gemini.gem'))).toBe(true);
  });

  it('should export to OpenClaw format', async () => {
    await exportSkill(testSkillDir, testOutputDir, 'openclaw');
    expect(fs.existsSync(path.join(testOutputDir, 'test-skill-openclaw.zip'))).toBe(true);
  });
});

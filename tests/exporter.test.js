"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const index_1 = require("../src/index");
const testSkillDir = path.join(__dirname, 'fixtures', 'test-skill');
const testOutputDir = path.join(__dirname, 'output');
beforeAll(async () => {
    await fs.promises.mkdir(testSkillDir, { recursive: true });
    await fs.promises.writeFile(path.join(testSkillDir, 'skill.json'), JSON.stringify({
        name: 'test-skill',
        description: 'A test skill',
        version: '1.0.0',
        instructions: 'You are a test assistant.',
        tools: [{ name: 'test_tool', description: 'Tests something' }],
        examples: [{ input: 'test', output: 'passed' }]
    }));
});
afterAll(async () => {
    await fs.promises.rm(testSkillDir, { recursive: true, force: true });
    await fs.promises.rm(testOutputDir, { recursive: true, force: true });
});
describe('Chibitek Exporters', () => {
    it('should export to ChatGPT format', async () => {
        await (0, index_1.exportSkill)(testSkillDir, testOutputDir, 'chatgpt');
        expect(fs.existsSync(path.join(testOutputDir, 'test-skill.skill.zip'))).toBe(true);
    });
    it('should export to Claude format', async () => {
        await (0, index_1.exportSkill)(testSkillDir, testOutputDir, 'claude');
        const claudeDir = path.join(testOutputDir, 'test-skill.gem');
        expect(fs.existsSync(claudeDir)).toBe(true);
        expect(fs.existsSync(path.join(claudeDir, 'manifest.json'))).toBe(true);
    });
    it('should export to Gemini format', async () => {
        await (0, index_1.exportSkill)(testSkillDir, testOutputDir, 'gemini');
        expect(fs.existsSync(path.join(testOutputDir, 'test-skill-gemini.gem'))).toBe(true);
    });
    it('should export to OpenClaw format', async () => {
        await (0, index_1.exportSkill)(testSkillDir, testOutputDir, 'openclaw');
        expect(fs.existsSync(path.join(testOutputDir, 'test-skill-openclaw.zip'))).toBe(true);
    });
});

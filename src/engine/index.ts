import { OMWWatcher } from './watcher';
import { OMWEvolver } from './evolver';
import * as fs from 'fs-extra';
import * as path from 'path';

export class OMWEngine {
  private watcher: OMWWatcher;
  private evolver: OMWEvolver;

  constructor(apiKey?: string) {
    this.watcher = new OMWWatcher();
    this.evolver = new OMWEvolver(apiKey);
  }

  async runEvolution(sourceName: string, sourceUrl: string, targetModulePath: string) {
    console.log(`🚀 Starting OMW Evolution for ${sourceName}...`);
    
    // 1. Initialize & Sync External Source
    await this.watcher.initialize();
    const repoPath = await this.watcher.syncSource({ name: sourceName, url: sourceUrl });
    
    // 2. Fetch Latest External Content (Simplified for POC: reading one .cursorrules)
    const externalFiles = await fs.readdir(repoPath);
    const ruleFile = externalFiles.find(f => f.endsWith('.cursorrules') || f === 'SKILL.md');
    
    if (!ruleFile) {
        console.warn(`[OMW-Engine] No rule file found in ${sourceName}. Skipping.`);
        return;
    }
    
    const externalContent = await fs.readFile(path.join(repoPath, ruleFile), 'utf-8');
    
    // 3. Read Current Local Module
    if (!fs.existsSync(targetModulePath)) {
        await fs.ensureFile(targetModulePath);
        await fs.writeFile(targetModulePath, "# New OMW Module\nInitial content.");
    }
    const currentContent = await fs.readFile(targetModulePath, 'utf-8');
    
    // 4. Evolve
    console.log(`[OMW-Engine] Reasoning about updates...`);
    const evolvedContent = await this.evolver.evolve(currentContent, externalContent);
    
    // 5. Apply Changes
    await fs.writeFile(targetModulePath, evolvedContent);
    console.log(`✅ Evolution complete for ${targetModulePath}!`);
  }
}

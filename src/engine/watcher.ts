import simpleGit, { SimpleGit } from 'simple-git';
import * as path from 'path';
import * as fs from 'fs-extra';

export interface ExternalSource {
    name: string;
    url: string;
    branch?: string;
}

export class OMWWatcher {
    private git: SimpleGit;
    private tmpDir: string;

    constructor(tmpDir: string = path.join(process.cwd(), 'tmp/watcher')) {
        this.git = simpleGit();
        this.tmpDir = tmpDir;
    }

    /**
     * Set up the temporary directory for watcher
     */
    async initialize() {
        if (!fs.existsSync(this.tmpDir)) {
            await fs.mkdirp(this.tmpDir);
        }
    }

    /**
     * Fetch or Update an external source
     */
    async syncSource(source: ExternalSource): Promise<string> {
        const repoPath = path.join(this.tmpDir, source.name);
        
        if (fs.existsSync(repoPath)) {
            console.log(`[OMW-Watcher] Updating ${source.name}...`);
            const localGit = simpleGit(repoPath);
            await localGit.pull('origin', source.branch || 'main');
        } else {
            console.log(`[OMW-Watcher] Cloning ${source.name}...`);
            await this.git.clone(source.url, repoPath);
        }

        return repoPath;
    }

    /**
     * Scans the synced repository for relevant files (.cursorrules, .agent/workflows)
     */
    async scanFiles(repoPath: string): Promise<string[]> {
        const files: string[] = [];
        // Implementation: Recursively find .cursorrules or files in .agent/workflows
        // For simplicity, we'll return all .md and .cursorrules files
        return files; // Placeholder
    }
}

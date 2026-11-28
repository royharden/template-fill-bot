import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { exportMatterJson, importMatterJson } from '../../src/store/jsonImportExport.ts';

describe('shipped durable matter export', () => {
  it('reloads the written revision and fields in-process and from a fresh process', () => {
    const dir = mkdtempSync(join(tmpdir(), 'tfb-durable-'));
    const file = join(dir, 'matter.json');
    const script = join(process.cwd(), 'scripts', 'durable-reload.ts');
    const tsx = join(process.cwd(), 'node_modules', 'tsx', 'dist', 'cli.mjs');
    const write = spawnSync(process.execPath, [tsx, script, 'write', file], { cwd: process.cwd(), encoding: 'utf8' });
    expect(write.status, write.stderr).toBe(0);
    const read = spawnSync(process.execPath, [tsx, script, 'read', file], { cwd: process.cwd(), encoding: 'utf8' });
    expect(read.status, read.stderr).toBe(0);
    const written = JSON.parse(write.stdout) as { revision: number; fields: Record<string, { state: string; value: unknown }> };
    const fromProcess = JSON.parse(read.stdout) as typeof written;
    const reloaded = importMatterJson(readFileSync(file, 'utf8'));
    const again = importMatterJson(exportMatterJson(reloaded));
    expect(written.revision).toBeGreaterThan(0);
    expect(Object.keys(written.fields).length).toBeGreaterThan(0);
    expect(fromProcess).toEqual(written);
    expect(again.revision).toBe(reloaded.revision);
    expect(again.fields).toEqual(reloaded.fields);
    expect(again.revision).toBe(written.revision);
    for (const [key, field] of Object.entries(written.fields)) {
      expect(again.fields[key as keyof typeof again.fields].state).toBe(field.state);
      expect(again.fields[key as keyof typeof again.fields].value ?? null).toEqual(field.value);
    }
  });
});

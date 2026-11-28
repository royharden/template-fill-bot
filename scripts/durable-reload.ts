// Keyless durable matter reload. Writes and reads only the shipped JSON export.
//   npx tsx scripts/durable-reload.ts write <file>
//   npx tsx scripts/durable-reload.ts read <file>
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { applyAnswer, createMockExtractor, runExtraction } from '../src/core/index.ts';
import type { IntakeMessageInput, MockFixture } from '../src/core/index.ts';
import { exportMatterJson, importMatterJson } from '../src/store/jsonImportExport.ts';

interface DemoFixture extends MockFixture {
  readonly messages: readonly IntakeMessageInput[];
  readonly expected: { readonly answers: readonly { readonly question_id: string; readonly answer: unknown }[] };
}

async function representativeMatter() {
  const fixture = JSON.parse(readFileSync(resolve(import.meta.dirname, '../fixtures/demo-01.json'), 'utf8')) as DemoFixture;
  const extracted = await runExtraction(fixture.messages, createMockExtractor(fixture, 'demo-01'));
  if (!extracted.ok) throw new Error('durable_intake_failed');
  let state = extracted.state;
  for (const item of fixture.expected.answers) {
    const answered = applyAnswer(state, item.question_id, item.answer, { clock: () => '2026-10-24T12:00:00Z' });
    if (!answered.ok) throw new Error('durable_answer_failed');
    state = answered.state;
  }
  return state;
}

function summary(state: { revision: number; fields: Record<string, { state: string; value?: unknown }> }) {
  const fields: Record<string, { state: string; value: unknown }> = {};
  for (const [key, field] of Object.entries(state.fields)) {
    fields[key] = { state: field.state, value: field.value ?? null };
  }
  return { revision: state.revision, fields };
}

const [mode, target] = process.argv.slice(2);
if (!target || (mode !== 'write' && mode !== 'read')) {
  throw new Error('durable_reload_usage');
}

if (mode === 'write') {
  const state = await representativeMatter();
  writeFileSync(target, exportMatterJson(state), 'utf8');
  process.stdout.write(JSON.stringify(summary(state)) + '\n');
} else {
  const state = importMatterJson(readFileSync(target, 'utf8'));
  process.stdout.write(JSON.stringify(summary(state)) + '\n');
}

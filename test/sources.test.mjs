import test from 'node:test';
import assert from 'node:assert/strict';
import { inspectSamples } from '../scripts/inspect-samples.mjs';

test('代收与取件记录可定位各自来源', async () => {
  const { tables } = await inspectSamples();
  const [notices, channels, delegations, receipts] = tables.map(table => table.rows);
  assert.ok(delegations.every(d => channels.some(c =>
    c.channel === d.channel && c.generation === d.generation && c.owner === d.delegate)));
  assert.ok(receipts.every(r =>
    channels.some(c => c.channel === r.channel && c.generation === r.generation) &&
    notices.some(n => n.id === r.notice)));
  assert.ok(receipts.some(r => r.receivedAt > r.occurredAt));
});

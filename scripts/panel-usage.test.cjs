'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { parseUsage } = require('./panel-usage-parser.cjs');
const { createReader } = require('./panel-usage.cjs');
const now = new Date(2026, 11, 16, 14, 30).getTime();
const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const snapshot = () => parseUsage('Current session 12% used Resets 5pm (' + zone + ') Current week (all models) 45% used Resets Dec 18, 2am (' + zone + ')', now);

test('the CLI colors, cursor movement and unrelated percentages do not change the result', () => {
  const sample = parseUsage('Current\x1b[1Csession █ \x1b[32m2%\x1b[0m used Resets 6:50pm ('+zone+') Current week (all models) 12% used Resets Dec 18, 2am ('+zone+') Current week (Sonnet) 91% used Last 24h: 98% of usage', now);
  assert.deepEqual(sample.fiveHour, { usedPercent: 2, resetsAt: new Date(2026,11,16,18,50).getTime() });
  assert.deepEqual(sample.sevenDay, { usedPercent: 12, resetsAt: new Date(2026,11,18,2).getTime() });
});
test('unknown output never turns into a false zero', () => {
  assert.equal(parseUsage('Usage unavailable 88% of usage'), null);
  assert.equal(parseUsage('Current session 101% used Current week (Sonnet) 100% used'),null);
  const partial = parseUsage('Current week (all models) 100% used');
  assert.equal(partial.fiveHour,null);
  assert.equal(partial.sevenDay.usedPercent,100);
});
test('zero usage, midnight and the week crossing New Year', () => {
  const time = new Date(2026,11,31,23,20).getTime();
  const data = parseUsage('Current session 0% used Resets 12am ('+zone+') Current week (all models) 13% used Resets Jan 3, 5pm ('+zone+')', time);
  assert.equal(data.fiveHour.usedPercent,0);
  assert.equal(data.fiveHour.resetsAt,new Date(2027,0,1).getTime());
  assert.equal(data.sevenDay.resetsAt,new Date(2027,0,3,17).getTime());
});
test('parallel callers use one CLI process and refresh is rate limited', async () => {
  let calls = 0, clock = now;
  const read = createReader(async () => { calls++; return { ...snapshot(), sampledAt: clock }; }, () => clock);
  const rows = await Promise.all([read(),read(),read(true)]);
  assert.equal(calls,1);
  assert.deepEqual(rows[1],rows[2]);
  clock += 30000;
  await read(true);assert.equal(calls,1);
  clock += 30100;
  await read();assert.equal(calls,1);
  await read(true);assert.equal(calls,2);
});
test('last known values are labelled stale and expire after 30 minutes', async () => {
  let clock = now,calls = 0;
  const read = createReader(async () => { if(calls++) throw Error('unavailable'); return snapshot(); }, () => clock);
  assert.equal((await read()).stale,false);
  clock+=305000;
  assert.equal((await read()).stale,true);
  clock+=1600000;
  assert.equal(await read(),null);
});


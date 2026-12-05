import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTargetTag, getOpenButtonText, formatVersionTag, filterPluginsByTarget } from './categories.js';

test('formatTargetTag - formats known targets and preserves unknown ones', () => {
  assert.equal(formatTargetTag('gemini'), 'Gemini App');
  assert.equal(formatTargetTag('antigravity'), 'Antigravity Plugin');
  assert.equal(formatTargetTag('webapp'), 'Web App');
  assert.equal(formatTargetTag('mac'), 'Mac App');
  assert.equal(formatTargetTag('chrome'), 'chrome');
  assert.equal(formatTargetTag('intellij'), 'intellij');
});

test('getOpenButtonText - returns category-specific launch label', () => {
  assert.equal(getOpenButtonText('gemini'), 'Open in Gemini ↗');
  assert.equal(getOpenButtonText('webapp'), 'Launch Web App ↗');
  assert.equal(getOpenButtonText('other'), 'Launch Web App ↗');
});

test('formatVersionTag - avoids double v prefix and preserves live label', () => {
  assert.equal(formatVersionTag('live'), 'live');
  assert.equal(formatVersionTag('LIVE'), 'live');
  assert.equal(formatVersionTag('1.0.0'), 'v1.0.0');
  assert.equal(formatVersionTag('v2.3.0'), 'v2.3.0');
  assert.equal(formatVersionTag(''), '');
  assert.equal(formatVersionTag(undefined), '');
});

test('filterPluginsByTarget - filters plugins by target or returns all', () => {
  const plugins = [
    { id: 'ext-1', target: 'chrome' },
    { id: 'web-1', target: 'webapp' },
    { id: 'gem-1', target: 'gemini' },
    { id: 'ag-1', target: 'antigravity' }
  ];

  assert.deepEqual(filterPluginsByTarget(plugins, 'all'), plugins);
  assert.deepEqual(filterPluginsByTarget(plugins, 'gemini'), [{ id: 'gem-1', target: 'gemini' }]);
  assert.deepEqual(filterPluginsByTarget(plugins, 'antigravity'), [{ id: 'ag-1', target: 'antigravity' }]);
  assert.deepEqual(filterPluginsByTarget(plugins, 'vscode'), []);
});

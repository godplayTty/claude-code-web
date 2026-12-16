'use strict';
// A single-purpose, on-demand reader for the signed-in user's local Claude Code.
// The integrated HTTP route authenticates the session before reading local usage.
// Do not forward cookies, OAuth data, console output, or user input to the CLI.
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const pty = require('node-pty');
const { parseUsage } = require('./panel-usage-parser.cjs');

const home = os.homedir();
const nativePath = path.join(home, '.local/bin/claude');
const binary = fs.existsSync(nativePath) ? nativePath : 'claude';
const socket = '/run/cloudcli-usage/metrics.sock';

function trustedDirectory() {
  const config = JSON.parse(fs.readFileSync(path.join(home, '.claude.json'), 'utf8'));
  const dir = Object.entries(config.projects || {}).find(([folder, info]) =>
    info?.hasTrustDialogAccepted === true && path.isAbsolute(folder) &&
    fs.statSync(folder, { throwIfNoEntry: false })?.isDirectory())?.[0];
  if (!dir) throw Error('unavailable');
  return dir;
}

function readClaudeUsage() {
  return new Promise((resolve, reject) => {
    const child = pty.spawn(binary,
      ['--safe-mode', '--no-chrome', '--strict-mcp-config', '--tools', '', '--', '/usage'], {
        name: 'xterm-256color', cols: 144, rows: 42, cwd: trustedDirectory(),
        env: {
          HOME: home, LANG: 'en_US.UTF-8', TERM: 'xterm-256color',
          PATH: [path.join(home, '.local/bin'), path.dirname(process.execPath), process.env.PATH || '', '/usr/local/bin', '/opt/homebrew/bin', '/usr/bin', '/bin'].join(':'),
          DISABLE_AUTOUPDATER: '1', DISABLE_TELEMETRY: '1', DISABLE_ERROR_REPORTING: '1',
        },
      });
    let text = '';
    let finished = false;
    let settle;
    const finish = (exited = false) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearTimeout(settle);
      const result = parseUsage(text);
      text = '';
      if (!exited) { try { child.kill(); } catch { /* already stopped */ } }
      if (result) resolve(result);
      else reject(Error('unavailable'));
    };
    const timer = setTimeout(finish, 16_000);
    child.onExit(() => finish(true));
    child.onData(chunk => {
      if (finished) return;
      if (chunk.includes('\x1b[6n')) child.write('\x1b[1;1R');
      text = (text + chunk).slice(-96000);
      const sample = parseUsage(text);
      if (sample?.fiveHour && sample.sevenDay && !settle) settle = setTimeout(finish, 350);
    });
  });
}

function createReader(probe = readClaudeUsage, now = Date.now) {
  let latest = null;
  let flight = null;
  let nextAttempt = 0;
  let failed = false;
  return async function read(force = false) {
    const time = now();
    const since = latest ? time - latest.sampledAt : Infinity;
    if (time >= nextAttempt && (failed || since >= (force ? 60_000 : 300_000))) {
      if (!flight) {
        flight = probe().then(data => {
          latest = data;
          failed = !data.fiveHour || !data.sevenDay;
        }).catch(() => { failed = true; }).finally(() => {
          nextAttempt = now() + (failed ? 90_000 : 15_000);
          flight = null;
        });
      }
      await flight;
    }
    if (!latest || now() - latest.sampledAt > 30 * 60_000) return null;
    return { ...latest, stale: failed || now() - latest.sampledAt > 330_000 };
  };
}

function serve() {
  const read = createReader();
  const app = http.createServer(async (req, res) => {
    if (req.method !== 'GET' || !/^\/usage(?:\?refresh=1)?$/.test(req.url)) {
      res.writeHead(404);
      res.end();
      return;
    }
    const data = await read(req.url.endsWith('?refresh=1')).catch(() => null);
    res.writeHead(data ? 200 : 503, {
      'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(JSON.stringify(data || { unavailable: true }));
  });
  fs.rmSync(socket, { force: true });
  app.listen(socket, () => fs.chmodSync(socket, 0o660));
}

if (require.main === module) {
  if (process.argv.includes('--read-once')) {
    readClaudeUsage().then(result => console.log(JSON.stringify(result))).catch(() => {
      console.error('Usage unavailable');
      process.exitCode = 1;
    });
  } else serve();
}
module.exports = { createReader };


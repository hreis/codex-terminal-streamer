#!/usr/bin/env node
require('dotenv').config();
const { spawnSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const cwd = __dirname;
if (spawnSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd, stdio: 'ignore' }).status !== 0) {
  spawnSync('git', ['init'], { cwd });
}

const prompt = process.argv.slice(2).join(' ') || 'console.log("Hello, Codex!");';
const logFile = path.join(cwd, 'codex-output.log');
const outStream = fs.createWriteStream(logFile, { flags: 'a' });

const codex = spawn('codex', [
  'exec',
  '--full-auto',
  '-m', 'codex-mini-latest',
  prompt
], {
  cwd,
  env: process.env,
  stdio: ['inherit', 'pipe', 'inherit']
});

codex.stdout.pipe(process.stdout);
codex.stdout.pipe(outStream);
codex.on('close', () => outStream.end());

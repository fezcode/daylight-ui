// Packs the CLI as a tiny dependency-free npm package, dist/daylight.tgz, so it
// can be served next to the docs and run without publishing to npm:
//
//   npx https://fezcode.com/daylight-ui/daylight.tgz add button
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'daylight-cli-'));
const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

fs.copyFileSync(path.join(root, 'cli', 'index.mjs'), path.join(work, 'index.mjs'));
fs.writeFileSync(
  path.join(work, 'package.json'),
  JSON.stringify(
    {
      name: 'daylight',
      version,
      description: 'Copy Daylight UI components into your project.',
      type: 'module',
      bin: { daylight: 'index.mjs' },
      files: ['index.mjs'],
      engines: { node: '>=18' },
    },
    null,
    2,
  ),
);
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const name = execFileSync(npm, ['pack', '--silent', '--pack-destination', out], { cwd: work, encoding: 'utf8', shell: process.platform === 'win32' })
  .trim()
  .split('\n')
  .pop();
fs.mkdirSync(out, { recursive: true });
fs.renameSync(path.join(out, name), path.join(out, 'daylight.tgz'));
fs.rmSync(work, { recursive: true, force: true });
console.log(`cli: dist/daylight.tgz (daylight ${version})`);

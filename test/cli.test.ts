// The CLI against a local registry folder: init, add with dependency
// resolution, alias vs relative imports, no-op re-runs, --overwrite, and
// refusing unsafe package names from a registry.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(__dirname, '..');
const cli = path.join(root, 'cli', 'index.mjs');
const registry = path.join(root, 'public', 'r');

function run(cwd: string, ...args: string[]) {
  const r = spawnSync(process.execPath, [cli, ...args, '--cwd', cwd, '--no-install'], { encoding: 'utf8' });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}
function project(withAlias: boolean) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'daylight-cli-'));
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: 'x', dependencies: { react: '19' } }));
  fs.mkdirSync(path.join(dir, 'src'));
  fs.writeFileSync(path.join(dir, 'src/index.css'), '@import "tailwindcss";\n');
  if (withAlias) fs.writeFileSync(path.join(dir, 'tsconfig.json'), '{ // comment\n "compilerOptions": { "paths": { "@/*": ["./src/*"] }, },\n}');
  return dir;
}

beforeAll(() => {
  spawnSync(process.execPath, [path.join(root, 'scripts/build-registry.mjs')]);
});

describe('daylight CLI', () => {
  it('init writes the config, theme and utils, and wires the theme after Tailwind', () => {
    const dir = project(false);
    const r = run(dir, 'init', '--registry', registry);
    expect(r.code, r.out).toBe(0);
    const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'daylight.json'), 'utf8'));
    expect(cfg.importStyle).toBe('relative');
    expect(fs.existsSync(path.join(dir, 'src/styles/daylight.css'))).toBe(true);
    expect(fs.existsSync(path.join(dir, 'src/lib/utils.ts'))).toBe(true);
    expect(fs.readFileSync(path.join(dir, 'src/index.css'), 'utf8')).toBe('@import "tailwindcss";\n@import "./styles/daylight.css";\n');
  });

  it('add resolves registry dependencies and rewrites imports to relative paths', () => {
    const dir = project(false);
    run(dir, 'init', '--registry', registry);
    const r = run(dir, 'add', 'field');
    expect(r.code, r.out).toBe(0);
    const field = fs.readFileSync(path.join(dir, 'src/components/ui/field.tsx'), 'utf8');
    expect(field).toContain("from '../../lib/utils'");
    expect(field).toContain("from './label'");
    expect(fs.existsSync(path.join(dir, 'src/components/ui/label.tsx'))).toBe(true);
  });

  it('keeps @/ imports when the project has the alias (tsconfig with comments)', () => {
    const dir = project(true);
    run(dir, 'init', '--registry', registry);
    run(dir, 'add', 'dialog');
    const dialog = fs.readFileSync(path.join(dir, 'src/components/ui/dialog.tsx'), 'utf8');
    expect(dialog).toContain("from '@/lib/utils'");
  });

  it('installs a block into components/blocks with every component it uses', () => {
    const dir = project(false);
    run(dir, 'init', '--registry', registry);
    const r = run(dir, 'add', 'sign-in');
    expect(r.code, r.out).toBe(0);
    const block = fs.readFileSync(path.join(dir, 'src/components/blocks/sign-in.tsx'), 'utf8');
    const used = [...block.matchAll(/from '\.\.\/ui\/([a-z-]+)'/g)].map((m) => m[1]);
    expect(used.length).toBeGreaterThan(3);
    for (const name of used) expect(fs.existsSync(path.join(dir, 'src/components/ui', `${name}.tsx`)), name).toBe(true);
  });

  it('add --all leaves blocks out unless --blocks is given', () => {
    const dir = project(false);
    run(dir, 'init', '--registry', registry);
    run(dir, 'add', '--all');
    expect(fs.existsSync(path.join(dir, 'src/components/blocks'))).toBe(false);
    run(dir, 'add', '--all', '--blocks');
    expect(fs.readdirSync(path.join(dir, 'src/components/blocks')).length).toBeGreaterThanOrEqual(10);
  });

  it('never overwrites edits unless asked', () => {
    const dir = project(false);
    run(dir, 'init', '--registry', registry);
    run(dir, 'add', 'button');
    const file = path.join(dir, 'src/components/ui/button.tsx');
    fs.writeFileSync(file, '// mine\n');
    expect(run(dir, 'add', 'button').out).toContain('skip');
    expect(fs.readFileSync(file, 'utf8')).toBe('// mine\n');
    run(dir, 'add', 'button', '--overwrite');
    expect(fs.readFileSync(file, 'utf8')).toContain('buttonVariants');
  });

  it('fails clearly for an unknown component', () => {
    const dir = project(false);
    run(dir, 'init', '--registry', registry);
    const r = run(dir, 'add', 'nope');
    expect(r.code).toBe(1);
    expect(r.out).toContain('no component called "nope"');
  });

  it('refuses to pass a non-package name from the registry to the package manager', () => {
    const evil = fs.mkdtempSync(path.join(os.tmpdir(), 'daylight-evil-'));
    for (const f of ['utils.json', 'theme.json']) fs.copyFileSync(path.join(registry, f), path.join(evil, f));
    const item = JSON.parse(fs.readFileSync(path.join(registry, 'badge.json'), 'utf8'));
    item.dependencies = ['left-pad & calc.exe'];
    item.registryDependencies = [];
    fs.writeFileSync(path.join(evil, 'badge.json'), JSON.stringify(item));
    const dir = project(false);
    run(dir, 'init', '--registry', evil);
    const r = spawnSync(process.execPath, [cli, 'add', 'badge', '--cwd', dir], { encoding: 'utf8' });
    expect(r.status).toBe(1);
    expect(r.stderr + r.stdout).toContain('not a package name');
  });
});

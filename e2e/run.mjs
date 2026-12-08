// End-to-end: from an empty folder to a working app, the way a user would.
//
//  1. Build the registry and serve it over HTTP (a tiny built-in server).
//  2. Scaffold a brand-new Vite + React + TypeScript + Tailwind v4 app (no "@/"
//     alias, so the CLI must rewrite imports to relative paths).
//  3. `daylight init`, then `daylight add --all --blocks`, with real npm installs.
//  4. Copy every demo in, wired to the *installed* components; typecheck and
//     production-build the app.
//  5. Open it in Chrome: every demo renders without errors, the theme is applied
//     (fonts, colours, radii), key interactions work, and axe (including colour
//     contrast) finds no violations.
//  6. Install a component with the official shadcn CLI from the same registry.
//
//   node e2e/run.mjs [--keep] [--skip-shadcn]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const work = path.join(root, 'e2e', '.work');
const app = path.join(work, 'app');
const REG_PORT = 5299;
const APP_PORT = 5300;
const REGISTRY = `http://localhost:${REG_PORT}/r`;
const args = new Set(process.argv.slice(2));
const isWin = process.platform === 'win32';

const results = [];
let failed = 0;
function step(name, fn) {
  return (async () => {
    const t = Date.now();
    process.stdout.write(`• ${name} ... `);
    try {
      const note = await fn();
      results.push({ name, ok: true });
      console.log(`ok (${((Date.now() - t) / 1000).toFixed(1)}s)${note ? ' — ' + note : ''}`);
    } catch (e) {
      failed++;
      results.push({ name, ok: false, error: e.message });
      console.log(`FAILED\n    ${String(e.message).split('\n').join('\n    ')}`);
      throw e;
    }
  })();
}
function run(cmd, argv, opts = {}) {
  const r = spawnSync(cmd, argv, { cwd: opts.cwd || root, encoding: 'utf8', shell: isWin, env: { ...process.env, ...opts.env }, maxBuffer: 64 << 20 });
  if (r.status !== 0) throw new Error(`${cmd} ${argv.join(' ')} exited ${r.status}\n${(r.stdout || '').slice(-3000)}\n${(r.stderr || '').slice(-3000)}`);
  return r.stdout;
}
const write = (rel, text) => {
  const abs = path.join(app, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, text);
};

// ---------------------------------------------------------------- static server
// In a separate process: run() blocks this one while child commands run.
async function serve(dir, port) {
  const child = spawn(process.execPath, [path.join(root, 'e2e', 'serve.mjs'), dir, String(port)], { stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(`http://localhost:${port}/`);
      return { close: () => child.kill() };
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  child.kill();
  throw new Error(`static server on ${port} did not start`);
}

const servers = [];
try {
  await step('build the registry', () => {
    run('node', ['scripts/build-registry.mjs'], { env: { REGISTRY_URL: `http://localhost:${REG_PORT}` } });
    run('node', ['scripts/check-registry.mjs']);
    const n = JSON.parse(fs.readFileSync(path.join(root, 'public/r/registry.json'), 'utf8')).items.length;
    return `${n} items`;
  });
  servers.push(await serve(path.join(root, 'public'), REG_PORT));

  await step('scaffold a fresh Vite + React + Tailwind v4 app', () => {
    fs.rmSync(work, { recursive: true, force: true });
    fs.mkdirSync(app, { recursive: true });
    write(
      'package.json',
      JSON.stringify(
        {
          name: 'daylight-e2e-app',
          private: true,
          type: 'module',
          scripts: { build: 'vite build' },
          dependencies: { react: '^19.3.1', 'react-dom': '^19.3.1' },
          devDependencies: {
            '@tailwindcss/vite': '^4.3.5',
            '@types/react': '^19.2.0',
            '@types/react-dom': '^19.2.0',
            '@vitejs/plugin-react': '^6.3.1',
            typescript: '^7.0.2',
            vite: '^8.4.2',
          },
        },
        null,
        2,
      ),
    );
    write(
      'tsconfig.json',
      JSON.stringify(
        {
          compilerOptions: {
            target: 'ES2022',
            lib: ['ES2022', 'DOM', 'DOM.Iterable'],
            module: 'ESNext',
            moduleResolution: 'bundler',
            jsx: 'react-jsx',
            strict: true,
            noUnusedLocals: true,
            skipLibCheck: true,
            noEmit: true,
            types: ['vite/client'],
          },
          include: ['src'],
        },
        null,
        2,
      ),
    );
    write('vite.config.ts', "import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({ plugins: [react(), tailwindcss()] });\n");
    write('index.html', '<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Daylight e2e</title></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>\n');
    write('src/index.css', '@import "tailwindcss";\n');
    write('src/main.tsx', "import { createRoot } from 'react-dom/client';\nimport './index.css';\nimport { App } from './App';\n\ncreateRoot(document.getElementById('root')!).render(<App />);\n");
    write('src/App.tsx', 'export function App() { return null; }\n');
    run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], { cwd: app });
  });

  await step('daylight init (from the HTTP registry)', () => {
    const out = run('node', [path.join(root, 'cli/index.mjs'), 'init', '--registry', REGISTRY, '--cwd', app]);
    const cfg = JSON.parse(fs.readFileSync(path.join(app, 'daylight.json'), 'utf8'));
    if (cfg.importStyle !== 'relative') throw new Error(`expected relative imports for an app without "@/", got ${cfg.importStyle}`);
    for (const f of ['src/styles/daylight.css', 'src/lib/utils.ts']) if (!fs.existsSync(path.join(app, f))) throw new Error(`init did not write ${f}`);
    const css = fs.readFileSync(path.join(app, 'src/index.css'), 'utf8');
    if (!/@import "tailwindcss";\s*@import "\.\/styles\/daylight\.css";/.test(css)) throw new Error('theme not imported after Tailwind:\n' + css);
    const pkg = JSON.parse(fs.readFileSync(path.join(app, 'package.json'), 'utf8'));
    for (const d of ['clsx', 'tailwind-merge', '@fontsource-variable/inter']) if (!pkg.dependencies?.[d]) throw new Error(`init did not install ${d}`);
    return out.includes('Ready.') ? 'theme, utils and fonts installed' : '';
  });

  let installed = [];
  let blocks = [];
  await step('daylight add --all --blocks', () => {
    run('node', [path.join(root, 'cli/index.mjs'), 'add', '--all', '--blocks', '--cwd', app]);
    const index = JSON.parse(fs.readFileSync(path.join(root, 'public/r/registry.json'), 'utf8'));
    installed = index.items.filter((i) => i.type === 'registry:ui').map((i) => i.name);
    blocks = index.items.filter((i) => i.type === 'registry:block').map((i) => i.name);
    const missing = [
      ...installed.filter((n) => !fs.existsSync(path.join(app, 'src/components/ui', `${n}.tsx`))),
      ...blocks.filter((n) => !fs.existsSync(path.join(app, 'src/components/blocks', `${n}.tsx`))).map((n) => `blocks/${n}`),
    ];
    if (missing.length) throw new Error('not written: ' + missing.join(', '));
    const files = [...installed.map((n) => `src/components/ui/${n}.tsx`), ...blocks.map((n) => `src/components/blocks/${n}.tsx`)];
    const leaked = files.filter((f) => fs.readFileSync(path.join(app, f), 'utf8').includes("'@/"));
    if (leaked.length) throw new Error('alias imports left in: ' + leaked.join(', '));
    // A second run changes nothing.
    const again = run('node', [path.join(root, 'cli/index.mjs'), 'add', '--all', '--blocks', '--cwd', app]);
    if (!/0 file\(s\) written/.test(again)) throw new Error('second add rewrote files:\n' + again);
    return `${installed.length} components and ${blocks.length} blocks; re-running is a no-op`;
  });

  await step('copy every demo in; route every installed block', () => {
    const demos = installed.filter((n) => fs.existsSync(path.join(root, 'registry/demos', `${n}.tsx`)));
    for (const n of demos) {
      const src = fs.readFileSync(path.join(root, 'registry/demos', `${n}.tsx`), 'utf8');
      const rewritten = src
        .replace(/(['"])@\/components\/ui\/([^'"]+)\1/g, '$1../components/ui/$2$1')
        .replace(/(['"])@\/lib\/([^'"]+)\1/g, '$1../lib/$2$1')
        .replace(/(['"])@\/hooks\/([^'"]+)\1/g, '$1../hooks/$2$1');
      write(`src/demos/${n}.tsx`, rewritten);
    }
    const ident = (n, suffix) => n.replace(/(^|-)(\w)/g, (_, __, ch) => ch.toUpperCase()) + suffix;
    write(
      'src/App.tsx',
      [
        "import * as React from 'react';",
        ...demos.map((n) => `import ${ident(n, 'Demo')} from './demos/${n}';`),
        // Blocks are the CLI-installed copies, not the registry sources.
        ...blocks.map((n) => `import ${ident(n, 'Block')} from './components/blocks/${n}';`),
        installed.includes('tooltip') ? "import { TooltipProvider } from './components/ui/tooltip';" : '',
        '',
        'const demos = [',
        ...demos.map((n) => `  ['${n}', ${ident(n, 'Demo')}],`),
        '] as const;',
        'const blocks: Record<string, React.ComponentType> = {',
        ...blocks.map((n) => `  '${n}': ${ident(n, 'Block')},`),
        '};',
        '',
        'export function App() {',
        "  // #block=<name> shows one installed block as a whole page.",
        "  const name = window.location.hash.startsWith('#block=') ? window.location.hash.slice(7) : '';",
        '  const Block = name ? blocks[name] : undefined;',
        '  if (Block) return <Block />;',
        '  const body = (',
        // Realistic phone padding: 16px page and frame padding below sm (about 326px for a demo at 390px).
        '    <main className="mx-auto flex max-w-5xl flex-col gap-10 p-4 sm:p-8">',
        '      <h1 className="text-5xl">Daylight e2e</h1>',
        '      {demos.map(([name, Demo]) => (',
        '        <section key={name} data-demo={name} aria-label={name} className="flex flex-col gap-4">',
        '          <h2 className="text-2xl">{name}</h2>',
        // The toast demo mounts its own Toaster; one per page.
        '          <div className="rounded-tile bg-sunken p-4 sm:p-8"><Demo /></div>',
        '        </section>',
        '      ))}',
        '    </main>',
        '  );',
        installed.includes('tooltip') ? '  return <TooltipProvider>{body}</TooltipProvider>;' : '  return body;',
        '}',
        '',
      ].join('\n'),
    );
    return `${demos.length} demos, ${blocks.length} block routes`;
  });

  await step('typecheck the app (tsc, strict)', () => {
    run('npx', ['tsc', '--noEmit', '-p', 'tsconfig.json'], { cwd: app });
  });

  await step('production build (vite build)', () => {
    const out = run('npx', ['vite', 'build'], { cwd: app });
    const css = fs.readdirSync(path.join(app, 'dist/assets')).find((f) => f.endsWith('.css'));
    const text = fs.readFileSync(path.join(app, 'dist/assets', css), 'utf8');
    for (const needle of ['--paper', 'Bricolage Grotesque Variable', 'rounded-tile', 'animate-day-in']) {
      if (!text.includes(needle)) throw new Error(`built CSS lacks ${needle}`);
    }
    return (out.match(/built in [\d.]+m?s/) || [''])[0];
  });

  servers.push(await serve(path.join(app, 'dist'), APP_PORT));

  await step('in the browser: render, theme, interactions, axe', async () => {
    const { default: puppeteer } = await import('puppeteer');
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--use-gl=angle', '--enable-unsafe-swiftshader'] });
    const notes = [];
    try {
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && !m.text().startsWith('Failed to load resource') && errors.push(m.text()));
      // Failed requests, by URL (the browser's automatic favicon request aside).
      page.on('response', (r) => r.status() >= 400 && !r.url().endsWith('/favicon.ico') && errors.push(`${r.status()} ${r.url()}`));
      await page.setViewport({ width: 1280, height: 900 });
      await page.goto(`http://localhost:${APP_PORT}/`, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);

      const rendered = await page.$$eval('[data-demo]', (els) => els.map((e) => [e.getAttribute('data-demo'), e.querySelector('div')?.children.length ?? 0]));
      const empty = rendered.filter(([, n]) => !n).map(([d]) => d);
      if (empty.length) throw new Error('demos rendered nothing: ' + empty.join(', '));
      notes.push(`${rendered.length} demos rendered`);

      // Theme: fonts, colours, radii come from daylight.css.
      const theme = await page.evaluate(() => {
        const h1 = getComputedStyle(document.querySelector('h1'));
        const btn = document.querySelector('[data-slot="button"]');
        const b = btn && getComputedStyle(btn);
        return {
          h1Font: h1.fontFamily,
          bodyBg: getComputedStyle(document.body).backgroundColor,
          bodyFont: getComputedStyle(document.body).fontFamily,
          btnBg: b?.backgroundColor,
          btnRadius: b?.borderTopLeftRadius,
          fontsLoaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
        };
      });
      const expect = (cond, msg) => {
        if (!cond) throw new Error(msg + '\n' + JSON.stringify(theme, null, 1));
      };
      expect(theme.h1Font.includes('Bricolage'), 'display font not applied');
      expect(theme.bodyFont.includes('Inter'), 'text font not applied');
      expect(theme.bodyBg === 'rgb(250, 249, 246)', 'paper background not applied');
      expect(theme.btnBg === 'rgb(22, 19, 15)', 'ink button colour not applied');
      expect(theme.btnRadius === '14px', 'control radius not applied');
      expect(theme.fontsLoaded.some((f) => f.includes('Bricolage')) && theme.fontsLoaded.some((f) => f.includes('Inter')), 'fonts did not load');
      notes.push('theme applied');

      const section = (name) => `[data-demo="${name}"]`;
      const has = async (name) => Boolean(await page.$(section(name)));

      // Dialog: opens, traps focus, Escape closes, focus returns.
      if (await has('dialog')) {
        const trigger = await page.$(`${section('dialog')} [data-slot="dialog-trigger"]`);
        await trigger.click();
        await page.waitForSelector('[role="dialog"]', { visible: true });
        await page.keyboard.press('Tab');
        const inside = await page.evaluate(() => document.querySelector('[role="dialog"]').contains(document.activeElement));
        expect(inside, 'focus left the open dialog');
        await page.keyboard.press('Escape');
        await page.waitForSelector('[role="dialog"]', { hidden: true });
        const back = await page.evaluate((sel) => document.activeElement === document.querySelector(sel), `${section('dialog')} [data-slot="dialog-trigger"]`);
        expect(back, 'focus did not return to the dialog trigger');
        notes.push('dialog');
      }

      // Switch toggles.
      if (await has('switch')) {
        const sw = await page.$(`${section('switch')} [role="switch"]`);
        const before = await sw.evaluate((e) => e.getAttribute('aria-checked'));
        await sw.click();
        const after = await sw.evaluate((e) => e.getAttribute('aria-checked'));
        expect(before !== after, 'switch did not toggle');
        notes.push('switch');
      }

      // Tabs: arrow keys move between tabs.
      if (await has('tabs')) {
        const first = await page.$(`${section('tabs')} [role="tab"]`);
        await first.click();
        await page.keyboard.press('ArrowRight');
        // Selection follows focus a tick after the key; wait for it rather than racing.
        await page.waitForFunction((sel) => document.querySelectorAll(sel)[1]?.getAttribute('aria-selected') === 'true', { timeout: 3000 }, `${section('tabs')} [role="tab"]`).catch(() => {});
        const selected = await page.$$eval(`${section('tabs')} [role="tab"]`, (tabs) => tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
        expect(selected === 1, `ArrowRight should select the second tab (got ${selected})`);
        notes.push('tabs');
      }

      // Select: opens and picks an option from the keyboard.
      if (await has('select')) {
        const trigger = await page.$(`${section('select')} [role="combobox"]`);
        await trigger.focus();
        await page.keyboard.press('Enter');
        await page.waitForSelector('[role="listbox"]', { visible: true });
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
        await page.waitForSelector('[role="listbox"]', { hidden: true });
        notes.push('select');
      }

      // Dropdown menu: opens, arrow keys move, Escape closes.
      if (await has('dropdown-menu')) {
        const trigger = await page.$(`${section('dropdown-menu')} [aria-haspopup="menu"]`);
        await trigger.focus();
        await page.keyboard.press('Enter');
        await page.waitForSelector('[role="menu"]', { visible: true });
        await page.keyboard.press('ArrowDown');
        const focusedItem = await page.evaluate(() => document.activeElement?.getAttribute('role'));
        expect(String(focusedItem).startsWith('menuitem'), `arrow key did not move to a menu item (${focusedItem})`);
        await page.keyboard.press('Escape');
        await page.waitForSelector('[role="menu"]', { hidden: true });
        notes.push('dropdown');
      }

      // Accordion: a trigger expands its panel.
      if (await has('accordion')) {
        const trigger = await page.$(`${section('accordion')} [data-state="closed"] button`);
        if (trigger) {
          await trigger.click();
          const open = await trigger.evaluate((b) => b.getAttribute('aria-expanded'));
          expect(open === 'true', 'accordion did not expand');
          notes.push('accordion');
        }
      }

      // Toast: any button in the toast demo produces a status toast.
      if (await has('toast')) {
        const btn = await page.$(`${section('toast')} [data-slot="button"]`);
        await btn.click();
        await page.waitForFunction(() => document.querySelector('[data-slot="toast"], li[role="status"], [role="status"][data-state="open"]'), { timeout: 4000 });
        notes.push('toast');
      }

      // Helpers for the newer components: find by role and accessible name in a section.
      const byName = async (scope, role, name) => {
        const handle = await page.evaluateHandle(
          (scopeSel, r, n) => {
            const root = document.querySelector(scopeSel) || document;
            const nameOf = (el) =>
              (el.getAttribute('aria-label') || (el.getAttribute('aria-labelledby') || '').split(' ').map((id) => document.getElementById(id)?.textContent || '').join(' ') || el.textContent || '').trim();
            return [...root.querySelectorAll(`[role="${r}"], ${r === 'button' ? 'button' : r === 'link' ? 'a[href]' : '_'}`)].find((el) => nameOf(el).includes(n)) || null;
          },
          scope,
          role,
          name,
        );
        const el = handle.asElement();
        if (!el) throw new Error(`no ${role} named "${name}" in ${scope}`);
        return el;
      };
      const settle = () => new Promise((r) => setTimeout(r, 350));

      // Calendar: clicking a day selects it.
      if (await has('calendar')) {
        const day = await page.$(`${section('calendar')} button[name="day"], ${section('calendar')} [role="gridcell"] button`);
        const days = await page.$$(`${section('calendar')} [role="gridcell"] button`);
        const target = days[15] || day;
        expect(Boolean(target), `calendar shows ${days.length} day buttons`);
        await target.click();
        await settle();
        const selected = await target.evaluate((b) => b.getAttribute('aria-pressed') === 'true' || b.closest('[aria-selected="true"]') !== null || /selected/i.test(b.getAttribute('aria-label') || ''));
        expect(selected, 'calendar day did not become selected');
        notes.push('calendar');
      }

      // Date picker: open, pick a day, the trigger shows it.
      if (await has('date-picker')) {
        const trigger = await page.$(`${section('date-picker')} button[aria-haspopup="dialog"]`);
        const before = await trigger.evaluate((b) => b.textContent);
        await trigger.click();
        // Scoped to the date picker's own popover: an earlier overlay may still be closing.
        await page.waitForSelector('[data-slot="date-picker-content"] [role="grid"]', { visible: true });
        const cells = await page.$$('[data-slot="date-picker-content"] [role="gridcell"] button');
        expect(cells.length >= 28, `date picker popover shows ${cells.length} day buttons`);
        await cells[20].click();
        await settle();
        const after = await trigger.evaluate((b) => b.textContent);
        expect(before !== after, `date picker trigger did not change (${before})`);
        await page.keyboard.press('Escape');
        notes.push('date picker');
      }

      // Data table: sorting a column sets aria-sort and reorders rows.
      if (await has('data-table')) {
        const firstCell = () => page.$eval(`${section('data-table')} tbody tr td:nth-child(2)`, (td) => td.textContent);
        const before = await firstCell();
        const header = await byName(section('data-table'), 'button', 'Task');
        await header.click();
        await settle();
        const sort = await page.$eval(`${section('data-table')} th[aria-sort]:not([aria-sort="none"])`, (th) => th.getAttribute('aria-sort')).catch(() => null);
        expect(sort === 'ascending' || sort === 'descending', `data table header aria-sort is ${sort}`);
        expect((await firstCell()) !== before, 'sorting did not reorder the rows');
        notes.push('data table');
      }

      // Command: Ctrl+K opens the palette, typing filters, Escape closes.
      if (await has('command')) {
        await page.focus(`${section('command')} button`);
        await page.keyboard.down('Control');
        await page.keyboard.press('k');
        await page.keyboard.up('Control');
        await page.waitForSelector('[data-slot="command-dialog"]', { visible: true });
        await page.keyboard.type('upload');
        await settle();
        const visible = await page.$$eval('[data-slot="command-dialog"] [role="option"]', (o) => o.length);
        expect(visible >= 1 && visible <= 3, `typing did not filter the palette (${visible} options)`);
        await page.keyboard.press('Escape');
        await page.waitForSelector('[data-slot="command-dialog"]', { hidden: true });
        notes.push('command palette');
      }

      // Combobox: open, filter, choose.
      if (await has('combobox')) {
        const trigger = await page.$(`${section('combobox')} [role="combobox"]`);
        await trigger.click();
        await page.waitForSelector('[role="listbox"]', { visible: true });
        const option = await page.$('[role="listbox"] [role="option"]');
        const label = await option.evaluate((o) => o.textContent.trim());
        await option.click();
        await settle();
        const shown = await trigger.evaluate((b) => b.textContent);
        expect(shown.includes(label.slice(0, 6)), `combobox did not show the chosen option (${label} vs ${shown})`);
        notes.push('combobox');
      }

      // Carousel: next moves the current dot.
      if (await has('carousel')) {
        const next = await byName(section('carousel'), 'button', 'Next slide');
        await next.click();
        await settle();
        const current = await page.$eval(`${section('carousel')} [aria-current="true"]`, (d) => d.getAttribute('aria-label')).catch(() => null);
        expect(current === 'Go to slide 2', `carousel did not advance (current dot: ${current})`);
        notes.push('carousel');
      }

      // Drawer: opens, Escape unmounts it and focus returns (what jsdom can't check).
      if (await has('drawer')) {
        const trigger = await byName(section('drawer'), 'button', 'Move to list');
        await trigger.click();
        await page.waitForSelector('[data-slot="drawer-content"]', { visible: true });
        await settle();
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !document.querySelector('[data-slot="drawer-content"]'), { timeout: 3000 });
        const back = await trigger.evaluate((b) => document.activeElement === b);
        expect(back, 'focus did not return to the drawer trigger');
        notes.push('drawer');
      }

      // Flow: WebGL comes alive in a real browser.
      if (await has('flow')) {
        const live = await page.waitForFunction(() => document.querySelector('[data-slot="flow"][data-live]'), { timeout: 4000 }).then(() => true, () => false);
        notes.push(live ? 'flow live (WebGL)' : 'flow fallback (no WebGL)');
      }

      // axe on the whole page, colour contrast included.
      await page.addScriptTag({ path: path.join(root, 'node_modules/axe-core/axe.min.js') });
      const violations = await page.evaluate(async () => {
        // eslint-disable-next-line no-undef
        const r = await axe.run(document, { resultTypes: ['violations'] });
        return r.violations.map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.slice(0, 4).map((n) => n.target.join(' ')).join(' | ')}`);
      });
      if (violations.length) throw new Error('axe violations:\n' + violations.join('\n'));
      notes.push('axe clean');

      await page.screenshot({ path: path.join(root, 'e2e', 'app.png'), fullPage: true });

      // Phone width: nothing overflows sideways.
      await page.setViewport({ width: 390, height: 844 });
      await page.reload({ waitUntil: 'networkidle0' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 1) {
        const culprits = await page.evaluate(() =>
          [...document.querySelectorAll('[data-demo]')].filter((s) => s.scrollWidth > s.clientWidth + 1).map((s) => s.getAttribute('data-demo')),
        );
        throw new Error(`page scrolls sideways by ${overflow}px at 390px wide (in: ${culprits.join(', ') || 'unknown'})`);
      }
      notes.push('fits a phone');

      if (errors.length) throw new Error('page errors:\n' + errors.join('\n'));
    } finally {
      await browser.close();
    }
    return notes.join(', ');
  });

  await step('in the browser: every block as a page (desktop + phone)', async () => {
    const { default: puppeteer } = await import('puppeteer');
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--use-gl=angle', '--enable-unsafe-swiftshader'] });
    const problems = [];
    try {
      for (const name of blocks) {
        for (const [label, width, height] of [['desktop', 1280, 900], ['phone', 390, 844]]) {
          const page = await browser.newPage();
          const errors = [];
          page.on('pageerror', (e) => errors.push(e.message));
          page.on('console', (m) => m.type() === 'error' && !m.text().startsWith('Failed to load resource') && errors.push(m.text()));
          page.on('response', (r) => r.status() >= 400 && !r.url().endsWith('/favicon.ico') && errors.push(`${r.status()} ${r.url()}`));
          await page.setViewport({ width, height });
          await page.goto(`http://localhost:${APP_PORT}/#block=${name}`, { waitUntil: 'networkidle0' });
          await page.evaluate(() => document.fonts.ready);
          // Scroll through once, as a reader would, so Arrive sections reveal
          // (and are measured and screenshotted visible), then back to the top.
          await page.evaluate(async () => {
            for (let y = 0; y <= document.documentElement.scrollHeight; y += 400) {
              window.scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 80));
            }
            window.scrollTo(0, 0);
          });
          await new Promise((r) => setTimeout(r, 900));
          const stillHidden = await page.evaluate(() => [...document.querySelectorAll('[data-slot="arrive"]')].filter((e) => getComputedStyle(e).opacity !== '1').length);
          if (stillHidden) problems.push(`${name} (${label}): ${stillHidden} section(s) never revealed`);
          const info = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth - window.innerWidth,
            main: document.querySelectorAll('main, [role="main"]').length,
            h1: document.querySelectorAll('h1').length,
          }));
          if (info.overflow > 1) problems.push(`${name} (${label}): scrolls sideways by ${info.overflow}px`);
          if (!info.main) problems.push(`${name} (${label}): no main landmark`);
          if (label === 'desktop') {
            await page.addScriptTag({ path: path.join(root, 'node_modules/axe-core/axe.min.js') });
            const violations = await page.evaluate(async () => {
              // eslint-disable-next-line no-undef
              const r = await axe.run(document, { resultTypes: ['violations'] });
              return r.violations.map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
            });
            for (const v of violations) problems.push(`${name}: axe ${v}`);
            await page.screenshot({ path: path.join(root, 'e2e', `block-${name}.png`), fullPage: true });
          }
          for (const e of errors) problems.push(`${name} (${label}): ${e}`);
          await page.close();
        }
      }
    } finally {
      await browser.close();
    }
    if (problems.length) throw new Error(problems.join('\n'));
    return `${blocks.length} blocks: no errors, no sideways scroll, axe clean`;
  });

  if (!args.has('--skip-shadcn')) {
    await step('official shadcn CLI installs from the registry', () => {
      const s = path.join(work, 'shadcn-app');
      fs.mkdirSync(path.join(s, 'src'), { recursive: true });
      fs.copyFileSync(path.join(app, 'package.json'), path.join(s, 'package.json'));
      fs.cpSync(path.join(app, 'node_modules'), path.join(s, 'node_modules'), { recursive: true });
      fs.writeFileSync(path.join(s, 'vite.config.ts'), fs.readFileSync(path.join(app, 'vite.config.ts')));
      fs.writeFileSync(path.join(s, 'src/index.css'), '@import "tailwindcss";\n');
      fs.writeFileSync(
        path.join(s, 'tsconfig.json'),
        JSON.stringify({ compilerOptions: { baseUrl: '.', paths: { '@/*': ['./src/*'] }, jsx: 'react-jsx', moduleResolution: 'bundler', module: 'ESNext' }, include: ['src'] }, null, 2),
      );
      fs.writeFileSync(
        path.join(s, 'components.json'),
        JSON.stringify(
          {
            $schema: 'https://ui.shadcn.com/schema.json',
            style: 'new-york',
            rsc: false,
            tsx: true,
            tailwind: { config: '', css: 'src/index.css', baseColor: 'neutral', cssVariables: true },
            aliases: { components: '@/components', utils: '@/lib/utils', ui: '@/components/ui', lib: '@/lib', hooks: '@/hooks' },
            iconLibrary: 'lucide',
          },
          null,
          2,
        ),
      );
      run('npx', ['--yes', 'shadcn@latest', 'add', `${REGISTRY}/dialog.json`, '--yes', '--overwrite'], { cwd: s });
      for (const f of ['src/components/ui/dialog.tsx', 'src/lib/utils.ts']) {
        if (!fs.existsSync(path.join(s, f))) throw new Error(`shadcn did not write ${f}`);
      }
      const dialog = fs.readFileSync(path.join(s, 'src/components/ui/dialog.tsx'), 'utf8');
      if (!dialog.includes('rounded-tile')) throw new Error('shadcn wrote a different dialog');
      return 'dialog + utils via npx shadcn add <url>';
    });
  }
} catch {
  /* reported below */
} finally {
  for (const s of servers) s.close();
  if (!args.has('--keep') && failed === 0) fs.rmSync(work, { recursive: true, force: true });
}

console.log(`\n${results.filter((r) => r.ok).length}/${results.length} steps passed${failed ? ` — ${failed} failed` : ''}.`);
process.exit(failed ? 1 : 0);

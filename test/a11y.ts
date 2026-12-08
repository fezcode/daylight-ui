// A tiny axe-core wrapper for component tests: fails with a readable list of
// accessibility violations. Rules that need real layout (colour contrast) are
// checked in the browser end-to-end run instead.
import axe from 'axe-core';

export async function expectAccessible(container: Element) {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  const problems = results.violations.map(
    (v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`,
  );
  if (problems.length) throw new Error('Accessibility violations:\n' + problems.join('\n'));
}

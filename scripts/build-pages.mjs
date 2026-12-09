import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(repoRoot, 'docs');
const isWindows = process.platform === 'win32';
const npxBin = isWindows ? 'npx.cmd' : 'npx';

function run(label, command, args) {
  console.log(`\n==> ${label}`);
  execFileSync(command, args, {
    cwd: repoRoot,
    stdio: 'inherit',
    shell: isWindows,
  });
}

run('Type-checking', npxBin, ['tsc', '--noEmit']);
run('Building PWA into docs/ (relative base "./")', npxBin, [
  'vite',
  'build',
  '--outDir',
  'docs',
  '--emptyOutDir',
]);

// Disable Jekyll processing on GitHub Pages.
fs.writeFileSync(path.join(docsDir, '.nojekyll'), '');

// Subpath safety: GitHub Pages serves under /<repo>/, so no root-absolute URLs may be emitted.
const textFiles = ['index.html', 'registerSW.js', 'manifest.webmanifest', 'sw.js'];
const rootAbsolute = /(?:src|href|start_url|scope)\s*[=:]\s*["']\/(?!\/)/;
const problems = [];
for (const name of textFiles) {
  const file = path.join(docsDir, name);
  if (!fs.existsSync(file)) {
    problems.push(`missing docs/${name}`);
    continue;
  }
  const content = fs.readFileSync(file, 'utf8');
  if (rootAbsolute.test(content)) {
    problems.push(`root-absolute URL in docs/${name}`);
  }
}
if (problems.length > 0) {
  throw new Error(`GitHub Pages subpath check failed:\n  - ${problems.join('\n  - ')}`);
}

console.log('\n✓ docs/ built for GitHub Pages (docs/.nojekyll written, no root-absolute URLs found).');
console.log('  Live URL: https://mdondorff.github.io/hydro_courser/');

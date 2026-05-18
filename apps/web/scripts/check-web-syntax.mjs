import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const roots = ['app', 'scripts', 'src'];
const extensions = new Set(['.js', '.mjs']);

function extensionFor(filePath) {
  const match = /\.[^.]+$/u.exec(filePath);
  return match?.[0] ?? '';
}

function shouldSkip(filePath) {
  return filePath.includes(' 2.') || filePath.includes('/.next/') || filePath.includes('/node_modules/');
}

function collectFiles(directory) {
  const files = [];

  for (const entry of readdirSync(directory)) {
    const filePath = join(directory, entry);
    if (shouldSkip(filePath)) continue;

    const stat = statSync(filePath);
    if (stat.isDirectory()) {
      files.push(...collectFiles(filePath));
      continue;
    }

    if (stat.isFile() && extensions.has(extensionFor(filePath))) {
      files.push(filePath);
    }
  }

  return files;
}

const files = roots.flatMap((root) => collectFiles(root)).sort((left, right) => left.localeCompare(right));

for (const file of files) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

console.log(`Checked ${files.length} @aura/web JavaScript modules`);


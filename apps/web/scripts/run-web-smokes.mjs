import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

function shouldSkip(filePath) {
  return filePath.includes(' 2.');
}

function collectSmokeFiles(directory) {
  const files = [];

  for (const entry of readdirSync(directory)) {
    const filePath = join(directory, entry);
    if (shouldSkip(filePath)) continue;

    const stat = statSync(filePath);
    if (stat.isDirectory()) {
      files.push(...collectSmokeFiles(filePath));
      continue;
    }

    if (stat.isFile() && filePath.endsWith('-smoke.mjs')) {
      files.push(filePath);
    }
  }

  return files;
}

const smokeFiles = collectSmokeFiles('src').sort((left, right) => left.localeCompare(right));

for (const file of smokeFiles) {
  console.log(`Running ${relative(process.cwd(), file)}`);
  execFileSync(process.execPath, [file], { stdio: 'inherit' });
}

console.log(`Ran ${smokeFiles.length} @aura/web smoke checks`);


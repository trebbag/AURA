import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';

const repoRoot = new URL('../../', import.meta.url);

function readRepo(path) {
  return readFileSync(new URL(path, repoRoot), 'utf8');
}

function parseCsvRows(csvText) {
  const [headerLine, ...lines] = csvText.trim().split('\n');
  const headers = headerLine.split(',');

  return lines.map((line) => {
    const values = [];
    let current = '';
    let quoted = false;

    for (const char of line) {
      if (char === '"') {
        quoted = !quoted;
        continue;
      }
      if (char === ',' && !quoted) {
        values.push(current);
        current = '';
        continue;
      }
      current += char;
    }
    values.push(current);

    return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? '']));
  });
}

function readPngDimensions(fileUrl) {
  const buffer = readFileSync(fileUrl);
  const pngSignature = buffer.subarray(0, 8).toString('hex');
  assert.equal(pngSignature, '89504e470d0a1a0a', `${fileUrl.pathname} is not a PNG`);

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
    size: buffer.byteLength
  };
}

const matrixRows = parseCsvRows(readRepo('docs/design/figma/FIGMA_RESPONSIVE_ROUTE_MATRIX.csv'));
const screenshotRoot = new URL('.codex-session/screenshots/level3-responsive-matrix/', repoRoot);
const viewportTargets = {
  desktop: { field: 'desktop_target', width: 1440, height: 1000 },
  tablet: { field: 'tablet_target', width: 1024, height: 900 },
  mobile: { field: 'mobile_target', width: 390, height: 844 }
};

let auditedFiles = 0;

for (const row of matrixRows) {
  for (const [viewport, target] of Object.entries(viewportTargets)) {
    const screenshot = new URL(`${row.module_id}/${viewport}.png`, screenshotRoot);
    assert(existsSync(screenshot), `Missing ${row.module_id} ${viewport} screenshot`);

    const dimensions = readPngDimensions(screenshot);
    assert.equal(dimensions.width, target.width, `${row.module_id} ${viewport} screenshot width mismatch`);
    assert.equal(dimensions.height, target.height, `${row.module_id} ${viewport} screenshot height mismatch`);
    assert(dimensions.size > 12_000, `${row.module_id} ${viewport} screenshot is suspiciously small`);
    assert(statSync(screenshot).isFile(), `${row.module_id} ${viewport} screenshot is not a file`);
    assert.equal(row[target.field], `${target.width}x${target.height}`, `${row.module_id} ${viewport} matrix target mismatch`);
    auditedFiles += 1;
  }
}

assert.equal(matrixRows.length, 36, 'Responsive matrix must include 36 module rows');
assert.equal(auditedFiles, 108, 'Responsive screenshot audit must cover 108 files');

console.log('AURA Level 3 responsive screenshot artifact audit passed');

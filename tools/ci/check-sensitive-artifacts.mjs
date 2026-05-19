#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { relative } from "node:path";

const repoRoot = process.cwd();

const ignoredPaths = new Set([
  "tools/ci/check-sensitive-artifacts.mjs",
  "pnpm-lock.yaml"
]);

const ignoredPrefixes = [
  ".git/",
  ".next/",
  ".pnpm-store/",
  "build/",
  "coverage/",
  "dist/",
  "node_modules/"
];

const sensitivePatterns = [
  {
    code: "PRIVATE_KEY_BLOCK",
    pattern: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/
  },
  {
    code: "AWS_ACCESS_KEY_ID",
    pattern: /AKIA[0-9A-Z]{16}/
  },
  {
    code: "GITHUB_TOKEN",
    pattern: /gh[pousr]_[A-Za-z0-9_]{36,}/
  },
  {
    code: "OPENAI_API_KEY",
    pattern: /(?<![A-Za-z0-9])sk-(?:proj-)?[A-Za-z0-9_-]{20,}/
  },
  {
    code: "AZURE_STORAGE_CONNECTION_STRING",
    pattern: /DefaultEndpointsProtocol=https;AccountName=/i
  },
  {
    code: "SECRET_ASSIGNMENT",
    pattern:
      /\b(?:PASSWORD|PASSWD|SECRET|TOKEN|PRIVATE_KEY|CLIENT_SECRET|CONNECTION_STRING)\s*=\s*["']?[^\s"'<>{}]{8,}/i
  }
];

const trackedAndPendingFiles = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
  { cwd: repoRoot }
)
  .toString("utf8")
  .split("\0")
  .filter(Boolean)
  .filter((filePath) => !ignoredPaths.has(filePath))
  .filter(
    (filePath) =>
      !ignoredPrefixes.some((prefix) => filePath.startsWith(prefix))
  );

const findings = [];

for (const filePath of trackedAndPendingFiles) {
  const buffer = readFileSync(filePath);

  if (buffer.includes(0)) {
    continue;
  }

  const contents = buffer.toString("utf8");
  const lines = contents.split(/\r?\n/);

  for (const { code, pattern } of sensitivePatterns) {
    const match = pattern.exec(contents);

    if (!match) {
      continue;
    }

    const offset = match.index;
    const lineNumber =
      contents.slice(0, offset).split(/\r?\n/).length;

    findings.push({
      code,
      filePath: relative(repoRoot, filePath),
      lineNumber,
      linePreview: lines[lineNumber - 1]?.replace(match[0], "[redacted]")
    });
  }
}

if (findings.length > 0) {
  console.error("Sensitive artifact scan failed.");

  for (const finding of findings) {
    console.error(
      `${finding.filePath}:${finding.lineNumber} ${finding.code} ${finding.linePreview}`
    );
  }

  process.exit(1);
}

console.log(
  `Sensitive artifact scan passed for ${trackedAndPendingFiles.length} files.`
);

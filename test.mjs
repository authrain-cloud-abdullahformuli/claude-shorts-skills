import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const FORBIDDEN = [
  /fahniazz/i,
  /Mr\s+omi/i,
  /CONTRIBUTING\.md/,
  /Pull requests are welcome/i,
  /good first issue/i,
];
const TEXT_EXTS = new Set([".md", ".py", ".mjs", ".js", ".ts", ".tsx", ".mts", ".json", ".yml", ".yaml", ".cff", ".txt", ""]);

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", ".next", "dist"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

test("required sole-maintainer metadata exists and contributor templates are removed", () => {
  for (const rel of [
    "LICENSE",
    "MAINTAINERS.md",
    "CITATION.cff",
    "SECURITY.md",
    "README.md",
    "README.id.md",
    "skills/cartoon-3d-short/LICENSE",
    "engines/minecraft/package.json",
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `missing ${rel}`);
  }

  for (const removed of [
    "CONTRIBUTING.md",
    "CODE_OF_CONDUCT.md",
    ".github/ISSUE_TEMPLATE",
    ".github/pull_request_template.md",
    ".claude/commands/fix-issue.md",
  ]) {
    assert.equal(fs.existsSync(path.join(ROOT, removed)), false, `should not exist: ${removed}`);
  }

  assert.match(fs.readFileSync(path.join(ROOT, "LICENSE"), "utf8"), /Copyright \(c\) 2026 Abdullah Formuli/);
  assert.match(
    fs.readFileSync(path.join(ROOT, "skills/cartoon-3d-short/LICENSE"), "utf8"),
    /Copyright \(c\) 2026 Abdullah Formuli/,
  );
  assert.match(fs.readFileSync(path.join(ROOT, "MAINTAINERS.md"), "utf8"), /No external contributions accepted\./);
  assert.match(
    fs.readFileSync(path.join(ROOT, "README.md"), "utf8"),
    /Maintained solely by Abdullah Formuli\. No external contributions accepted\./,
  );
});

test("repository files contain zero upstream handles or contributor templates", () => {
  for (const file of walk(ROOT)) {
    const rel = path.relative(ROOT, file);
    if (rel === "test.mjs" || rel.endsWith("package-lock.json")) continue;
    if (!TEXT_EXTS.has(path.extname(file).toLowerCase())) continue;
    const text = fs.readFileSync(file, "utf8");
    for (const pattern of FORBIDDEN) {
      assert.equal(pattern.test(text), false, `${pattern} matched in ${rel}`);
    }
  }
});

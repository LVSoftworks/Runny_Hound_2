// Routine dependency updates: .github/dependabot.yml and the runbook that goes with it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

for (const ecosystem of ["npm", "github-actions"]) {
  test(`Dependabot checks ${ecosystem} monthly and groups the updates into one pull request`, () => {
    const entries = read(".github/dependabot.yml").split(/^ {2}- package-ecosystem: /m);
    const entry = entries.find((text) => text.startsWith(`${ecosystem}\n`));
    assert.ok(entry, `no ${ecosystem} entry`);
    assert.match(entry, /^ {4}directory: \/$/m);
    assert.match(entry, /^ {6}interval: monthly$/m);
    assert.match(entry, /^ {4}groups:\n {6}\S+:\n {8}patterns: \["\*"\]$/m);
  });
}

test("the runbook says a Dependabot npm pull request needs its SBOM regenerated", () => {
  const section = read("docs/runbooks/dependencies.md").split("## Dependabot pull requests")[1];
  assert.ok(section, "runbook has no Dependabot pull requests section");
  assert.ok(section.includes("npm run sbom"));
});

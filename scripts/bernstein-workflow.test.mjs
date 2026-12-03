import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import yaml from "js-yaml";

const workflow = yaml.load(
  fs.readFileSync(
    new URL("../.github/workflows/bernstein-pr-smoke.yml", import.meta.url),
    "utf8",
  ),
);

test("review gate accepts scoped review output and rejects unrelated edits", () => {
  const { run } = workflow.jobs.refresh.steps.find(
    (step) => step.name === "Check review scope",
  );
  const cwd = fs.mkdtempSync(path.join(tmpdir(), "atlas-review-gate-"));
  const git = (...args) => execFileSync("git", args, { cwd });
  const check = () => spawnSync("bash", ["-e", "-c", run], { cwd });
  const write = (file, body) => {
    fs.mkdirSync(path.join(cwd, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(cwd, file), body);
  };
  try {
    git("init", "--quiet");
    git(
      "-c",
      "user.name=Atlas test",
      "-c",
      "user.email=atlas@example.test",
      "-c",
      "commit.gpgsign=false",
      "commit",
      "--quiet",
      "--allow-empty",
      "-m",
      "baseline",
    );
    assert.equal(check().status, 1, "Missing report must fail");
    write("docs/atlas-source-review.md", "Reviewed official sources.\n");
    assert.match(check().stdout.toString(), /no changes to site content/);
    write("README.md", "Editorial update\n");
    assert.equal(check().status, 1, "Editorial changes without news must fail");
    write("data/eudi-documents-map.yaml", "changelog: []\n");
    assert.match(check().stdout.toString(), /contains a publication candidate/);
    fs.mkdirSync(path.join(cwd, "src/assets/news"), { recursive: true });
    const illustration = path.join(cwd, "src/assets/news/unsafe.svg");
    fs.symlinkSync("external", illustration);
    assert.match(check().stdout.toString(), /symlink or submodule/);
    fs.unlinkSync(illustration);
    write("scripts/unrelated.mjs", "export {};\n");
    assert.equal(check().status, 1, "Unrelated changes must fail");
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
});

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import yaml from "js-yaml";

const workflow = yaml.load(
  fs.readFileSync(
    new URL("../.github/workflows/bernstein-news-refresh.yml", import.meta.url),
    "utf8",
  ),
);

test("review gate accepts scoped review output and rejects unrelated edits", () => {
  const { run } = workflow.jobs.refresh.steps.find(
    (step) => step.name === "Check review scope",
  );
  const { run: savePatch } = workflow.jobs.refresh.steps.find(
    (step) => step.name === "Save verified news patch",
  );
  const tmp = fs.mkdtempSync(path.join(tmpdir(), "atlas-review-gate-"));
  const cwd = path.join(tmp, "review");
  fs.mkdirSync(cwd);
  const git = (...args) => execFileSync("git", args, { cwd });
  const check = () => spawnSync("bash", ["-e", "-c", run], { cwd });
  const patch = path.join(tmp, "atlas-review.patch");
  const output = path.join(tmp, "output");
  const save = () =>
    execFileSync("bash", ["-e", "-c", savePatch], {
      cwd,
      env: { ...process.env, RUNNER_TEMP: tmp, GITHUB_OUTPUT: output },
    });
  const write = (file, body) => {
    fs.mkdirSync(path.join(cwd, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(cwd, file), body);
  };
  try {
    git("init", "--quiet");
    write(".git/info/exclude", "/.sdd/\n");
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
    write(".sdd/atlas-source-review.md", "Runner-only coverage notes.\n");
    assert.match(check().stdout.toString(), /no changes to site content/);
    save();
    assert.equal(
      fs.existsSync(patch),
      false,
      "Report-only review must not publish",
    );
    write("README.md", "Editorial update\n");
    assert.equal(check().status, 1, "Editorial changes without news must fail");
    write("data/eudi-documents-map.yaml", "changelog: []\n");
    write("README.md", "See `.sdd/atlas-source-review.md` for details.\n");
    assert.match(
      check().stdout.toString(),
      /refers to internal review operations/,
    );
    write("README.md", "Coverage was partial.\n");
    assert.match(
      check().stdout.toString(),
      /refers to internal review operations/,
    );
    write("README.md", "This is interim guidance, not an ETSI correction.\n");
    assert.match(check().stdout.toString(), /contains a publication candidate/);
    save();
    assert.equal(fs.readFileSync(output, "utf8"), "candidate=true\n");
    const delivery = path.join(tmp, "delivery");
    git("clone", "--quiet", "--no-hardlinks", cwd, delivery);
    execFileSync("git", ["apply", "--index", patch], { cwd: delivery });
    assert.equal(
      fs.readFileSync(
        path.join(delivery, "data/eudi-documents-map.yaml"),
        "utf8",
      ),
      "changelog: []\n",
    );
    assert.doesNotMatch(
      fs.readFileSync(patch, "utf8"),
      /atlas-source-review|Runner-only/,
    );
    fs.mkdirSync(path.join(cwd, "src/assets/news"), { recursive: true });
    const illustration = path.join(cwd, "src/assets/news/unsafe.svg");
    fs.symlinkSync("external", illustration);
    assert.match(check().stdout.toString(), /symlink or submodule/);
    fs.unlinkSync(illustration);
    write("scripts/unrelated.mjs", "export {};\n");
    assert.equal(check().status, 1, "Unrelated changes must fail");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

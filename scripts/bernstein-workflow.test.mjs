import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const KNOWN_ROLES = new Set([
  "adversary",
  "analyst",
  "architect",
  "backend",
  "ci-fixer",
  "data",
  "devops",
  "docs",
  "frontend",
  "manager",
  "ml-engineer",
  "prompt-engineer",
  "qa",
  "resolver",
  "retrieval",
  "reviewer",
  "security",
  "visionary",
  "vp",
]);
const SCOPE_VALUES = new Set(["small", "medium", "large"]);
const COMPLEXITY_VALUES = new Set(["low", "medium", "high"]);
const EFFORT_VALUES = new Set(["low", "normal", "high", "max"]);
const DISALLOWED_FROM_PLAN_KEYS = ["max_agents", "constraints", "repos"];

function loadYaml(relPath) {
  return yaml.load(fs.readFileSync(path.join(root, relPath), "utf8"));
}

test("bernstein.yaml parses and configures worktree node_modules symlink", () => {
  const config = loadYaml("bernstein.yaml");
  assert.equal(typeof config.cli, "string");
  assert.ok(config.max_agents >= 1);
  assert.ok(config.worktree_setup?.symlink_dirs?.includes("node_modules"));
});

test("plans/atlas-news-refresh.yaml conforms to Bernstein plan schema and acyclic stage DAG", () => {
  const plan = loadYaml("plans/atlas-news-refresh.yaml");
  assert.equal(typeof plan.name, "string");
  assert.ok(plan.name.length > 0);
  for (const forbidden of DISALLOWED_FROM_PLAN_KEYS) {
    assert.equal(
      plan[forbidden],
      undefined,
      `bernstein run --from-plan refuses top-level key '${forbidden}'`,
    );
  }
  assert.ok(Array.isArray(plan.context_files) && plan.context_files.length > 0);
  for (const file of plan.context_files) {
    assert.ok(
      fs.existsSync(path.join(root, file)),
      `Missing context_files target: ${file}`,
    );
  }

  assert.ok(Array.isArray(plan.stages) && plan.stages.length > 0);
  const stageNames = new Set();
  const stepTitles = new Set();
  const depsByStage = new Map();

  for (const stage of plan.stages) {
    assert.equal(typeof stage.name, "string");
    assert.ok(!stageNames.has(stage.name), `Duplicate stage: ${stage.name}`);
    stageNames.add(stage.name);
    depsByStage.set(stage.name, stage.depends_on || []);

    assert.ok(Array.isArray(stage.steps) && stage.steps.length > 0);
    for (const step of stage.steps) {
      assert.equal(typeof step.title, "string");
      assert.ok(!stepTitles.has(step.title), `Duplicate step: ${step.title}`);
      stepTitles.add(step.title);
      if (step.role) assert.ok(KNOWN_ROLES.has(step.role), step.role);
      if (step.scope) assert.ok(SCOPE_VALUES.has(step.scope), step.scope);
      if (step.complexity) {
        assert.ok(COMPLEXITY_VALUES.has(step.complexity), step.complexity);
      }
      if (step.effort) assert.ok(EFFORT_VALUES.has(step.effort), step.effort);
      if (step.files) assert.ok(Array.isArray(step.files));
      if (step.completion_signals) {
        for (const signal of step.completion_signals) {
          assert.equal(typeof signal.type, "string");
          if (signal.type === "test_passes") {
            assert.equal(typeof signal.command, "string");
            assert.ok(signal.command.trim().length > 0);
          }
        }
      }
    }
  }

  // Verify dependency references and detect cycles
  for (const [stage, deps] of depsByStage) {
    for (const dep of deps) {
      assert.ok(
        stageNames.has(dep),
        `Stage '${stage}' depends on unknown stage '${dep}'`,
      );
    }
  }
  const visiting = new Set();
  const visited = new Set();
  function dfs(node) {
    if (visited.has(node)) return;
    assert.ok(!visiting.has(node), `Cycle detected involving '${node}'`);
    visiting.add(node);
    for (const dep of depsByStage.get(node)) dfs(dep);
    visiting.delete(node);
    visited.add(node);
  }
  for (const stage of stageNames) dfs(stage);
});

test("bernstein-news-refresh GitHub workflow runs twice weekly via plan and PR gate", () => {
  const workflow = loadYaml(".github/workflows/bernstein-news-refresh.yml");
  const crons = workflow.on?.schedule?.map((item) => item.cron) || [];
  assert.ok(crons.includes("0 6 * * 1,4"), "Expected twice-weekly cron");
  assert.ok(workflow.on?.workflow_dispatch, "Expected workflow_dispatch");
  assert.equal(workflow.permissions?.contents, "write");
  assert.equal(workflow.permissions?.["pull-requests"], "write");

  const steps = workflow.jobs?.refresh?.steps || [];
  const bernsteinStep = steps.find((step) =>
    step.uses?.startsWith("sipyourdrink-ltd/bernstein@"),
  );
  assert.ok(bernsteinStep, "Expected sipyourdrink-ltd/bernstein action step");
  assert.equal(bernsteinStep.with?.plan, "plans/atlas-news-refresh.yaml");
  assert.equal(bernsteinStep.env?.BERNSTEIN_SKIP_AUTO_COMMIT, "true");

  const verifyStep = steps.find(
    (step) =>
      typeof step.run === "string" &&
      step.run.includes("npm test") &&
      step.run.includes("npm run build"),
  );
  assert.ok(verifyStep, "Expected post-run npm test and npm run build gate");
});

#!/usr/bin/env node
// Runs the architecture scan with the repository's scope as `--ignore` flags.
// A spawn with an argv array, not a shell line: the globs contain `**` and `*`,
// which a shell would expand before the CLI ever saw them.
import { spawnSync } from "node:child_process";
import { REPO_IGNORE } from "../eslint.config.mjs";

const bin = "node_modules/@md-code/follow-architecture/dist/bin/follow-architecture.js";
const scope = REPO_IGNORE.flatMap((glob) => ["--ignore", glob]);
const passthrough = process.argv.slice(2);
const run = spawnSync(process.execPath, [bin, "--config", "architecture.yaml", "--index", "off", ...scope, ...passthrough], { stdio: "inherit" });
process.exit(run.status ?? 1);

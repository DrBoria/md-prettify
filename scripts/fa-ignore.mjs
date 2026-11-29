#!/usr/bin/env node
// md-prettify's scan scope, printed as CLI flags: `--ignore '<glob>'` per entry.
//
// The list itself is NOT here. It is `REPO_IGNORE` in `eslint.config.mjs` — the
// same constant the architecture rule reads as its `ignores` option, on top of
// the not-linted paths. One list, two callers: a second copy would be a second
// scan scope, and a lint run and a scan run would disagree about the files.
//
// Quoted on purpose: `examples/**` is a pattern, and an unquoted result would be
// expanded by the shell that interpolates this output into the CLI call.
import { REPO_IGNORE } from "../eslint.config.mjs";

process.stdout.write(REPO_IGNORE.map((glob) => `--ignore '${glob}'`).join(" "));

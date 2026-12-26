# Auto-Merge Agent Protocol

Owner agent merges dependent PRs in order, resolves issues, never merges red.

## Engine

`python3 scripts/auto_merge.py [--dry-run]`

1. Lists open PRs, merges master-based PRs first, then stacked children
   after parents merge.
2. Per PR: sync base in, safe-resolve only (index.html union+dedupe,
   app.js by rebuild), build + full tests must pass, rebuild output
   committed, branch pushed, PR merged, comment left on PR.
3. Exit 2 means blocked items remain for agent or human.

## Agent job on BLOCKED

Read the PR comment and conflict, then:

1. Checkout PR branch, merge its base again locally.
2. Conflicts: keep both sides when additive. Built files (app.js) never
   hand-merge: take either side, run ./build.sh to regenerate.
   index.html duplicate script or title lines: keep one correct line.
3. Red build or tests: fix root cause in source files, never weaken tests.
   Max 2 fix attempts per PR per run, then stop and escalate.
4. Rerun `python3 scripts/auto_merge.py --dry-run`, then apply mode.
5. Comment PR with what was resolved and evidence (build, tests, detector).

## Hard stops (human only, no agent merge)

- Fork PRs. Draft PRs.
- PRs touching .github/workflows/, build.sh, CNAME, secrets.
- Conflicts in components/*.jsx that are not mechanical line additions.
- Any test failure after 2 attempts.

## Schedule (GitHub hosted, not local)

- `.github/workflows/auto-merge.yml` runs the engine on GitHub runners:
  every 6 hours, on workflow dispatch, and on every PR event (opened,
  synchronize, reopened, ready_for_review). One run at a time via
  concurrency group.
- `.github/workflows/claude-auto-merge.yml` runs a Claude agent in
  GitHub runners on manual dispatch. Needs ANTHROPIC_API_KEY secret in
  repo settings first. Use it for BLOCKED cases the engine cannot resolve.
- Local Mac agent is escalation only, when user runs it manually.
- Never deletes branches. Never force-pushes. Never merges to a red CI.

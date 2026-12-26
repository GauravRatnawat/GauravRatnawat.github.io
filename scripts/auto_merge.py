#!/usr/bin/env python3
"""Auto-merge open PRs in dependency order.

For each PR whose base is master (or an already merged PR branch):
merge the base in, auto-resolve only safe conflicts (index.html script
lines by union plus dedupe, app.js by rebuild), run build + tests, and
merge only when green. Anything else is BLOCKED: branch is restored and
a comment is left for the agent or a human. Never merges forks, drafts,
or PRs touching workflow or build files.

Usage: python3 scripts/auto_merge.py [--dry-run]
Exit: 0 = all clear or all merged, 2 = blocked items remain.
"""
import json
import re
import subprocess
import sys
import time

DRY = "--dry-run" in sys.argv
SAFE_UNION = {"index.html"}
REBUILDABLE = {"app.js", "index.html"}
FORBIDDEN = (".github/workflows/", "build.sh", "CNAME")


def run(cmd, check=False):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if check and r.returncode != 0:
        raise RuntimeError(f"{' '.join(cmd)} failed: {r.stderr.strip()[:300]}")
    return r


def gh_pr_comment(num, text):
    if DRY:
        print(f"  [dry-run] comment on #{num}: {text[:80]}")
        return
    run(["gh", "pr", "comment", str(num), "--body", text])


def resolve_union(path):
    lines = open(path).read().splitlines(keepends=True)
    out, state = [], 0  # 0 normal, 1 ours, 2 theirs
    for ln in lines:
        if ln.startswith("<<<<<<<"):
            state = 1
            continue
        if ln.startswith("=======") and state == 1:
            state = 2
            continue
        if ln.startswith(">>>>>>>") and state == 2:
            state = 0
            continue
        out.append(ln)
    # dedupe repeated app.js script tags, keep first
    seen = False
    deduped = []
    for ln in out:
        if "app.js?v=" in ln or 'src="app.js"' in ln:
            if seen:
                continue
            seen = True
        deduped.append(ln)
    open(path, "w").write("".join(deduped))


def process(pr, merged_heads):
    num = pr["number"]
    head, base = pr["headRefName"], pr["baseRefName"]
    label = f"#{num} {head} <- {base}"
    if pr["isDraft"]:
        print(f"SKIP {label} (draft)")
        return "skip"
    info = json.loads(run(["gh", "api", f"repos/GauravRatnawat/GauravRatnawat.github.io/pulls/{num}"]).stdout)
    if info["head"]["repo"]["full_name"] != info["base"]["repo"]["full_name"]:
        print(f"BLOCKED {label} (fork PR, human only)")
        gh_pr_comment(num, "Auto-merge: fork PRs are never merged automatically. Human review required.")
        return "blocked"
    files = [f["filename"] for f in json.loads(run(["gh", "api", f"repos/GauravRatnawat/GauravRatnawat.github.io/pulls/{num}/files?per_page=100"]).stdout)]
    if any(f.startswith(FORBIDDEN) or f == "build.sh" for f in files):
        print(f"BLOCKED {label} (touches workflow/build files)")
        gh_pr_comment(num, "Auto-merge: PR touches workflow or build files. Human review required.")
        return "blocked"

    base_ref = "master" if base in merged_heads or base == "master" else base
    if base_ref == "master" and base != "master" and not DRY:
        run(["gh", "pr", "edit", str(num), "--base", "master"])
    run(["git", "fetch", "origin", head, base_ref], check=True)
    run(["git", "checkout", "-B", head, f"origin/{head}"], check=True)
    m = run(["git", "merge", f"origin/{base_ref}", "--no-edit"])
    if m.returncode != 0:
        status = run(["git", "status", "--porcelain"]).stdout
        conflicted = [ln[3:] for ln in status.splitlines() if ln.startswith(("UU", "AA", "DD"))]
        cset = set(conflicted)
        if cset and cset <= SAFE_UNION:
            for f in conflicted:
                resolve_union(f)
                run(["git", "add", f])
            run(["git", "commit", "--no-edit"], check=True)
            print(f"  resolved index.html conflict by union+dedupe on {label}")
        elif cset and cset <= REBUILDABLE:
            for f in conflicted:
                run(["git", "checkout", "--theirs", f])
                run(["git", "add", f])
            run(["git", "commit", "--no-edit"], check=True)
            print(f"  resolved {sorted(cset)} by rebuild strategy on {label}")
        else:
            run(["git", "merge", "--abort"])
            run(["git", "checkout", "-B", head, f"origin/{head}"], check=True)
            print(f"BLOCKED {label} (conflict in {sorted(cset)}, agent or human needed)")
            gh_pr_comment(num, f"Auto-merge: merge conflict in {sorted(cset)}. Needs agent or human resolution per AUTO-MERGE.md.")
            return "blocked"
    b = run(["./build.sh"])
    t = run(["node", "--test", "tests/"]) if b.returncode == 0 else b
    if b.returncode != 0 or t.returncode != 0:
        run(["git", "reset", "--hard", f"origin/{head}"], check=True)
        print(f"BLOCKED {label} (build or tests red after merge attempt, branch restored)")
        gh_pr_comment(num, "Auto-merge: build or tests failed after merging base. Branch restored untouched. Agent fix attempt required.")
        return "blocked"
    if DRY:
        print(f"READY {label} (dry-run, build+tests pass, would merge)")
        merged_heads.add(head)
        return "merged"
    run(["git", "add", "app.js", "index.html"])
    if run(["git", "diff", "--cached", "--quiet"]).returncode != 0:
        run(["git", "commit", "-m", "auto-merge: rebuild bundle and cache tag"], check=True)
    run(["git", "push", "origin", head], check=True)
    r = None
    for attempt in range(3):
        r = run(["gh", "pr", "merge", str(num), "--merge"])
        if r.returncode == 0:
            break
        print(f"  merge attempt {attempt + 1} failed, retrying: {r.stderr.strip()[:120]}")
        time.sleep(6)
        run(["git", "fetch", "origin", head], check=True)
    if r is None or r.returncode != 0:
        print(f"BLOCKED {label} (merge API failed: {r.stderr.strip()[:200] if r else 'unknown'})")
        return "blocked"
    gh_pr_comment(num, "Auto-merge: merged after base sync plus green build and tests.")
    print(f"MERGED {label}")
    merged_heads.add(head)
    return "merged"


def main():
    dirty = run(["git", "status", "--porcelain", "--untracked-files=no"]).stdout.strip()
    if dirty:
        print("BLOCKED working tree dirty, commit or stash first")
        return 2
    run(["git", "fetch", "--all", "--prune"], check=True)
    prs = json.loads(run(["gh", "pr", "list", "--state", "open", "--json",
                           "number,title,headRefName,baseRefName,isDraft"]).stdout)
    if not prs:
        print("no open PRs. nothing to merge.")
        return 0
    merged_heads, blocked, remaining = set(), [], list(prs)
    while remaining:
        # refresh bases: GitHub retargets stacked PRs to master after parent merges
        fresh = {q["number"]: q for q in json.loads(run(["gh", "pr", "list", "--state", "open", "--json", "number,headRefName,baseRefName,isDraft"]).stdout)}
        for pr in remaining:
            if pr["number"] in fresh:
                pr["baseRefName"] = fresh[pr["number"]]["baseRefName"]
        progress = False
        merged_pr_heads = {q["headRefName"] for q in json.loads(run(["gh", "pr", "list", "--state", "merged", "--limit", "200", "--json", "headRefName"]).stdout)}
        for pr in sorted(remaining, key=lambda p: p["number"]):
            if pr["baseRefName"] != "master" and pr["baseRefName"] not in merged_heads and pr["baseRefName"] not in merged_pr_heads:
                continue
            remaining.remove(pr)
            progress = True
            if process(pr, merged_heads) == "blocked":
                blocked.append(pr["number"])
        if not progress:
            for pr in remaining:
                print(f"BLOCKED #{pr['number']} waiting on base {pr['baseRefName']}")
                blocked.append(pr["number"])
            break
    print(f"summary: merged_heads={sorted(merged_heads)} blocked={blocked}")
    return 2 if blocked else 0


if __name__ == "__main__":
    sys.exit(main())

# Bot Crew Runbook

Owner: GauravRatnawat.github.io. Crew runs Plan B: three agents, human merges.

## Daily core (no LLM, GitHub Actions)

Workflow `.github/workflows/site-health.yml` runs daily 06:00 UTC, on manual
dispatch, and on every push to master:

1. `./build.sh` then diff check: committed `app.js` and cache tag in
   `index.html` must match fresh build. Catches forgotten builds.
2. `node --test tests/`
3. Live checks with retries: every file in `journal/index.js` manifest
   returns 200 (catches Jekyll `.md` eating; `.nojekyll` must stay),
   homepage carries Cloudflare Web Analytics beacon.
4. Any failure opens a GitHub issue with run link.

## Weekly deep run (agents, Muse cron)

Every Monday 09:17 local, permanent cron fires one owner prompt that runs
three roles as subagents. Same crew runs on demand when user says
"run crew" or "owner check".

### 1. Canary agent (skills: gstack-canary, gstack-browse)

- Open live site desktop and phone viewports.
- Console errors must be zero. Hunt 404 resources.
- Overflow check: scrollWidth equals innerWidth at 390px.
- Screenshot hero and writing section. Compare against last report.
- Fail state example fixed 2026-12-24: journal `.md` 404s broke Writing.

### 2. Content scout (skills: impeccable, copywriting)

- Compare `gh repo list GauravRatnawat` recent pushes against project rows
  and skills in `components/skills.jsx`, `components/cases.jsx`.
- Report stale rows, missing new repos, dead project links.
- Check journal manifest files exist and parse (front matter LF).
- Copy rules: client-side numbers only, no tech trivia numbers, no
  unprovable claims, no client or vendor names in project sections.
- Drafts text changes in report. Never edits site alone.

### 3. Guardian agent (skills: gstack-health, gstack-verify, impeccable)

- `./build.sh`, `node --test tests/`, impeccable detector must return [].
- Branch hygiene: every remote branch ahead count vs master. List leftovers.
- Cache tag in `index.html` equals hash from build output.
- Public text leak scan: ticket numbers, employer name in project sections.

## Safety gates

- Agents write reports to `.context/reports/YYYY-MM-DD.md` only.
- Code fixes go through branch, PR, human merge. No direct master edits.
- No auto merge, no auto publish, no new claims without source evidence.
- Daily Actions core is the only always-on part. Weekly agent run needs
  Muse app awake; if a week skips, daily core still guards breaks.

## Manual triggers

- Workflow now: `gh workflow run site-health.yml`
- Crew now: tell agent "run crew" in this workspace.
- Crew definition lives in this file plus cron job named owner-crew-weekly.

# Baseframe Verify Demo

Minimal public demonstration of the **[Baseframe Verify Merge-Gate GitHub Action](https://github.com/abhiyoheswaran1/projscan/tree/main/gate)** (`abhiyoheswaran1/projscan/gate@v5.1.0`).

Every pull request runs:
1. **`veris verify --github`** — runs unit tests and posts a VerisKit Check Run and PR verdict.
2. **`agentflight guard --once`** — verifies recorded proof, freshness, and Review Passport completeness against the PR diff.
3. **Review Passport artifact upload** — attaches `.agentflight/reports/*-review-passport.json` and `.md` to the workflow run.

## Demo Pull Requests

- **[Blocked PR (#1)](https://github.com/abhiyoheswaran1/baseframe-verify-demo/pull/1)** ([workflow run](https://github.com/abhiyoheswaran1/baseframe-verify-demo/actions/runs/51440329345)): Opens a code change whose tests, typecheck, and lint pass (`veris verify --github` reports `Verified`), but with no AgentFlight verification proof or Review Passport — the merge gate fails.
- **[Passing PR (#2)](https://github.com/abhiyoheswaran1/baseframe-verify-demo/pull/2)** ([workflow run](https://github.com/abhiyoheswaran1/baseframe-verify-demo/actions/runs/51440330349)): Opens the same change backed by `agentflight start` -> `agentflight verify` -> `agentflight finish` and passing tests — the merge gate passes and uploads the `baseframe-review-passport` workflow artifact.

## Using this across multiple repositories?

The single-repository Action and all five CLIs are free and open source. For one shared policy enforced across every repository, hosted metadata-only Review Passport audit history, and cross-repository verdicts and token cost, see **[Baseframe Verify Team](https://www.baseframelabs.com/team)**.

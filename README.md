# Baseframe Verify Demo

Minimal public demonstration of the **[Baseframe Verify Merge-Gate GitHub Action](https://github.com/abhiyoheswaran1/projscan/tree/main/gate)** (`abhiyoheswaran1/projscan/gate@v5.1.0`).

Every pull request runs:
1. **`veris verify --github`** — runs unit tests and posts a VerisKit Check Run and PR verdict.
2. **`agentflight guard --once`** — verifies recorded proof, freshness, and Review Passport completeness against the PR diff.
3. **Review Passport artifact upload** — attaches `.agentflight/reports/*-review-passport.json` and `.md` to the workflow run.

## Demo Pull Requests

- **Blocked PR:** Opens a code change with no AgentFlight verification proof or Review Passport — the merge gate fails.
- **Passing PR:** Opens a code change backed by `agentflight start` -> `agentflight verify` -> `agentflight finish` and passing tests — the merge gate passes and uploads the Review Passport artifact.

## Using this across multiple repositories?

The single-repository Action and all five CLIs are free and open source. For one shared policy enforced across every repository, hosted metadata-only Review Passport audit history, and cross-repository verdicts and token cost, see **[Baseframe Verify Team](https://www.baseframelabs.com/team)**.

# AgentFlight Review Passport

Readiness: Ready for review
Next action: Share the Review Passport and handoff packet for scoped review.

## Summary

- Task: Add annual billing discount helper with verified proof
- Session: af-20261223-211322-add-annual-billing-discount-helper-with-verified-proof
- Changed files: 4
- Risk: high
- Verification: 3 passed, 0 failed
- Proof gaps: 0

## Verification

- passed: npm run typecheck (exit 0)
- passed: npm run lint (exit 0)
- passed: npm test (exit 0)

## Review Focus

- src/billing.ts: payment-sensitive path; proof current
- .agentflight/config.json: AgentFlight project config
- test/billing.test.ts: tests file; proof current
- .agentflight/.gitignore: generated AgentFlight helper

## Proof Gaps

- none

## Artifacts

- passport-json: .agentflight/reports/af-20261223-211322-add-annual-billing-discount-helper-with-verified-proof-review-passport.json
- passport-markdown: .agentflight/reports/af-20261223-211322-add-annual-billing-discount-helper-with-verified-proof-review-passport.md
- handoff: .agentflight/reports/af-20261223-211322-add-annual-billing-discount-helper-with-verified-proof-handoff.md
- report: .agentflight/reports/af-20261223-211322-add-annual-billing-discount-helper-with-verified-proof-proof.md
- replay: .agentflight/reports/af-20261223-211322-add-annual-billing-discount-helper-with-verified-proof-replay.html
- resume: .agentflight/reports/af-20261223-211322-add-annual-billing-discount-helper-with-verified-proof-resume.md

## Integrity

- Hash algorithm: sha256
- Fingerprint: 071b30b4ec91382f050cf563a9923b0dad0348fc297693252b152b05c903cad4

Local only: no upload, no telemetry, no automatic PR comment.

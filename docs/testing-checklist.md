# End-to-End Verification Checklist

Use this checklist in a non-production environment before calling the platform operationally ready. Record test date, workflow version, input fixture, expected result, actual result, and evidence reference for each test.

## Alert ingestion

- [ ] Valid Wazuh alert accepted and normalized.
- [ ] Missing required fields rejected safely.
- [ ] Malformed rule ID handled correctly.
- [ ] Duplicate alert does not create unintended duplicate incident records.
- [ ] Original evidence is preserved and not silently rewritten.
- [ ] Private IPs are handled according to the enrichment policy.
- [ ] Missing file hash skips VirusTotal lookup cleanly.
- [ ] Valid file hash lookup handles success, not-found, rate-limit, timeout, and provider errors.
- [ ] Correlation uses the intended host/time window and does not overstate causation.
- [ ] AI output is validated and unsupported claims are flagged.
- [ ] Each decision branch has a tested expected outcome.

## Analyst approval

- [ ] Unauthenticated dashboard/API requests are denied.
- [ ] Analyst identity is derived from trusted server-side authentication.
- [ ] Users cannot read another incident's approval history.
- [ ] Users cannot approve/reject outside their authorized role.
- [ ] Rejection requires the configured reason/comment.
- [ ] Duplicate or replayed decisions are rejected or safely idempotent.
- [ ] Approval and rejection events are audited.
- [ ] Approval does not falsely indicate response execution.

## Report generation

- [ ] INITIAL report generated from a known incident fixture.
- [ ] FINAL report includes the correct analyst decision and audit history.
- [ ] Missing approval is represented as missing, not approved.
- [ ] Multiple approval records select the intended latest record.
- [ ] Invalid/missing timestamps do not silently select the wrong record.
- [ ] Gotenberg response is a valid PDF.
- [ ] S3 receives the PDF binary, not HTML.
- [ ] S3 upload failure does not create a metadata row marked UPLOADED.
- [ ] Metadata row contains the correct incident, stage, version, bucket, and object key.
- [ ] Repeated generation behavior is deterministic and documented.
- [ ] Report download enforces incident-level authorization.

## Notifications and operations

- [ ] Discord webhook secret is stored outside source control and rotated if exposed.
- [ ] Notification content contains no credentials or unnecessary raw telemetry.
- [ ] Workflow errors generate actionable operational alerts.
- [ ] n8n persistent data and encryption key are backed up securely.
- [ ] Restore procedure is tested.
- [ ] EC2, Docker, n8n, Wazuh, and Gotenberg patch levels are tracked.
- [ ] S3 encryption, public-access block, retention, and IAM scope are verified.
- [ ] Logs and audit records have defined retention and access controls.

## Release gate

Do not label the platform production-hardened until the high-risk access-control, report-integrity, and credential-management tests pass and the results are recorded.

# Public Repository Release Checklist

Use this checklist before publishing a tagged project snapshot or announcing a release. A checked item must have evidence; do not mark a task complete based only on intention.

## Repository hygiene

- [ ] README links, screenshot paths, and repository tree match the actual default branch.
- [ ] All public workflow exports are inactive and sanitized.
- [ ] No credentials, tokens, private keys, webhook URLs, account IDs, private IPs, internal hostnames, or real incident data are present.
- [ ] Git history has been reviewed for previously committed secrets; exposed credentials have been rotated.
- [ ] Third-party assets and licenses have been reviewed.
- [ ] A license has been selected by the repository owner before granting reuse rights.

## Workflow artifacts

- [ ] Each export parses as JSON.
- [ ] Node and connection counts are recorded.
- [ ] No pinned execution data or n8n credential objects remain.
- [ ] Environment-specific IDs and URLs are placeholders.
- [ ] Required credentials, Data Tables, workflow IDs, webhook paths, and network settings are documented.
- [ ] Each template has been imported into a non-production n8n instance.
- [ ] All known authorization and report-integrity gaps are clearly documented.

## Security and validation

- [ ] Dashboard and approval webhooks are protected by verified authentication.
- [ ] Analyst identity and role are derived from trusted server-side context.
- [ ] Report downloads enforce incident-level authorization.
- [ ] AWS IAM permissions and S3 bucket policy are reviewed.
- [ ] Discord webhook credentials are stored securely and rotated if exposed.
- [ ] Gotenberg is restricted to trusted callers.
- [ ] CI validation passes.
- [ ] End-to-end tests and failure-path tests have recorded evidence.

## Release notes

- [ ] Release notes identify the workflow/documentation revision.
- [ ] Tested features are separated from planned or unverified features.
- [ ] Known limitations and deployment prerequisites are listed.
- [ ] No claim of production readiness or independent certification is made without supporting evidence.

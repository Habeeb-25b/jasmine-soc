# Security and Privacy Controls

This page distinguishes intended controls, the controlled testing configuration, and what can be established from the published workflow exports. It is not a certification or an assertion that every control has been independently audited.

## Identity and access

- Prefer AWS IAM role-based access from EC2 for supported AWS service calls.
- Apply least-privilege permissions to Bedrock invocation and S3 report operations.
- Do not embed long-lived AWS access keys in n8n nodes, scripts, workflow JSON, or repository files.
- Restrict access to the n8n editor, Wazuh Dashboard, EC2 host, S3 bucket, and Discord channels.
- Use separate identities and permissions for administrators, analysts, and automation where practical.
- **Webhook authentication:** The project owner reports that authentication is part of the intended secured configuration for the webhook/API routes. Authentication was disabled or bypassed in the controlled workflow-testing configuration. The supplied n8n exports therefore show missing node-level authentication on several routes; they do not, by themselves, prove whether an external authenticated gateway/reverse proxy protected those routes in the intended deployment. Do not describe the routes as independently verified or production-hardened without evidence of the gateway/configuration and direct-access tests.
- Derive analyst identity and role from trusted server-side authentication context; do not trust identity fields submitted by browser clients.
- Enforce incident-level authorization on approval history, incident details, and report-download requests to prevent cross-incident access.
- **Dashboard access:** The project owner reports that dashboard access is protected by login credentials. Login presence alone does not prove that every API route enforces the same authentication or incident-level authorization.
- **Discord access:** The Discord server is private and invite-restricted according to the project owner. Private membership is an additional access boundary, not a replacement for application-side authorization.

## Secrets

Treat the following as secrets:

- Discord webhook URLs and bot tokens.
- n8n credentials and encryption keys.
- AWS credentials and session tokens.
- API keys for any configured enrichment provider.
- SSH private keys and passwords.

Store secrets in an approved secret store or protected runtime configuration. Do not put secrets in Git, screenshots, issue comments, or notification messages.

## Evidence handling

- Keep raw telemetry separate from AI-generated summaries.
- Preserve source timestamps and identifiers when evidence is retained.
- Do not silently modify original evidence.
- If a test fixture or demonstration sample is altered, label it clearly as a test fixture.
- Minimize personal data and operational identifiers in public examples.
- Restrict access to incident reports according to their sensitivity.

## AI output controls

- Treat model output as an investigative aid, not authoritative evidence.
- Validate factual claims against available telemetry and deterministic checks.
- Distinguish confirmed facts, hypotheses, missing information, and contradictions.
- Do not let an unsupported model claim silently become a response action.
- Require human authorization for sensitive actions according to the workflow's policy.

## Discord notifications

Discord is an external notification channel, not a secure evidence repository.

- Never publish webhook URLs or tokens.
- Avoid sending raw logs, credentials, personal information, or unnecessary endpoint identifiers.
- Send concise summaries and controlled report references.
- Restrict channel membership and review webhook permissions.
- Review message content before enabling notifications for sensitive incident classes.

## Backup and recovery

The project owner reports maintaining a separate EC2 instance for backup purposes. This repository does not establish the backup contents, synchronization schedule, retention, restoration procedure, or successful recovery test. A separate backup instance must not be described as high availability or proven disaster recovery without failover and restore evidence.

## Public repository checklist

Before every commit, inspect staged files and diffs for:

- `.env`, credential files, tokens, private keys, and connection strings.
- n8n credential exports or workflow exports containing credential references or secret values.
- Discord webhook URLs.
- Internal IP addresses, hostnames, usernames, and endpoint identifiers.
- Raw telemetry, packet captures, and unredacted incident reports.
- Screenshots showing browser URLs, access tokens, cloud account details, or internal dashboards.

If a secret is committed, deleting it in a later commit is not sufficient. Revoke or rotate it, then remove it from repository history where appropriate.

## Operational limitations

The EC2 environment is being decommissioned. This repository is an offline portfolio record, not evidence of a currently running service. Security controls must be verified in the actual deployment configuration before any future redeployment. This document does not claim a penetration test, compliance assessment, or formal security audit has been completed.

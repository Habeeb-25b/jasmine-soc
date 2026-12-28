# n8n Workflows

## Primary workflow

**Name:** `Wazuh - Security Alert Ingestion`

**Purpose:** coordinate alert intake and the downstream investigation process.

Known workflow concepts include:

1. Receive or retrieve a Wazuh alert.
2. Normalize the alert data.
3. Enrich and correlate evidence where configured.
4. Request AI-assisted analysis using DeepSeek V3.2 through Amazon Bedrock.
5. Apply validation and deterministic decision controls.
6. Route the case to the appropriate workflow outcome.
7. Generate and store a report where the report pipeline is enabled.
8. Send an operational notification through Discord where configured.

The known decision outcomes include:

- `AUTO_HANDLE`
- `INVESTIGATE`
- `HUMAN_APPROVAL`

The labels alone do not define the exact action taken. Document each branch from the current workflow implementation.

## Export policy

Before adding an n8n workflow JSON export to this repository:

1. Export from the current workflow version.
2. Remove credential values, credential identifiers where sensitive, webhook secrets, authentication headers, and environment-specific URLs.
3. Remove or replace internal IP addresses, hostnames, usernames, and account identifiers.
4. Inspect every node parameter and embedded expression for secrets.
5. Replace live endpoints with clearly marked placeholders.
6. Confirm the sanitized export can be imported without exposing credentials.
7. Record the workflow version and export date.

Never commit an unreviewed production workflow export.

## Future additions

Add sanitized workflow exports, node-by-node documentation, and test fixtures only after the artifacts have been reviewed. Do not use fabricated JSON or screenshots as evidence of a deployed implementation.

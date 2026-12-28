# Integrations

This page records the intended integration roles in JASMINE SOC. Exact endpoints, request schemas, credentials, and deployment status must be confirmed from the current n8n workflows and service configuration. Secret values and live webhook URLs must never be published.

## Wazuh → n8n

**Purpose:** deliver security alerts from the Wazuh monitoring environment into the n8n alert-ingestion workflow.

The primary workflow is named `Wazuh - Security Alert Ingestion`. The integration entry point has been referred to as `wazuh-alert-ingest`.

Verify the actual transport (webhook, API polling, or another configured mechanism), authentication, payload schema, retry behavior, and duplicate handling before documenting implementation specifics.

## Amazon Bedrock → DeepSeek V3.2

**Purpose:** provide AI-assisted investigation and report drafting.

The production SOC model is DeepSeek V3.2 through Amazon Bedrock. AWS access should use an IAM role with only the permissions required for model invocation. Do not publish account-specific credentials, signed requests, or sensitive prompts containing raw incident data.

The exact Bedrock model identifier and request configuration should be taken from the deployed n8n node or AWS configuration rather than guessed.

## Discord Webhook / API

**Purpose:** deliver operational notifications outside the investigation workflow.

Expected notification categories include:

- New alert or incident notification.
- Investigation summary or status update.
- Decision outcome.
- Human approval request.
- Report availability or reference.

Discord should not be treated as the source of truth for incident records. Keep messages concise and avoid raw telemetry, credentials, and unnecessary personal or endpoint information.

**Discord workflow structure shown in the supplied screenshot:** Execute Workflow Trigger → Normalize Notification Data → Build Discord Message → Send Discord Notification (HTTP POST) → Merge → Insert row. The Data Table is identified in the supplied workflow material as `Wazuh_Notification_Log`. The public repository documents this path from the screenshot; it does not include a standalone JSON export.

**Workflow-mapping note:** the supplied main ingestion export contains a child-workflow call whose cached name is `JASMINE SOC – Email Notification` and whose input mapping includes `analyst_email`. Separate supplied evidence shows the six-node Discord notification workflow. The exact live child-workflow target and whether the Discord flow is invoked by the main workflow have not been verified. Do not assume the email-named call is the Discord workflow.

## Gotenberg HTTP API

**Purpose:** convert HTML report content to PDF using Gotenberg's Chromium service.

The intended flow is n8n → Gotenberg HTTP API → PDF response → n8n. Confirm that the Gotenberg container is running, attached to a network reachable by n8n, and protected from untrusted access before describing this integration as deployed.

Do not expose an unauthenticated document-conversion service to the public internet.

## Amazon S3 API

**Purpose:** store generated report artifacts.

The intended workflow uploads generated PDF reports to S3 and retains a report reference. Use IAM role-based permissions and restrict bucket access. Confirm bucket policy, encryption, retention, versioning, and download authorization in the deployed environment.

This documentation does not claim that S3 stores all raw endpoint evidence.

## Threat-intelligence enrichment

Threat-intelligence enrichment is conditional. Add provider names, API paths, and data-handling details only after confirming the actual configured provider(s) and their use in the workflow.

## Integration verification record

For each integration, maintain an internal record of:

- Service and environment.
- Workflow/node or component that calls it.
- Authentication method (never the secret itself).
- Data sent and received.
- Timeout, retry, and error behavior.
- Network exposure and access restrictions.
- Last successful end-to-end test.

Keep that internal record out of the public repository if it contains sensitive operational details.

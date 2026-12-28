# n8n Workflow Catalog

This directory documents the n8n workflows that make up the JASMINE SOC automation layer. Two complete inactive sanitized reference exports are published under [exports/](exports/README.md). A FINAL report HTML Code-node snippet is published under [snippets/](snippets/README.md). These are portfolio artifacts, not a ready-to-run deployment.

For a component-by-component evidence inventory, see the [workflow catalogue](WORKFLOW-CATALOGUE.md).

## Reviewed and published workflow exports

| Workflow | Responsibility | Public artifact |
|---|---|---|
| Wazuh - Security Alert Ingestion | Alert intake, normalization, enrichment, correlation, investigation, deterministic checks, routing, approval and audit paths | [95-node sanitized reference export](exports/wazuh-alert-ingestion.sanitized.json) |
| AI SOC – Analyst Approval Dashboard API | Dashboard HTML, pending approvals, approval history, incident details and report retrieval | [21-node sanitized reference export](exports/analyst-approval-dashboard-api.sanitized.json) |

Both public JSON files are inactive sanitized templates. Recreate credentials, Data Tables, IDs, URLs and network controls before importing into a non-production instance.

## Other workflow components evidenced by the project

### INITIAL report generator

The project contains an INITIAL PDF artifact, report-generation screenshots, and a child-workflow call reference in the main ingestion workflow. The full standalone INITIAL workflow JSON is not currently included as a validated public export.

### FINAL report generator

The project contains a FINAL PDF artifact, report-generation screenshots, and a corrected FINAL report HTML Code-node source in [snippets/](snippets/README.md). The Code-node constructs report HTML; it is not a complete n8n workflow export. It does not contain all upstream data retrieval, Gotenberg conversion, S3 upload, or report-metadata persistence nodes.

The documented report path uses HTML rendering, Gotenberg/Chromium conversion, Amazon S3 storage, and n8n Data Table metadata.

### Discord notifications and email notification child

Discord notification behavior is evidenced by the published Discord screenshot and project workflow records. Separately, the main ingestion export contains an Execute Workflow call named "JASMINE SOC – Email Notification" with mapped incident and notification fields. The available artifacts do not establish that this email-named child is the same workflow as the Discord notification workflow.

The standalone Discord notification workflow JSON and standalone email child JSON are not published as complete validated exports. Do not infer one from the other.

## Human approval path

The dashboard references a human-approval-decision route. Review of the supplied main ingestion export confirms that the approval webhook and its validation/audit path are embedded in the main ingestion workflow; they are not a separate workflow export. The webhook node itself has no n8n authentication configured in the supplied export. Verify an authenticated reverse proxy/gateway or equivalent control before exposing it.

## Main ingestion workflow — observed responsibilities

The supplied main export contains logic for Wazuh alert validation and normalization, duplicate handling, persistence to n8n Data Tables, process/account/logon/session/network evidence extraction, conditional VirusTotal file-hash lookup, correlation, deterministic guardrail results, approval routing, and child-workflow calls.

Correlation is contextual support, not proof of causation. A missing field is not evidence that an event did not occur.

## Export and publication policy

Do not commit raw n8n exports. Before publishing an export:

1. Remove secret values, credential references where sensitive, authentication headers, webhook tokens, pinned execution data, and environment-specific URLs.
2. Replace account identifiers, bucket names, workflow IDs, Data Table IDs, project IDs, private IPs, hostnames, and usernames with neutral placeholders.
3. Review every node parameter, expression, code node, sticky note, and embedded HTML/JavaScript.
4. Confirm that no raw endpoint telemetry, incident data, or personal data remains.
5. Validate JSON syntax and import the sanitized copy into a non-production test instance.
6. Document the tested workflow version and known limitations.

A sanitized export is not automatically safe merely because credential values are stored separately by n8n.

## Future artifact layout

If the exact standalone source exports become available for fresh review, use descriptive filenames such as:

- initial-report-generator.sanitized.json
- final-report-generator.sanitized.json
- discord-notification.sanitized.json
- email-notification.sanitized.json

Never create a purported original workflow export from screenshots, architecture notes, partial Code-node source, or guessed node settings.

# n8n Workflow Catalog

This directory documents the n8n workflows that make up the JASMINE SOC automation layer. Two inactive, sanitized reference exports are available under [exports/](exports/README.md), and a reviewed FINAL report Code-node snippet is available under [snippets/](snippets/README.md). Production workflows remain unchanged in the n8n environment; remaining full exports are withheld until their exact source can be revalidated and sanitized.

## Reviewed workflows

| Workflow | Responsibility | Review notes |
|---|---|---|
| `Wazuh - Security Alert Ingestion` | Alert intake, normalization, enrichment, correlation, AI investigation, deterministic checks, routing | 95 nodes in the supplied export. Includes VirusTotal hash lookup and evidence guardrails. |
| `AI SOC – Analyst Approval Dashboard API` | Analyst dashboard HTML, pending approvals, approval history, incident details, report retrieval | 21 nodes. Webhook authentication and incident-level authorization require deployment verification. |
| `JASMINE SOC - INITIAL Report Generator` | Initial incident report generation | Reviewed from previously supplied workflow material; refer to report lifecycle notes. |
| `JASMINE SOC - FINAL Report Generator` | Final report with approval and audit context; HTML-to-PDF; S3 upload; report metadata persistence | Complete export reviewed. Includes a disconnected `Convert to File` node and other items in the known-gaps register. |
| Discord notification workflow | Operational notifications | A supplied workflow screenshot shows the Discord notification path; a complete standalone JSON export is not available in the Library for validation. Rotate any webhook credential that was exposed in shared/exported material. |

The dashboard calls a `human-approval-decision` webhook path. Review of the supplied 95-node `Wazuh - Security Alert Ingestion` export confirms that this webhook and its approval-validation/audit path are embedded in the main ingestion workflow; it is not a separate workflow export. The webhook node itself has no n8n authentication configured in the supplied export, so an authenticated reverse proxy/gateway or equivalent control must be verified before exposure.

The main ingestion export also contains a child-workflow call named `JASMINE SOC – Email Notification` with an `analyst_email` input. Separate supplied evidence shows a six-node Discord notification workflow. The live mapping between these two pieces has not been verified; the repository does not claim that the email-named child call invokes Discord.

## Main ingestion workflow — observed responsibilities

The supplied export contains logic for Wazuh alert validation and normalization, duplicate handling, persistence to n8n Data Tables, extraction of process/account/logon/session/network evidence, conditional VirusTotal file-hash lookup, correlation, and deterministic guardrail results.

The workflow distinguishes evidence from inference. Correlation is contextual support, not proof of causation. A missing field is not evidence that an event did not occur.

## Final report workflow — observed path

1. Receive an `incident_id` from another workflow.
2. Retrieve the correlated incident record, human approval records, and approval audit history.
3. Merge those records and construct FINAL report context.
4. Generate HTML report content.
5. Submit HTML to the Gotenberg Chromium conversion endpoint.
6. Upload the returned file to Amazon S3 using an Assume Role credential.
7. Insert report metadata into `Wazuh_Incident_Reports`.

The report context explicitly defaults response execution to `NOT_YET_SUPPLIED`; an approval decision must not be described as proof that a response action executed.

## Export and publication policy

Do not commit raw n8n exports. Before publishing an export:

1. Export the current workflow from n8n.
2. Remove secret values, credential IDs/references where sensitive, authentication headers, webhook tokens, pinned execution data, and environment-specific URLs.
3. Replace account identifiers, bucket names, workflow IDs, Data Table IDs, project IDs, instance fingerprints, private IPs, hostnames, and usernames with neutral placeholders.
4. Review every node parameter, expression, code node, sticky note, and embedded HTML/JavaScript.
5. Confirm that no raw endpoint telemetry, incident data, or personal data remains.
6. Validate JSON syntax and import the sanitized copy into a non-production test instance.
7. Document the tested workflow version and known limitations.

A sanitized export is not automatically safe merely because credential values are stored separately by n8n.

## Why remaining exports are not included yet

The supplied Library currently contains the complete main ingestion and analyst dashboard API exports, plus FINAL report-generation JavaScript, but no complete standalone INITIAL/FINAL report-generator JSON or standalone Discord notification workflow JSON that can be validated as an n8n export. The dashboard/API review also identified authorization questions that must be resolved before presenting the workflow JSON as a safe reusable template. Screenshots and workflow documentation provide evidence of the workflow structure without publishing unreviewed operational details.

## Future artifact layout

When safe, reviewed exports are ready, use descriptive filenames such as:

- `wazuh-alert-ingestion.sanitized.json`
- `analyst-approval-dashboard-api.sanitized.json`
- `initial-report-generator.sanitized.json`
- `final-report-generator.sanitized.json`
- `discord-notification.sanitized.json`

Never include credentials or production environment values in example files.

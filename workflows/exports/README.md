# Sanitized n8n Reference Exports

These files are sanitized reference copies, not ready-to-run deployments. Production workflows are not modified. A GitHub Actions check parses the JSON and checks inactive state, credential/pinned-data removal, and common secret/private-IP patterns on changes to this folder.

## Available exports

| File | Source workflow | Structure preserved | Publication handling |
|---|---|---:|---|
| [wazuh-alert-ingestion.sanitized.json](wazuh-alert-ingestion.sanitized.json) | Wazuh - Security Alert Ingestion | 95 nodes / 85 connection groups | Inactive; pinned data removed; credential references and instance-specific workflow/table/endpoint identifiers replaced with placeholders. |
| [analyst-approval-dashboard-api.sanitized.json](analyst-approval-dashboard-api.sanitized.json) | AI SOC – Analyst Approval Dashboard API | 21 nodes / 16 connection groups | Inactive; credential references, node/webhook IDs, project paths and Data Table IDs removed/replaced. |

## Import notes

- These are reference templates. Recreate Data Tables and configure credentials, URLs, child-workflow IDs, webhook authentication, and deployment-specific settings before use.
- Both exports are inactive.
- The main workflow has a known validation-condition type mismatch and a missing-hash branch concern documented in [validation findings](../../docs/validation-and-known-gaps.md).
- The dashboard export's webhook routes require authenticated access controls and incident-level authorization. The `human-approval-decision` handler is embedded in the main ingestion workflow export; its webhook node has no n8n authentication configured in the supplied export, so verify an authenticated gateway/reverse proxy before exposure.
- Import into a non-production n8n instance first. Validate every node and expression; n8n may require node IDs or resource selectors to be reselected.
- Do not activate these templates on a production instance without completing the security and end-to-end test checklist.

## Not yet included

INITIAL and FINAL report-generator exports and the standalone Discord notification workflow export are not included in this folder yet. The FINAL workflow was reviewed from JSON pasted in chat, and its report-generation JavaScript is present in the Library, but a complete standalone n8n workflow JSON is not available for reliable sanitization and JSON revalidation. The approval-decision webhook is included within the main ingestion workflow, not a separate export. Do not manufacture workflow exports from summary notes or node-code fragments.

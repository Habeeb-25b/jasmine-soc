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

INITIAL (8-node) and Discord notification (6-node) workflow JSON were supplied inline in an earlier conversation, and the FINAL workflow JSON was supplied in chat in sections. However, these raw message bodies are not available as standalone Library files in the current publication workspace for byte-for-byte re-reading and revalidation. The FINAL report HTML Code-node source is included separately under [snippets/](../snippets/README.md); it is not a full workflow export. The approval-decision webhook is included within the main ingestion workflow, not a separate export. No full workflow JSON has been reconstructed from summaries, screenshots, or node-code fragments.

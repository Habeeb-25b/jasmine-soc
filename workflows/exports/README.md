# Sanitized n8n Reference Exports

These files are sanitized reference copies, not ready-to-run deployments. Production workflows are not modified. A GitHub Actions check parses all published `*.sanitized.json` exports and checks inactive state, credential/pinned-data removal, and common secret/private-IP patterns.

## Published complete exports

| File | Source workflow | Structure preserved | Publication handling |
|---|---|---:|---|
| [wazuh-alert-ingestion.sanitized.json](wazuh-alert-ingestion.sanitized.json) | Wazuh - Security Alert Ingestion | 95 nodes / 85 connection groups | Inactive; pinned data removed; credential references and instance-specific workflow/table/endpoint identifiers replaced with placeholders. |
| [analyst-approval-dashboard-api.sanitized.json](analyst-approval-dashboard-api.sanitized.json) | AI SOC – Analyst Approval Dashboard API | 21 nodes / 16 connection groups | Inactive; credential references, node/webhook IDs, project paths and Data Table IDs removed/replaced. |

**Publication scope:** 2 complete sanitized workflow exports. The repository does not claim to contain every workflow used by the live platform.

## Import notes

- These are reference templates. Recreate Data Tables and configure credentials, URLs, child-workflow IDs, webhook authentication, and deployment-specific settings before use.
- Both exports are inactive.
- The main workflow has a known validation-condition type mismatch and a missing-hash branch concern documented in [validation findings](../../docs/validation-and-known-gaps.md).
- The dashboard export's webhook routes require authenticated access controls and incident-level authorization. The `human-approval-decision` handler is embedded in the main ingestion workflow export; its webhook node has no n8n authentication configured in the supplied export, so verify an authenticated gateway/reverse proxy before exposure.
- Import into a non-production n8n instance first. Validate every node and expression; n8n may require node IDs or resource selectors to be reselected.
- Do not activate these templates on a production instance without completing the security and end-to-end test checklist.

## Not yet included

The complete INITIAL (8-node) and Discord notification (6-node) workflow JSON were supplied inline in an earlier conversation, and the FINAL workflow JSON was supplied in chat in sections. Those complete raw message bodies are not available as standalone source files in the current publication workspace for fresh byte-for-byte review and sanitization. The FINAL report HTML Code-node source is published separately under [snippets/](../snippets/README.md); it is not a full workflow export. The approval-decision webhook is included within the main ingestion workflow, not a separate export.

No full workflow JSON has been reconstructed from summaries, screenshots, partial code, or guessed node settings. Publishing fabricated or incomplete exports as complete workflows would be misleading and unsafe.

## Release gate

This export folder is published and its automated checks are intended to catch common accidental disclosures. Passing CI is not a substitute for a full secret scan of Git history, n8n import testing, live authentication testing, or end-to-end validation. See the [release checklist](../../docs/release-checklist.md) and [known gaps](../../docs/validation-and-known-gaps.md).

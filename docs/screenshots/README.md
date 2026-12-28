# JASMINE SOC — Screenshots

This directory contains sanitized screenshots of the actual JASMINE SOC deployment and its separate n8n workflows.

## Planned screenshot set

- `wazuh-dashboard.png` — Wazuh security monitoring dashboard.
- `main-soc-01-ingestion.png` — Main SOC workflow: alert ingestion and normalization.
- `main-soc-02-investigation.png` — Main SOC workflow: enrichment, correlation, AI investigation and verification.
- `main-soc-03-decision-routing.png` — Main SOC workflow: decision paths and human approval routing.
- `report-generation.png` — Separate report-generation workflow, including PDF conversion and S3 storage where shown in the live workflow.

Only add screenshots captured from the real environment. Redact credentials, webhook URLs, tokens, private IP addresses, host identifiers, and sensitive incident data before committing.

The existing Wazuh screenshot is currently stored at `docs/wazuh-dashboard.png.JPG`; it has not been moved by this commit.
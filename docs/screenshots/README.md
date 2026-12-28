# JASMINE SOC — Screenshots

This directory contains selected screenshots captured from the JASMINE SOC environment and its separate n8n workflows. Long workflows were documented in multiple sections where screenshots were available. The public repository does not contain every original workflow screenshot.

## Wazuh monitoring

- `wazuh-dashboard.png.JPG` — Wazuh security monitoring dashboard.

## Main SOC workflow

The following six screenshots document the Main SOC workflow across ingestion, investigation, and decision routing:

- `main-soc-01-ingestion.png` — Main SOC workflow — ingestion overview.
- `main-soc-02-investigation.png` — Main SOC workflow — investigation stage.
- `main-soc-03-decision-routing.png` — Main SOC workflow — decision-routing overview.
- `main-soc-03.1-decision-routing.png` — Main SOC workflow — decision-routing section 3.1.
- `main-soc-03.2-decision-routing.png` — Main SOC workflow — decision-routing section 3.2.
- `main-soc-03.3-decision-routing.png` — Main SOC workflow — decision-routing section 3.3.

These are selected visual sections of the Main SOC workflow. The filenames identify the documented stages and subsections; consult the workflow documentation and sanitized workflow reference for node-level details.

## Separate report-generation workflow

- `report-generation-initial.png` — initial report-generation workflow.
- `report-generation-final.png` — final report-generation workflow.

## Notifications

- `dicord_notification.jpg` — Discord notification screenshot.

## Analyst dashboard evidence

The six dashboard screenshots are stored separately under [evidence-upload/dashboard](../../tree/main/evidence-upload/dashboard).

## Report artifacts

The INITIAL and FINAL incident report PDFs are stored separately under [evidence-upload/reports](../../tree/main/evidence-upload/reports).

Only add screenshots captured from the real environment. Redact credentials, webhook URLs, tokens, private IP addresses, host identifiers, workflow identifiers, and sensitive incident data before committing.

API integration details remain documented separately in `docs/integrations.md`; API screenshots are not required.

## Publication note

The five removed Main SOC workflow screenshots should only be restored if clean, redacted originals are available and reviewed. Do not recreate or approximate screenshots to fill the gaps.
# JASMINE SOC — Screenshots

This directory contains selected screenshots captured from the JASMINE SOC environment and its separate n8n workflows. Long workflows were documented in multiple sections where screenshots were available. The public repository does not contain every original workflow screenshot.

## Wazuh monitoring

- `wazuh-dashboard.png.JPG` — Wazuh security monitoring dashboard.

## Main SOC workflow

- `main-soc-01-ingestion.png` — ingestion overview.
- `main-soc-03.3-decision-routing.png` — decision-routing detail 3.

These are the two Main SOC workflow screenshots currently retained in the public repository. Five additional workflow screenshots were removed because they displayed an internal private IP address or internal n8n workflow identifiers. The two retained images are selected views, not a complete visual representation of the Main SOC workflow. Do not infer missing workflow sections from these screenshots.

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
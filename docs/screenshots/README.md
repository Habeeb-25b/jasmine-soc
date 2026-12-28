# JASMINE SOC — Screenshots

This directory contains screenshots of the actual JASMINE SOC environment and its separate n8n workflows. Long workflows are split into readable sections rather than compressed into one tiny image.

## Wazuh monitoring

- `wazuh-dashboard.png.JPG` — Wazuh security monitoring dashboard.

## Main SOC workflow

- `main-soc-01-ingestion.png` — ingestion overview.
- `main-soc-03.1-decision-routing.png` — decision-routing detail 1.
- `main-soc-03.2-decision-routing.png` — decision-routing detail 2.
- `main-soc-03.3-decision-routing.png` — decision-routing detail 3.

## Separate report-generation workflow

- `report-generation-initial.png` — initial report-generation workflow.
- `report-generation-final.png` — final report-generation workflow.

## Notifications

- `dicord_notification.jpg` — Discord notification screenshot.

Only add screenshots captured from the real environment. Redact credentials, webhook URLs, tokens, private IP addresses, host identifiers, and sensitive incident data before committing.

The README at the repository root embeds the screenshots for portfolio viewing. API integration details remain documented separately in `docs/integrations.md`; API screenshots are not required.

## Publication note

Three workflow screenshots that displayed an internal private IP address were removed from the public repository. Keep internal endpoint addresses and hostnames out of future screenshots; use a redacted capture before publishing.

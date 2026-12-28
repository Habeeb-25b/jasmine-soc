# Workflow catalogue and implementation evidence

The [workflow catalogue](../workflows/WORKFLOW-CATALOGUE.md) records workflow components and evidence included in this repository. It distinguishes complete sanitized exports from partial source and visual evidence.

## Export coverage

| Component | Evidence available | Public artifact | Status |
|---|---|---|---|
| Wazuh alert ingestion | Original source JSON reviewed | Sanitized 95-node export | Complete reference export |
| Analyst approval dashboard API | Original source JSON reviewed | Sanitized 21-node export | Complete reference export |
| INITIAL report generator | PDF, screenshots, parent workflow call reference | No standalone JSON | Architecture/evidence only |
| FINAL report generator | PDF, screenshots, corrected HTML Code-node source, parent workflow call reference | Code-node snippet only | Partial source, not full workflow |
| Discord notifications | Screenshot and project workflow description | No standalone JSON | Architecture/evidence only |
| Email notification child | Parent workflow call reference and input mapping | No standalone JSON | Reference only; do not equate with Discord |

## Report generation path

The documented report implementation uses HTML rendering, Gotenberg/Chromium for PDF conversion, Amazon S3 for report storage, and Data Table metadata for report discovery. The published FINAL Code-node source covers report HTML generation only. It does not include all upstream retrieval, conversion, storage, or metadata nodes.

## Notification path

Discord was used for operational notifications, as shown by the published evidence screenshot. Separately, the main ingestion export contains an Execute Workflow call to a child named "JASMINE SOC – Email Notification" and maps incident ID, hostname, severity, decision, approval status, analyst email, dashboard URL, and report URL. The currently available source does not establish that this email child and the Discord workflow are the same workflow. They are documented separately to avoid an unsupported integration claim.

## Scope

No missing standalone workflow has been recreated as if it were the original export. A screenshot, report PDF, workflow call reference, or Code-node source does not contain the full node configuration and connections required for a faithful importable workflow.

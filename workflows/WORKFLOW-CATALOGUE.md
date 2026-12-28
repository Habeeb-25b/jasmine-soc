# JASMINE SOC — Workflow Catalogue and Recovery Notes

This document records the workflows and implementation evidence available for the public portfolio. It distinguishes complete exports, code-level implementation, report artifacts, and architecture recovered from project records. It does not claim that missing n8n node definitions have been recreated byte-for-byte.

## 1. Main Wazuh Security Alert Ingestion

**Publication artifact:** [wazuh-alert-ingestion.sanitized.json](exports/wazuh-alert-ingestion.sanitized.json)  
**Source reviewed:** `Wazuh - Security Alert Ingestion.json`  
**Observed structure:** 95 nodes and 85 connection groups.

The source workflow includes Wazuh alert ingestion, normalization and validation, investigation/report context construction, threat-intelligence enrichment, deterministic routing, human approval handling, audit records, and child-workflow calls for report generation and notification.

Child-workflow references found in the source:
- INITIAL report generator: `JASMINE SOC - INITIAL Report Generator`
- FINAL report generator: `JASMINE SOC - FINAL Report Generator`
- Notification child workflow: `JASMINE SOC – Email Notification`

The public JSON is an inactive, sanitized reference copy. It is not a ready-to-run deployment.

## 2. Analyst Approval Dashboard API

**Publication artifact:** [analyst-approval-dashboard-api.sanitized.json](exports/analyst-approval-dashboard-api.sanitized.json)  
**Source reviewed:** `AI SOC – Analyst Approval Dashboard API.json`  
**Observed structure:** 21 nodes and 16 connection groups.

The workflow serves the analyst dashboard and exposes routes for pending approvals, approval history, incident details, and report downloads. The browser dashboard includes overview, alert review, investigation, reports, and approval-history views.

The decision handler is a separate route referenced by the dashboard and is implemented in the main ingestion workflow export. Authentication and incident-level authorization must be verified before any deployment.

## 3. INITIAL Incident Report Generator

**Evidence available:** INITIAL PDF report, report-generation screenshots, child-workflow reference in the main workflow, and project descriptions of the report lifecycle.

The INITIAL report represents the incident's initial investigation state. The documented pipeline uses report context, HTML rendering, HTML-to-PDF conversion through Gotenberg/Chromium, and report persistence/metadata handling.

The original standalone INITIAL workflow JSON is not present in the currently recoverable source-file set. Therefore this repository does not label an invented workflow JSON as the original export.

## 4. FINAL Incident Report Generator

**Evidence available:** FINAL PDF report, report-generation screenshots, child-workflow reference in the main workflow, and the corrected FINAL report HTML Code-node source.

- [FINAL report HTML generator Code-node](snippets/final-report-html-generator.js)

The Code-node source constructs the FINAL report HTML from incident, investigation, AI analysis, guardrail/evidence-verification, approval, audit-history, and response-execution context. The downstream report path documented for the project converts HTML to PDF using Gotenberg and stores the resulting artifact in Amazon S3 with report metadata.

The Code-node is a component of the workflow, not a complete importable n8n workflow. The full standalone FINAL workflow JSON was not recoverable as a single source file for independent sanitization.

## 5. Discord notification workflow

**Evidence available:** Discord alert screenshot, workflow screenshot, and notification integration references in the project records.

The project used Discord for operational alert/incident notifications. The main ingestion source also contains a child-workflow call named `JASMINE SOC – Email Notification`; the available evidence does not establish that this child workflow is identical to the separately documented Discord notification workflow. They must not be conflated.

The standalone six-node Discord workflow JSON is not present in the currently recoverable source-file set. No importable JSON is fabricated from screenshots or descriptions.

## 6. Incident report evidence

The repository includes the INITIAL and FINAL PDF artifacts under [evidence-upload/reports](../evidence-upload/reports/README.md). These are evidence of generated report outputs, not proof of a currently running service. Inspect and redact the documents before public redistribution.

## Reproducibility and scope

- Complete sanitized workflow exports: 2 (main ingestion and analyst dashboard API).
- Additional implementation source: FINAL report HTML Code-node.
- Report outputs: INITIAL and FINAL PDFs.
- Visual evidence: workflow, dashboard, Wazuh, report-generation, and Discord screenshots.
- Not claimed: original standalone INITIAL, FINAL, or Discord n8n JSON exports; current live deployment; current end-to-end operation; production security certification.

The EC2 deployment being shut down does not change what source artifacts are available. This repository is an offline engineering portfolio and evidence archive. See [validation and known gaps](../docs/validation-and-known-gaps.md), [security controls](../docs/security-controls.md), and [release checklist](../docs/release-checklist.md).

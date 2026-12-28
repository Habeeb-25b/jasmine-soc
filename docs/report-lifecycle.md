# Incident Report Lifecycle

## Purpose

JASMINE SOC separates the initial investigation report from the final report that incorporates analyst approval and its audit history.

## Initial report

The supplied INITIAL workflow screenshot and inline workflow definition show an eight-node path: Execute Workflow Trigger → Get Initial Incident Record → Build Initial Report Context → Build Initial Report HTML → Convert to File → Gotenberg HTTP Request → S3 upload → Insert report metadata row. The workflow is intended to capture the investigation state before final analyst disposition. Its content is derived from the incident and investigation records available to the workflow. The exact fields and report version should be checked against the deployed INITIAL workflow before relying on it as a stable schema. A standalone INITIAL JSON export is not included in this repository.

## Final report — reviewed workflow behavior

The supplied FINAL workflow export shows this sequence:

1. An Execute Workflow Trigger receives `incident_id`.
2. The workflow retrieves the matching correlated incident record.
3. It retrieves human approval records and approval audit history for that incident.
4. A code node parses incident JSON fields, filters approval/audit rows to the incident, sorts records by timestamps, and constructs FINAL report context.
5. HTML generation includes incident evidence, AI analysis, deterministic guardrails, independent evidence verification, timeline, approval records, audit history, response-execution information, and data-validation information.
6. The HTML is submitted to Gotenberg at its Chromium HTML-to-PDF conversion route.
7. The resulting file is uploaded to Amazon S3 using an AWS Assume Role credential.
8. A row is inserted into `Wazuh_Incident_Reports` with report ID, incident ID, filename, bucket, object key, S3 location/ETag, upload status, generated timestamp, stage, and version.

The export uses a FINAL object-key prefix containing the incident identifier. The actual bucket identifier is intentionally not reproduced here.

## Important semantic distinctions

The report distinguishes:

- Original deterministic routing outcome.
- AI investigation assessment.
- Analyst decision and approval status.
- Approval scope, where explicitly supplied.
- Actual response execution status.

The supplied FINAL workflow initializes response execution to `NOT_YET_SUPPLIED`. Approval is authorization; it is not evidence that containment or another response action was carried out.

The report also includes limitations such as correlation not proving causation, a matching Logon ID not proving causation, AI assessment not being a verified fact, and missing telemetry not proving the absence of activity.

## Data and access considerations

- S3 stores generated report artifacts; it is not documented as the store for all raw endpoint telemetry.
- The dashboard report-download API reads report metadata and retrieves the object from S3.
- Report download must enforce analyst identity, incident-level authorization, and stage-level access checks.
- Do not expose bucket names, object keys, report contents, or signed download details in public examples.
- Confirm S3 encryption, bucket policy, retention, versioning, and least-privilege IAM scope in the deployed account.

## Verification still required

- Test Gotenberg's actual response content type and binary PDF signature.
- Confirm the generated binary passed to S3 is the PDF output, not the source HTML.
- Test missing approval, multiple approval records, invalid timestamps, and repeated report generation.
- Decide whether repeated generation should create immutable versions or overwrite a deterministic object key.
- Verify S3 upload success before inserting a row marked `UPLOADED`.
- Verify report metadata uniqueness and download authorization.
- Resolve the disconnected `Convert to File` node in the FINAL export; it currently has no downstream connection.
- Review why the export contains two consecutive report HTML code nodes and confirm the intended data contract between them.

## Public documentation boundary

This page describes the supplied workflow structure. It does not claim that all error paths, authorization controls, PDF outputs, or retention settings have passed end-to-end testing.

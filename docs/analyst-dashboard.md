# Analyst Dashboard and Approval API

## Components

The supplied `AI SOC – Analyst Approval Dashboard API` export contains 21 nodes and provides:

- Analyst dashboard HTML.
- Pending approval request retrieval.
- Approval audit-history retrieval.
- Incident approval details and correlated incident context.
- Pending incident/report information.
- INITIAL/FINAL report metadata lookup.
- PDF retrieval from Amazon S3 using an AWS Assume Role credential.

The dashboard is the analyst-facing interface. Discord is a separate notification channel; it is not the dashboard or the source of truth for approval records.

## Approval semantics

The dashboard interface collects an analyst decision and supporting information. Its explanatory text states that approval authorizes a proposed action but does not itself execute containment.

Keep these states separate in user interfaces and reports:

1. AI recommendation.
2. Deterministic workflow decision.
3. Analyst authorization or rejection.
4. Response execution result.

A successful approval record must never be represented as a successful response execution unless a separate execution record confirms it.

## API routes observed in the export

The workflow includes webhook routes for:

- Analyst dashboard HTML.
- Pending approval requests.
- Approval history.
- Incident details.
- Incident report download.

The dashboard JavaScript also calls a `human-approval-decision` webhook path. Review of the supplied main `Wazuh - Security Alert Ingestion` export confirms that the handler is embedded in that workflow, including approval validation and audit-related logic. The webhook node has no node-level authentication configured in the supplied export; verify that an authenticated gateway or reverse proxy protects it and test direct access.

## Security findings from the supplied export

- The five webhook nodes in this export had no authentication configured in their node parameters.
- Browser requests using same-origin credentials do not, by themselves, authenticate an n8n webhook.
- Approval history, incident details, pending approvals, and report retrieval can expose sensitive information.
- Report download accepts an incident identifier and must be protected against insecure direct object reference (IDOR) and cross-incident access.
- The S3 retrieval node uses an Assume Role credential reference; verify least privilege to the required report bucket/prefix.
- Validate analyst identity server-side. Do not trust a client-supplied analyst name or role.
- Record approval/rejection, authenticated actor, timestamp, reason, incident ID, and decision scope in an append-only or otherwise protected audit record.

## Required deployment controls

Before exposing these routes:

1. Put the dashboard/API behind an authenticated access layer or implement strong authentication and authorization at the webhook.
2. Enforce role-based access for analyst, approver, and administrator operations.
3. Bind each report request to an authorized incident and permitted report stage.
4. Validate incident IDs and reject unknown or unauthorized records.
5. Add CSRF protections where browser session authentication is used.
6. Apply rate limits, request-size limits, and safe error responses.
7. Restrict CORS and network exposure to the intended origins.
8. Log access and decision events without logging secrets or full sensitive telemetry.
9. Test direct URL access, changed incident IDs, unauthenticated requests, and replayed decisions.

This page records findings from the export, not a claim that these controls have already been implemented.

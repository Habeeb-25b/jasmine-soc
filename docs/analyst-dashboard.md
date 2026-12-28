# Analyst Dashboard and Approval API

## Components

The supplied `AI SOC – Analyst Approval Dashboard API` export contains 21 nodes and provides:

- Analyst dashboard HTML.
- Pending approval request retrieval.
- Approval audit-history retrieval.
- Incident approval details and correlated incident context.
- Pending incident/report information.
- INITIAL/FINAL report metadata lookup.
- PDF retrieval from Amazon S3 using an AWS Assume Role credential reference.

The dashboard is the analyst-facing interface. Discord is a separate external notification channel; it is not the dashboard or the source of truth for approval records.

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

The dashboard JavaScript also calls a `human-approval-decision` webhook path. Review of the supplied main `Wazuh - Security Alert Ingestion` export confirms that the handler is embedded in that workflow, including approval validation and audit-related logic.

## Authentication and authorization status

The project owner reports that dashboard login credentials and webhook/API authentication are part of the intended secured configuration. Authentication was disabled or bypassed in the controlled workflow-testing setup.

The supplied workflow exports show that the five dashboard API webhook nodes and the human-approval decision webhook do not have node-level authentication configured. The exports alone cannot establish whether an external authenticated reverse proxy, API gateway, or other access layer protected them in the intended deployment. Treat that protection as owner-reported, not independently verified by the exported JSON.

A dashboard login does not automatically prove that each backend API route is authenticated. Likewise, authentication does not replace authorization: report retrieval and approval operations must enforce the caller's permission for the specific incident.

## Required verification before future exposure

1. Confirm the authenticated gateway/reverse-proxy configuration or enable authentication directly on every externally reachable webhook.
2. Test each route directly, including bypass attempts that target the n8n webhook URL rather than the dashboard.
3. Enforce role-based access for analyst, approver, and administrator operations.
4. Bind each report request to an authorized incident and permitted report stage.
5. Validate incident IDs and reject unknown or unauthorized records.
6. Derive actor identity from trusted server-side authentication context; do not trust a client-supplied analyst name or role.
7. Add CSRF protections where browser session authentication is used.
8. Apply rate limits, request-size limits, and safe error responses.
9. Restrict CORS and network exposure to the intended origins.
10. Log access and decision events without logging secrets or full sensitive telemetry.
11. Test changed incident IDs, unauthenticated requests, unauthorized cross-incident access, and replayed decisions.

This page records a distinction between owner-reported intended controls and what is visible in the supplied exports. It does not claim that these controls have been independently security-tested end to end.

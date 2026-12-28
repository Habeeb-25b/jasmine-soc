# Validation Findings and Known Gaps

This register captures issues identified while reviewing the supplied n8n workflow exports. It separates observed configuration from owner-reported deployment controls and items that still require independent verification.

## Main alert-ingestion workflow

| Area | Finding | Required verification |
|---|---|---|
| Alert validation | The supplied export's `Validate Wazuh Alert` condition appeared to combine a numeric rule-ID conversion with a date/time not-empty operator. | Inspect the actual n8n condition type and test valid, missing, and malformed rule IDs. |
| VirusTotal lookup | The file-hash request can form a path using a hash value. | Confirm the branch skips lookup when the hash is absent or malformed; test that no `undefined` lookup is sent. |
| Threat intelligence | Private IPs are skipped and provider availability is conditional. | Document only the providers actually configured and test timeout/error behavior. |
| Notification dependency | The main ingestion export contains a child-workflow call named `Email Notification` and passes an `analyst_email` field. Separate supplied evidence shows a Discord notification workflow. | Verify the intended target workflow and actual notification path in the live n8n instance. Do not infer that a separate email workflow exists or that the Discord workflow is wired to this call. |
| Correlation | The workflow uses host/time context and evidence weighting. | Confirm correlation is described as contextual evidence, not proof of causation. |
| Data handling | Export includes environment-specific IDs, pinned/sample telemetry, and internal references. | Keep raw export private; sanitize and import-test any public copy. |

## Analyst dashboard API and approval handler

| Area | Finding | Required verification |
|---|---|---|
| Webhook authentication | Five dashboard API webhook nodes in the supplied export had no node-level authentication configured. | The project owner reports authentication in the intended secured configuration and disabled/bypassed authentication during controlled testing. Verify the actual gateway/reverse-proxy or route-level configuration and test direct webhook access. |
| Decision handler | The handler is present in the main Wazuh ingestion export, not in the separate dashboard API export. Its webhook node has no node-level authentication configured. | Verify the owner-reported external access layer protects this route, and test actor identity, role authorization, request validation, replay protection, and audit writes end to end. |
| Dashboard login | The project owner reports that the dashboard is protected by login credentials. | Verify backend API routes independently; a login screen alone does not prove route-level authentication or authorization. |
| Report download | Incident ID is used to locate a report record before S3 retrieval. | Enforce server-side incident-level authorization and test IDOR/cross-incident access attempts. |
| Analyst identity | UI fields are not a trusted identity source. | Derive actor identity from authenticated server-side context. |
| S3 permissions | Export references an Assume Role credential. | Confirm least-privilege access to only the required bucket/prefix. |

## Deployment topology and availability

- The repository does not establish that Wazuh services share the n8n Docker host or network. Keep Wazuh and n8n in separate logical trust boundaries in diagrams unless deployment evidence proves a shared topology.
- Bedrock and S3 are AWS managed services; do not draw them as containers inside the EC2 Docker host.
- Discord is an external service boundary.
- The project owner reports a separate EC2 instance for backup. Backup contents, synchronization, restore testing, and failover behavior are not established by the repository. Do not claim high availability or tested disaster recovery from the existence of a second instance alone.
- The primary EC2 deployment is being decommissioned. The repository is an offline portfolio record, not a currently running service.

## FINAL report generator

| Area | Finding | Required verification |
|---|---|---|
| HTML nodes | Two consecutive report HTML code nodes are connected. | Confirm why both are needed and validate the data contract at each boundary. |
| Disconnected node | `Convert to File` has no downstream connection. | Remove only after confirming it is obsolete, or reconnect it if intended. |
| PDF response | Gotenberg HTTP Request feeds the S3 upload node. | Confirm the HTTP response is PDF binary and that the correct binary property reaches S3. |
| Approval sorting | Approval/audit rows are sorted by timestamps to derive latest state. | Test missing, invalid, and equal timestamps and multiple decision records. |
| Missing approval | Report generation can still produce a FINAL report with an explicit missing-approval outcome. | Confirm downstream policy permits this and that the report cannot imply approval. |
| Repeated runs | The object key is deterministic while the metadata report ID includes a timestamp. | Decide whether reruns overwrite an object or should create immutable versioned keys. |
| Upload metadata | Metadata is inserted after S3 upload. | Test upload failure, partial failure, retry, duplicate metadata, and reconciliation. |

## Cross-workflow and operational items

- Confirm the INITIAL report workflow and FINAL report workflow use compatible report metadata schemas.
- Confirm the main workflow invokes the correct report child workflow and passes a stable incident ID.
- Confirm the dashboard's `human-approval-decision` route is protected by the intended authentication layer and enforces incident-level authorization.
- Confirm Discord webhook secrets are rotated if exposed in any shared export or screenshot.
- Reconcile the email-named notification child-workflow call in the main export with the separate Discord notification workflow shown in the supplied evidence.
- Confirm notification payloads do not contain raw telemetry, credentials, or unnecessary personal data.
- Confirm n8n webhook endpoints are not publicly reachable without authentication.
- Confirm backup restoration, workflow versioning, error alerting, and recovery procedures before any future redeployment.

## Status language

Use these terms precisely:

- **Observed in export:** present in the supplied workflow JSON.
- **Owner-reported:** stated by the project owner but not independently established by the published artifacts.
- **Configured:** present in the current service configuration and supported by configuration evidence.
- **End-to-end tested:** verified by a recorded test from source to destination.
- **Production-hardened:** security, availability, monitoring, recovery, and access controls have been tested and reviewed.

A workflow export alone establishes only what is visible in that export. Owner-reported controls should not be presented as independently verified. Do not describe a feature as production-ready based solely on node presence.

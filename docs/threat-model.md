# JASMINE SOC Threat Model

## Scope

This is a lightweight engineering threat model for the documented JASMINE SOC workflow. It is not a formal penetration test, risk assessment, or security certification.

## Assets

- Endpoint telemetry and Wazuh alerts.
- Incident records and correlated evidence.
- AI prompts and generated investigation content.
- Analyst identities, approval decisions, and audit history.
- Generated INITIAL and FINAL PDF reports.
- AWS IAM role permissions and S3 report objects.
- n8n credentials, encryption key, webhook authentication, and workflow configuration.
- Discord webhook credentials and notification content.

## Trust boundaries

1. Windows endpoint and Wazuh collection.
2. Wazuh monitoring and indexing services.
3. n8n orchestration running in Docker on EC2.
4. Amazon Bedrock managed API.
5. Gotenberg document conversion service.
6. Amazon S3 report storage.
7. Analyst browser/dashboard and approval API.
8. Discord notification service.

Do not collapse these into one trusted network. Bedrock and S3 are AWS managed services; Discord is external; the dashboard is an analyst access surface.

## Threat scenarios and controls

| Threat | Potential impact | Required control |
|---|---|---|
| Forged or replayed alert webhook | False incidents or workflow abuse | Authenticate source, validate schema, rate-limit, deduplicate, and log safely. |
| Prompt injection in alert fields | Manipulated AI analysis | Treat telemetry as untrusted data; isolate instructions from evidence; validate outputs deterministically. |
| Incorrect AI attribution | False process/user/session narrative | Preserve source evidence, validate relationship claims, mark unknown/conflicting data, require analyst review. |
| Unauthenticated approval API | Unauthorized disclosure or decisions | Server-side authentication, role checks, CSRF protections, and audit logging. |
| IDOR on report download | Cross-incident report disclosure | Authorize each incident and report stage server-side. |
| Excessive AWS role permissions | Unauthorized report access or model invocation | Least privilege, scoped resources, role trust policy review, and CloudTrail monitoring. |
| Public Gotenberg endpoint | Resource exhaustion or document conversion abuse | Keep service on a private network, restrict callers, and set request/time limits. |
| Discord webhook compromise | Unauthorized messages or data leakage | Rotate secret, restrict channel permissions, minimize message content. |
| S3 object exposure | Sensitive incident report disclosure | Block public access, enforce encryption, scope IAM/bucket policy, and audit reads. |
| Workflow export leakage | Exposure of internal topology and operational metadata | Sanitize exports and inspect Git history before publication. |

## Data-handling principles

- Minimize incident data sent to external services.
- Do not send credentials or secrets to AI prompts or Discord.
- Treat AI output as an interpretation that must be checked against telemetry.
- Restrict report access by incident and analyst role.
- Keep audit history protected from unauthorized modification.
- Define retention and deletion policies for telemetry, reports, and workflow execution data.

## Residual risks

The dashboard webhook authentication and decision-handler integration, report-download authorization, and runtime IAM/S3 policies require verification. This document does not claim those risks have been eliminated.

# Security Policy

## Scope

JASMINE SOC is an engineering portfolio project. The public repository is not a supported managed service and does not imply production security certification.

## Reporting a vulnerability

Do not publish credentials, exploitable endpoint details, private incident data, or a working exploit in a public issue.

Use GitHub's private vulnerability reporting feature for this repository if it is enabled. If private reporting is unavailable, contact the repository maintainer through the contact method listed on the maintainer's GitHub profile and provide only the minimum information needed to reproduce the issue.

Do not include live secrets, raw endpoint telemetry, customer data, or personal information in the initial report.

## Supported handling

The maintainer will make a best-effort review of reports affecting this repository. No response-time or remediation SLA is promised.

## Secret exposure

If a credential or token is exposed:

1. Revoke or rotate it at the issuing service immediately.
2. Review access logs for possible misuse.
3. Remove the value from the working tree and Git history where appropriate.
4. Do not assume a later commit makes an exposed credential safe.
5. Reissue dependent integrations only after the old credential is invalidated.

## Safe deployment

Do not expose n8n webhooks, approval endpoints, report downloads, the n8n editor, or Gotenberg publicly without appropriate authentication, authorization, network restrictions, and monitoring. See the security and known-gaps documentation before deployment.

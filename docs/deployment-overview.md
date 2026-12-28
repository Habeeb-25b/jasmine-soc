# Deployment Overview

## Current deployment status

The EC2-hosted environment is being shut down/decommissioned. This repository should therefore be treated as an offline engineering portfolio, not as a currently running SOC service. The configuration below records the project's known deployment shape; it is not evidence that those services remain online.

Terminating EC2 does not automatically delete independent AWS resources such as EBS volumes/snapshots, S3 objects/buckets, IAM roles/policies, or Elastic IP allocations. Review each resource separately and preserve required reports/backups before deleting it. Rotate or revoke any credentials or webhook secrets that may have been exposed.

## Known deployment shape

The project environment discussed for JASMINE SOC includes:

- AWS region: Asia Pacific (Mumbai), `ap-south-1`.
- An Ubuntu EC2 host.
- Docker on the EC2 host.
- n8n running as a Dockerized workflow service.
- Wazuh monitoring components: Manager, Indexer, and Dashboard.
- Amazon Bedrock for AI-assisted investigation.
- Amazon S3 for generated report artifacts.
- Discord as an external notification service.

This page is an overview, not a reproducible deployment guide. It intentionally omits account IDs, public IP addresses, private hostnames, credentials, and unverified infrastructure details.

## Backup and recovery clarification

The project owner reports maintaining a separate EC2 instance for backup purposes. The repository does not currently document the backup contents, synchronization method, retention, restore procedure, or a successful recovery test. Treat this as reported backup infrastructure only; do not describe it as high availability, automatic failover, or proven disaster recovery.

## Logical deployment boundaries

1. **EC2 / Docker:** hosts the n8n workflow service.
2. **Wazuh environment:** supplies endpoint security monitoring and alert data. Do not assume Wazuh services share the n8n Docker host or network unless confirmed.
3. **Amazon Bedrock:** managed AWS service invoked through AWS APIs; it does not run inside the n8n Docker container.
4. **Amazon S3:** managed object storage for generated reports; it does not run inside the n8n Docker container.
5. **Discord:** external notification platform accessed through its webhook/API.

## Deployment verification checklist

- [ ] Confirm EC2 operating-system version and patch status.
- [ ] Confirm Docker and Docker Compose versions.
- [ ] Confirm n8n version, persistent storage, encryption key management, and backup procedure.
- [ ] Restrict inbound access to the EC2 host and n8n editor.
- [ ] Confirm the Wazuh alert transport and authentication.
- [ ] Confirm endpoint agent health and event collection.
- [ ] Confirm EC2 IAM role and least-privilege Bedrock permissions.
- [ ] Confirm the configured DeepSeek V3.2 Bedrock model identifier.
- [ ] Confirm whether Gotenberg is deployed and reachable only from trusted services.
- [ ] Confirm S3 bucket encryption, access policy, retention, and report retrieval controls.
- [ ] Confirm Discord webhook secret storage and notification redaction.
- [ ] Test workflow failure paths, retries, duplicate alerts, and human approval branches.
- [ ] Test backup restoration and incident-response procedures.

## Reproducibility

A complete deployment guide requires sanitized, current configuration details and tested commands. Do not copy live environment files, n8n credential data, AWS account identifiers, or webhook URLs into this public repository. Add exact deployment commands only after validating them against the deployed versions.


## Report-generation path

The documented report implementation uses HTML rendering, Gotenberg/Chromium for PDF conversion, Amazon S3 for report storage, and n8n Data Table metadata for report discovery:

1. Build report context in n8n.
2. Render report HTML.
3. Submit HTML to Gotenberg/Chromium for PDF conversion.
4. Store the resulting PDF in Amazon S3.
5. Persist report metadata for dashboard discovery.

The repository contains INITIAL and FINAL PDF samples and a FINAL report HTML Code-node snippet. It does not contain the full standalone INITIAL and FINAL workflow exports.

## Re-deployment requirements

A future deployment would need, at minimum:

- A supported host and pinned container images.
- Recreated n8n credentials and Data Tables.
- IAM least-privilege role configuration.
- Private network boundaries and authenticated ingress.
- Authenticated dashboard, approval, and report-download routes.
- Incident-level authorization for report retrieval.
- Rotated webhook/API credentials.
- Recreated Wazuh endpoint integrations and alert forwarding.
- Import and node-by-node validation of the sanitized workflow templates.
- End-to-end tests using synthetic alerts before activation.

See the [workflow catalogue](../workflows/WORKFLOW-CATALOGUE.md) for the evidence coverage and limits of each workflow component.

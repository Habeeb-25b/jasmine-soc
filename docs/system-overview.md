# JASMINE SOC — System Overview

## 1. Purpose

JASMINE SOC is an AI-assisted security operations investigation platform. It is intended to coordinate endpoint alert ingestion, evidence processing, investigation support, decision routing, analyst notification, and report generation.

The system is designed around a simple rule: an AI-generated explanation is not itself evidence. Findings should be checked against the telemetry and workflow validations available to the system.

## 2. Logical components

### Endpoint telemetry

A monitored Windows endpoint produces security telemetry through:

- Wazuh Agent
- Sysmon
- Windows Security Event Logs

The endpoint telemetry is collected by the Wazuh monitoring environment. Actual event coverage depends on agent configuration, enabled event channels, Sysmon configuration, and endpoint availability.

### Wazuh monitoring platform

The Wazuh environment includes the Manager, Indexer, and Dashboard roles. These components provide alert generation, event indexing, and analyst visibility. This document does not assume that all Wazuh services run inside the same Docker deployment as n8n.

### Workflow orchestration

n8n runs in Docker on an AWS EC2 Ubuntu host. It coordinates the alert-ingestion and investigation process. The primary workflow is named:

`Wazuh - Security Alert Ingestion`

The workflow's webhook/integration entry point has been referred to as `wazuh-alert-ingest`. Confirm the deployed trigger and authentication configuration before publishing an operational endpoint or workflow export.

### AI-assisted investigation

The production SOC model selected for this project is DeepSeek V3.2 accessed through Amazon Bedrock. The model supports investigation and report drafting. It is not the source of truth for endpoint events and should not independently authorize sensitive response actions.

Academic model experiments conducted separately from this SOC project are not part of the production SOC model configuration.

### Decision controls

The workflow routes cases using outcomes including `AUTO_HANDLE`, `INVESTIGATE`, and `HUMAN_APPROVAL`. These outcomes represent workflow decisions. The exact actions permitted in each branch must be documented from the deployed workflow, not inferred from the label.

### Notifications

Discord is used as an external notification channel through a webhook/API integration. It is intended for alert notifications, incident updates, investigation summaries, decision outcomes, approval requests, and report-availability notifications.

Discord is not the investigation database or decision engine. Do not publish webhook URLs, tokens, or sensitive raw telemetry in messages.

### Report generation and storage

The intended report flow is:

1. n8n assembles report content, including HTML where used.
2. Gotenberg with Chromium converts HTML to PDF when that integration is deployed.
3. n8n uploads the generated PDF to Amazon S3.
4. The workflow retains or distributes a report reference as appropriate.

The Gotenberg conversion and S3 upload steps must be checked against the current live workflow before being described as fully operational. S3 is described here as report-artifact storage, not as a repository for all raw endpoint evidence.

## 3. Trust boundaries

Keep these boundaries distinct in architecture diagrams and operational documentation:

- **Endpoint boundary:** Windows endpoint and local telemetry sources.
- **Monitoring boundary:** Wazuh services.
- **Orchestration boundary:** n8n and its Docker deployment on EC2.
- **AWS managed-service boundary:** Amazon Bedrock and Amazon S3.
- **External notification boundary:** Discord.
- **Analyst boundary:** the human review and approval interface.

Do not imply that Bedrock or S3 run inside the EC2 Docker network. Do not imply that Discord is inside the SOC data store.

## Deployment and backup status

The EC2-hosted deployment is being decommissioned. This repository describes the system as an offline portfolio architecture, not a currently running service.

The project owner reports a separate EC2 instance for backup purposes. The available repository evidence does not establish backup synchronization, recoverability, restore-test results, or automatic failover. The second instance must not be represented as a high-availability design without supporting evidence.

## 4. Evidence and decision principles

- Preserve the original alert and supporting evidence where the workflow permits.
- Distinguish observed facts from model-generated interpretation.
- Validate important claims before allowing them to influence routing.
- Treat missing telemetry as unknown, not as proof that an event did not occur.
- Keep human approval for actions designated as sensitive.
- Record the decision outcome and report reference for later review.

## 5. Items to verify before claiming production readiness

- Exact Wazuh-to-n8n transport and authentication method.
- Current n8n workflow version and branch behavior.
- Whether threat-intelligence providers are configured and which providers are used.
- Exact Bedrock model identifier and IAM permissions in the deployed AWS account.
- Whether Gotenberg is currently running and reachable from n8n.
- Whether PDF files are successfully uploaded to S3 and how access is controlled.
- Discord message redaction, channel permissions, and webhook secret handling.
- Retention, backup, monitoring, and recovery procedures.

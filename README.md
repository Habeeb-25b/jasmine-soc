# JASMINE SOC

**AI-Assisted Security Operations Investigation Platform**

Evidence-driven intelligence | Automated investigation | Human-controlled response

JASMINE SOC is a security operations project that brings together endpoint telemetry, alert processing, investigation workflows, AI-assisted analysis, controlled decision routing, and incident-report generation.

The platform is designed to help an analyst move from a security alert to a structured, evidence-linked investigation outcome. AI supports the investigation; deterministic checks and human approval remain important safeguards.

## Project principles

- **Evidence first:** conclusions should be traceable to available alert and endpoint evidence.
- **Human-controlled response:** AI-generated analysis does not automatically authorize every response action.
- **Deterministic safeguards:** workflow rules and validation steps constrain downstream decisions.
- **Separation of duties:** investigation, notification, report storage, and analyst review are distinct functions.
- **Credential hygiene:** cloud services should use IAM-based access where supported; secrets must not be committed to source control.

## Architecture diagram

![JASMINE SOC architecture](docs/architecture.png)

The diagram presents the platform's logical components and integrations. Refer to the deployment and integration notes below for component-specific status and caveats.

## Platform screenshots

### Wazuh Dashboard

![JASMINE SOC Wazuh Dashboard](docs/screenshots/wazuh-dashboard.png.JPG)

### Main SOC workflow — ingestion

![Main SOC workflow — ingestion overview](docs/screenshots/main-soc-01-ingestion.png)

![Main SOC workflow — ingestion detail](docs/screenshots/main-soc-1.1-ingestion.png)

### Main SOC workflow — investigation

![Main SOC workflow — investigation](docs/screenshots/main-soc-02-investigation.png)

### Main SOC workflow — decision routing

![Main SOC workflow — decision routing overview](docs/screenshots/main-soc-03-decision-routing.png)

![Main SOC workflow — decision routing detail 1](docs/screenshots/main-soc-03.1-decision-routing.png)

![Main SOC workflow — decision routing detail 2](docs/screenshots/main-soc-03.2-decision-routing.png)

![Main SOC workflow — decision routing detail 3](docs/screenshots/main-soc-03.3-decision-routing.png)

### Report-generation workflow

![Report generation — initial workflow](docs/screenshots/report-generation-initial.png)

![Report generation — final workflow](docs/screenshots/report-generation-final.png)

### Discord notification

![JASMINE SOC Discord notification](docs/screenshots/dicord_notification.jpg)

## High-level architecture

```text
Windows endpoint
  └─ Wazuh Agent + Sysmon + Windows Security Events
             │
             ▼
       Wazuh platform
             │ alert integration
             ▼
       n8n on Docker / EC2
  ┌──────────┼───────────────────────────────┐
  │          │               │               │
  ▼          ▼               ▼               ▼
Enrichment  Correlation   AI analysis     Decision controls
(if enabled)              Amazon Bedrock  and verification
                          DeepSeek V3.2
  │          │               │               │
  └──────────┴───────────────┴───────────────┘
                             │
                 ┌───────────┼────────────┐
                 ▼           ▼            ▼
             Analyst      Discord      Report workflow
             review       notices      HTML → PDF
                                          │
                                       Amazon S3
```

This is a logical overview, not a deployment manifest. Exact network boundaries, API paths, and the deployment state of individual integrations should be checked against the current environment before being treated as production facts.

## Technology overview

| Area | Technology / service | Role |
|---|---|---|
| Endpoint telemetry | Windows, Wazuh Agent, Sysmon, Windows Security Events | Collect endpoint security events |
| Security monitoring | Wazuh Manager, Indexer, Dashboard | Alerting, indexing, and security visibility |
| Workflow orchestration | n8n running in Docker on AWS EC2 | Coordinate ingestion and investigation workflows |
| AI investigation | Amazon Bedrock with DeepSeek V3.2 | Assist with analysis and report content |
| Notifications | Discord webhook/API integration | Deliver operational notifications to the team |
| Report conversion | Gotenberg / Chromium | Convert HTML report content to PDF where deployed |
| Report storage | Amazon S3 | Store generated report artifacts |
| Cloud access | AWS IAM role-based permissions | Authorize supported AWS API calls |

Threat-intelligence enrichment is conditional on the providers and API credentials actually configured in the deployment. No provider is assumed by this documentation.

## Workflow outcomes

The primary alert-ingestion workflow uses decision outcomes such as:

- `AUTO_HANDLE`
- `INVESTIGATE`
- `HUMAN_APPROVAL`

These are workflow routing labels. They should not be interpreted as proof that every alert is automatically remediated. Sensitive actions should remain subject to explicit authorization and the controls implemented in the workflow.

## Repository contents

- `docs/` — architecture, deployment, integration, and security documentation.
- `workflows/` — workflow documentation and safe export guidance.

Implementation exports, screenshots, and sample reports will be added only after they have been reviewed and sanitized. This repository intentionally does not contain credentials, live webhook URLs, raw endpoint telemetry, or unreviewed workflow exports.

## Security notice

Never commit:

- AWS access keys, session tokens, private keys, or credentials.
- Discord webhook URLs or bot tokens.
- n8n credentials, encryption keys, environment files, or unredacted workflow exports.
- Raw endpoint logs or incident reports containing personal, host, or network identifiers.
- Internal IP addresses, private hostnames, or other operational details unless deliberately sanitized for publication.

Use placeholders in examples and rotate any credential that is accidentally exposed.

## Project status and accuracy

This repository documents the known project design and technology choices. It is not a claim that every component shown is currently deployed, fully integrated, or production-hardened. Refer to the individual documentation pages for integration and deployment caveats. Update the documentation when the live workflow changes.

## Disclaimer

JASMINE SOC is a portfolio and engineering project. It is not a substitute for qualified security analysts, incident-response procedures, or organizational change-control requirements.

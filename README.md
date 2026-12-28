# JASMINE SOC

[![Validate public workflow artifacts](https://github.com/Habeeb-25b/jasmine-soc/actions/workflows/public-artifact-validation.yml/badge.svg)](https://github.com/Habeeb-25b/jasmine-soc/actions/workflows/public-artifact-validation.yml)

**AI-Assisted Security Operations Investigation Platform**

Evidence-driven intelligence | Automated investigation | Human-controlled response

JASMINE SOC is a security operations engineering project that connects endpoint telemetry, Wazuh alerting, n8n orchestration, AI-assisted investigation, deterministic validation, analyst review, notifications, and incident-report generation.

The objective is to help an analyst move from an alert to a structured, traceable investigation outcome. AI assists analysis; it is not the source of truth and does not independently authorize sensitive response actions.

## Project principles

- **Evidence first:** findings should be traceable to available alert and endpoint evidence.
- **Human-controlled response:** AI-generated analysis is not authorization.
- **Deterministic safeguards:** workflow validation constrains downstream decisions.
- **Separation of duties:** investigation, notification, report storage, and analyst review are distinct functions.
- **Honest uncertainty:** missing telemetry is not proof that an event did not occur.
- **Credential hygiene:** secrets and unredacted operational data do not belong in source control.

## Architecture

```mermaid
flowchart LR
  subgraph EP["Endpoint trust boundary"]
    WIN["Windows endpoint\nWazuh Agent · Sysmon · Security Events"]
  end
  subgraph WZ["Monitoring trust boundary"]
    WAZ["Wazuh Manager · Indexer · Dashboard"]
  end
  subgraph ORCH["Orchestration trust boundary"]
    N8N["n8n in Docker on AWS EC2"]
    GOT["Gotenberg / Chromium\n(report conversion; placement/isolation to verify)"]
    N8N -->|"HTML for PDF conversion"| GOT
    GOT -->|"PDF returned to workflow"| N8N
  end
  subgraph AWS["AWS managed-service boundary"]
    BR["Amazon Bedrock\nDeepSeek V3.2"]
    S3["Amazon S3\nReport artifacts"]
  end
  subgraph EXT["External service boundary"]
    DIS["Discord notifications"]
  end
  subgraph HUMAN["Analyst boundary"]
    AN["Analyst dashboard\nHuman review / approval"]
  end
  WIN -->|"Endpoint telemetry"| WAZ
  WAZ -->|"Alert transport\n(details not inferred)"| N8N
  N8N -->|"Model invocation"| BR
  N8N -->|"Generated PDF upload"| S3
  N8N -->|"Notifications"| DIS
  N8N -->|"Review / approval interface"| AN
  AN -->|"Decision"| N8N
```

**Diagram notes:** Wazuh is shown as a separate monitoring trust boundary. The repository does not establish that Wazuh shares the n8n Docker host or network. Bedrock and S3 are AWS managed services, not containers on the EC2 host. Discord is external. Gotenberg is shown as a report-conversion dependency; its deployment placement and network isolation are not established by the published evidence. The project owner also reports a separate EC2 backup instance, but backup restoration and failover have not been demonstrated; it is not represented as a high-availability cluster.



### Original architecture diagram

The original project architecture illustration is retained below as a historical visual reference. Where it differs from the updated trust-boundary diagram above, use the updated diagram and current deployment documentation as the authoritative description.

![Original JASMINE SOC architecture diagram](docs/architecture.png)

The diagram is a logical trust-boundary view, not a verified network topology. The EC2 deployment is being decommissioned; this is an offline portfolio architecture, not a currently running service. See [deployment boundaries](docs/deployment-overview.md), [integrations](docs/integrations.md), and [known limitations](docs/validation-and-known-gaps.md) before treating every component as production-hardened.

## Demonstrated platform screenshots

### Wazuh Dashboard
![Wazuh Dashboard](docs/screenshots/wazuh-dashboard.png.JPG)

### Main SOC workflow — selected screenshots

The repository includes six screenshots covering the Main SOC workflow's ingestion, investigation, and decision-routing stages. The decision-routing stage is shown across its overview and three subsections. These are selected workflow views, not a substitute for the full workflow reference.

![Main SOC workflow — ingestion overview.](docs/screenshots/main-soc-01-ingestion.png)

![Main SOC workflow — investigation stage.](docs/screenshots/main-soc-02-investigation.png)

![Main SOC workflow — decision-routing overview.](docs/screenshots/main-soc-03-decision-routing.png)

![Main SOC workflow — decision-routing section 3.1.](docs/screenshots/main-soc-03.1-decision-routing.png)

![Main SOC workflow — decision-routing section 3.2.](docs/screenshots/main-soc-03.2-decision-routing.png)

![Main SOC workflow — decision-routing section 3.3.](docs/screenshots/main-soc-03.3-decision-routing.png)

### Report generation
![Initial report workflow](docs/screenshots/report-generation-initial.png)
![Final report workflow](docs/screenshots/report-generation-final.png)

### Discord notification
![Discord notification](docs/screenshots/dicord_notification.jpg)

### Analyst dashboard evidence

The following screenshots show the dashboard views captured during the project. They are retained in the evidence-upload folder.

![Dashboard screenshot 1](evidence-upload/dashboard/dashboard-01.png)
![Dashboard screenshot 2](evidence-upload/dashboard/dashboard-02.png)
![Dashboard screenshot 3](evidence-upload/dashboard/dashboard-03.png)
![Dashboard screenshot 4](evidence-upload/dashboard/dashboard-04.png)
![Dashboard screenshot 5](evidence-upload/dashboard/dashboard-05.png)
![Dashboard screenshot 6](evidence-upload/dashboard/dashboard-06.png)

## Generated incident reports

The repository includes the two report artifacts captured for the demonstrated incident:

- [INITIAL incident report (PDF)](evidence-upload/reports/JASMINE-SOC-INITIAL-INC-1798460536.15153720.pdf) — the initial investigation report generated during incident processing.
- [FINAL incident report (PDF)](evidence-upload/reports/JASMINE-SOC-FINAL-INC-1798460536.15153720.pdf) — the final report artifact generated for the same incident.

These files are included as project evidence, not as proof that the report pipeline is currently running. Review every page for personal data, host identifiers, internal addresses, tokens, and other operational details before keeping the PDFs public. See the [report evidence index](evidence-upload/reports/README.md) and [report lifecycle documentation](docs/report-lifecycle.md).

### Discord alert evidence

![Discord alert screenshot](evidence-upload/discord/discord-alert.png)

The evidence screenshots may contain operational identifiers or incident details. Review and redact them before wider redistribution. See the [uploaded evidence index](evidence-upload/README.md) and [screenshot index](docs/screenshots/README.md) for the image inventory.

## High-level data flow

```text
Windows endpoint
  └─ Wazuh Agent + Sysmon + Windows Security Events
                    |
                    v
          Wazuh monitoring platform
                    |
             alert integration
                    v
       n8n workflow service (Docker / EC2)
          |          |            |
          |          |            +--> Discord notifications
          |          |
          |          +--> Amazon Bedrock / DeepSeek V3.2
          |
          +--> normalization, enrichment, correlation,
               evidence checks and decision routing
                         |
              +----------+-----------+
              |                      |
              v                      v
        Analyst review        Report generation
                                  HTML → PDF
                                      |
                                  Amazon S3
```

This is a logical flow, not a network or deployment manifest. Wazuh, n8n, Bedrock, S3, Gotenberg, Discord, and the analyst interface have separate trust boundaries.

## Technology overview

| Area | Technology | Role |
|---|---|---|
| Endpoint telemetry | Windows, Wazuh Agent, Sysmon, Windows Security Events | Endpoint event collection |
| Security monitoring | Wazuh Manager, Indexer, Dashboard | Alerting, indexing, visibility |
| Orchestration | n8n in Docker on AWS EC2 | Workflow execution |
| AI investigation | Amazon Bedrock — DeepSeek V3.2 | Investigation assistance and report content |
| Enrichment | VirusTotal file-hash lookup in the reviewed ingestion workflow | Conditional hash reputation lookup |
| Report conversion | Gotenberg / Chromium | HTML-to-PDF conversion |
| Report storage | Amazon S3 | Generated report artifacts |
| Notifications | Discord webhook/API | Operational notifications |
| Cloud identity | AWS IAM Assume Role | AWS service access |

Threat-intelligence coverage is conditional on the configured provider and available indicator. A lookup result is not proof that a file is safe or malicious.

## Workflow outcomes

The main ingestion workflow includes routing labels such as `AUTO_HANDLE`, `INVESTIGATE`, and `HUMAN_APPROVAL`. These are workflow outcomes, not proof that a remediation action executed. The project distinguishes investigation, analyst authorization, and response execution.

## Documentation

- [System overview](docs/system-overview.md)
- [Workflow catalog and export policy](workflows/README.md)
- [Detailed workflow catalogue and recovery notes](workflows/WORKFLOW-CATALOGUE.md)
- [Deployment overview](docs/deployment-overview.md)
- [Sanitized workflow exports](workflows/exports/README.md)
- [n8n Code-node snippets](workflows/snippets/README.md)
- [Report lifecycle](docs/report-lifecycle.md)
- [Analyst dashboard and approval API](docs/analyst-dashboard.md)
- [Integrations](docs/integrations.md)
- [Deployment overview](docs/deployment-overview.md)
- [Security controls and trust boundaries](docs/security-controls.md)
- [Threat model](docs/threat-model.md)
- [Validation findings and known gaps](docs/validation-and-known-gaps.md)
- [Verification checklist](docs/testing-checklist.md)
- [Screenshots](docs/screenshots/README.md)
- [Future roadmap: AI-assisted low-severity alert handling](docs/future-roadmap.md)
- [Public release checklist](docs/release-checklist.md)
- [Security policy](SECURITY.md)
- [Contribution guidelines](CONTRIBUTING.md)

## Repository structure

```text
.
├── README.md
├── SECURITY.md
├── CONTRIBUTING.md
├── docs/
│   ├── system-overview.md
│   ├── deployment-overview.md
│   ├── integrations.md
│   ├── security-controls.md
│   ├── report-lifecycle.md
│   ├── analyst-dashboard.md
│   ├── threat-model.md
│   ├── validation-and-known-gaps.md
│   ├── testing-checklist.md
│   ├── release-checklist.md
│   └── screenshots/
├── .github/
│   └── workflows/
│       └── public-artifact-validation.yml
└── workflows/
    ├── README.md
    ├── exports/
    │   ├── README.md
    │   ├── wazuh-alert-ingestion.sanitized.json
    │   └── analyst-approval-dashboard-api.sanitized.json
    └── snippets/
        ├── README.md
        └── final-report-html-generator.js
```

## Security and publication policy

This public repository excludes raw production n8n exports. It includes two inactive, sanitized reference exports; they are templates, not ready-to-run deployments. Review [the export notes](workflows/exports/README.md) before importing them. Do not commit AWS keys, role/session credentials, Discord webhook URLs, n8n credential references, encryption keys, raw telemetry, incident PDFs, private hostnames, internal IPs, or operational IDs.

If a credential was exposed, revoke or rotate it. Removing it from a later commit does not invalidate the old copy in Git history.

## Security controls and testing configuration

The project architecture includes the following access and operational controls:

- **Webhook authentication:** Authentication is implemented for the webhook endpoints. It was disabled in the controlled workflow-testing configuration so the workflows could be exercised during development. This testing configuration should not be interpreted as the intended secured configuration.
- **Dashboard access:** The analyst dashboard is protected by login credentials.
- **Discord access:** The Discord server is private and access is restricted to invited members. Private server membership is an additional access boundary, not a replacement for authorization checks in the application.
- **Backup infrastructure:** A separate EC2 instance is maintained for backup purposes. Its existence does not by itself establish high availability or prove that restoration has been tested.
- **Testing scope:** Some controls were intentionally not enabled during workflow testing. The presence of a control in the intended architecture is distinct from independently validating its enforcement, configuration, and failure behavior.

Accordingly, screenshots, workflow tests, and sanitized exports should not be read as proof that every security control was enabled or penetration-tested in the test environment. Production/deployment configuration and test configuration must be assessed separately.

## Future roadmap

The next planned enhancement is **AI-assisted low-severity alert triage and handling**. This is a future development objective, not a capability claimed as currently implemented.

Planned stages:

1. **Triage first:** classify low-severity alerts using alert context, endpoint evidence, asset criticality, and available enrichment.
2. **Evidence and confidence gates:** require traceable supporting evidence, deterministic policy checks, and explicit confidence thresholds. Missing or conflicting telemetry must not be treated as proof of safety.
3. **Constrained handling:** initially recommend actions rather than execute them. Any later automatic handling must be limited to explicitly allowlisted, reversible, low-impact actions.
4. **Escalation:** route uncertain, conflicting, high-impact, or policy-sensitive alerts to an analyst.
5. **Auditability:** record the alert, evidence, model/policy version, decision rationale, action taken (if any), and outcome.
6. **Evaluation before rollout:** test false-negative and false-positive rates against a labelled dataset, run in shadow mode, and require analyst approval before enabling automated handling.

The design principle is **AI may reduce repetitive analyst workload, but it must not bypass deterministic safeguards, evidence requirements, or human approval for consequential response actions**.

## Deployment status

The AWS EC2 deployment is being shut down/decommissioned. Treat JASMINE SOC as an offline portfolio project unless a future deployment is explicitly documented and tested. The public repository preserves selected documentation, screenshots, and sanitized reference workflow artifacts; it does not provide a running service or prove current end-to-end availability.

Stopping or terminating EC2 does not automatically remove separately stored resources. Before closing the AWS environment, independently review and remove any resources you no longer need, including EBS volumes and snapshots, S3 report objects/buckets, IAM roles and policies, security groups, Elastic IPs, and stored credentials or webhook secrets. Preserve any evidence or backups you intend to keep before deletion.

## Project status

The public documentation and artifact-validation workflow are published. The repository is a technical portfolio and engineering record, not a claim of independent security certification or production readiness. Only two complete sanitized workflow exports are included; INITIAL, FINAL, and Discord full workflow exports remain unpublished because their complete source JSON was not available for a fresh security review in the publication workspace. The FINAL report HTML Code-node snippet is not a substitute for the full workflow. Authentication and access controls are part of the intended deployment configuration; selected controls were disabled for controlled workflow testing. Their enforcement and end-to-end behavior were not independently security-tested as part of the published evidence. See [known gaps](docs/validation-and-known-gaps.md) and the [release checklist](docs/release-checklist.md).

## Disclaimer

JASMINE SOC is an analyst-assistance project. It does not replace qualified security analysts, incident-response procedures, or organizational change control.

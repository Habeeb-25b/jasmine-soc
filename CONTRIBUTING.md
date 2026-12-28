# Contributing

Contributions that improve correctness, security, reproducibility, and documentation are welcome.

## Before opening a change

- Read the [system overview](docs/system-overview.md), [security controls](docs/security-controls.md), and [known gaps](docs/validation-and-known-gaps.md).
- Keep claims aligned with the supplied implementation evidence.
- Distinguish observed-in-export, configured, end-to-end tested, and production-hardened behavior.
- Do not describe AI output as ground truth or analyst approval as proof of response execution.

## Workflow exports

- Never submit a raw production n8n export.
- Use an inactive, sanitized copy.
- Remove credentials, credential references where environment-specific, pinned data, webhook tokens, internal URLs, account identifiers, private IPs, hostnames, and real incident data.
- Preserve node and connection structure unless the change explicitly documents why it changes.
- Validate JSON syntax and import the template into a non-production n8n instance.
- Record node counts, connection counts, required placeholders, and known gaps.

## Screenshots and sample data

- Use screenshots captured from the real project.
- Redact secrets, webhook URLs, tokens, internal addresses, host identifiers, incident identifiers, and personal information.
- Use synthetic fixtures for examples; never publish raw incident telemetry or customer data.

## Pull requests

Include:
1. The problem being addressed.
2. The exact files changed.
3. Validation performed and its result.
4. Any behavior that remains untested.
5. Security or compatibility implications.

Keep changes focused. Do not include unrelated formatting changes or production configuration.

# Future Roadmap

## AI-assisted low-severity alert triage and handling

**Status:** Planned; not implemented or validated in the published project.

### Objective

Reduce repetitive SOC analyst workload by using AI to help prioritize and process clearly low-risk alerts while preserving evidence traceability, deterministic controls, and analyst oversight.

### Proposed implementation phases

1. **Baseline and scope**
   - Define which Wazuh alert classes are eligible for low-severity triage.
   - Exclude privileged-account activity, security-control changes, suspected compromise, high-impact assets, and alerts with incomplete or conflicting evidence from automatic handling.
   - Establish a labelled evaluation dataset and baseline analyst outcomes.

2. **AI-assisted triage**
   - Summarize alert context and related endpoint evidence.
   - Recommend a severity/priority assessment and explain the supporting evidence.
   - Return structured output with uncertainty and evidence references.
   - Treat model output as a recommendation, not an authoritative security fact.

3. **Deterministic policy gates**
   - Validate required fields, evidence availability, allowlisted alert types, asset criticality, and confidence thresholds.
   - Fail closed when evidence is missing, conflicting, or malformed.
   - Route out-of-scope alerts to analyst review.

4. **Shadow-mode evaluation**
   - Compare AI recommendations with analyst decisions without taking automated action.
   - Measure false negatives, false positives, escalation rates, and analyst override rates.
   - Review representative failures before expanding scope.

5. **Constrained automatic handling**
   - Consider only explicitly allowlisted, reversible, low-impact actions after evaluation and approval.
   - Keep containment, account disabling, deletion, isolation, and other consequential actions behind human authorization unless a separately approved response policy explicitly permits them.
   - Provide rollback and failure handling.

6. **Audit and monitoring**
   - Record alert identifiers, evidence references, model and policy versions, recommendation, gate results, action, outcome, and analyst override.
   - Monitor drift and periodically revalidate performance.
   - Provide a kill switch to disable automated handling.

### Acceptance criteria

- No automatic action when required evidence is missing or contradictory.
- Every recommendation is traceable to source evidence.
- Every automatic action is allowlisted, logged, and reversible.
- High-impact or uncertain cases are escalated.
- Shadow-mode evaluation meets predefined, documented safety thresholds before activation.
- Human analysts retain authority over consequential response actions.

### Current limitation

This roadmap describes future work only. It does not claim that autonomous low-severity alert handling is present in the current repository or that it has been tested in production.

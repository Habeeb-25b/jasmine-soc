
const input = $input.first()?.json;

if (!input || typeof input !== 'object') {
  throw new Error('No report data received from Build Final Incident Report.');
}

// --------------------------------------------------
// 1. READ THE ACTUAL BUILD FINAL INCIDENT REPORT DATA
// --------------------------------------------------

const root = input.report && typeof input.report === 'object'
  ? input.report
  : input;

const incident = root.incident || {};

function parseJson(value, fallback = {}) {
  if (!value) return fallback;
  if (typeof value === 'object') return value;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

const investigation =
  root.investigation ||
  parseJson(incident.investigation_report_json, {});

const overview = investigation.incident_overview || incident;

if (!overview.incident_id && !root.incident_id) {
  throw new Error(
    'Incident identity is missing. Check Build Final Incident Report output.'
  );
}

const incidentId =
  root.incident_id ||
  overview.incident_id ||
  incident.incident_id ||
  'UNKNOWN';

const aiAnalysis =
  root.ai_analysis ||
  parseJson(incident.ai_analysis_json, {});

const ai = aiAnalysis.output || aiAnalysis;

const aiGuardrails =
  root.ai_guardrails ||
  parseJson(incident.ai_guardrails_json, {});

const evidenceVerification =
  root.evidence_verification ||
  parseJson(incident.evidence_verification_json, {});

const approval =
  root.approval ||
  (Array.isArray(root.all_approval_records)
    ? root.all_approval_records[0]
    : {}) ||
  {};

const approvalRecords = Array.isArray(root.all_approval_records)
  ? root.all_approval_records
  : (Object.keys(approval).length ? [approval] : []);

const auditHistory = Array.isArray(root.approval_audit_history)
  ? root.approval_audit_history
  : [];

const responseExecution = root.response_execution || {
  status: 'NOT_YET_SUPPLIED',
  details: 'Actual response execution information has not been provided to this report workflow.'
};

const alertInvestigations = Array.isArray(investigation.alert_investigations)
  ? investigation.alert_investigations
  : [];

const primaryAlert = alertInvestigations[0] || {};
const alertInvestigation = primaryAlert.investigation || {};
const process = alertInvestigation.process || {};
const parentProcess = alertInvestigation.parent_process || {};
const windowsContext = alertInvestigation.windows_context || {};
const network = alertInvestigation.network || {};
const threatIntel = primaryAlert.threat_intelligence || {};
const virusTotal = primaryAlert.virustotal || {};

const timeline = Array.isArray(investigation.timeline)
  ? investigation.timeline
  : parseJson(incident.timeline_json, []);

const generatedAt = new Date().toISOString();

const analystDecision = String(
  root.analyst_decision ||
  approval.analyst_decision ||
  ''
).toUpperCase();

const approvalStatus = String(
  root.approval_status ||
  approval.approval_status ||
  root.final_outcome ||
  'NOT_RECORDED'
).toUpperCase();

const finalOutcome = String(
  root.final_outcome ||
  approvalStatus
).toUpperCase();

const originalDecision =
  incident.decision_status || 'NOT_RECORDED';

const originalResponseStatus =
  incident.response_status || 'NOT_RECORDED';

const analystIdentity =
  approval.analyst_identity || 'Not recorded';

const analystComments =
  approval.analyst_comments ||
  approval.rejection_reason ||
  'No comments recorded';

// Correct only the known display-format defect; do not mutate stored records.
function formatApprovalRequestId(value) {
  if (!value) return 'Not recorded';
  return String(value).replace(/^(APPROVAL-)INC(?=\d)/i, '$1INC-');
}

const approvalRequestId = formatApprovalRequestId(
  approval.approval_request_id || root.approval_request_id
);

const investigationStatus =
  investigation.investigation_status || 'NOT_SUPPLIED';

const responseExecutionStatus =
  responseExecution.status || 'NOT_YET_SUPPLIED';

const rejectionReason =
  approval.rejection_reason ||
  auditHistory.find(row => row.rejection_reason)?.rejection_reason ||
  'Not separately recorded';

const severity =
  overview.severity ??
  primaryAlert.rule_level ??
  'Not available';

const hostname =
  overview.hostname ||
  incident.hostname ||
  'Not available';

const agentId =
  overview.agent_id ||
  incident.agent_id ||
  'Not available';

const firstSeen =
  overview.first_seen ||
  incident.first_seen ||
  'Not available';

const lastSeen =
  overview.last_seen ||
  incident.last_seen ||
  'Not available';

// --------------------------------------------------
// 2. SAFE FORMATTING HELPERS
// --------------------------------------------------

function esc(value) {
  if (value === null || value === undefined || value === '') {
    return 'Not available';
  }

  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function display(value) {
  if (value === null || value === undefined || value === '') {
    return 'Not available';
  }

  if (typeof value === 'object') {
    return JSON.stringify(value);
  }

  return String(value);
}

function badge(value) {
  const status = String(value || 'NOT_RECORDED').toUpperCase();

  let cls = 'neutral';

  if (['PASS', 'APPROVED', 'APPROVE', 'BENIGN'].includes(status)) {
    cls = 'good';
  } else if (
    ['FAIL', 'REJECTED', 'REJECT', 'ESCALATE', 'MALICIOUS'].includes(status)
  ) {
    cls = 'bad';
  } else if (
    ['REVIEW', 'INVESTIGATE', 'PENDING', 'PENDING_INVESTIGATION'].includes(status)
  ) {
    cls = 'review';
  }

  return `<span class="badge ${cls}">${esc(status)}</span>`;
}

function field(label, value) {
  return `
    <div class="field">
      <div class="field-label">${esc(label)}</div>
      <div class="field-value">${esc(display(value))}</div>
    </div>`;
}

function section(number, title, content) {
  return `
    <section class="report-section">
      <h2><span class="section-number">${number}</span>${esc(title)}</h2>
      ${content}
    </section>`;
}

function list(items, emptyText = 'No information recorded.') {
  if (!Array.isArray(items) || items.length === 0) {
    return `<p class="muted">${esc(emptyText)}</p>`;
  }

  return `
    <ul>
      ${items.map(item => `<li>${esc(display(item))}</li>`).join('')}
    </ul>`;
}

function checkTable(checks) {
  if (!Array.isArray(checks) || checks.length === 0) {
    return '<p class="muted">No individual checks were supplied.</p>';
  }

  return `
    <table>
      <thead>
        <tr>
          <th>Validation check</th>
          <th>Status</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
        ${checks.map(check => `
          <tr>
            <td>${esc(check.name)}</td>
            <td>${badge(check.status)}</td>
            <td>${esc(check.details)}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>`;
}

function grid(content) {
  return `<div class="field-grid">${content}</div>`;
}

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

// --------------------------------------------------
// 3. EVIDENCE AND CONTEXTUAL EVENT SELECTION
// --------------------------------------------------

const observedEvidence = safeArray(
  alertInvestigation.observed_evidence
);

const missingEvidence = safeArray(
  alertInvestigation.missing_evidence
);

const recommendations = safeArray(
  ai.recommended_investigation_steps
).length
  ? safeArray(ai.recommended_investigation_steps)
  : safeArray(investigation.recommended_actions);

const evidenceClaims = safeArray(ai.evidence_supported_claims);
const aiEvidenceGaps = safeArray(ai.evidence_gaps);
const mitreTechniques = safeArray(ai.mitre_techniques);

const logonId = String(windowsContext.logon_id || '').toLowerCase();

const contextualEvents = timeline.filter(event => {
  if (!logonId) return false;

  const details = event.event_details || {};

  const subjectLogonId = String(
    details.subjectLogonId || ''
  ).toLowerCase();

  const targetLogonId = String(
    details.targetLogonId || ''
  ).toLowerCase();

  return subjectLogonId === logonId ||
         targetLogonId === logonId;
});

// Limit displayed context to prevent oversized reports.
const displayedContext = contextualEvents.slice(0, 8);

const indexerSummary =
  investigation.indexer_evidence_summary || {};

const evidenceSources =
  investigation.evidence_sources || {};

const correlation =
  investigation.correlation || {};

const historyMerge =
  investigation.history_merge || {};

const evidenceSummary =
  evidenceVerification.evidence_summary ||
  investigation.evidence_summary ||
  {};

// --------------------------------------------------
// 4. BUILD THE REPORT SECTIONS
// --------------------------------------------------

// SECTION 1: DECISION SUMMARY

const decisionSummary = `
  <div class="decision-box">
    ${grid(
      field('Analyst authorization outcome', finalOutcome) +
      field('Analyst decision', analystDecision || 'Not recorded') +
      field('Approval status', approvalStatus) +
      field('Investigation status', investigationStatus) +
      field('Original deterministic decision', originalDecision) +
      field('Original response status', originalResponseStatus) +
      field('AI classification (assessment only)', ai.classification || 'Not supplied') +
      field('AI confidence', ai.confidence !== undefined
        ? `${ai.confidence}%`
        : 'Not supplied') +
      field('Human review required', ai.human_review_required ?? 'Not supplied')
    )}
  </div>
  <p class="notice">
    These fields represent different workflow states. Analyst approval records
    authorization only; it does not automatically close the investigation,
    replace the original deterministic decision, prove the activity benign,
    or establish that a response action was executed. The investigation may
    therefore remain pending after an approval decision.
  </p>`;

// SECTION 2: INCIDENT OVERVIEW

const incidentOverview = `
  ${grid(
    field('Incident ID', incidentId) +
    field('Hostname', hostname) +
    field('Agent ID', agentId) +
    field('Severity', severity) +
    field('First seen', firstSeen) +
    field('Last seen', lastSeen) +
    field('Alert count', overview.alert_count ?? incident.alert_count) +
    field('Alert IDs', overview.alert_ids ?? incident.alert_ids) +
    field('Correlation status', correlation.status || incident.correlation_status)
  )}`;

// SECTION 3: PRIMARY ALERT AND EXECUTION EVIDENCE

const alertDetails = `
  ${grid(
    field('Alert ID', primaryAlert.alert_id || incident.alert_ids) +
    field('Rule ID', primaryAlert.rule_id) +
    field('Rule description', primaryAlert.rule_description) +
    field('Event timestamp', primaryAlert.event_timestamp) +
    field('Activity', primaryAlert.activity) +
    field('Process image', process.image) +
    field('Command line', process.command_line) +
    field('Process ID', process.process_id) +
    field('Executing user', process.user) +
    field('Parent process', parentProcess.image) +
    field('Parent process ID', parentProcess.process_id) +
    field('Parent command line', parentProcess.command_line) +
    field('SHA256', process.hashes) +
    field('Windows event ID', windowsContext.event_id) +
    field('Logon ID', windowsContext.logon_id) +
    field('Integrity level', windowsContext.integrity_level)
  )}
  <h3>Network fields recorded in the primary alert</h3>
  ${grid(
    field('Source IP', network.source_ip) +
    field('Destination IP', network.destination_ip) +
    field('Destination port', network.destination_port) +
    field('Protocol', network.protocol)
  )}
  <h3>Original observed evidence</h3>
  ${list(observedEvidence)}
  <h3>Evidence gaps recorded during investigation</h3>
  ${list(missingEvidence)}`;

// SECTION 4: CORRELATION AND CONTEXTUAL EVIDENCE

const contextualRows = displayedContext.map(event => {
  const details = event.event_details || {};

  return `
    <tr>
      <td>${esc(event.event_timestamp)}</td>
      <td>${esc(event.event_id)}</td>
      <td>${esc(event.process_name || event.rule_description)}</td>
      <td>${esc(event.user || details.targetUserName || details.subjectUserName)}</td>
      <td>${esc(event.evidence_id)}</td>
    </tr>`;
}).join('');

const correlationSection = `
  ${grid(
    field('Correlation status', correlation.status) +
    field('Correlation window (minutes)', correlation.window_minutes) +
    field('Strong evidence links', correlation.strong_evidence_links) +
    field('Moderate evidence links', correlation.moderate_evidence_links) +
    field('Host/time-only relationships', correlation.host_time_only_links) +
    field('Total timeline events', timeline.length) +
    field('Wazuh alert events', evidenceSources.wazuh_alert_events) +
    field('Indexer contextual events', evidenceSources.wazuh_indexer_events)
  )}
  <p>${esc(correlation.reason || 'No correlation explanation supplied.')}</p>
  <h3>Selected contextual events</h3>
  <p class="muted">
    ${contextualEvents.length} contextual events matched the primary
    investigation Logon ID ${esc(windowsContext.logon_id || 'not supplied')}.
    ${displayedContext.length} are displayed below. These are contextual
    records and do not, by themselves, prove causation or malicious activity.
  </p>
  ${displayedContext.length
    ? `<table>
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>Event ID</th>
            <th>Process / event</th>
            <th>User</th>
            <th>Evidence ID</th>
          </tr>
        </thead>
        <tbody>${contextualRows}</tbody>
      </table>`
    : '<p class="muted">No contextual events matched the primary logon ID, or no logon ID was supplied.</p>'}
  <h3>Indexer evidence integrity summary</h3>
  ${grid(
    field('Indexer evidence count', indexerSummary.evidence_count ??
      evidenceSummary.indexer_event_count) +
    field('Unique evidence IDs', evidenceSummary.unique_indexer_evidence_ids) +
    field('Invalid Indexer events', evidenceSummary.invalid_indexer_events) +
    field('Existing incident found in history', historyMerge.existing_incident_found) +
    field('Previous events', historyMerge.previous_event_count) +
    field('Merged events', historyMerge.merged_event_count)
  )}`;

// SECTION 5: THREAT INTELLIGENCE

const vtStats = virusTotal.detection_stats || {};

const threatSection = `
  ${grid(
    field('Threat intelligence status', threatIntel.status) +
    field('VirusTotal status', virusTotal.status) +
    field('File name', virusTotal.file_name) +
    field('SHA256', virusTotal.sha256 || process.hashes) +
    field('VirusTotal reputation', virusTotal.reputation) +
    field('Malicious detections', vtStats.malicious) +
    field('Suspicious detections', vtStats.suspicious) +
    field('Undetected engines', vtStats.undetected) +
    field('Harmless detections', vtStats.harmless) +
    field('Timeouts', vtStats.timeout)
  )}
  <p>${esc(virusTotal.assessment || 'No VirusTotal assessment supplied.')}</p>
  <p class="notice">
    Reputation and detection results are supporting intelligence only.
    Zero detections do not prove that a file or activity is safe.
    File signature and publisher authenticity are not claimed unless
    independently verified in the supplied evidence.
  </p>`;

// SECTION 6: AI ASSESSMENT

const claimsHtml = evidenceClaims.length
  ? `<div class="claim-list">
      ${evidenceClaims.map((claim, index) => {
        const claimText = String(claim.claim || '');
        const signatureOrPublisherClaim = /\b(signature|signed|publisher|authenticode|certificate)\b/i.test(claimText);
        return `
          <div class="claim">
            <strong>Claim ${index + 1}</strong>
            ${signatureOrPublisherClaim
              ? '<span class="claim-warning">UNVERIFIED SIGNATURE / PUBLISHER ASSERTION</span>'
              : ''}
            <p>${esc(claimText)}</p>
            <div class="muted">
              Evidence IDs: ${esc(safeArray(claim.evidence_ids).join(', ') || 'Not supplied')}
            </div>
          </div>`;
      }).join('')}
    </div>`
  : '<p class="muted">No evidence-supported claims supplied.</p>';

const aiSection = `
  ${grid(
    field('Classification', ai.classification) +
    field('Confidence', ai.confidence !== undefined
      ? `${ai.confidence}%`
      : 'Not supplied') +
    field('Human review required', ai.human_review_required) +
    field('AI guardrail status', aiGuardrails.status) +
    field('Evidence verification status', evidenceVerification.status)
  )}
  <h3>AI assessment (model-generated; not a verified conclusion)</h3>
  <p>${esc(ai.assessment || 'No AI assessment supplied.')}</p>
  <p class="notice">
    The report generator does not independently validate digital signatures,
    certificate chains, publisher identity, or file authenticity. Any such
    assertion in the AI narrative must be treated as unverified unless a
    separate signature-verification result and its evidence are supplied.
    Evidence IDs provide traceability but do not, by themselves, prove every
    interpretation made by the AI.
  </p>
  <h3>AI-provided evidence claims (review against cited evidence)</h3>
  ${claimsHtml}
  <h3>AI-identified evidence gaps</h3>
  ${list(aiEvidenceGaps)}
  <h3>MITRE ATT&CK techniques</h3>
  ${mitreTechniques.length
    ? `<table>
        <thead><tr><th>Technique</th><th>Name</th><th>Evidence IDs</th></tr></thead>
        <tbody>
          ${mitreTechniques.map(t => `
            <tr>
              <td>${esc(t.technique_id)}</td>
              <td>${esc(t.technique_name)}</td>
              <td>${esc(safeArray(t.evidence_ids).join(', '))}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>`
    : list(safeArray(alertInvestigation.mitre_techniques))}
  <h3>Validation cross-check</h3>
  <p>
    AI guardrail checks: ${esc(display(aiGuardrails.checks_passed))} passed,
    ${esc(display(aiGuardrails.checks_failed))} failed, and
    ${esc(display(aiGuardrails.checks_requiring_review))} requiring review.
    Evidence verification checks: ${esc(display(evidenceVerification.checks_passed))}
    passed, ${esc(display(evidenceVerification.checks_failed))} failed, and
    ${esc(display(evidenceVerification.checks_requiring_review))} requiring review.
  </p>
  <p class="muted">
    These counts are taken from the recorded validation outputs. A model-written
    comparison statement is not treated as a substitute for these independent
    validation results.
  </p>`;

// SECTION 7: AI OUTPUT GUARDRAILS

const aiGuardrailSection = `
  ${grid(
    field('Overall status', aiGuardrails.status) +
    field('Checks passed', aiGuardrails.checks_passed) +
    field('Checks failed', aiGuardrails.checks_failed) +
    field('Checks requiring review', aiGuardrails.checks_requiring_review) +
    field('Total checks', aiGuardrails.total_checks) +
    field('Validation type', aiGuardrails.validation_type)
  )}
  ${checkTable(aiGuardrails.checks)}
  <h3>Flagged claims</h3>
  ${list(aiGuardrails.flagged_claims, 'No flagged claims recorded.')}
  <p class="muted">
    ${esc(aiGuardrails.validation_scope || 'Validation scope not supplied.')}
  </p>`;

// SECTION 8: EVIDENCE VERIFICATION

const verificationSection = `
  ${grid(
    field('Overall status', evidenceVerification.status) +
    field('Checks passed', evidenceVerification.checks_passed) +
    field('Checks failed', evidenceVerification.checks_failed) +
    field('Checks requiring review', evidenceVerification.checks_requiring_review) +
    field('Total checks', evidenceVerification.total_checks) +
    field('Alert timeline count', evidenceSummary.alert_timeline_count) +
    field('Indexer event count', evidenceSummary.indexer_event_count) +
    field('Unique Indexer evidence IDs', evidenceSummary.unique_indexer_evidence_ids) +
    field('Invalid Indexer events', evidenceSummary.invalid_indexer_events)
  )}
  ${checkTable(evidenceVerification.checks)}
  <h3>Flagged claims</h3>
  ${list(evidenceVerification.flagged_claims, 'No flagged claims recorded.')}
  <p class="muted">
    ${esc(evidenceVerification.validation_scope || 'Validation scope not supplied.')}
  </p>`;

// SECTION 9: ANALYST DECISION AND AUDIT HISTORY

const approvalRows = approvalRecords.map(record => `
  <tr>
    <td>${esc(formatApprovalRequestId(record.approval_request_id))}</td>
    <td>${badge(record.analyst_decision || record.approval_status)}</td>
    <td>${esc(record.analyst_identity)}</td>
    <td>${esc(record.approved_at || record.rejected_at || record.updatedAt)}</td>
    <td>${esc(record.analyst_comments || record.rejection_reason)}</td>
  </tr>
`).join('');

const auditRows = auditHistory.map(record => `
  <tr>
    <td>${esc(record.audit_event)}</td>
    <td>${badge(record.approval_status || record.analyst_decision)}</td>
    <td>${esc(record.analyst_identity)}</td>
    <td>${esc(record.validated_at || record.recorded_at || record.createdAt)}</td>
    <td>${esc(record.analyst_comments || record.rejection_reason)}</td>
  </tr>
`).join('');

const analystSection = `
  ${grid(
    field('Approval request ID', approvalRequestId) +
    field('Final outcome', finalOutcome) +
    field('Analyst decision', analystDecision) +
    field('Approval status', approvalStatus) +
    field('Analyst identity', analystIdentity) +
    field('Analyst comments', analystComments) +
    field('Rejection reason', rejectionReason) +
    field('Approval created', approval.created_at) +
    field('Approved at', approval.approved_at) +
    field('Rejected at', approval.rejected_at)
  )}
  <h3>Approval records</h3>
  ${approvalRows
    ? `<table>
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Decision</th>
            <th>Analyst</th>
            <th>Decision time</th>
            <th>Comments / reason</th>
          </tr>
        </thead>
        <tbody>${approvalRows}</tbody>
      </table>`
    : '<p class="muted">No approval records supplied.</p>'}
  <h3>Approval audit history</h3>
  ${auditRows
    ? `<table>
        <thead>
          <tr>
            <th>Audit event</th>
            <th>Status</th>
            <th>Analyst</th>
            <th>Recorded time</th>
            <th>Comments / reason</th>
          </tr>
        </thead>
        <tbody>${auditRows}</tbody>
      </table>`
    : '<p class="muted">No approval audit history supplied.</p>'}`;

// SECTION 10: RESPONSE EXECUTION

const responseSection = `
  ${grid(
    field('Execution status', responseExecutionStatus) +
    field('Execution details', responseExecution.details) +
    field('Action name', responseExecution.action_name) +
    field('Action result', responseExecution.result) +
    field('Execution timestamp', responseExecution.executed_at)
  )}
  <p class="notice">
    This section reflects only execution information supplied to the report
    workflow. An approval or rejection record is not proof that containment,
    remediation, account disabling, or any other response action occurred.
  </p>`;

// SECTION 11: RECOMMENDED FOLLOW-UP

const followUpSection = `
  ${list(recommendations, 'No follow-up recommendations supplied.')}
  <h3>Investigation status (separate from analyst approval)</h3>
  <p>${badge(investigationStatus)}</p>
  <p>${esc(investigation.analyst_assessment || 'No separate analyst assessment supplied.')}</p>
  <p class="notice">
    An APPROVED request means the analyst authorized the requested decision
    within the approval workflow. It does not mean the investigation status
    automatically changed to CLOSED or RESOLVED.
  </p>`;

// SECTION 12: DATA VALIDATION AND REPORT LIMITATIONS

const validation = root.data_validation || {};

const validationSection = `
  ${grid(
    field('Incident record found', validation.incident_record_found) +
    field('Approval records found', validation.approval_records_found) +
    field('Audit records found', validation.audit_records_found) +
    field('Report stage', root.report_stage || 'FINAL') +
    field('Report version', root.report_version || '1.0') +
    field('Report generated', generatedAt)
  )}
  <h3>Important limitations</h3>
  <ul>
    <li>Correlation does not independently establish causation or malicious intent.</li>
    <li>Missing telemetry cannot be treated as proof that an activity did not occur.</li>
    <li>Threat intelligence results are supporting evidence, not conclusive proof.</li>
    <li>AI classification and confidence are model assessments, not independently verified facts.</li>
    <li>Digital signature, certificate, and publisher claims require separate verification evidence.</li>
    <li>Approval status, investigation status, and deterministic decision are distinct workflow states.</li>
    <li>Human approval or rejection does not establish that a response action was executed.</li>
  </ul>`;

// --------------------------------------------------
// 5. FINAL REPORT HTML
// --------------------------------------------------

const outcomeClass =
  ['APPROVED', 'APPROVE'].includes(finalOutcome) ? 'approved' :
  ['REJECTED', 'REJECT'].includes(finalOutcome) ? 'rejected' :
  'pending';

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>JASMINE SOC - Final Incident Report</title>
<style>
@page {
  size: A4;
  margin: 16mm 14mm;
}

* {
  box-sizing: border-box;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  color: #263445;
  font-size: 10px;
  line-height: 1.55;
  margin: 0;
}

.header {
  background: #10243a;
  color: #ffffff;
  padding: 27px 30px;
  border-radius: 7px;
  margin-bottom: 25px;
}

.brand {
  font-size: 25px;
  font-weight: 800;
  letter-spacing: 2px;
}

.subtitle {
  font-size: 9px;
  letter-spacing: 2px;
  color: #b9c9d9;
  margin-top: 3px;
}

.report-type {
  font-size: 18px;
  font-weight: bold;
  margin-top: 25px;
}

.report-meta {
  margin-top: 12px;
  color: #d5e0eb;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

.outcome {
  display: inline-block;
  margin-top: 17px;
  padding: 6px 13px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: .5px;
}

.approved {
  background: #d9f2e4;
  color: #17623b;
}

.rejected {
  background: #fce1e1;
  color: #982b2b;
}

.pending {
  background: #fff0ce;
  color: #875b00;
}

.report-section {
  margin: 0 0 23px;
  page-break-inside: auto;
}

h2 {
  font-size: 14px;
  color: #16324f;
  border-bottom: 1px solid #d9e2ec;
  padding-bottom: 8px;
  margin: 0 0 13px;
}

.section-number {
  display: inline-block;
  color: #72869a;
  margin-right: 9px;
}

h3 {
  font-size: 10.5px;
  color: #294967;
  margin: 17px 0 8px;
}

p {
  margin: 7px 0;
  overflow-wrap: anywhere;
}

.field-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  margin: 10px 0;
}

.field {
  border: 1px solid #e0e7ef;
  border-radius: 4px;
  padding: 8px 10px;
  min-width: 0;
  page-break-inside: avoid;
}

.field-label {
  color: #708196;
  font-size: 8px;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: .4px;
  margin-bottom: 4px;
}

.field-value {
  color: #263b51;
  font-size: 9px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.decision-box {
  border: 1px solid #d7e1eb;
  border-radius: 5px;
  padding: 12px;
  background: #f8fafc;
}

.notice {
  background: #f2f6fa;
  border-left: 3px solid #607d99;
  padding: 10px 12px;
  margin: 12px 0;
  color: #40556b;
}

.badge {
  display: inline-block;
  padding: 3px 7px;
  border-radius: 3px;
  font-size: 8px;
  font-weight: bold;
  white-space: nowrap;
}

.badge.good {
  background: #d9f2e4;
  color: #17623b;
}

.badge.bad {
  background: #fce1e1;
  color: #982b2b;
}

.badge.review {
  background: #fff0ce;
  color: #875b00;
}

.badge.neutral {
  background: #e8edf2;
  color: #526477;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin: 9px 0 15px;
  table-layout: fixed;
}

th {
  background: #edf2f7;
  color: #29445f;
  font-size: 8px;
  text-align: left;
  padding: 7px;
  border: 1px solid #dce4ec;
}

td {
  font-size: 8px;
  padding: 7px;
  border: 1px solid #e0e6ed;
  vertical-align: top;
  overflow-wrap: anywhere;
  word-break: break-word;
}

tr {
  page-break-inside: avoid;
}

ul {
  padding-left: 19px;
  margin: 7px 0 12px;
}

li {
  margin: 5px 0;
  overflow-wrap: anywhere;
}

.claim {
  border: 1px solid #e0e7ef;
  border-radius: 4px;
  padding: 9px 11px;
  margin: 8px 0;
  page-break-inside: avoid;
}

.claim strong {
  color: #294967;
}

.claim-warning {
  display: inline-block;
  margin-left: 7px;
  padding: 2px 5px;
  border-radius: 3px;
  background: #fff0ce;
  color: #875b00;
  font-size: 7px;
  font-weight: bold;
}

.muted {
  color: #718096;
  font-size: 8.5px;
}

.footer {
  margin-top: 30px;
  border-top: 1px solid #d9e2ec;
  padding-top: 12px;
  color: #728196;
  text-align: center;
  font-size: 8px;
}

@media print {
  .report-section {
    page-break-inside: auto;
  }

  .field,
  .claim,
  tr {
    page-break-inside: avoid;
  }
}
</style>
</head>

<body>

<div class="header">
  <div class="brand">JASMINE SOC</div>
  <div class="subtitle">AI-ASSISTED SECURITY OPERATIONS</div>

  <div class="report-type">FINAL INCIDENT REPORT</div>

  <div class="report-meta">
    Incident ID: ${esc(incidentId)}<br>
    Hostname: ${esc(hostname)}<br>
    Agent ID: ${esc(agentId)}<br>
    Generated: ${esc(generatedAt)}
  </div>

  <div class="outcome ${outcomeClass}">
    ${esc(finalOutcome)}
  </div>
</div>

${section('01', 'Decision Summary', decisionSummary)}
${section('02', 'Incident Overview', incidentOverview)}
${section('03', 'Primary Alert and Execution Evidence', alertDetails)}
${section('04', 'Correlation and Contextual Evidence', correlationSection)}
${section('05', 'Threat Intelligence', threatSection)}
${section('06', 'AI Assessment', aiSection)}
${section('07', 'AI Output Guardrails', aiGuardrailSection)}
${section('08', 'Evidence Verification', verificationSection)}
${section('09', 'Analyst Decision and Audit History', analystSection)}
${section('10', 'Response Execution Status', responseSection)}
${section('11', 'Recommended Follow-up', followUpSection)}
${section('12', 'Data Validation and Limitations', validationSection)}

<div class="footer">
  <strong>JASMINE SOC | SECURITY OPERATIONS</strong><br>
  FINAL Incident Report | Incident ${esc(incidentId)}<br>
  Generated from recorded Wazuh, investigation, AI validation,
  analyst decision and audit data.<br><br>
  This report preserves the distinction between investigation findings,
  analyst authorization and verified response execution.
</div>

</body>
</html>`;

// --------------------------------------------------
// 6. CREATE BINARY HTML FILE FOR GOTENBERG
// --------------------------------------------------

const safeIncidentId = String(incidentId).replace(/[^a-zA-Z0-9._-]/g, '-');

const fileName =
  root.report_file_name ||
  `JASMINE-SOC-FINAL-${safeIncidentId}.html`;

const binaryData = await this.helpers.prepareBinaryData(
  Buffer.from(html, 'utf8'),
  fileName,
  'text/html'
);

return [{
  json: {
    incident_id: incidentId,
    report_stage: 'FINAL',
    report_version: '1.0',
    report_file_name: fileName,
    generated_at: generatedAt,
    final_outcome: finalOutcome,
    analyst_decision: analystDecision,
    approval_status: approvalStatus,
    original_deterministic_decision: originalDecision,
    investigation_status: investigationStatus,
    response_execution_status: responseExecutionStatus,
    contextual_events_found: contextualEvents.length,
    contextual_events_displayed: displayedContext.length,
    html_generation_status: 'SUCCESS'
  },
  binary: {
    data: binaryData
  }
}];
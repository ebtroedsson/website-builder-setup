import "server-only";

/**
 * Automation stubs. In production these swap for a real ESP (e.g. Postmark,
 * SendGrid) and CRM/Slack webhook — logging keeps the demo self-contained
 * without external credentials.
 */

export function notifySalesTeam(subject: string, details: Record<string, unknown>) {
  console.log(`[sales-notification] ${subject}`, details);
}

export function sendApplicantConfirmation(email: string, subject: string, body: string) {
  console.log(`[applicant-email] to=${email} subject="${subject}"`, body);
}

export function tagLeadByIndustry(industry: string, leadId: string) {
  console.log(`[crm-tag] lead=${leadId} industry="${industry}"`);
}

export function assignPipelineStage(leadId: string, stage: string) {
  console.log(`[crm-pipeline] lead=${leadId} stage="${stage}"`);
}

export function scheduleFollowUpReminder(leadId: string, whenISO: string) {
  console.log(`[crm-followup] lead=${leadId} remindAt=${whenISO}`);
}

import { site } from "@/content/site";
import type { ContactFields } from "./contact-schema";
import { serviceLabel } from "./contact-schema";
import { escapeHtml, singleLine } from "./escape-html";

export function enquirySubject(f: Pick<ContactFields, "name" | "company">): string {
  return singleLine(`Website enquiry from ${f.name} (${f.company})`).slice(0, 200);
}

function rows(f: ContactFields): [string, string][] {
  return [
    ["Name", f.name],
    ["Work email", f.email],
    ["Phone", f.phone || "Not given"],
    ["Company", f.company],
    ["Company size", f.companySize],
    ["Industry", f.industry],
    ["Service of interest", serviceLabel(f.service)],
    ["Consent to privacy policy", "Yes"],
  ];
}

export function enquiryEmail(f: ContactFields, submittedAt: Date) {
  const r = rows(f);
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0E2A33">
<h2 style="margin:0 0 12px">New website enquiry</h2>
<table cellpadding="6" style="border-collapse:collapse">
${r
  .map(
    ([k, v]) =>
      `<tr><td style="font-weight:bold;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<h3 style="margin:16px 0 6px">Message</h3>
<p style="white-space:pre-wrap">${escapeHtml(f.message)}</p>
<p style="color:#4B6068;font-size:12px">Submitted ${escapeHtml(submittedAt.toISOString())}. Reply to this email to respond directly.</p>
</body></html>`;
  const text = `${r.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${f.message}\n\nSubmitted ${submittedAt.toISOString()}`;
  return { subject: enquirySubject(f), html, text };
}

export function autoReplyEmail(f: Pick<ContactFields, "name">) {
  const firstName = f.name.split(/\s+/)[0] ?? f.name;
  const subject = `We have received your enquiry | ${site.name}`;
  const text = `Hello ${firstName},

Thank you for contacting ${site.name}. We have received your enquiry and will reply within one working day.

If your enquiry is urgent, reply to this email.

${site.name}: ${site.tagline}`;
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0E2A33;line-height:1.6">
<p>Hello ${escapeHtml(firstName)},</p>
<p>Thank you for contacting ${escapeHtml(site.name)}. We have received your enquiry and will reply within one working day.</p>
<p>If your enquiry is urgent, reply to this email.</p>
<p style="color:#4B6068">${escapeHtml(site.name)}: ${escapeHtml(site.tagline)}</p>
</body></html>`;
  return { subject, html, text };
}

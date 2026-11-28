import { describe, expect, it } from "vitest";
import { escapeHtml, singleLine } from "@/lib/escape-html";
import { enquiryEmail, enquirySubject } from "@/lib/email";
import { contactFieldsSchema } from "@/lib/contact-schema";
import { validFields } from "./fixtures";

describe("escapeHtml", () => {
  it("escapes HTML special characters", () => {
    expect(escapeHtml(`<script>alert("x")</script> & 'y' \``)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39; &#96;",
    );
  });
});

describe("singleLine", () => {
  it("removes line breaks so values cannot inject email headers", () => {
    expect(singleLine("Acme\r\nBcc: evil@example.com")).toBe("Acme Bcc: evil@example.com");
  });
});

describe("enquiry email", () => {
  it("uses the required subject format", () => {
    expect(enquirySubject({ name: "Asha Rao", company: "Example Pvt Ltd" })).toBe(
      "Website enquiry from Asha Rao (Example Pvt Ltd)",
    );
  });

  it("escapes every user value in the HTML body", () => {
    const fields = contactFieldsSchema.parse({
      ...validFields,
      name: '<img src=x onerror="alert(1)">',
      company: "<b>Acme</b>",
      message: "<script>steal()</script> please call",
    });
    const { html } = enquiryEmail(fields, new Date("2026-01-01T00:00:00Z"));
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<b>Acme");
    expect(html).toContain("&lt;script&gt;steal()&lt;/script&gt;");
  });
});

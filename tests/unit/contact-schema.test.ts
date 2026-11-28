import { describe, expect, it } from "vitest";
import {
  contactFieldsSchema,
  contactRequestSchema,
  serviceLabel,
  toFieldErrors,
} from "@/lib/contact-schema";
import { validFields, validRequest } from "./fixtures";

describe("contactFieldsSchema", () => {
  it("accepts a complete, valid enquiry", () => {
    expect(contactFieldsSchema.safeParse(validFields).success).toBe(true);
  });

  it("trims whitespace", () => {
    const r = contactFieldsSchema.parse({ ...validFields, name: "  Asha  " });
    expect(r.name).toBe("Asha");
  });

  it("treats phone as optional", () => {
    const { phone: _phone, ...rest } = validFields;
    expect(contactFieldsSchema.safeParse(rest).success).toBe(true);
    expect(contactFieldsSchema.safeParse({ ...validFields, phone: "" }).success).toBe(true);
  });

  it("returns one clear message per invalid field", () => {
    const r = contactFieldsSchema.safeParse({
      ...validFields,
      name: "",
      email: "not-an-email",
      phone: "abc",
      companySize: "",
      industry: "Space",
      service: "nope",
      message: "short",
      consent: false,
    });
    expect(r.success).toBe(false);
    if (r.success) return;
    const errors = toFieldErrors(r.error);
    expect(errors.name).toBe("Please enter your name.");
    expect(errors.email).toBe("Please enter a valid work email address.");
    expect(errors.phone).toBe("Please enter a valid phone number.");
    expect(errors.companySize).toBe("Please choose your company size.");
    expect(errors.industry).toBe("Please choose your industry.");
    expect(errors.service).toBe("Please choose a service.");
    expect(errors.message).toMatch(/at least 10 characters/);
    expect(errors.consent).toMatch(/privacy policy/);
  });

  it("rejects overly long input", () => {
    const r = contactFieldsSchema.safeParse({ ...validFields, message: "x".repeat(5001) });
    expect(r.success).toBe(false);
  });
});

describe("contactRequestSchema", () => {
  it("requires the timing field", () => {
    const { elapsedMs: _e, ...rest } = validRequest;
    expect(contactRequestSchema.safeParse(rest).success).toBe(false);
  });

  it("defaults the honeypot to empty", () => {
    const { website: _w, ...rest } = validRequest;
    expect(contactRequestSchema.parse(rest).website).toBe("");
  });
});

describe("serviceLabel", () => {
  it("maps values to labels", () => {
    expect(serviceLabel("managed")).toBe("Managed plan");
    expect(serviceLabel("unknown")).toBe("unknown");
  });
});

describe("missing fields", () => {
  it("use friendly messages, not generic type errors", () => {
    const r = contactFieldsSchema.safeParse({});
    expect(r.success).toBe(false);
    if (r.success) return;
    const errors = toFieldErrors(r.error);
    expect(errors.name).toBe("Please enter your name.");
    expect(errors.email).toBe("Please enter a valid work email address.");
    expect(errors.company).toBe("Please enter your company name.");
    expect(errors.message).toMatch(/at least 10 characters/);
  });
});

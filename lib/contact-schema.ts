import { z } from "zod";
import { companySizes, industryOptions, serviceOptions } from "@/content/contact";

// The site's Content-Security-Policy forbids eval; tell zod not to probe for it.
z.config({ jitless: true });

export const MIN_FILL_TIME_MS = 3000;

const serviceValues = serviceOptions.map((s) => s.value) as [
  (typeof serviceOptions)[number]["value"],
  ...(typeof serviceOptions)[number]["value"][],
];

/** Fields the visitor fills in. Shared by the client form and the API route. */
export const contactFieldsSchema = z.object({
  name: z
    .string("Please enter your name.")
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters."),
  email: z
    .string("Please enter a valid work email address.")
    .trim()
    .max(200, "Please keep your email under 200 characters.")
    .pipe(z.email("Please enter a valid work email address.")),
  phone: z
    .string("Please enter a valid phone number.")
    .trim()
    .max(25, "Please enter a valid phone number.")
    .refine((v) => v === "" || /^\+?[\d\s()-]{7,25}$/.test(v), "Please enter a valid phone number.")
    .optional()
    .default(""),
  company: z
    .string("Please enter your company name.")
    .trim()
    .min(1, "Please enter your company name.")
    .max(150, "Please keep the company name under 150 characters."),
  companySize: z.enum(companySizes, { error: "Please choose your company size." }),
  industry: z.enum(industryOptions, { error: "Please choose your industry." }),
  service: z.enum(serviceValues, { error: "Please choose a service." }),
  message: z
    .string("Please tell us a little more (at least 10 characters).")
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(5000, "Please keep your message under 5000 characters."),
  consent: z.literal(true, { error: "Please agree to the privacy policy so we can reply." }),
});

/** Extra anti-spam fields sent by the form alongside the visible fields. */
export const contactRequestSchema = contactFieldsSchema.extend({
  /** Honeypot: hidden from people, so it must be empty. */
  website: z.string().max(500).optional().default(""),
  /** Milliseconds between the form rendering and submission, measured in the browser. */
  elapsedMs: z.number().int().nonnegative(),
});

export type ContactFields = z.infer<typeof contactFieldsSchema>;
export type ContactFieldInput = z.input<typeof contactFieldsSchema>;
export type ContactRequest = z.infer<typeof contactRequestSchema>;
export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

/** Flattens zod issues into one message per field (first issue wins). */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactFields | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export function serviceLabel(value: string): string {
  return serviceOptions.find((s) => s.value === value)?.label ?? value;
}

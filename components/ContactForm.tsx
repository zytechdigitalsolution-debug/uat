"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { companySizes, formMessages, industryOptions, serviceOptions } from "@/content/contact";
import { isPlaceholder, site } from "@/content/site";
import {
  contactFieldsSchema,
  toFieldErrors,
  type ContactFields,
  type FieldErrors,
} from "@/lib/contact-schema";

type Values = {
  name: string;
  email: string;
  phone: string;
  company: string;
  companySize: string;
  industry: string;
  service: string;
  message: string;
  consent: boolean;
};

const empty: Values = {
  name: "",
  email: "",
  phone: "",
  company: "",
  companySize: "",
  industry: "",
  service: "",
  message: "",
  consent: false,
};

const fieldOrder: (keyof ContactFields)[] = [
  "name",
  "email",
  "phone",
  "company",
  "companySize",
  "industry",
  "service",
  "message",
  "consent",
];

const inputClass =
  "mt-1.5 block w-full rounded-lg border border-rule bg-white px-3.5 py-2.5 text-ink shadow-xs placeholder:text-muted/70 focus:border-find focus:outline-none focus-visible:outline-3 focus-visible:outline-find aria-[invalid=true]:border-fix";

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
        {required ? (
          <span className="text-fix" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-fix">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Record when the form became usable (minimum fill time) and pre-select a service
  // from the query string, e.g. /contact?service=managed.
  useEffect(() => {
    startedAt.current = Date.now();
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && serviceOptions.some((s) => s.value === requested)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
      setValues((v) => (v.service ? v : { ...v, service: requested }));
    }
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") resultRef.current?.focus();
  }, [status]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as keyof ContactFields]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  };

  const describedBy = (id: keyof ContactFields, hint = false) =>
    [hint ? `${id}-hint` : null, errors[id] ? `${id}-error` : null].filter(Boolean).join(" ") ||
    undefined;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError("");

    const result = contactFieldsSchema.safeParse(values);
    if (!result.success) {
      const fe = toFieldErrors(result.error);
      setErrors(fe);
      const first = fieldOrder.find((k) => fe[k]);
      if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    setErrors({});
    setStatus("submitting");

    const website =
      (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          website,
          elapsedMs: Math.max(0, Date.now() - startedAt.current),
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;
      if (res.ok && data?.ok) {
        setStatus("success");
        setValues(empty);
        return;
      }
      if (data?.fieldErrors) setErrors(data.fieldErrors);
      setServerError(data?.error ?? formMessages.error);
      setStatus("error");
    } catch {
      setServerError(formMessages.error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl border border-prove/30 bg-prove/5 p-8 text-center"
      >
        <CheckCircle2 className="mx-auto size-12 text-prove" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold">Message sent</h2>
        <p className="mt-2 text-lg">{formMessages.success}</p>
        <button
          type="button"
          className="mt-6 btn btn-outline"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const emailIsReal = !isPlaceholder(site.contact.email);

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-required-note">
      <p id="form-required-note" className="mb-6 text-sm text-muted">
        Fields marked <span className="text-fix">*</span> are required.
      </p>

      {status === "error" && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-lg border border-fix/40 bg-fix/5 p-4 text-sm"
        >
          <p className="font-semibold text-fix">{serverError}</p>
          <p className="mt-1">
            {formMessages.errorFallback}{" "}
            {emailIsReal ? (
              <a
                className="font-semibold text-find underline"
                href={`mailto:${site.contact.email}`}
              >
                {site.contact.email}
              </a>
            ) : (
              <span className="font-semibold">{site.contact.email}</span>
            )}
            .
          </p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={inputClass}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
        </Field>
        <Field id="email" label="Work email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            className={inputClass}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
          />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={inputClass}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
          />
        </Field>
        <Field id="company" label="Company" required error={errors.company}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            className={inputClass}
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={describedBy("company")}
          />
        </Field>
        <Field id="companySize" label="Company size" required error={errors.companySize}>
          <select
            id="companySize"
            name="companySize"
            required
            className={inputClass}
            value={values.companySize}
            onChange={(e) => set("companySize", e.target.value)}
            aria-invalid={Boolean(errors.companySize)}
            aria-describedby={describedBy("companySize")}
          >
            <option value="">Select size</option>
            {companySizes.map((s) => (
              <option key={s} value={s}>
                {s} employees
              </option>
            ))}
          </select>
        </Field>
        <Field id="industry" label="Industry" required error={errors.industry}>
          <select
            id="industry"
            name="industry"
            required
            className={inputClass}
            value={values.industry}
            onChange={(e) => set("industry", e.target.value)}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={describedBy("industry")}
          >
            <option value="">Select industry</option>
            {industryOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="service" label="Service of interest" required error={errors.service}>
            <select
              id="service"
              name="service"
              required
              className={inputClass}
              value={values.service}
              onChange={(e) => set("service", e.target.value)}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={describedBy("service")}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            id="message"
            label="Message"
            required
            error={errors.message}
            hint="What would you like help with? Please do not include passwords or other sensitive data."
          >
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className={inputClass}
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={describedBy("message", true)}
            />
          </Field>
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              checked={values.consent}
              onChange={(e) => set("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describedBy("consent")}
              className="mt-1 size-5 shrink-0 accent-fix"
            />
            <label htmlFor="consent" className="text-sm leading-relaxed">
              I agree that {site.name} may use these details to respond to my enquiry, as described
              in the{" "}
              <Link href="/privacy" className="font-semibold text-find underline">
                privacy policy
              </Link>
              .
              <span className="text-fix" aria-hidden="true">
                {" "}
                *
              </span>
            </label>
          </div>
          {errors.consent && (
            <p id="consent-error" className="mt-1.5 text-sm font-medium text-fix">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 btn w-full btn-primary disabled:opacity-70 sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}

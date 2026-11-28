import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { validRequest } from "./fixtures";

const send = vi.fn();

vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(function () {
    return { emails: { send } };
  }),
}));

const { POST } = await import("@/app/api/contact/route");
const { contactLimiter } = await import("@/lib/contact-limiter");

let ipCounter = 0;
function request(body: unknown, ip = `10.0.0.${++ipCounter}`) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

beforeEach(() => {
  contactLimiter.reset();
  send.mockReset();
  send.mockResolvedValue({ data: { id: "email_123" }, error: null });
  vi.stubEnv("RESEND_API_KEY", "re_test_key");
  vi.stubEnv("CONTACT_TO_EMAIL", "team@example.com");
  vi.stubEnv("CONTACT_FROM_EMAIL", "Zytech <website@example.com>");
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("POST /api/contact", () => {
  it("sends the enquiry and an auto-reply, then returns success", async () => {
    const res = await POST(request(validRequest));
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body).toEqual({ ok: true, message: "Thank you. We will reply within one working day." });
    expect(send).toHaveBeenCalledTimes(2);

    const enquiry = send.mock.calls[0]![0];
    expect(enquiry.to).toEqual(["team@example.com"]);
    expect(enquiry.from).toBe("Zytech <website@example.com>");
    expect(enquiry.replyTo).toBe("asha@example.com");
    expect(enquiry.subject).toBe("Website enquiry from Asha Rao (Example Pvt Ltd)");

    const reply = send.mock.calls[1]![0];
    expect(reply.to).toBe("asha@example.com");
  });

  it("returns field errors for invalid input and sends nothing", async () => {
    const res = await POST(request({ ...validRequest, email: "bad", consent: false }));
    const body = await res.json();
    expect(res.status).toBe(400);
    expect(body.ok).toBe(false);
    expect(body.fieldErrors.email).toBeDefined();
    expect(body.fieldErrors.consent).toBeDefined();
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON", async () => {
    const res = await POST(request("{not json"));
    expect(res.status).toBe(400);
  });

  it("rejects oversized bodies", async () => {
    const res = await POST(request({ ...validRequest, message: "x".repeat(25_000) }));
    expect(res.status).toBe(413);
  });

  it("silently accepts but drops honeypot submissions", async () => {
    const res = await POST(request({ ...validRequest, website: "https://spam.example" }));
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects forms submitted faster than the minimum fill time", async () => {
    const res = await POST(request({ ...validRequest, elapsedMs: 500 }));
    expect(res.status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });

  it("rate limits repeated submissions from one IP", async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      statuses.push((await POST(request(validRequest, "203.0.113.9"))).status);
    }
    expect(statuses.slice(0, 5)).toEqual([200, 200, 200, 200, 200]);
    expect(statuses[5]).toBe(429);
  });

  it("returns a clear error when email settings are missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const res = await POST(request(validRequest));
    expect(res.status).toBe(500);
    expect((await res.json()).error).toMatch(/could not send/);
    expect(send).not.toHaveBeenCalled();
  });

  it("returns an error when Resend fails", async () => {
    send.mockResolvedValueOnce({ data: null, error: { name: "validation_error", message: "bad" } });
    const res = await POST(request(validRequest));
    expect(res.status).toBe(502);
    expect((await res.json()).ok).toBe(false);
  });

  it("still succeeds if only the auto-reply fails", async () => {
    send
      .mockResolvedValueOnce({ data: { id: "1" }, error: null })
      .mockRejectedValueOnce(new Error("network"));
    const res = await POST(request(validRequest));
    expect(res.status).toBe(200);
  });

  it("supports several recipients in CONTACT_TO_EMAIL", async () => {
    vi.stubEnv("CONTACT_TO_EMAIL", "a@example.com, b@example.com");
    await POST(request(validRequest));
    expect(send.mock.calls[0]![0].to).toEqual(["a@example.com", "b@example.com"]);
  });
});

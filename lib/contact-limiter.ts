import { createRateLimiter } from "./rate-limit";

/** 5 contact form submissions per IP per 10 minutes. */
export const contactLimiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

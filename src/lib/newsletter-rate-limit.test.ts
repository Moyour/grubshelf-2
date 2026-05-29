import { afterEach, describe, expect, it } from "vitest";

import {
  checkNewsletterRateLimit,
  resetNewsletterRateLimitStore,
} from "./newsletter-rate-limit";

describe("checkNewsletterRateLimit", () => {
  afterEach(() => {
    resetNewsletterRateLimitStore();
  });

  it("allows requests under the limit", () => {
    for (let i = 0; i < 5; i++) {
      expect(checkNewsletterRateLimit("1.2.3.4", 5, 60_000)).toEqual({
        allowed: true,
      });
    }
  });

  it("blocks the sixth request in the same window", () => {
    for (let i = 0; i < 5; i++) {
      checkNewsletterRateLimit("1.2.3.4", 5, 60_000);
    }
    const result = checkNewsletterRateLimit("1.2.3.4", 5, 60_000);
    expect(result.allowed).toBe(false);
    if (!result.allowed) {
      expect(result.retryAfterSeconds).toBeGreaterThan(0);
    }
  });

  it("tracks keys independently", () => {
    for (let i = 0; i < 5; i++) {
      checkNewsletterRateLimit("a", 5, 60_000);
    }
    expect(checkNewsletterRateLimit("b", 5, 60_000)).toEqual({ allowed: true });
  });
});

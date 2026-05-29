import { describe, expect, it } from "vitest";

import {
  isAlreadySubscribedUpstreamError,
  upstreamErrorToMessage,
} from "./newsletter-errors";

describe("upstreamErrorToMessage", () => {
  it("returns plain strings", () => {
    expect(upstreamErrorToMessage("Email invalid")).toBe("Email invalid");
  });

  it("joins msg from validation-style objects (Buttondown-style)", () => {
    expect(
      upstreamErrorToMessage([
        { type: "value_error", loc: ["body", "email"], msg: "Invalid email" },
      ]),
    ).toBe("Invalid email");
  });

  it("joins multiple msgs with spaces", () => {
    expect(
      upstreamErrorToMessage([
        { msg: "First issue" },
        { msg: "Second issue" },
      ]),
    ).toBe("First issue Second issue");
  });

  it("reads msg from a single object", () => {
    expect(
      upstreamErrorToMessage({ type: "error", loc: [], msg: "Nope" }),
    ).toBe("Nope");
  });

  it("reads message fallback", () => {
    expect(upstreamErrorToMessage({ message: "Fallback" })).toBe("Fallback");
  });

  it("shortens Buttondown duplicate subscriber errors", () => {
    const raw =
      "That email address (kaspersalau@gmail.com) is already subscribed (id=fd99078c-394c-41a4-bea5-27c536aae926).";
    expect(upstreamErrorToMessage(raw)).toBe(
      "You're already on the list — welcome back.",
    );
    expect(isAlreadySubscribedUpstreamError(raw)).toBe(true);
  });

  it("falls back when detail is unusable", () => {
    expect(upstreamErrorToMessage(null)).toBe(
      "Something went wrong. Please try again.",
    );
    expect(upstreamErrorToMessage({})).toBe(
      "Something went wrong. Please try again.",
    );
    expect(upstreamErrorToMessage(123)).toBe(
      "Something went wrong. Please try again.",
    );
  });
});

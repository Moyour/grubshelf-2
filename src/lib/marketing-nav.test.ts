import { describe, expect, it } from "vitest";

import {
  MARKETING_FOOTER_PRODUCT_LINKS,
  MARKETING_NAV_LINKS,
  MARKETING_WAITLIST_HREF,
} from "./marketing-nav";

describe("marketing-nav", () => {
  it("includes pricing between features and FAQ", () => {
    expect(MARKETING_NAV_LINKS.map((l) => l.label)).toEqual([
      "Features",
      "Pricing",
      "FAQ",
    ]);
    expect(MARKETING_NAV_LINKS[1]?.href).toBe("/#pricing");
  });

  it("footer product links include waitlist", () => {
    expect(MARKETING_FOOTER_PRODUCT_LINKS.at(-1)?.href).toBe(
      MARKETING_WAITLIST_HREF,
    );
  });
});

import { describe, it, expect } from "vitest";
import { whatsappUrl, telUrl } from "@/lib/links";

describe("links", () => {
  it("strips non-digits and encodes Hebrew", () => {
    const url = whatsappUrl("+972 50-123-4567", "שלום עולם");
    expect(url).toBe(`https://wa.me/972501234567?text=${encodeURIComponent("שלום עולם")}`);
    expect(url).toMatch(/^https:\/\/wa\.me\/\d+/);
  });
  it("builds tel links", () => {
    expect(telUrl("+972 50-123-4567")).toBe("tel:+972501234567");
  });
});

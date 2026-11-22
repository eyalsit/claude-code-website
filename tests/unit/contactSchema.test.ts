import { describe, it, expect } from "vitest";
import { contactSchema, isSpam } from "@/lib/contactSchema";

const base = { name: "דנה כהן", phone: "050-1234567", service: "אחר" as const };

describe("contactSchema", () => {
  it.each(["050-1234567", "0501234567", "+972501234567", "03-5551234", "035551234", "0771234567"])("accepts %s", (phone) => {
    expect(contactSchema.safeParse({ ...base, phone }).success).toBe(true);
  });
  it.each(["", "123", "050-12345", "abc", "0601234567"])("rejects phone %j", (phone) => {
    expect(contactSchema.safeParse({ ...base, phone }).success).toBe(false);
  });
  it("rejects empty name", () => {
    expect(contactSchema.safeParse({ ...base, name: " " }).success).toBe(false);
  });
  it("validates email only when provided", () => {
    expect(contactSchema.safeParse({ ...base, email: "" }).success).toBe(true);
    expect(contactSchema.safeParse({ ...base, email: "a@b.co" }).success).toBe(true);
    expect(contactSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
  });
  it("rejects invalid service", () => {
    expect(contactSchema.safeParse({ ...base, service: "x" }).success).toBe(false);
  });
  it("detects honeypot", () => {
    expect(isSpam({ website: "http://spam" })).toBe(true);
    expect(isSpam({ website: "" })).toBe(false);
    expect(isSpam({})).toBe(false);
  });
});

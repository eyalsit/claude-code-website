import { describe, it, expect, vi, beforeEach } from "vitest";

const send = vi.fn();
vi.mock("resend", () => ({ Resend: class { emails = { send }; } }));

import { POST } from "@/app/api/contact/route";

const req = (body: unknown, ip = "1.1.1.1") =>
  new Request("http://x/api/contact", { method: "POST", body: JSON.stringify(body), headers: { "x-forwarded-for": ip } });
const valid = { name: "דנה כהן", phone: "0501234567", service: "אחר", clientType: "פרטי" };

beforeEach(() => {
  send.mockReset();
  process.env.RESEND_API_KEY = "k";
  process.env.CONTACT_TO_EMAIL = "to@example.com";
});

describe("POST /api/contact", () => {
  it("400 on invalid payload", async () => {
    expect((await POST(req({ name: "" }, "2.2.2.2"))).status).toBe(400);
  });
  it("200 silently on honeypot without sending", async () => {
    const res = await POST(req({ ...valid, website: "spam" }, "3.3.3.3"));
    expect(res.status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
  it("sends and returns 200 on valid", async () => {
    send.mockResolvedValue({ data: { id: "1" }, error: null });
    const res = await POST(req(valid, "4.4.4.4"));
    expect(res.status).toBe(200);
    expect(send).toHaveBeenCalledOnce();
    expect(send.mock.calls[0][0].text).toContain("דנה כהן");
  });
  it("defaults recipient to eyalsit@gmail.com", async () => {
    delete process.env.CONTACT_TO_EMAIL;
    send.mockResolvedValue({ data: { id: "1" }, error: null });
    await POST(req(valid, "6.6.6.6"));
    expect(send.mock.calls[0][0].to).toBe("eyalsit@gmail.com");
  });
  it("500 when provider fails", async () => {
    send.mockResolvedValue({ data: null, error: { message: "boom" } });
    expect((await POST(req(valid, "5.5.5.5"))).status).toBe(500);
  });
});

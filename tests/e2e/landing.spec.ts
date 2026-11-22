import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const scrollAll = async (page: Page) => {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
};

test("document integrity, no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await scrollAll(page);
  expect(errors, errors.join("\n")).toEqual([]);
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page).toHaveTitle(/Rom Advanced Services/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.rom-as.com");
  expect(await page.locator("h1").count()).toBe(1);
});

test("no horizontal overflow and responsive nav", async ({ page, isMobile }) => {
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const desktopLink = page.locator('header nav a[href="#services"]');
  const menuBtn = page.getByRole("button", { name: "פתיחת תפריט" });
  if (isMobile) {
    await expect(desktopLink).toBeHidden();
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.locator("#mobile-drawer")).toBeVisible();
    await page.getByRole("button", { name: "סגירת תפריט" }).click();
    await expect(page.locator("#mobile-drawer")).toBeHidden();
  } else {
    await expect(desktopLink).toBeVisible();
    await expect(menuBtn).toBeHidden();
  }
});

test("tablet has no overflow", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 768, height: 1024 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await scrollAll(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await ctx.close();
});

test("hero CTAs visible; links well-formed", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "תיאום טכנאי או קבלת הצעה" })).toBeInViewport();
  const wa = page.getByRole("link", { name: "שיחה מהירה בוואטסאפ" });
  await expect(wa).toBeInViewport();
  await expect(wa).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+/);
  await expect(page.locator("#contact a[href^='tel:']")).toHaveAttribute("href", /^tel:\+?\d+/);
  await expect(page.locator("#contact a[href^='mailto:']")).toHaveAttribute("href", /^mailto:.+@.+/);
});

test("mobile bar visibility", async ({ page, isMobile }) => {
  await page.goto("/");
  const bar = page.getByTestId("mobile-bar");
  await expect(bar).toBeHidden();
  await page.locator("#services").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, 1500));
  if (isMobile) await expect(bar).toBeVisible();
  else await expect(bar).toBeHidden();
});

test("service card CTA preselects service", async ({ page }) => {
  await page.goto("/");
  await page.locator("#services article").nth(2).getByRole("link").click();
  await expect(page.locator("#cf-service")).toHaveValue("טיפול בתקשורת מחשבים");
  await expect(page.locator("#contact")).toBeInViewport();
});

test("header anchors scroll to sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav");
  await page.goto("/");
  for (const id of ["services", "audience", "process", "faq"]) {
    await page.locator(`header nav a[href="#${id}"]`).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test("images and video render", async ({ page }) => {
  await page.goto("/");
  await scrollAll(page);
  for (const name of ["pic2", "pic3"]) {
    const img = page.locator(`img[src*="${name}"]`);
    await img.scrollIntoViewIfNeeded();
    await expect(img).toBeVisible();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  }
  const src = await page.locator("#video-showcase video source").getAttribute("src");
  expect(src).toContain("video.mp4");
  const r = await page.request.get(src!);
  expect([200, 206]).toContain(r.status());
});

test("video showcase reveals on scroll", async ({ page }) => {
  await page.goto("/");
  const wrap = page.locator("#video-showcase [data-reveal]");
  await expect(wrap).toHaveAttribute("data-revealed", "false");
  await wrap.scrollIntoViewIfNeeded();
  await expect(wrap).toHaveAttribute("data-revealed", "true", { timeout: 1500 });
  await expect.poll(() => wrap.evaluate((e) => getComputedStyle(e).opacity), { timeout: 1500 }).toBe("1");
});

test("contact form validation and success", async ({ page }) => {
  let calls = 0;
  await page.route("**/api/contact", (route) => {
    calls++;
    route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });
  await page.goto("/");
  const form = page.locator("#contact form");
  await form.getByRole("button", { name: "שליחת פנייה וקבלת מענה" }).click();
  expect(await form.locator('[role="alert"]').count()).toBeGreaterThan(0);
  expect(calls).toBe(0);
  await page.fill("#cf-name", "דנה כהן");
  await page.fill("#cf-phone", "050-1234567");
  await page.selectOption("#cf-service", "אחר");
  await form.getByRole("button", { name: "שליחת פנייה וקבלת מענה" }).click();
  await expect(page.getByText("הפנייה התקבלה בהצלחה!")).toBeVisible();
  await expect(page.locator("#cf-name")).toHaveValue("");
  expect(calls).toBe(1);
});

test("footer social links", async ({ page }) => {
  await page.goto("/");
  const links = page.locator("footer a[target='_blank']");
  expect(await links.count()).toBeGreaterThanOrEqual(2);
  for (const a of await links.all()) {
    await expect(a).toHaveAttribute("rel", "noopener noreferrer");
    await expect(a).toHaveAttribute("href", /^https:\/\/.{4,}/);
    await expect(a).toHaveAttribute("aria-label", /.+/);
  }
});

test("accessibility", async ({ page }) => {
  await page.goto("/");
  await scrollAll(page);
  await page.waitForTimeout(800);
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(violations.filter((v) => v.impact === "critical" || v.impact === "serious"), JSON.stringify(violations.map((v) => [v.id, v.nodes.map((n) => n.target)]))).toEqual([]);
  expect(await page.locator("h1").count()).toBe(1);
  const unnamed = await page.evaluate(() =>
    [...document.querySelectorAll("button, a")].filter((el) => !(el.getAttribute("aria-label") || el.textContent || "").trim()).length);
  expect(unnamed).toBe(0);
});

test("keyboard reaches key controls", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard");
  await page.goto("/");
  const targets = [page.getByRole("link", { name: "תיאום טכנאי או קבלת הצעה" }), page.locator("#faq summary").first(), page.getByRole("button", { name: "שליחת פנייה וקבלת מענה" })];
  for (const t of targets) {
    let reached = false;
    for (let i = 0; i < 80 && !reached; i++) {
      await page.keyboard.press("Tab");
      reached = await t.evaluate((el) => el === document.activeElement).catch(() => false);
    }
    expect(reached).toBe(true);
  }
});

import { expect, test } from "@playwright/test";
import { routes } from "../../lib/routes";

const headings: Record<string, RegExp> = {
  "/": /Find\.\s*Fix\.\s*Prove\./,
  "/find-fix-prove": /Find\.\s*Fix\.\s*Prove\./,
  "/services": /Cyber security services/,
  "/ai-services": /Use AI safely and defend faster with it\./,
  "/plans": /Security as a Service, in three plans/,
  "/about": /Cyber security you can prove/,
  "/contact": /Start with a free Cyber Risk Snapshot/,
  "/privacy": /Privacy policy/,
  "/terms": /Terms of use/,
};

for (const { path } of routes) {
  test(`${path} loads with one h1, a title and the CTA band`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(headings[path]!);
    await expect(page).toHaveTitle(/Zytech/);
    await expect(
      page.getByRole("heading", { name: "Start with a free Cyber Risk Snapshot." }),
    ).toBeVisible();
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toMatch(new RegExp(`${path === "/" ? "/?" : path}$`));
    expect(errors).toEqual([]);
  });
}

test("unknown routes show the custom 404 page", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/could not find that page/);
});

test("legal pages show the draft notice", async ({ page }) => {
  for (const path of ["/privacy", "/terms"]) {
    await page.goto(path);
    await expect(page.getByText("Draft: have a lawyer review before publishing.")).toBeVisible();
  }
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain("/find-fix-prove");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["permissions-policy"]).toContain("camera=()");
  expect(h["strict-transport-security"]).toContain("max-age=");
});

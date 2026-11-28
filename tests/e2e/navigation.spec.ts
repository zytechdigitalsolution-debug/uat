import { expect, test } from "@playwright/test";

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "Desktop nav only");

  test("main nav links work", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const [label, path] of [
      ["Find. Fix. Prove.", "/find-fix-prove"],
      ["AI services", "/ai-services"],
      ["Plans", "/plans"],
      ["About", "/about"],
    ] as const) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("services dropdown opens on hover and works with the keyboard", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "Services" });
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.hover();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.mouse.move(0, 600);
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();

    await button.click();
    await page
      .getByRole("link", { name: /Managed security/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/services#managed$/);
  });

  test("services explorer tabs filter cards", async ({ page }) => {
    await page.goto("/");
    const tablist = page.getByRole("tablist", { name: "Filter services by category" });
    const panel = page.getByRole("tabpanel");
    const all = await panel.getByRole("listitem").count();
    await tablist.getByRole("tab", { name: "AI services" }).click();
    await expect(tablist.getByRole("tab", { name: "AI services" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const ai = await panel.getByRole("listitem").count();
    expect(ai).toBeGreaterThan(0);
    expect(ai).toBeLessThan(all);
    await page.keyboard.press("Home");
    await expect(tablist.getByRole("tab", { name: "All" })).toBeFocused();
  });
});

test.describe("mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "Mobile nav only");

  test("menu opens and links navigate", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", { name: "Mobile" });
    await nav.getByRole("link", { name: "Plans", exact: true }).click();
    await expect(page).toHaveURL("/plans");
    await expect(nav).toBeHidden();
  });
});

test("FAQ accordion expands and collapses", async ({ page }) => {
  await page.goto("/");
  const q = page.getByRole("button", { name: "What is Security as a Service?" });
  await expect(q).toHaveAttribute("aria-expanded", "false");
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("region", { name: "What is Security as a Service?" })).toBeVisible();
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "false");
});

test("footer links work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Privacy policy" }).click();
  await expect(page).toHaveURL("/privacy");
});

import { expect, test, type Page } from "@playwright/test";

async function fillValid(page: Page) {
  await page.getByLabel("Name").fill("Asha Rao");
  await page.getByLabel("Work email").fill("asha@example.com");
  await page.locator("#company").fill("Example Pvt Ltd");
  await page.getByLabel("Company size").selectOption("11-50");
  await page.getByLabel("Industry").selectOption("Healthcare");
  await page.getByLabel("Service of interest").selectOption("snapshot");
  await page
    .getByRole("textbox", { name: "Message" })
    .fill("We would like a free Cyber Risk Snapshot.");
  await page.getByRole("checkbox").check();
}

test("shows validation errors and focuses the first invalid field", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.getByText("Please enter a valid work email address.")).toBeVisible();
  await expect(page.getByText("Please choose your company size.")).toBeVisible();
  await expect(page.getByText(/agree to the privacy policy/)).toBeVisible();
  await expect(page.getByLabel("Name")).toBeFocused();
  await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
});

test("pre-selects the service from the query string", async ({ page }) => {
  await page.goto("/contact?service=managed");
  await expect(page.getByLabel("Service of interest")).toHaveValue("managed");
});

test("shows the success message after a successful submit", async ({ page }) => {
  let payload: Record<string, unknown> | null = null;
  await page.route("**/api/contact", async (route) => {
    payload = route.request().postDataJSON();
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        message: "Thank you. We will reply within one working day.",
      }),
    });
  });
  await page.goto("/contact");
  await fillValid(page);
  await page.waitForTimeout(3100); // respect the minimum fill time
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Thank you. We will reply within one working day.")).toBeVisible();
  expect(payload).toMatchObject({ name: "Asha Rao", consent: true, website: "" });
});

test("shows an error with a fallback when sending fails", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 502,
      contentType: "application/json",
      body: JSON.stringify({ ok: false, error: "Sorry, we could not send your message just now." }),
    }),
  );
  await page.goto("/contact");
  await fillValid(page);
  await page.getByRole("button", { name: "Send message" }).click();
  const alert = page.locator("form").getByRole("alert");
  await expect(alert).toContainText("could not send your message");
  await expect(alert).toContainText("email us directly");
});

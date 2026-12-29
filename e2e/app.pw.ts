import { expect, test } from "@playwright/test";

test("calculates progress from steps completed", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("Steps Completed This Month").fill("90000");

  await expect(page.getByRole("progressbar")).toHaveText("50% of 180,000");
  await expect(
    page.getByLabel("Steps Remaining This Month", { exact: true })
  ).toHaveValue("90,000");
});

test("persists the monthly goal between activities and reloads", async ({
  page
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Options" }).click();
  await page.getByLabel("Monthly step goal").fill("240000");

  await page.getByRole("link", { name: "Today" }).click();
  await expect(
    page.getByLabel("Steps Remaining This Month", { exact: true })
  ).toHaveValue("240,000");

  await page.reload();
  await page.getByRole("link", { name: "Options" }).click();
  await expect(page.getByLabel("Monthly step goal")).toHaveValue("240000");
});

test("adds a history entry and retains it after reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "History" }).click();
  await page.getByLabel("Steps", { exact: true }).fill("12345");
  await page.getByRole("button", { name: "Add", exact: true }).click();

  await expect(page.getByRole("cell", { name: "12,345" })).toBeVisible();

  await page.reload();
  await page.getByRole("link", { name: "History" }).click();
  await expect(page.getByRole("cell", { name: "12,345" })).toBeVisible();
});

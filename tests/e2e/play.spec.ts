import { test, expect } from "@playwright/test";
test("offline CPU game persists", async ({ page, context }) => {
  await page.goto("./");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await page.getByLabel("D3").click();
  await expect(page.locator(".board .disc")).toHaveCount(6);
  await page.reload();
  await expect(page.locator(".board .disc")).toHaveCount(6);
});
test("local game and square board", async ({ page }) => {
  await page.goto("./");
  await page.getByText("新しい対局").click();
  await page.getByText("この端末で二人対戦").click();
  await page.getByLabel("D3").click();
  await expect(page.getByRole("status")).toHaveText("白の番です");
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1024, 768],
  ]) {
    await page.setViewportSize({ width, height });
    const box = await page.locator(".board").boundingBox();
    expect(box!.width).toBeCloseTo(box!.height, 0);
    expect(box!.width).toBeLessThan(width);
  }
});

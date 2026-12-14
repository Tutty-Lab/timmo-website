import { test, expect } from "@playwright/test";
for (const width of [320, 390, 820, 1024, 1440]) {
  test("Timmo " + width, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    if (width === 390 || width === 1440)
      await page.screenshot({
        path: info.outputPath("full.png"),
        fullPage: true,
      });
    if (width <= 850) {
      await page.locator(".menu").click();
      await page.locator(".links a").first().click();
      await expect(page.locator(".menu")).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    }
    for (const i of [1, 2, 0]) {
      await page.locator(".suite button").nth(i).click();
      await expect(page.locator(".window")).toHaveAttribute(
        "data-index",
        String(i),
      );
    }
    await expect(
      page.locator(".grid").getByText("An", { exact: true }),
    ).toBeVisible();
    await expect(page.locator(".suite button[aria-pressed=true]")).toHaveText(
      "Booking",
    );
    await expect(page.locator(".product-copy a")).toHaveAttribute(
      "href",
      "#booking",
    );
    expect(
      await page
        .locator("a")
        .evaluateAll((links) =>
          links.every((a) => getComputedStyle(a).textDecorationLine === "none"),
        ),
    ).toBe(true);
    await page.locator(".cta").click();
    await page.locator("#booking .options button").first().click();
    await page.locator("#confirm").click();
    await expect(page.locator("#visit")).toContainText("11:45");
    await page.locator("#discount").fill("16");
    await page.locator("#save").click();
    await page.locator("#earn").click();
    await page.locator("#earn").click();
    await expect(page.locator("#balance")).toContainText("1 voucher");
    await page.locator("#earn").click();
    for (const i of [0, 1, 2]) {
      await page.locator("#hrm .options button").nth(i).click();
      await expect(page.locator("#split")).toContainText(
        "Linh nhận " + (14 + 8 * i),
      );
    }
    await page.locator("#reset").click();
    await expect(page.locator("#chosen")).toContainText("14:00");
    for (let i = 0; i < 4; i++) {
      await page.locator(".topics button").nth(i).click();
      const total = i === 3 ? 4 : 3;
      for (let j = 1; j <= total; j++) {
        await expect(page.locator("#progress")).toHaveText(
          "Bước " + j + " / " + total,
        );
        if (i !== 3)
          await expect(page.locator(".device img")).toHaveJSProperty(
            "complete",
            true,
          );
        if (j < total) await page.locator("#next").click();
      }
      await expect(page.locator("#next")).toBeDisabled();
    }
    await page.locator("summary").first().click();
    await expect(page.locator("details[open]")).toHaveCount(1);
    await expect(page.locator('footer a[href^="mailto:"]')).toHaveCount(1);
    await expect(page.locator('footer a[href^="tel:"]')).toHaveCount(1);
    await page.locator('footer a[href="/privacy.html"]').click();
    await expect(page.locator("h1")).toHaveText("Chính sách quyền riêng tư");
    expect(errors).toEqual([]);
  });
}

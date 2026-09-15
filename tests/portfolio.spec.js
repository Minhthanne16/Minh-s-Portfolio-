import { test, expect } from "@playwright/test";

test("production pages load assets at root and GitHub Pages subpath", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  for (const url of ["/", "/Minh-s-Portfolio-/"]) {
    await page.goto(url);
    await expect(page.locator("h1")).toContainText("Thân Nhật Minh");
    await expect(page.locator(".project-card")).toHaveCount(4);
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(16, 20, 17)",
    );
    for (const link of await page
      .locator('a[href^="#"]')
      .evaluateAll((links) => links.map((a) => a.hash))) {
      await expect(page.locator(link)).toHaveCount(1);
    }
    await expect(
      page.locator('.project-card[data-category="mobile"] a'),
    ).toHaveAttribute(
      "href",
      "https://github.com/khoakhongwibuuu/SE114-PROJECT",
    );
  }
  expect(errors).toEqual([]);
});

for (const width of [320, 375, 390, 600, 640, 768, 1024, 1440]) {
  test(`responsive layout at ${width}px in both themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const theme of ["dark", "light"]) {
      if (theme === "light") await page.locator("#theme-toggle").click();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      for (const selector of [
        ".hero-copy",
        ".terminal",
        ".project-card",
        ".skill-card",
        ".contact-panel",
      ]) {
        const bounds = await page.locator(selector).evaluateAll((elements) =>
          elements.map((el) => {
            const rect = el.getBoundingClientRect();
            return { left: rect.left, right: rect.right, viewport: innerWidth };
          }),
        );
        bounds.forEach((rect) => {
          expect(rect.left).toBeGreaterThanOrEqual(-1);
          expect(rect.right).toBeLessThanOrEqual(rect.viewport + 1);
        });
      }
    }
  });
}

test("filters show correct projects and announce results", async ({ page }) => {
  await page.goto("/");
  for (const [filter, count] of [
    ["mobile", 1],
    ["web", 2],
    ["game", 1],
    ["all", 4],
  ]) {
    const button = page.locator(`[data-filter="${filter}"]`);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".project-card:visible")).toHaveCount(count);
    await expect(page.locator("#filter-status")).toHaveText(
      `Hiển thị ${count} dự án`,
    );
  }
});

test("mobile navigation supports keyboard, Escape, anchors and resizing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const button = page.locator("#hamburger");
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(page.locator("#nav-menu")).not.toBeVisible();
  await button.click();
  await page.locator('#nav-menu a[href="#projects"]').click();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#projects$/);
  await button.click();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#nav-menu")).toBeVisible();
});

test("theme persists and blocked storage does not break filters", async ({
  page,
  browser,
}) => {
  await page.goto("/");
  await page.locator("#theme-toggle").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const context = await browser.newContext();
  const blocked = await context.newPage();
  const errors = [];
  blocked.on("pageerror", (error) => errors.push(error.message));
  await blocked.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage unavailable");
      },
    }),
  );
  await blocked.goto("/");
  await blocked.locator("#theme-toggle").click();
  await blocked.locator('[data-filter="mobile"]').click();
  await expect(blocked.locator(".project-card:visible")).toHaveCount(1);
  expect(errors).toEqual([]);
  await context.close();
});

test("content remains readable without JavaScript and with reduced motion", async ({
  browser,
  page,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const noJS = await context.newPage();
  await noJS.goto("/");
  await expect(noJS.locator(".project-card")).toHaveCount(4);
  await expect(noJS.locator("#contact h2")).toBeVisible();
  await context.close();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await expect(page.locator(".cursor")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".reveal-ready")).toHaveCount(0);
});

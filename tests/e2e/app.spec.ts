import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  // ensure the dev server is up; we assume user runs `npm run start:dev:background`
  const r = await request.get('/');
  expect(r.status()).toBe(200);
});

test('page displays title or brand', async ({ page }) => {
  await page.goto('/');
  // check for an element we expect: h1 or h2
  const headers = page.locator('h1, h2');
  if (await headers.count() > 0) {
    await expect(headers.first()).toBeVisible({ timeout: 5000 });
    return;
  }

  // Otherwise look for known text (at least one match)
  const matches = page.locator('text=TP Smart');
  const cnt = await matches.count();
  expect(cnt).toBeGreaterThan(0);
});

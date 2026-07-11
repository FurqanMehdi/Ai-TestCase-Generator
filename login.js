const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext();

  const page = await context.newPage();

  await page.goto("https://th-crm.thdev4-2.workers.dev/login", {
    waitUntil: "networkidle"
  });

  // Fill credentials
  await page.locator('input[type="email"]').fill("admin@tuitionhighway.com");
  await page.locator('input[type="password"]').fill("leads@123");

  // Click Sign in
  await page.getByRole("button", { name: "Sign in" }).click();

  // Wait for navigation
  await page.waitForURL("**/crm/**", {
    timeout: 30000
  });

  console.log("Login Successful");
  console.log("Current URL:", page.url());

  // Save login session
  await context.storageState({
  path: "auth/auth.json"
});

  await browser.close();
})();
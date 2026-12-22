import { pathToFileURL } from 'node:url';
import { chromium, expect } from '@playwright/test';

//launch the browser - start chromium brower wait until completely launched and open browser visibly on screen
const browser = await chromium.launch({ headless:false, slowMo:500});
const page = await browser.newPage();

const click = (name) =>
  page.getByRole('button', { name }).first().click();
const heading = (name) => expect(page.getByRole('heading', { name })).toBeVisible();

try{
  await page.goto(pathToFileURL('signup.html').href);
  await page.getByLabel('Email')
  .fill(`qa${Date.now()}@example.com`);

  await page.getByLabel('Password')
  .fill('Test@12345');

  await click('Next');


  await heading('Verify your email');
  await page.getByLabel('OTP').fill('123456');
  await click('Next');

   await heading('Profile');
  await page.getByLabel('Country').selectOption('Nepal');
  await page.getByLabel('I accept the terms and conditions.').check();
  await click('Submit');


  await expect(page.locator('#done')).toBeVisible({
  timeout: 10000
});
  await heading('Signup successful');
  console.log('PASS');
} catch (error) {
  await page.screenshot({ path: 'error.png' });
  console.error('FAIL:', error.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}


import { chromium, expect } from '@playwright/test';

// Website and email API details
const website = 'https://authorized-partner.vercel.app';
const mailAPI = 'https://api.mail.tm';
const password = 'Test@12345!';

// Function to communicate with the email API

async function getEmailData(path, options = {}) {

  const url = mailAPI + path;

  try {
    console.log('Requesting:', url);

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/ld+json',
        ...options.headers,
      },
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    console.log('Failed URL:', url);
    console.log('Error details:', error.cause || error.message);

    throw error;
  }
}


async function createEmail() {

  // Try to get available domains
  const domains = await getEmailData('/domains');

  // Check if domains are available
  if (domains['hydra:member'].length === 0) {
    console.log('Mail.tm has no available domains.');
    console.log('Please try again later.');

    return null;
  }

  // Get the first available domain
  const domain = domains['hydra:member'][0].domain;

  // Create email address
  const email = `test${Date.now()}@${domain}`;

  const accountData = {
    address: email,
    password: password,
  };

  await getEmailData('/accounts', {
    method: 'POST',
    body: JSON.stringify(accountData),
  });

  const tokenData = await getEmailData('/token', {
    method: 'POST',
    body: JSON.stringify(accountData),
  });

  return {
    email: email,
    token: tokenData.token,
  };
}

async function getOTP(token) {
  for (let i = 0; i < 40; i++) {

    const messages = await getEmailData('/messages', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const firstEmail = messages['hydra:member'][0];

    if (firstEmail) {
      const emailDetails = await getEmailData(
        `/messages/${firstEmail.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const otp = emailDetails.text?.match(/\b\d{6}\b/);

      if (otp) {
        return otp[0];
      }
    }

    await new Promise(resolve => setTimeout(resolve, 3000));
  }

  throw new Error('OTP was not received');
}


const browser = await chromium.launch({
  headless: false,
  slowMo: 500,
});

const page = await browser.newPage();

try {

const emailAccount = await createEmail();

if (emailAccount === null) {
  throw new Error('Cannot create email. Mail.tm has no available domains.');
}

console.log('Email:', emailAccount.email);

  await page.goto(`${website}/register`);

  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('First Name').fill('Test');
  await page.getByLabel('Last Name').fill('User');
  await page.getByLabel('Email').fill(emailAccount.email);
  await page.getByLabel('Phone').fill('9800000000');
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByLabel('Confirm Password').fill(password);

  await page.getByRole('button', { name: 'Next' }).click();

  const otp = await getOTP(emailAccount.token);

  console.log('OTP:', otp);

  await page.locator('input').first().fill(otp);

  await page.getByRole('button', {
    name: /verify|next|continue/i,
  }).click();

  await expect(
    page.getByText(/success/i).first()
  ).toBeVisible({ timeout: 10000 });

  console.log('Signup successful!');

} catch (error) {

  console.log('Signup failed:', error.message);

  await page.screenshot({
    path: 'error.png',
    fullPage: true,
  });

} finally {
  await browser.close();
}

# Signup Automation using Playwright

A JavaScript-based browser automation project that automates asignup process using **Playwright**. 

## Overview

This project automates a three-step signup workflow on a local practice website.

The automation script interacts with the website just like a real user by entering information, clicking buttons, selecting dropdown options, and checking form elements.

## Features

- **Browser Automation:** Launches and controls Chromium using Playwright.
- **Account Registration:** Automatically fills in email and password fields.
- **OTP Verification:** Enters a predefined OTP for practice testing.
- **Profile Completion:** Selects a country from a dropdown and accepts the terms and conditions.
- **Automated Validation:** Verifies that each signup step is displayed correctly.
- **Error Handling:** Captures screenshots when an error occurs.
- **Unique Test Data:** Generates a unique email address for each execution.
- **Browser Management:** Automatically closes the browser after execution.

## Technologies Used

- JavaScript 
- Node.js
- Playwright
- HTML5
- Chromium

## Project Structure

```text
Signup-automation/
│
├── signup.html       # Practice signup website
├── test.js      # Playwright automation script
├── package.json      # Project dependencies
├── package-lock.json # Dependency lock file
└── README.md         # Project documentation
```

## Prerequisites

Before running this project, make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Visual Studio Code](https://code.visualstudio.com/) or another code editor

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/sheetalpandey32/Signup-automation.git
```

**2. Navigate to the project directory**

```bash
cd Signup-automation
```

**3. Install project dependencies**

```bash
npm install
```

**4. Install Chromium**

```bash
npx playwright install chromium
```

## How to Run

Execute the following command in your terminal:

```bash
node practice.mjs
```

The Chromium browser will open and automatically perform the signup process.

## Signup Workflow

The automation script performs the following steps:

**Step 1: Account Details**
- Opens the signup website.
- Generates a unique email address.
- Enters the email and password.
- Clicks the Next button.

**Step 2: OTP Verification**
- Verifies that the OTP verification heading is visible.
- Enters the predefined OTP (`123456`).
- Clicks the Next button.

**Step 3: Profile Completion**
- Verifies that the Profile heading is visible.
- Selects Nepal as the country.
- Accepts the terms and conditions.
- Clicks the Submit button.

**Step 4: Success Verification**
- Checks whether the "Signup successful" heading is visible.
- Prints `PASS` in the terminal if the signup process completes successfully.

## Error Handling

The project uses `try...catch...finally` for error handling.

- **try:** Executes the signup automation.
- **catch:** Handles errors and captures a screenshot named `error.png`.
- **finally:** Closes the browser regardless of whether the test passes or fails.

## Expected Output

On successful execution:

```text
PASS
```

If an error occurs, the script prints the error message and saves a screenshot for debugging.

**GitHub Repository:** https://github.com/sheetalpandey32/Signup-automation

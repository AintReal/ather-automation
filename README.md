# Request Automation Script

Automates the process of clicking through multiple requests using Playwright.

## Setup on New Machine

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd automation
```

### 2. Install Dependencies
```bash
npm install
```

This will automatically:
- Install Playwright
- Download required browser binaries (Chromium)

### 3. Run the Script
```bash
npm start
# or
node automate-requests.js
```

## What the Script Does

1. Opens a browser window
2. Navigates to the target website
3. Waits 30 seconds for you to login manually
4. Automatically processes all requests in the table
5. Shows progress every 10 requests
6. Takes screenshots on errors

## Customizing for Different Workflows

Edit `automate-requests.js`:
- Change the `url` variable (line 14)
- Update selectors to match your page elements
- Modify the workflow logic in the loop

Use Playwright's codegen to record your actions:
```bash
npx playwright codegen https://your-website.com
```

## Configuration

- **Headless mode**: Set `headless: true` (line 6) to run without visible browser
- **Manual login time**: Adjust `waitForTimeout(30000)` (line 25) for more/less time

## Troubleshooting

- **Module not found**: Run `npm install`
- **Browser won't open**: Playwright browsers may need reinstalling: `npx playwright install chromium`
- **Script fails**: Check `error-screenshot.png` for debugging
- **Authentication issues**: Make sure login code is correct
- **Pagination**: You might need to add code to handle page navigation

## Need Help?
The script has TODO comments marking what you need to customize!

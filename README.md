# Automation Anywhere Test Automation Suite

Comprehensive Playwright test automation for Automation Anywhere application.

## Quick Start

```bash
# Install dependencies
npm install
npx playwright install

# Configure credentials
cp .env.example .env
# Edit .env with your settings

# Run tests
npx playwright test
npx playwright test --ui          # Interactive mode
npx playwright test --debug       # Debug mode
npx playwright show-report        # View results
```

## Project Structure

```
├── pages/              # Page Object Models
├── api/                # API Clients
├── tests/              # Test Specifications
├── utils/              # Helper functions
├── test-data/          # Test files
├── playwright.config.js
└── .env               # Environment variables
```

## Environment Setup

Create `.env` file:
```bash
BASE_URL=https://community.cloud.automationanywhere.digital
AA_USERNAME=your-email@example.com
AA_PASSWORD=your-password
```

## Test Cases

| Task | Test | Description |
|------|------|-------------|
| 1 | TC001 | Message Box Task Bot automation |
| 2 | TC001 | Form Creation & File Upload |
| 2 | TC002 | Form Element Properties |
| 3 | TC001 | Learning Instance API flow |
| 3 | TC002 | API Response Time Performance |
| 3 | TC003 | Multiple Instance Creation |

## Run Tests

```bash
# All tests
npx playwright test

# Specific task
npx playwright test tests/task1.spec.js

# Specific test case
npx playwright test tests/task2.spec.js -g "TC001"

# With reporter
npx playwright test --reporter=list
```

## Dependencies

- **@playwright/test** ^1.59.0 - Testing framework
- **@types/node** ^25.5.0 - TypeScript types
- **dotenv** ^17.4.0 - Environment variables

## Architecture

### Page Object Model (POM)
Each page is a class with:
- Locators for elements
- Methods for user actions
- Assertions for verification

### Pages
- **BasePage** - Base utilities (navigate, click, fill)
- **LoginPage** - Authentication
- **AutomationPage** - Navigation
- **TaskBotPage** - Task bot creation
- **FormPage** - Form builder (iframe, drag-drop, upload)

### Task Details

**Task 1: Message Box Bot**
1. Login → Navigate to Automation → Create Task Bot → Add Message Box → Save

**Task 2: Form with Upload**
1. Create form → Add elements → Upload document → Save
2. Supports 3 upload methods: file chooser, direct input, drag-drop

**Task 3: Learning Instance API**
1. Login → Create instance → Validate → Track performance
2. Tests: single flow, response time, stress test (3 instances)

## Debugging

```bash
npx playwright test --debug      # Step through
npx playwright test --trace on   # Record trace
npx playwright test --headed     # Show browser
```

## Best Practices

✅ Use page objects for all interactions
✅ Await async operations
✅ Use descriptive assertions
✅ Keep tests independent
✅ Use unique names (timestamps)

## Git Workflow

```bash
git status
git add .
git commit -m "feat: description"
git push origin main
```

## Configuration

**Playwright Config**
- Timeout: 60 seconds
- Assertion Timeout: 10 seconds
- Workers: 1 (sequential)
- Headless: false (show browser)
- Viewport: 1920x1080

## Support

- **Framework:** Playwright v1.59.0
- **Node:** 14+
- **Platform:** Windows/macOS/Linux
- **Browser:** Chromium (Firefox/WebKit supported)

---

**License:** ISC  
**Last Updated:** April 2026

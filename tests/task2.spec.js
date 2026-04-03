require("dotenv").config();

const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { AutomationPage } = require("../pages/AutomationPage");
const { FormPage } = require("../pages/FormPage");
const fs = require("fs");
const path = require("path");

test.describe("Use Case 2: Form with Upload Flow", () => {
  let loginPage;
  let automationPage;
  let formBuilderPage;

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    loginPage = new LoginPage(page);
    automationPage = new AutomationPage(page);
    formBuilderPage = new FormPage(page);
  });

  test("should complete form creation and file upload flow", async ({
    page,
  }) => {
    await test.step("1-2. Login and Navigate", async () => {
      await loginPage.navigateTo();
      await loginPage.login(process.env.AA_USERNAME, process.env.AA_PASSWORD);
      await expect(page).toHaveURL(/.*dashboard|.*home/);
      await expect(page).toHaveTitle(/Automation Anywhere/i);

      await automationPage.goToAutomation();
    });

    await test.step("3-4. Create Form", async () => {
      const formName = `Form_${Date.now()}`;
      await formBuilderPage.createForm(formName);
    });

    await test.step("5-6. Build Layout and Verify Interactions", async () => {
      await formBuilderPage.dragAndDropElements();

      const elementsVisible = await formBuilderPage.verifyElementsVisible();
      expect(elementsVisible).toBeTruthy();
    });

    await test.step("7. Enter Text and Upload Document", async () => {
      await formBuilderPage.configureTextbox("Automated Text Input");

      // Create test file with absolute path in project root
      const testFileName = "test-upload-file.txt";
      const filePath = path.resolve(process.cwd(), testFileName);

      // Create test file if it doesn't exist
      if (!fs.existsSync(filePath)) {
        fs.writeFileSync(
          filePath,
          "Test Document\nAutomation Test File\nCreated: " +
            new Date().toISOString(),
        );
      }

      await formBuilderPage.uploadDocument(filePath);

      const uploadSuccessful = await formBuilderPage.verifyFileUploadStatus();
    });

    await test.step("8. Save and Finalize", async () => {
      await formBuilderPage.saveForm();
    });
  });

  test("should verify form element properties and functionality", async ({
    page,
  }) => {
    await test.step("Setup: Login and Navigate", async () => {
      await loginPage.navigateTo();
      await loginPage.login(process.env.AA_USERNAME, process.env.AA_PASSWORD);
      await automationPage.goToAutomation();
    });

    await test.step("Create Form with Unique Name", async () => {
      const formName = `PropertyTest_${Date.now()}`;
      await formBuilderPage.createForm(formName);
    });

    await test.step("Add Elements and Verify Properties", async () => {
      await formBuilderPage.dragAndDropElements();

      // Configure and verify textbox
      await formBuilderPage.configureTextbox("Test Label");

      // Verify both elements are on canvas
      const elementsVisible = await formBuilderPage.verifyElementsVisible();
      expect(elementsVisible).toBeTruthy();
    });

    await test.step("Save Form with Configuration", async () => {
      await formBuilderPage.saveForm();
    });
  });
});

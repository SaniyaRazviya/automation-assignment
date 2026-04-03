
require('dotenv').config();

const { test, expect } = require('@playwright/test');
const { LoginPage }      = require('../pages/LoginPage');
const { AutomationPage } = require('../pages/AutomationPage');
const { TaskBotPage }    = require('../pages/TaskBotPage');
const { generateBotName, waitForNetworkIdle } = require('../utils/helpers');

test.describe('Task 1: Message Box Task Bot - UI Automation', () => {

  test('TC001 - Full flow: Login, Navigate, Create Task Bot, Add Message Box', async ({ page }) => {
    const loginPage      = new LoginPage(page);
    const automationPage = new AutomationPage(page);
    const taskBotPage    = new TaskBotPage(page);
    const botName        = generateBotName('MessageBoxBot');

    await loginPage.navigateTo();
    await loginPage.login(
      process.env.AA_USERNAME,
      process.env.AA_PASSWORD
    );
    await expect(page).toHaveURL(/.*dashboard|.*home/);
    await expect(page).toHaveTitle(/Automation Anywhere/i);

    await automationPage.goToAutomation();
    await expect(automationPage.automationPageHeader).toBeVisible();

    await taskBotPage.openCreateTaskBotDialog();
    await expect(taskBotPage.taskNameInput).toBeVisible();
    await taskBotPage.fillTaskName(botName);
    await taskBotPage.clickCreateAndEdit();
    await expect(taskBotPage.flowTab).toBeVisible();
    await expect(taskBotPage.actionDetailsText).toBeVisible();

    await taskBotPage.searchAndAddMessageBox();
    await expect(taskBotPage.messageBoxPanel).toBeVisible();

    await taskBotPage.fillDisplayMessage('Automation');
    await expect(taskBotPage.messageDisplayInput).toHaveText('Automation');

    await taskBotPage.saveBot();
    
  });

});

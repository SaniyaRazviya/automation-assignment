class TaskBotPage {
  constructor(page) {
    this.page = page;
    this.createBtn = page.getByRole('button', { name: 'Create', exact: true });
    this.taskBotOption = page.getByRole('button', { name: /Task Bot/i });
    this.taskNameInput = page.getByRole('dialog').locator('input[name="name"]').first();
    this.createAndEditButton = page.locator('button:has-text("Create & edit")');
    this.actionsSearchBox = page.locator('input.editor-palette-search__input.g-reset-element');
    this.messageBoxAction = page.locator('button.editor-palette-item__child-label-button')
      .filter({ hasText: /^Message box$/i });
    this.actionDetailsText = page.getByText('Action details');
    this.flowTab = page.getByRole('tab', { name: 'Flow' });
    this.messageBoxPanel = page.getByText('Message box', { exact: true }).first();
    this.messageDisplayInput = page.getByRole('textbox').nth(2);
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }
  async openCreateTaskBotDialog() {
    await this.createBtn.first().click();
    await this.taskBotOption.click();
  }

  async fillTaskName(name) {
    await this.taskNameInput.waitFor({ state: 'visible' });
    await this.taskNameInput.fill(name);
  }

  async clickCreateAndEdit() {
    await this.createAndEditButton.click();
    await this.actionDetailsText.waitFor({ state: 'visible', timeout: 60000 });
    await this.flowTab.waitFor({ state: 'visible' });
  }

  async searchAndAddMessageBox() {
    await this.actionsSearchBox.waitFor({ state: 'visible' });
    await this.actionsSearchBox.click();
    await this.actionsSearchBox.fill('message box');
    await this.actionsSearchBox.press('Enter');
    await this.messageBoxAction.waitFor({ state: 'visible' });
    await this.messageBoxAction.dblclick();
    await this.messageBoxPanel.waitFor({ state: 'visible' });
  }

  async fillDisplayMessage(message) {
    await this.messageDisplayInput.waitFor({ state: 'visible' });
    await this.messageDisplayInput.click();
    await this.messageDisplayInput.fill(message);
  }

  async saveBot() {
    await this.saveButton.waitFor({ state: 'visible' });
    await this.saveButton.click();
  }
}

module.exports = { TaskBotPage };
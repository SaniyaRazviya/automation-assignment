

class AutomationPage {
  constructor(page) {
    this.page = page;
    this.automationNav = page.getByRole('link',{name:'Automation',exact:true});


    this.createDropdown = page.getByRole('heading', { name: 'Automation Create Manage' }).getByLabel('Create');


    this.taskBotOption = page.getByRole('button', { name: ' Task Bot…' });


    this.automationPageHeader = page.getByRole('heading').getByText('Automation');
  }

  async goToAutomation() {
    await this.automationNav.click();
    await this.automationPageHeader.waitFor({ state: 'visible' });
  }

  async navigateToRepository() {
    await this.goToAutomation();
  }

  async clickCreateTaskBot() {
    await this.createDropdown.click();
    await this.taskBotOption.waitFor({ state: 'visible' });
    await this.taskBotOption.click();
  }
}

module.exports = { AutomationPage };
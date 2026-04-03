class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(url) {
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  async clickElement(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fillInput(locator, text) {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text);
  }

  async doubleClick(locator) {
    await locator.waitFor({ state: 'visible' });
    await locator.dblclick();
  }
}

module.exports = { BasePage };

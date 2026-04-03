class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton   = page.locator('button[type="submit"]');
    this.dashboardHeader = page.locator('[data-testid="dashboard-header"]');
  }

  async navigateTo() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isLoggedIn() {
    await this.dashboardHeader.waitFor({ state: 'visible' });
    return true;
  }
}

module.exports = { LoginPage };
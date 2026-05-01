class HomePage {
  constructor(page, baseUrl) {
    this.page = page;
    this.baseUrl = baseUrl || 'https://playwright.dev';
  }

  async gotoHome() {
    await this.page.goto(this.baseUrl);
  }

  async clickGetStarted() {
    await this.page.getByRole('link', { name: 'Get started' }).click();
  }

  async getTitle() {
    return this.page.title();
  }

  installationHeading() {
    return this.page.getByRole('heading', { name: 'Installation' });
  }
}

module.exports = { HomePage };

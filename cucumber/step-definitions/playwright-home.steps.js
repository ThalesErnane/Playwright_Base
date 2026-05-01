const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const { expect } = require('@playwright/test');

Given('I am on the Playwright home page', async function () {
  await this.homePage.gotoHome();
});

When('I click on the Get started link', async function () {
  await this.homePage.clickGetStarted();
});

Then('the page title should contain {string}', async function (expectedText) {
  const title = await this.homePage.getTitle();
  assert.ok(
    title.includes(expectedText),
    `Expected title to contain "${expectedText}", but got "${title}"`
  );
});

Then('I should see the Installation heading', async function () {
  await expect(this.homePage.installationHeading()).toBeVisible();
});

Feature: Playwright Home
  As a user visiting Playwright website
  I want to validate key elements in the home and docs pages

  Scenario: Home page title contains Playwright
    Given I am on the Playwright home page
    Then the page title should contain "Playwright"

  Scenario: Get started link opens Installation section
    Given I am on the Playwright home page
    When I click on the Get started link
    Then I should see the Installation heading

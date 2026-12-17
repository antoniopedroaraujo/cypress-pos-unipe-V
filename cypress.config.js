const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,
  e2e: {
      baseUrl: "https://automationexercise.com",
      specPattern: "cypress/e2e/**/*.cy.js",
      supportFile: "cypress/support/e2e.js",
      screenshotOnRunFailure: true,
      defaultCommandTimeout: 10000,
      pageLoadTimeout: 60000,
      chromeWebSecurity: false,
    },
  });

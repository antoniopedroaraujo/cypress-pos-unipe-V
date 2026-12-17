// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/*import ticketsPage from "../pages/Tickets/TicketsPage"

Cypress.Commands.add("fillMandatoryFields", () => {
    cy.fixture("user.json").then((user) => {
        ticketsPage.FirstName.type(user.name);
        ticketsPage.LastName.type(user.lastName);
        ticketsPage.Email.type(user.email);
    })

    ticketsPage.Agree.check();
    ticketsPage.SubmitButton.click();
})*/


Cypress.Commands.add("openSignup", () => {
  cy.visit("/");
  cy.contains("a", "Signup / Login").click();
  cy.get('[data-qa="signup-name"]').should("be.visible");
});

Cypress.Commands.add("createWebComAccount", () => {
  const unique = `${Date.now()}${Cypress._.random(100, 999)}`;

  const user = {
    name: "Cypress QA",
    email: `cypress.qa.${unique}@example.com`,
    password: "Teste@123",
  };

  cy.openSignup();

  cy.get('[data-qa="signup-name"]').type(user.name);
  cy.get('[data-qa="signup-email"]').type(user.email);
  cy.get('[data-qa="signup-button"]').click();

  cy.get("#id_gender1").check();
  cy.get('[data-qa="password"]').type(user.password);
  cy.get('[data-qa="days"]').select("10");
  cy.get('[data-qa="months"]').select("5");
  cy.get('[data-qa="years"]').select("1995");

  cy.get('[data-qa="first_name"]').type("Cypress");
  cy.get('[data-qa="last_name"]').type("QA");
  cy.get('[data-qa="address"]').type("Rua dos Testes, 100");
  cy.get('[data-qa="country"]').select("United States");
  cy.get('[data-qa="state"]').type("California");
  cy.get('[data-qa="city"]').type("Los Angeles");
  cy.get('[data-qa="zipcode"]').type("90001");
  cy.get('[data-qa="mobile_number"]').type("11999999999");

  cy.get('[data-qa="create-account"]').click();

  cy.contains("Account Created!").should("be.visible");

  cy.contains("a", "Continue").click();
  cy.contains("Logged in as").should("be.visible");

  return cy.wrap(user);
});

Cypress.Commands.add("addProductFromListing", (productName) => {
  cy.contains(".productinfo p", productName)
    .should("be.visible")
    .parents(".product-image-wrapper")
    .find(".add-to-cart")
    .first()
    .click({ force: true });

  cy.contains("button", "Continue Shopping").click();
});

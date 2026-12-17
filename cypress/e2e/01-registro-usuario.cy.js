
describe("RF01 - Registro de usuário", () => {
  it("CT001 - Deve permitir cadastro com dados válidos", () => {
    const unique = `${Date.now()}${Cypress._.random(100, 999)}`;
    const name = "Cypress QA";
    const email = `cypress.registro.${unique}@example.com`;

    cy.openSignup();
    cy.get('[data-qa="signup-name"]').type(name);
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();

    cy.get("#id_gender1").check();
    cy.get('[data-qa="password"]').type("Teste@123");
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
  });

  it("CT002 - Deve impedir cadastro quando os campos obrigatórios estão vazios", () => {
    cy.openSignup();
    cy.get('[data-qa="signup-button"]').click();

    cy.get('[data-qa="signup-name"]').then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
    cy.get('[data-qa="signup-email"]').then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
    cy.location("pathname").should("eq", "/login");
  });
});

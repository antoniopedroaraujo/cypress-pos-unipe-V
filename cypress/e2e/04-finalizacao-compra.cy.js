
describe("RF04 - Finalização da compra", () => {
  beforeEach(() => {
    cy.createWebComAccount();
    cy.visit("/products");
    cy.addProductFromListing("Blue Top");
    cy.visit("/view_cart");
    cy.contains("a", "Proceed To Checkout").click();
    cy.contains("Address Details").should("be.visible");
    cy.contains("Review Your Order").should("be.visible");
    cy.contains("a", "Place Order").click();
    cy.get('[data-qa="name-on-card"]').should("be.visible");
  });

  it("CT013 - Deve concluir a compra com dados válidos", () => {
    cy.get('[data-qa="name-on-card"]').type("Cypress QA");
    cy.get('[data-qa="card-number"]').type("4111111111111111");
    cy.get('[data-qa="cvc"]').type("123");
    cy.get('[data-qa="expiry-month"]').type("12");
    cy.get('[data-qa="expiry-year"]').type("2030");
    cy.get('[data-qa="pay-button"]').click();

    cy.contains("Congratulations! Your order has been confirmed!").should("be.visible");
  });

  it("CT014 - Deve impedir a confirmação do pagamento sem preencher os dados obrigatórios", () => {
    cy.get('[data-qa="pay-button"]').click();

    cy.get('[data-qa="name-on-card"]').then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
    cy.get('[data-qa="card-number"]').then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
    cy.get('[data-qa="cvc"]').then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
    cy.location("pathname").should("include", "/payment");
  });
});

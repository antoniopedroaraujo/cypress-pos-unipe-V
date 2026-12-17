
describe("RF03 - Adição de itens ao carrinho", () => {
  beforeEach(() => {
    cy.visit("/products");
  });

  it("CT009 - Deve adicionar um produto ao carrinho", () => {
    cy.addProductFromListing("Blue Top");
    cy.visit("/view_cart");

    cy.get("#cart_info").should("contain.text", "Blue Top");
    cy.get("#cart_info").find(".cart_quantity").should("contain.text", "1");
    cy.get("#cart_info").find(".cart_price").should("be.visible");
  });

  it("CT010 - Deve adicionar dois produtos diferentes ao carrinho", () => {
    cy.addProductFromListing("Blue Top");
    cy.addProductFromListing("Men Tshirt");
    cy.visit("/view_cart");

    cy.get("#cart_info").should("contain.text", "Blue Top");
    cy.get("#cart_info").should("contain.text", "Men Tshirt");
    cy.get("#cart_info tbody tr").should("have.length.at.least", 2);
  });
});

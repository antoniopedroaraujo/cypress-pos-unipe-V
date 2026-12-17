
describe("RF02 - Pesquisa e visualização de produtos", () => {
  beforeEach(() => {
    cy.visit("/products");
  });

  it("CT005 - Deve encontrar um produto existente pela pesquisa", () => {
    cy.get("#search_product").should("be.visible").type("Blue Top");
    cy.get("#submit_search").click();

    cy.contains("h2", "Searched Products").should("be.visible");
    cy.get(".features_items").should("contain.text", "Blue Top");
    cy.get(".features_items .product-image-wrapper").should("have.length.greaterThan", 0);
  });

  it("CT006 - Não deve apresentar produtos para uma pesquisa inexistente", () => {
    cy.get("#search_product").should("be.visible").type("ProdutoInexistente123");
    cy.get("#submit_search").click();

    cy.contains("h2", "Searched Products").should("be.visible");
    cy.get(".features_items .product-image-wrapper").should("not.exist");
  });
});

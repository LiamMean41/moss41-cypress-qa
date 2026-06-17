describe("Search", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.dismissCookieBanner();
  });

  it("searches from the navbar search box", () => {
    cy.get(".nav-search-input").type("arduino{enter}");
    cy.url().should("include", "/search.php");
    cy.url().should("include", "q=arduino");
    cy.get(".box").should("have.length.greaterThan", 0);
  });

  it("shows matching results for a known term on the search page", () => {
    cy.visit("/search.php?q=arduino");
    cy.get(".search-input").should("have.value", "arduino");
    cy.get(".box").should("have.length.greaterThan", 0);
    // The term can match a post's title or its description, so assert
    // relevance across the whole results list rather than just the title.
    cy.get(".box").invoke("text").should("match", /arduino/i);
  });

  it("handles a search with no results gracefully", () => {
    cy.visit("/search.php?q=zzzzznotarealtermzzzzz");
    cy.get(".search-form").should("be.visible");
    cy.get(".box").should("have.length", 0);
  });
});

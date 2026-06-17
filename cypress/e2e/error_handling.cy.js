describe("404 handling", () => {
  beforeEach(() => {
    // Visiting first lets the real browser pass the site's JS bot-challenge
    // and store its cookie, so the subsequent cy.request isn't itself
    // intercepted by the challenge and reported as a false 200.
    cy.visit("/");
  });

  it("returns a 404 status with a not-found message for a page that doesn't exist", () => {
    cy.request({ url: "/nonexistent-page-xyz", failOnStatusCode: false }).then((res) => {
      expect(res.status).to.eq(404);
      expect(res.body).to.match(/not found/i);
    });
  });
});

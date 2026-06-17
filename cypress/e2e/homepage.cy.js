describe("Homepage", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("loads with the correct title and brand", () => {
    cy.title().should("eq", "Moss41");
    cy.get(".navbar-brand").should("contain.text", "Moss41").and("have.attr", "href", "/");
  });

  it("shows the cookie consent banner on first visit", () => {
    cy.get("#cookie-consent").should("be.visible");
    cy.contains("#cookie-consent", "strictly-necessary cookie");
  });

  it("renders primary navigation links", () => {
    cy.get(".navbar").within(() => {
      cy.contains("a.nav-link", "Discover").should("have.attr", "href", "/discover.php");
      cy.contains("a.nav-link", "Sign Up").should("have.attr", "href", "/signup.php");
    });
  });

  it("shows the quote of the month", () => {
    cy.dismissCookieBanner();
    cy.contains("h1", "Quote of the Month:").should("be.visible");
    cy.get("#wrap").contains("h2", "―").should("be.visible");
  });

  it("lists latest posts as clickable cards", () => {
    cy.dismissCookieBanner();
    cy.contains("h1", "Latest posts")
      .parent()
      .find(".box")
      .should("have.length.greaterThan", 0)
      .each(($box) => {
        cy.wrap($box).find("h2 a").should("have.attr", "href").and("match", /postpage\.php\?id=\d+/);
        cy.wrap($box).find("p").invoke("text").should("not.be.empty");
      });
  });

  it("renders the site footer with navigation and copyright", () => {
    cy.get("footer.site-footer").within(() => {
      cy.contains("a", "Discover").should("have.attr", "href", "/discover.php");
      cy.contains("a", "All Posts").should("have.attr", "href", "/posts/viewposts.php");
      cy.contains("a", "Resources").should("have.attr", "href", "/resources.php");
      cy.contains("a", "Terminal").should("have.attr", "href", "/terminal.php");
      cy.contains("a", "Contact").should("have.attr", "href", "/contact.php");
      cy.contains("a", "RSS Feed").should("have.attr", "href", "/feed.php");
      cy.contains("a", "Cookie settings").should("have.attr", "href", "/cookie-preferences.php");
    });
    cy.get(".footer-bottom").should("contain.text", "Moss41");
  });
});

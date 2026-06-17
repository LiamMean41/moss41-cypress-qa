describe("Site navigation", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.dismissCookieBanner();
  });

  it("navigates to Discover via the navbar", () => {
    cy.contains(".navbar a.nav-link", "Discover").click();
    cy.url().should("include", "/discover.php");
    cy.contains("h1", "Popular this week");
  });

  it("navigates to Sign Up via the navbar", () => {
    cy.contains(".navbar a.nav-link", "Sign Up").click();
    cy.url().should("include", "/signup.php");
    cy.contains("h1", "Sign Up");
  });

  it("returns home when clicking the brand logo", () => {
    cy.contains(".navbar a.nav-link", "Discover").click();
    cy.get(".navbar-brand").click();
    cy.url().should("eq", `${Cypress.config().baseUrl}/`);
  });

  const footerLinks = [
    { text: "Discover", path: "/discover.php", heading: "Popular this week" },
    { text: "All Posts", path: "/posts/viewposts.php", heading: "All posts made:" },
    { text: "Resources", path: "/resources.php", heading: "Resources:" },
    { text: "Terminal", path: "/terminal.php", heading: null },
    { text: "Contact", path: "/contact.php", heading: "Contact" },
  ];

  footerLinks.forEach(({ text, path, heading }) => {
    it(`navigates to ${text} via the footer`, () => {
      cy.get("footer.site-footer").contains("a", text).click();
      cy.url().should("include", path);
      if (heading) cy.contains("h1", heading);
    });
  });

  it("opens a blog post from the homepage Latest posts list", () => {
    cy.get(".box").first().find("h2 a").invoke("text").then((title) => {
      cy.get(".box").first().find("h2 a").click();
      cy.url().should("include", "/posts/postpage.php?id=");
      cy.get("h1").should("contain.text", title.trim());
    });
  });
});

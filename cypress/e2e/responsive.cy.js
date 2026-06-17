describe("Responsive layout", () => {
  it("collapses navigation behind a toggle button on mobile", () => {
    cy.viewport(375, 667);
    cy.visit("/");
    cy.dismissCookieBanner();
    cy.get(".navbar-toggler").should("be.visible");
    cy.get(".navbar-collapse").should("not.be.visible");
    cy.get(".navbar-toggler").click();
    cy.get(".navbar-collapse").should("be.visible");
    cy.contains(".navbar-collapse a.nav-link", "Discover").should("be.visible");
  });

  it("shows full navigation without a toggle on desktop", () => {
    cy.viewport(1280, 800);
    cy.visit("/");
    cy.dismissCookieBanner();
    cy.get(".navbar-collapse").should("be.visible");
    cy.contains(".navbar a.nav-link", "Sign Up").should("be.visible");
  });

  it("keeps the footer readable on a small viewport", () => {
    cy.viewport(375, 667);
    cy.visit("/");
    cy.dismissCookieBanner();
    cy.get("footer.site-footer").scrollIntoView().should("be.visible");
    cy.contains("footer.site-footer a", "Contact").should("be.visible");
  });
});

describe("Animation toggle button", () => {
  it("toggles its label and style when clicked", () => {
    cy.visit("/");
    cy.dismissCookieBanner();
    cy.get("nav").contains("#animationButton", "Pause Animation");
    cy.get("nav #animationButton").click();
    cy.get("nav").contains("#animationButton", "Play Animation");
    cy.get("nav #animationButton").click();
    cy.get("nav").contains("#animationButton", "Pause Animation");
  });
});

describe("Cookie consent banner", () => {
  beforeEach(() => {
    cy.clearCookies();
  });

  it("is shown on a fresh visit with Decline and Accept actions", () => {
    cy.visit("/");
    cy.get("#cookie-consent").should("be.visible");
    cy.get("#cc-decline").should("contain.text", "Decline");
    cy.get("#cc-accept").should("contain.text", "Accept");
  });

  it("declining sets a declined cookie and removes the banner", () => {
    cy.visit("/");
    cy.get("#cc-decline").click();
    cy.get("#cookie-consent").should("not.exist");
    cy.getCookie("cookie_consent").should("have.property", "value", "declined");
  });

  it("accepting sets an accepted cookie and removes the banner", () => {
    cy.visit("/");
    cy.get("#cc-accept").click();
    cy.get("#cookie-consent").should("not.exist");
    cy.getCookie("cookie_consent").should("have.property", "value", "accepted");
  });

  it("does not re-show the banner after the consent cookie is set", () => {
    cy.visit("/");
    cy.get("#cc-accept").click();
    cy.reload();
    cy.get("#cookie-consent").should("not.exist");
  });
});

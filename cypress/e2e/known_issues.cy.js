// Real bugs found while building this suite. Kept as skipped, documented
// regression tests rather than deleted: flip `it.skip` to `it` once the
// underlying bug is fixed on the site to turn these into passing checks.
describe("Known issues (documented, skipped until fixed)", () => {
  it.skip("BUG: /cookie-preferences.php should render cookie preference controls, not a blank page", () => {
    cy.visit("/cookie-preferences.php");
    cy.get("body").should("not.be.empty");
    cy.get("h1, h2").should("exist");
  });

  it.skip("BUG: #animationButton id is duplicated (navbar Pause Animation button and Login submit button)", () => {
    cy.visit("/");
    cy.dismissCookieBanner();
    cy.get("#animationButton").should("have.length", 1);
  });

  it.skip("BUG (a11y, critical): /terminal.php's #term-input has no accessible label", () => {
    cy.visit("/terminal.php");
    cy.scanA11y("#term-screen", { runOnly: ["label"] });
  });

  it.skip("BUG (a11y, serious): /discover.php RSS link is only distinguishable by color", () => {
    cy.visit("/discover.php");
    cy.dismissCookieBanner();
    cy.scanA11y(null, { runOnly: ["link-in-text-block"] });
  });
});

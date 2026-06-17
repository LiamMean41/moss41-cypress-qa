import "cypress-axe";

Cypress.Commands.add("dismissCookieBanner", (choice = "decline") => {
  cy.get("body").then(($body) => {
    if ($body.find("#cookie-consent").length) {
      cy.get(choice === "accept" ? "#cc-accept" : "#cc-decline").click();
      cy.get("#cookie-consent").should("not.exist");
    }
  });
});

Cypress.Commands.add("scanA11y", (context, options) => {
  cy.injectAxe();
  cy.checkA11y(
    context,
    options || {
      rules: { "color-contrast": { enabled: false } },
    }
  );
});

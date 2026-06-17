describe("Interactive terminal easter egg", () => {
  beforeEach(() => {
    cy.visit("/terminal.php");
  });

  it("greets the user and focuses the input", () => {
    cy.contains("#term-output", "type help to begin");
    cy.get("#term-input").should("have.focus");
  });

  it("lists available commands for help", () => {
    cy.get("#term-input").type("help{enter}");
    cy.get("#term-output").should("contain.text", "available commands:");
    cy.get("#term-output").should("contain.text", "whoami");
    cy.get("#term-output").should("contain.text", "theme");
  });

  it("identifies the visitor as a guest via whoami", () => {
    cy.get("#term-input").type("whoami{enter}");
    cy.get("#term-output").should("contain.text", "guest");
  });

  it("lists posts via ls", () => {
    cy.get("#term-input").type("ls{enter}");
    cy.get("#term-output").should("contain.text", "Sonar System");
  });

  it("reports an error for an unknown command", () => {
    cy.get("#term-input").type("bogus-command-xyz{enter}");
    cy.get("#term-output").should("contain.text", "command not found: bogus-command-xyz");
  });

  it("clears the screen on clear", () => {
    cy.get("#term-input").type("help{enter}");
    cy.get("#term-output").should("contain.text", "available commands:");
    cy.get("#term-input").type("clear{enter}");
    cy.get("#term-output").should("not.contain.text", "available commands:");
  });
});

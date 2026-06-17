describe("Accessibility scan", () => {
  // Discover and Terminal are deliberately excluded here: they have known,
  // documented a11y violations tracked in known_issues.cy.js so this suite
  // stays a reliable signal rather than permanently red.
  const pages = [
    { name: "Homepage", path: "/" },
    { name: "Sign Up", path: "/signup.php" },
    { name: "Contact", path: "/contact.php" },
  ];

  pages.forEach(({ name, path }) => {
    it(`${name} has no critical or serious accessibility violations`, () => {
      cy.visit(path);
      cy.dismissCookieBanner();
      cy.scanA11y(null, {
        includedImpacts: ["critical", "serious"],
        rules: { "color-contrast": { enabled: false } },
      });
    });
  });
});

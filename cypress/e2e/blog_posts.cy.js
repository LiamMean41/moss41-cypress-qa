describe("Blog posts", () => {
  it("lists all posts on the All Posts page", () => {
    cy.visit("/posts/viewposts.php");
    cy.contains("h1", "All posts made:");
    cy.get(".box").should("have.length.greaterThan", 0);
    cy.get(".box h2 a").each(($a) => {
      cy.wrap($a).should("have.attr", "href").and("match", /postpage\.php\?id=\d+/);
    });
  });

  it("opens a post from the All Posts list and shows its full content", () => {
    cy.visit("/posts/viewposts.php");
    cy.get(".box h2 a").first().invoke("text").then((title) => {
      cy.get(".box h2 a").first().click();
      cy.url().should("include", "postpage.php?id=");
      cy.get("h1").should("contain.text", title.trim());
    });
  });

  it("renders a specific post directly by id with related posts and comments sections", () => {
    cy.visit("/posts/postpage.php?id=12");
    cy.contains("h1", "Making my own Sonar System");
    cy.contains("h2", "Related posts");
    cy.contains("h2", "Comments");
  });
});

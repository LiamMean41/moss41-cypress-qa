// These specs exercise account-mutating forms (login, signup, forgot password,
// newsletter) against a live production site. To avoid creating real accounts
// or triggering real password-reset/subscription side effects, the actual
// POST is intercepted and stubbed: we assert the form assembles the right
// request instead of letting it reach the server.

describe("Login form (homepage)", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.dismissCookieBanner();
  });

  const loginForm = () => cy.contains("h1", "Login").parents(".container").find("form");

  it("renders email and password fields", () => {
    loginForm().find('input[type="email"]#email').should("exist");
    loginForm().find('input[type="password"]#password').should("exist");
    loginForm().contains("a", "Sign up!").should("have.attr", "href", "signup.php");
    loginForm().contains("a", "Forgot your password?").should("have.attr", "href", "forgot_password.php");
  });

  it("submits credentials to the server without leaking a real request", () => {
    // The site's bot-challenge appends a `?i=1` query param after its initial
    // redirect, and these forms have no `action` so they post back to
    // whatever the current URL is — match with-or-without that query string.
    cy.intercept("POST", /www\.moss41\.ie\/(\?i=\d+)?$/, (req) => {
      req.reply({ statusCode: 200, body: "<html><body>stubbed</body></html>" });
    }).as("loginSubmit");

    loginForm().find("#email").type("portfolio-test@example.com");
    loginForm().find("#password").type("not-a-real-password");
    loginForm().find('button[type="submit"]').click();

    cy.wait("@loginSubmit").its("request.body").should("include", "email=portfolio-test%40example.com");
  });
});

describe("Sign up form", () => {
  beforeEach(() => {
    cy.visit("/signup.php");
    cy.dismissCookieBanner();
  });

  const signupForm = () => cy.contains("h1", "Sign Up").parents(".container").find("form");

  it("renders username, email and password fields", () => {
    signupForm().within(() => {
      cy.get("#username").should("have.attr", "name", "username");
      cy.get("#email").should("have.attr", "name", "email");
      cy.get("#password").should("have.attr", "type", "password");
      cy.contains("button", "Sign Up");
    });
  });

  it("submits the new account request without creating a real account", () => {
    cy.intercept("POST", /signup\.php(\?i=\d+)?$/, (req) => {
      req.reply({ statusCode: 200, body: "<html><body>stubbed</body></html>" });
    }).as("signupSubmit");

    const username = `qa_portfolio_${Date.now()}`;
    signupForm().find("#username").type(username);
    signupForm().find("#email").type(`${username}@example.com`);
    signupForm().find("#password").type("not-a-real-password");
    signupForm().contains("button", "Sign Up").click();

    cy.wait("@signupSubmit").its("request.body").should("include", `username=${username}`);
  });
});

describe("Forgot password form", () => {
  beforeEach(() => {
    cy.visit("/forgot_password.php");
    cy.dismissCookieBanner();
  });

  it("requires an email address before submitting", () => {
    cy.intercept("POST", /forgot_password\.php(\?i=\d+)?$/).as("resetSubmit");
    cy.get('button[type="submit"]').click();
    cy.get("#email:invalid").should("exist");
    cy.get("@resetSubmit.all").should("have.length", 0);
  });

  it("submits a reset request without triggering a real email", () => {
    cy.intercept("POST", /forgot_password\.php(\?i=\d+)?$/, (req) => {
      req.reply({ statusCode: 200, body: "<html><body>stubbed</body></html>" });
    }).as("resetSubmit");

    cy.get("#email").type("portfolio-test@example.com");
    cy.get('button[type="submit"]').click();

    cy.wait("@resetSubmit").its("request.body").should("include", "email=portfolio-test%40example.com");
  });
});

describe("Newsletter subscribe form (Discover page)", () => {
  beforeEach(() => {
    cy.visit("/discover.php");
    cy.dismissCookieBanner();
  });

  it("requires an email address before submitting", () => {
    cy.intercept("POST", "/subscribe.php").as("subscribeSubmit");
    cy.get(".newsletter-form").contains("button", "Subscribe").click();
    cy.get('.newsletter-form input[type="email"]:invalid').should("exist");
    cy.get("@subscribeSubmit.all").should("have.length", 0);
  });

  it("submits a subscription request without creating a real subscriber", () => {
    cy.intercept("POST", "/subscribe.php", (req) => {
      req.reply({ statusCode: 200, body: "<html><body>stubbed</body></html>" });
    }).as("subscribeSubmit");

    cy.get(".newsletter-form input[type=\"email\"]").type("portfolio-test@example.com");
    cy.get(".newsletter-form").contains("button", "Subscribe").click();

    cy.wait("@subscribeSubmit").its("request.body").should("include", "email=portfolio-test%40example.com");
  });
});

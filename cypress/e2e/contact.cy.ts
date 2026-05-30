// cypress/e2e/contact.cy.ts
// E2E tests for the Contact form (RHF + Zod validation via UI)

describe('Contact Form', () => {
  beforeEach(() => {
    cy.visit('/contact');
  });

  it('renders the contact form', () => {
    cy.dataCy('contact-form').should('be.visible');
    cy.dataCy('contact-name').should('exist');
    cy.dataCy('contact-email').should('exist');
    cy.dataCy('contact-subject').should('exist');
    cy.dataCy('contact-message').should('exist');
  });

  it('shows validation errors on empty submit', () => {
    cy.dataCy('submit-contact').click();
    cy.contains('Name is required').should('be.visible');
    cy.contains('Invalid email').should('be.visible');
  });

  it('shows success message after valid submission', () => {
    cy.dataCy('contact-name').type('Alice Smith');
    cy.dataCy('contact-email').type('alice@example.com');
    cy.dataCy('contact-subject').type('Test Subject');
    cy.dataCy('contact-message').type('This is a test message with enough content.');
    cy.dataCy('submit-contact').click();
    cy.dataCy('success-message').should('be.visible');
    cy.contains('Message Sent!').should('be.visible');
  });
});

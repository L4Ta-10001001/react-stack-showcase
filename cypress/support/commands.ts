// Custom Cypress commands
// Example: cy.dataCy('selector') shorthand
Cypress.Commands.add('dataCy', (selector: string) => {
  return cy.get(`[data-testid="${selector}"]`);
});

declare global {
  namespace Cypress {
    interface Chainable {
      dataCy(selector: string): Chainable<JQuery<HTMLElement>>;
    }
  }
}

// cypress/e2e/notes.cy.ts
// E2E tests for the Notes page (MobX store interaction via UI)

describe('Notes Page', () => {
  beforeEach(() => {
    cy.visit('/notes');
  });

  it('displays existing notes on load', () => {
    cy.dataCy('notes-list').within(() => {
      cy.dataCy('note-card').should('have.length.at.least', 1);
    });
  });

  it('adds a new note with valid data', () => {
    cy.dataCy('note-title').type('Cypress Test Note');
    cy.dataCy('note-content').type('This note was added by a Cypress E2E test.');
    cy.dataCy('add-note-btn').click();

    cy.dataCy('notes-list').should('contain.text', 'Cypress Test Note');
  });

  it('shows validation errors for empty form submission', () => {
    cy.dataCy('add-note-btn').click();
    cy.contains('Title must be at least 3 characters').should('be.visible');
    cy.contains('Content must be at least 10 characters').should('be.visible');
  });

  it('filters notes using search input', () => {
    // Add a unique note first
    cy.dataCy('note-title').type('UniqueSearchTerm');
    cy.dataCy('note-content').type('Content for the unique search test note.');
    cy.dataCy('add-note-btn').click();

    // Search for it
    cy.dataCy('search-input').type('UniqueSearchTerm');
    cy.dataCy('note-card').should('have.length', 1);
    cy.dataCy('notes-list').should('contain.text', 'UniqueSearchTerm');
  });

  it('deletes a note', () => {
    // Count initial notes
    cy.dataCy('note-card').its('length').then((initialCount) => {
      cy.dataCy('delete-note-btn').first().click();
      cy.dataCy('note-card').should('have.length', initialCount - 1);
    });
  });
});

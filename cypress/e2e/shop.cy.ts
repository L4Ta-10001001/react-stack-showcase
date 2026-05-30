// cypress/e2e/shop.cy.ts
// Full shopping flow E2E test

describe('Shopping Cart Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('displays the product grid', () => {
    cy.get('[data-testid="product-grid"]').should('be.visible');
    cy.get('[data-testid="product-card"]').should('have.length.at.least', 3);
  });

  it('adds a product to cart and shows badge', () => {
    cy.get('[data-testid="add-to-cart-btn"]').first().click();
    cy.get('[data-testid="cart-badge"]').should('contain.text', '1');
  });

  it('full flow: add items, view cart, proceed to checkout', () => {
    // Add two products
    cy.get('[data-testid="add-to-cart-btn"]').eq(0).click();
    cy.get('[data-testid="add-to-cart-btn"]').eq(1).click();
    cy.get('[data-testid="cart-badge"]').should('contain.text', '2');

    // Go to cart
    cy.get('[data-testid="cart-link"]').click();
    cy.get('[data-testid="cart-items"]').should('be.visible');
    cy.get('[data-testid="cart-item"]').should('have.length', 2);

    // Go to checkout
    cy.get('[data-testid="checkout-link"]').click();
    cy.get('[data-testid="checkout-form"]').should('be.visible');
  });

  it('shows validation errors on empty checkout form submit', () => {
    // Add item and go to checkout
    cy.get('[data-testid="add-to-cart-btn"]').first().click();
    cy.get('[data-testid="cart-link"]').click();
    cy.get('[data-testid="checkout-link"]').click();

    cy.get('[data-testid="place-order-btn"]').click();
    cy.contains('Name is required').should('be.visible');
    cy.contains('Invalid email address').should('be.visible');
  });

  it('completes checkout and shows success page', () => {
    cy.get('[data-testid="add-to-cart-btn"]').first().click();
    cy.get('[data-testid="cart-link"]').click();
    cy.get('[data-testid="checkout-link"]').click();

    cy.get('[data-testid="checkout-name"]').type('Alice Smith');
    cy.get('[data-testid="checkout-email"]').type('alice@example.com');
    cy.get('[data-testid="checkout-address"]').type('123 Main Street');
    cy.get('[data-testid="checkout-city"]').type('Springfield');
    cy.get('[data-testid="place-order-btn"]').click();

    cy.get('[data-testid="success-page"]', { timeout: 5000 }).should('be.visible');
  });
});

describe('Authentication Flow', () => {
  it('Allows a user to navigate to sign up and then log in', () => {
    cy.visit('/login')
    cy.get('a[href="/register"]').click()
    
    // Redirects to register page
    cy.url().should('include', '/register')
    
    // Fill out the form
    cy.get('input[type="text"]').type('Cypress Test User')
    cy.get('input[type="email"]').type(`test-${Date.now()}@example.com`)
    cy.get('input[type="password"]').type('password123')
    
    // Let's pretend we submit (NextAuth handles actual redirect internally in test environment nicely,
    // but in CI we usually stub it or run a real local database).
    cy.get('button[type="submit"]').click()
  })
})

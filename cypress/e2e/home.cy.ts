describe('Home Page Flow', () => {
  it('Loads the Netflix clone successfully', () => {
    // Requires local server running
    cy.visit('/')
    
    // Validates static UI
    cy.contains('NETFLIX').should('be.visible')
    cy.contains('Home').should('be.visible')
    cy.contains('Trending Now').should('be.visible')
  })
})

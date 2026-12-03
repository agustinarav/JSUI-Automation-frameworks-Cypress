
describe('User Login', () => {

  it('Successful login with valid credentials', () => {

    cy.visit('/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.url().should('include', '/inventory.html')
  })

it('Login with invalid credentials', () => {

  cy.visit('/')
  cy.get('#user-name').type('invalid_user')
  cy.get('#password').type('wrong_password')
  cy.get('#login-button').click()
  cy.get('[data-test="error"]')
    .should('be.visible')
    .and('contain', 'Username and password do not match')
})

it('Login with a blocked user account', () => {

  cy.visit('/')
  cy.get('#user-name').type('locked_out_user')
  cy.get('#password').type('secret_sauce')
  cy.get('#login-button').click()
  cy.get('[data-test="error"]')
    .should('be.visible')
    .and('contain', 'Sorry, this user has been locked out')
})


describe('Shopping Cart', () => {

  it('Remove a product from the shopping cart', () => {
   
    cy.visit('/')
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()    
    cy.get('#add-to-cart-sauce-labs-backpack').click()    
    cy.get('.shopping_cart_link').click()    
    cy.get('#remove-sauce-labs-backpack').click()    
    cy.get('.cart_item').should('not.exist')
  })

})



})

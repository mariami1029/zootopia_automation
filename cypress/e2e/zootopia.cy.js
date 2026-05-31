describe('Zootopia Full E2E Suite', () => {

  beforeEach(() => {
    cy.visit('https://zootopia.ge/ka')
  })

  it('Successful registration', () => {

    cy.contains('შესვლა').click()
    cy.contains('გაიარეთ რეგისტრაცია').click()

    cy.get('input[name="name"]').type('მარიამი')
    cy.get('input[name="surname"]').type('მასურაშვილი')
    cy.get('input[type="email"]').type(`test${Date.now()}@mail.com`)
    cy.get('input[name="phone"]').type('591097313')
    cy.get('input[name="personalNumber"]').type('43701047566')

    cy.get('input[type="password"]').first().type('mari1234!')
    cy.get('input[type="password"]').eq(1).type('mari1234!')

    cy.get('input[type="checkbox"]').check()

    cy.contains('რეგისტრაცია').click()

    cy.contains(/წარმატებით|რეგისტრაცია წარმატებით/i).should('be.visible')
    cy.url().should('include', '/ka')
  })

  it('Valid login', () => {

    cy.contains('შესვლა').click()

    cy.get('input[type="email"]').type('m_masurashvili66@gmail.com')
    cy.get('input[type="password"]').type('mari1234!')

    cy.contains('ავტორიზაცია').click()

    cy.url().should('include', '/ka')
    cy.get('body').should('be.visible')
  })

  it('Invalid login', () => {

    cy.contains('შესვლა').click()

    cy.get('input[type="email"]').type('m_masurashvili66@gmail.com')
    cy.get('input[type="password"]').type('mari1111')

    cy.contains('ავტორიზაცია').click()

    cy.contains(/არასწორი|error|incorrect/i).should('be.visible')
    cy.url().should('include', '/ka')
  })

  it('Add product from top products to cart', () => {

    cy.contains('ტოპ პროდუქტები').should('be.visible')

    cy.get('.product, .card, .item')
      .first()
      .within(() => {
        cy.get('.cart-icon, .add-to-cart, button').click()
      })

    cy.get('.cart-icon, .header-cart').click()

    cy.contains('კალათა').should('be.visible')
    cy.get('.cart-item, .product').should('exist')
  })

  it('Increase product quantity in cart', () => {

    cy.get('.product, .card, .item')
      .first()
      .within(() => {
        cy.get('.cart-icon, .add-to-cart, button').click()
      })

    cy.get('.cart-icon, .header-cart').click()

    cy.get('.increase-btn, .plus, button').first().click()

    cy.get('.quantity, .count').should('exist')
    cy.get('.total-price, .price').should('exist')
  })

})
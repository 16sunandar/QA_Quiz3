
describe('Quiz 3 Testing page Login OrangeHRM', () => {

  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })

  it('TC-001 Login dengan username dan password yang benar', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.contains('button', 'Login').click()
    cy.url().should('include', '/dashboard')
  })

  it('TC-002 login dengan username dan password yang salah', () => {
    cy.get('input[name="username"]').type('Adminn')
    cy.get('input[name="password"]').type('admin1234')
    cy.contains('button', 'Login').click()
    cy.contains('Invalid credentials').should('be.visible')
  })

  it('TC-003 login dengan username yang benar tapi password yang salah', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('123323')
    cy.contains('button', 'Login').click()
    cy.contains('Invalid credentials').should('be.visible')
  })

  it('TC-004 login dengan username salah dan password yang benar', () => {
    cy.get('input[name="username"]').type('administrator')
    cy.get('input[name="password"]').type('admin123')
    cy.contains('button', 'Login').click()
    cy.contains('Invalid credentials').should('be.visible')
  })

  it('TC-005 Klik Forgot your password?', () => {
    cy.contains('Forgot your password?').click()
    cy.url().should('include', 'requestPasswordResetCode')
  })

  it('TC-006 Melihat tampilan reset password', () => {
    cy.contains('Forgot your password?').click()
    cy.contains('Reset Password').should('be.visible')
    cy.get('input[name="username"]').should('be.visible')
    cy.contains('button', 'Reset Password').should('be.visible')
  })

  it('TC-007 Reset password tanpa username', () => {
    cy.contains('Forgot your password?').click()
    cy.contains('button', 'Reset Password').click()
    cy.contains('Required').should('be.visible')
  })

  it('TC-008 Masukan username yang salah', () => {
    cy.contains('Forgot your password?').click()
    cy.get('input[name="username"]').type('Adminss')
    cy.contains('button', 'Reset Password').click()
    cy.contains('Reset Password link sent successfully').should('not.exist')
  })

  it('TC-009 Klik Cancel', () => {
    cy.contains('Forgot your password?').click()
    cy.contains('button', 'Cancel').click()
    cy.url().should('include', '/auth/login')
  })

  it('TC-010 Klik login tanpa memasukan username dan password', () => {
    cy.contains('button', 'Login').click()
    cy.get('.oxd-input-field-error-message')
      .should('have.length', 2)
    cy.contains('Required').should('be.visible')
  })

  it('TC-011 Klik Link OrangeHRM', () => {
    cy.contains('a', 'OrangeHRM, Inc')
      .should('be.visible')
      .and('have.attr', 'href')
      .and('include', 'orangehrm.com')
  })

  it('TC-012 Memastikan password disembunyikan', () => {
    cy.get('input[name="password"]').type('admin123')
    cy.get('input[name="password"]')
      .should('have.attr', 'type', 'password')
  })

})

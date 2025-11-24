// Arquivo: 11-checkout-completo.cy.js
import { faker } from '@faker-js/faker';

describe('Test Case 11: Complete Checkout Process', () => {

  // Gerando dados aleatórios para cadastro e pagamento
  const userName = faker.person.firstName() + ' ' + faker.person.lastName();
  const userEmail = faker.internet.email();
  const password = faker.internet.password({ length: 10 });
  const cardName = faker.person.firstName() + ' ' + faker.person.lastName();
  const cardNumber = '4111111111111111';
  const cvc = '123';
  const expMonth = '12';
  const expYear = '2025';

  it('Deve realizar cadastro, adicionar produtos, checkout, pagamento e excluir conta', () => {

    // 1. Acessar o site
    cy.visit('https://automationexercise.com');

    // 2. Verificar home page
    cy.get('img[alt="Website for automation practice"]').should('be.visible');

    // 3. Clicar em 'Signup / Login'
    cy.get('a[href="/login"]').click();

    // 4. Preencher cadastro
    cy.get('[data-qa="signup-name"]').type(userName);
    cy.get('[data-qa="signup-email"]').type(userEmail);
    cy.get('[data-qa="signup-button"]').click();

    // 5. Preencher informações da conta
    cy.get('input[id="id_gender2"]').check();
    cy.get('[data-qa="password"]').type(password);
    cy.get('[data-qa="days"]').select('15');
    cy.get('[data-qa="months"]').select('February');
    cy.get('[data-qa="years"]').select('1990');
    cy.get('#newsletter').check();
    cy.get('#optin').check();
    cy.get('[data-qa="first_name"]').type(faker.person.firstName());
    cy.get('[data-qa="last_name"]').type(faker.person.lastName());
    cy.get('[data-qa="company"]').type(faker.company.name());
    cy.get('[data-qa="address"]').type(faker.location.streetAddress());
    cy.get('[data-qa="address2"]').type(faker.location.secondaryAddress());
    cy.get('[data-qa="country"]').select('Canada');
    cy.get('[data-qa="state"]').type(faker.location.state());
    cy.get('[data-qa="city"]').type(faker.location.city());
    cy.get('[data-qa="zipcode"]').type(faker.location.zipCode());
    cy.get('[data-qa="mobile_number"]').type(faker.phone.number());

    // 6. Criar conta
    cy.get('[data-qa="create-account"]').click();
    cy.get('[data-qa="account-created"]').should('contain.text', 'Account Created!');
    cy.get('[data-qa="continue-button"]').click();

    // 7. Verificar login
    cy.contains('li a b', userName).should('be.visible');

    // 8. Adicionar produtos ao carrinho
    cy.get('.features_items .col-sm-4').first().contains('Add to cart').click();
    cy.get('.modal-content').contains('Continue Shopping').click();
    cy.get('.features_items .col-sm-4').eq(1).contains('Add to cart').click();
    cy.get('.modal-content').contains('View Cart').click();

    // 9. Verificar carrinho
    cy.url().should('include', '/view_cart');

    // 10. Proceed to Checkout
    cy.contains('a', 'Proceed To Checkout').click();

    // 11. Verificar detalhes do endereço
    cy.contains('Address Details').should('be.visible');
    cy.contains('Review Your Order').should('be.visible');

    // 12. Inserir comentário e clicar 'Place Order'
    cy.get('textarea[name="message"]').type('Teste de pedido automático');
    cy.contains('a', 'Place Order').click();

    // 13. Preencher detalhes de pagamento
    cy.get('input[name="name_on_card"]').type(cardName);
    cy.get('input[name="card_number"]').type(cardNumber);
    cy.get('input[name="cvc"]').type(cvc);
    cy.get('input[name="expiry_month"]').type(expMonth);
    cy.get('input[name="expiry_year"]').type(expYear);

    // 14. Pagar e confirmar pedido
    cy.contains('button', 'Pay and Confirm Order').click();

    // 15. Verificar sucesso de forma confiável
    // Evita conflito com mensagens de newsletter
    cy.url({ timeout: 10000 }).should('include', '/payment_done');
    cy.contains('h2', 'Order Placed!').should('be.visible');

    // 16. Excluir conta
    cy.get('a[href="/delete_account"]').click();
    cy.get('[data-qa="account-deleted"]').should('contain.text', 'Account Deleted!');
    cy.get('[data-qa="continue-button"]').click();

  });

});

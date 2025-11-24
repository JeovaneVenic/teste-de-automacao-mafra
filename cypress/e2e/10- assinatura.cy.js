// Arquivo: 10-subscription.cy.js

describe('Test Case: Subscription na Home Page', () => {

  it('Deve validar o texto SUBSCRIPTION e realizar a inscrição com sucesso', () => {

    // 1. Acessar o site
    cy.visit('https://automationexercise.com');

    // 2. Verificar que a Home Page está visível
    cy.get('img[alt="Website for automation practice"]').should('be.visible');

    // 3. Scroll até o footer
    cy.scrollTo('bottom');

    // 4. Verificar texto "SUBSCRIPTION"
    cy.contains('h2', 'Subscription', { matchCase: false })
      .should('be.visible');

    // 5. Digitar e-mail no campo de inscrição
    const emailTeste = `teste_${Date.now()}@gmail.com`;

    cy.get('#susbscribe_email').type(emailTeste);

    // 6. Clicar no botão de enviar (ícone de seta)
    cy.get('#subscribe').click();

    // 7. Verificar mensagem de sucesso
    cy.contains('You have been successfully subscribed!').should('be.visible');

  });

});

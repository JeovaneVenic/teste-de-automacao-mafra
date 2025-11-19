describe('Caso de Teste 6 - Formulário de Contato', () => {

  it('Deve enviar o formulário de contato com sucesso', () => {

    // 1. Acessar a URL (usar https direto)
    cy.visit('https://automationexercise.com/');

    // 2. Verificar se a página inicial é exibida usando um seletor confiável
    cy.get('.logo').should('be.visible'); // logo do site

    // 3. Clicar em "Fale conosco"
    cy.contains('Contact us').click();

    // 4. Verificar se "Get In Touch" está visível
    cy.contains('Get In Touch').should('be.visible');

    // 5. Preencher os campos
    cy.get('[data-qa="name"]').type('João Teste');
    cy.get('[data-qa="email"]').type('joao@teste.com');
    cy.get('[data-qa="subject"]').type('Assunto de Teste');
    cy.get('[data-qa="message"]').type('Esta é uma mensagem de teste.');

    // 6. Carregar arquivo
    cy.get('input[type="file"]').selectFile('cypress/fixtures/teste.txt');

    // 7. Clicar no botão Enviar
    cy.get('[data-qa="submit-button"]').click();

    // 8. Confirmar alerta
    cy.on('window:alert', (text) => {
      expect(text).to.equal('Press OK to proceed!');
    });

    // 9. Verificar mensagem de sucesso
    cy.contains('Success! Your details have been submitted successfully.').should('be.visible');

    // 10. Clicar no botão "Home"
    cy.contains('Home').click();

    // 11. Verificar que voltou à página inicial
    cy.url().should('eq', 'https://automationexercise.com/');
    cy.get('.logo').should('be.visible');
  });

});

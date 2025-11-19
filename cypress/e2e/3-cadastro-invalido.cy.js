describe('Test Case 3: Login com email e senha incorretos', () => {

  it('Deve exibir erro ao tentar logar com credenciais inválidas', () => {

    // Visitar o site
    cy.visit('https://automationexercise.com');

    // Verificar se o logo está visível
    cy.get('img[alt="Website for automation practice"]').should('be.visible');

    // Ir para a página de login
    cy.get('a[href="/login"]').click();

    // Garantir que a página de login carregou
    cy.contains('h2', 'Login to your account').should('be.visible');

    // Preencher email e senha inválidos
    cy.get('[data-qa="login-email"]').type('email@invalido.com');
    cy.get('[data-qa="login-password"]').type('senhaerrada');

    // Interceptar a requisição de login
    cy.intercept('POST', '/login').as('loginRequest');

    // Clicar no botão de login
    cy.get('[data-qa="login-button"]').click();

    // Esperar a requisição de login terminar
    cy.wait('@loginRequest');

    // Verificar a mensagem de erro de forma robusta (baseada no texto)
    cy.contains('p', 'Your email or password is incorrect!')
      .should('be.visible');

    // Garantir que não fez login
    cy.contains('Logged in as', { matchCase: false }).should('not.exist');

    // Garantir que continua na página de login
    cy.url().should('include', '/login');

  });

});

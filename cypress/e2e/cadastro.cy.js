// Arquivo: cadastro.cy.js
// Test Case 1: Registrar Usuário, Logar, Validar Login Inválido e Excluir a Conta (com Faker.js)

import { faker } from '@faker-js/faker';

describe('Test Case 1: Register User, Login, Invalid Login and Delete Account', () => {

  // Gerando dados reais e aleatórios com Faker.js
  const userName = faker.person.firstName() + ' ' + faker.person.lastName();
  const userEmail = faker.internet.email();
  const password = faker.internet.password({ length: 10 });

  // Aumenta timeout padrão para elementos demorarem a carregar
  Cypress.config('defaultCommandTimeout', 10000);

  // Função auxiliar: Preencher informações da conta
  const fillAccountInformation = () => {
    cy.get('input[id="id_gender2"]').check(); // Título
    
    cy.get('[data-qa="password"]').type(password); // Senha
    
    // Data de nascimento
    cy.get('[data-qa="days"]').select('15');
    cy.get('[data-qa="months"]').select('February');
    cy.get('[data-qa="years"]').select('1990');

    // Newsletter e ofertas
    cy.get('#newsletter').check();
    cy.get('#optin').check();

    // Endereço e contato usando Faker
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
  };

  it('Deve registrar um novo usuário, logar, validar login inválido e deletar a conta', () => {

    // 1. Acessa a Home Page
    cy.visit('https://automationexercise.com');

    // 2. Verifica se a Home Page está visível
    cy.get('img[alt="Website for automation practice"]').should('be.visible');

    // 3. Clicar em 'Signup / Login'
    cy.get('a[href="/login"]').click();

    // 4. Verifica se 'New User Signup!' aparece
    cy.get('.signup-form h2').should('contain.text', 'New User Signup!');

    // 5. Inserir nome e e-mail (agora usando Faker)
    cy.get('[data-qa="signup-name"]').type(userName);
    cy.get('[data-qa="signup-email"]').type(userEmail);

    // 6. Clicar em 'Signup'
    cy.get('[data-qa="signup-button"]').click();

    // 7. Verifica se 'Enter Account Information' aparece
    cy.contains('h2', 'Enter Account Information', { matchCase: false }).should('be.visible');

    // 8. Preenche as informações da conta (agora com Faker)
    fillAccountInformation();

    // 9. Clicar em 'Create Account'
    cy.get('[data-qa="create-account"]').click();

    // 10. Verifica se 'Account Created!' aparece
    cy.get('[data-qa="account-created"]')
      .should('be.visible')
      .and('contain.text', 'Account Created!');

    // 11. Clicar em 'Continue'
    cy.get('[data-qa="continue-button"]').should('be.visible').click();

    // 12. Verifica se usuário está logado
    cy.contains('li a b', userName).should('be.visible');

    // 13. Teste de login inválido
    it('Deve falhar ao tentar logar com credenciais inválidas', () => {
      // 13.1. Acessa página de login
      cy.visit('https://automationexercise.com');
      cy.get('a[href="/login"]').click();

      // 13.2. Inserir credenciais inválidas
      cy.get('[data-qa="login-email"]').type('email@invalido.com');
      cy.get('[data-qa="login-password"]').type('senhaerrada');

      // 13.3. Clica em 'Login'
      cy.get('[data-qa="login-button"]').click();

      // 13.4. Verifica se a mensagem de erro aparece
      cy.get('.alert-danger').should('be.visible').and('contain.text', 'Your email or password is incorrect!');
    });

    // 14. Clicar em 'Delete Account'
    cy.get('a[href="/delete_account"]').click();

    cy.on('window:confirm', () => true);

    // 15. Verifica se 'Account Deleted!' aparece
    cy.get('[data-qa="account-deleted"]')
      .should('be.visible')
      .and('contain.text', 'Account Deleted!');

    // 16. Clicar em 'Continue'
    cy.get('[data-qa="continue-button"]').should('be.visible').click();

    // 17. Verificação final
    cy.url().should('include', 'automationexercise.com');

    // 18. Verificação da página inicial após a exclusão da conta
    cy.get('.brands_products').should('be.visible'); // Confirma que a seção de marcas está visível, validando que a página inicial foi carregada corretamente
  });
});

import { faker } from '@faker-js/faker';

describe('Caso de teste 4: Fazer logout do usuário', () => {
  const nomeUsuario = faker.person.firstName(); // <--- CORRIGIDO
  const email = faker.internet.email({ firstName: nomeUsuario });
  const senha = 'Teste123!'; // senha fixa para simplicidade

  it('Deve criar uma conta, fazer login e logout com sucesso', () => {
    // 1. Acessa o site
    cy.visit('http://automationexercise.com');

    // 2. Verifica se a página inicial está visível
    cy.get('body').should('be.visible');
    cy.title().should('include', 'Automation Exercise');

    // 3. Clica em 'Signup / Login'
    cy.contains('Signup / Login').click();

    // 4. Verifica se a opção "New User Signup!" está visível
    cy.contains('New User Signup!').should('be.visible');

    // 5. Insere nome e email para criar conta
    cy.get('input[data-qa="signup-name"]').type(nomeUsuario);
    cy.get('input[data-qa="signup-email"]').type(email);
    cy.get('button[data-qa="signup-button"]').click();

    // 6. Preenche informações obrigatórias da conta
    cy.get('#id_gender1').check();
    cy.get('#password').type(senha);
    cy.get('#days').select('1');
    cy.get('#months').select('January');
    cy.get('#years').select('2000');
    cy.get('#newsletter').check();
    cy.get('#optin').check();

    // Endereço
    cy.get('#first_name').type(nomeUsuario);
    cy.get('#last_name').type(faker.person.lastName()); // CORRIGIDO
    cy.get('#address1').type(faker.location.streetAddress());
    cy.get('#country').select('Canada');
    cy.get('#state').type(faker.location.state());
    cy.get('#city').type(faker.location.city());
    cy.get('#zipcode').type(faker.location.zipCode());
    cy.get('#mobile_number').type(faker.phone.number('##########'));

    // 7. Clica em 'Create Account'
    cy.get('button[data-qa="create-account"]').click();

    // 8. Verifica se a mensagem "Account Created!" está visível
    cy.contains('Account Created!').should('be.visible');

    // 9. Clica em 'Continue'
    cy.get('a[data-qa="continue-button"]').click();

    // 10. Verifica se está logado como o usuário criado
    cy.contains(`Logged in as ${nomeUsuario}`).should('be.visible');

    // 11. Clica em 'Logout'
    cy.contains('Logout').click();

    // 12. Verifica se o usuário foi redirecionado para a página de login
    cy.contains('Login to your account').should('be.visible');
  });
});

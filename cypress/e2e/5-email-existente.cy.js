import { faker } from '@faker-js/faker';

describe('Caso de teste 5: Cadastrar usuário com e-mail existente', () => {
  const nome = faker.person.firstName();
  const sobrenome = faker.person.lastName();
  const emailExistente = faker.internet.email({ firstName: nome, lastName: sobrenome });
  const senha = 'Teste123!';

  it('Deve criar um usuário e tentar cadastrar novamente para validar erro de e-mail existente', () => {

   
    // 1ª parte: Criar o usuário


    cy.visit('http://automationexercise.com');
    cy.title().should('include', 'Automation Exercise');
    cy.contains('Signup / Login').click();

    cy.contains('New User Signup!').should('be.visible');

    cy.get('input[data-qa="signup-name"]').type(nome);
    cy.get('input[data-qa="signup-email"]').type(emailExistente);
    cy.get('button[data-qa="signup-button"]').click();

    // formulário de criação
    cy.get('#id_gender1').check();
    cy.get('#password').type(senha);
    cy.get('#days').select('1');
    cy.get('#months').select('January');
    cy.get('#years').select('2000');
    cy.get('#first_name').type(nome);
    cy.get('#last_name').type(sobrenome);
    cy.get('#address1').type(faker.location.streetAddress());
    cy.get('#country').select('Canada');
    cy.get('#state').type(faker.location.state());
    cy.get('#city').type(faker.location.city());
    cy.get('#zipcode').type(faker.location.zipCode());
    cy.get('#mobile_number').type(faker.phone.number('##########'));

    cy.get('button[data-qa="create-account"]').click();
    cy.contains('Account Created!').should('be.visible');
    cy.get('a[data-qa="continue-button"]').click();

    // Faz logout para poder testar o cadastro novamente
    cy.contains('Logout').click();
    cy.contains('Login to your account').should('be.visible');

   
    // 2ª parte: Tentar cadastrar novamente
  

    cy.contains('Signup / Login').click();

    // 5. Verificar mensagem "Novo usuário se cadastrando!"
    cy.contains('New User Signup!').should('be.visible');

    // 6. Inserir o mesmo nome e o mesmo e-mail
    cy.get('input[data-qa="signup-name"]').type(nome);
    cy.get('input[data-qa="signup-email"]').type(emailExistente);

    // 7. Clicar no botão 'Cadastrar'
    cy.get('button[data-qa="signup-button"]').click();

    // 8. Verificar erro "O endereço de e-mail já existe!"
    cy.contains('Email Address already exist!').should('be.visible');
  });
});

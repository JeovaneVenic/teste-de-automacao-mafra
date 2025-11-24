// Arquivo: 8-verificar-produtos.cy.js

describe('Test Case 8: Verify All Products and Product Detail Page', () => {

  it('Deve listar todos os produtos e validar os detalhes do primeiro produto', () => {

    // 1. Acessar o site
    cy.visit('https://automationexercise.com');

    // 2. Verificar se a Home Page está visível
    cy.get('img[alt="Website for automation practice"]').should('be.visible');

    // 3. Clicar no menu "Products"
    cy.get('a[href="/products"]').click();

    // 4. Verificar se a página ALL PRODUCTS carregou
    cy.contains('h2', 'All Products', { matchCase: false }).should('be.visible');

    // 5. Verificar se a lista de produtos está visível
    cy.get('.features_items .col-sm-4').should('have.length.at.least', 1);

    // 6. Clicar em "View Product" do primeiro produto
    cy.get('.features_items .col-sm-4')
      .first()
      .contains('View Product')
      .click();

    // 7. Verificar que está na página de detalhes do produto
    cy.url().should('include', '/product_details');

    // 8. Validar que os detalhes do produto estão visíveis
    cy.get('.product-information h2').should('be.visible'); // Nome
    cy.get('.product-information p').contains('Category').should('be.visible');
    cy.get('.product-information span span').should('be.visible'); // Preço
    cy.get('.product-information p').contains('Availability').should('be.visible');
    cy.get('.product-information p').contains('Condition').should('be.visible');
    cy.get('.product-information p').contains('Brand').should('be.visible');

  });

});

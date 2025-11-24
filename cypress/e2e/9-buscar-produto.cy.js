// Arquivo: 9-buscar-produto.cy.js

describe('Test Case 9: Search Product', () => {

  it('Deve buscar um produto e validar os resultados da busca', () => {

    // 1. Acessar o site
    cy.visit('https://automationexercise.com');

    // 2. Verificar que a Home Page está visível
    cy.get('img[alt="Website for automation practice"]').should('be.visible');

    // 3. Clicar em "Products"
    cy.get('a[href="/products"]').click();

    // 4. Verificar que está na página ALL PRODUCTS
    cy.contains('h2', 'All Products', { matchCase: false }).should('be.visible');

    // 5. Produto buscado
    const produtoBusca = 'Dress';

    // 6. Digitar no campo de busca
    cy.get('#search_product').type(produtoBusca);

    // 7. Clicar no botão Search
    cy.get('#submit_search').click();

    // 8. Verificar mensagem SEARCHED PRODUCTS
    cy.contains('h2', 'Searched Products', { matchCase: false }).should('be.visible');

    // 9. Verificar produtos retornados
    cy.get('.features_items .col-sm-4')
      .should('have.length.at.least', 1);

    // 10. Validar se *ao menos um* produto contém o termo buscado
    let encontrouProdutoCorreto = false;

    cy.get('.features_items .col-sm-4').each(($produto) => {

      cy.wrap($produto)
        .find('.productinfo p, .product-overlay p')
        .first()
        .invoke('text')
        .then((texto) => {
          if (texto.toLowerCase().includes(produtoBusca.toLowerCase())) {
            encontrouProdutoCorreto = true;
          }
        });

    }).then(() => {
      // Falha somente se nenhum produto correspondeu
      expect(encontrouProdutoCorreto, 'Nenhum produto corresponde ao termo buscado').to.be.true;
    });

  });

});

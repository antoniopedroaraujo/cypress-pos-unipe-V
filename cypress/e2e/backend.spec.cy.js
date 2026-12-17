/// <reference types="cypress"/>

/*describe("Teste de Back", () => {

    it("TC01 - Requisicao GET", () => {
       cy.request("https://httpbin.org/get")
       .should(function(response){
        const {status, statusText} = response;
        expect(status).to.be.equal(200);
        expect(statusText).to.be.equal('OK');
       })
    })

    it("TC01 - Requisicao POST", () => {
       cy.request({
        method: 'POST',
        url: 'https://httpbin.org/post',
        body: {
            name: 'Rafael',
            age: '33'
        }
       }).should(function(response){
            const {status, statusText} = response;
            expect(status).to.be.equal(200);
            expect(statusText).to.be.equal('OK');
       })
    })
})*/

describe('Testes de API - WebCom', () => {

    const apiUrl = 'https://automationexercise.com/api';

    // Converte a resposta para objeto JSON, caso venha como texto
    function converterResposta(response) {
        return typeof response.body === 'string'
            ? JSON.parse(response.body)
            : response.body;
    }

    // API-001 - Listagem de produtos
    it('API-001 - Deve retornar a lista de produtos com sucesso', () => {

        cy.request({
            method: 'GET',
            url: `${apiUrl}/productsList`
        }).then((response) => {

            const body = converterResposta(response);

            expect(response.status).to.equal(200);
            expect(body.responseCode).to.equal(200);

            expect(body.products).to.be.an('array');
            expect(body.products).to.have.length.greaterThan(0);

            const produto = body.products[0];

            expect(produto).to.have.property('id');
            expect(produto).to.have.property('name');
            expect(produto).to.have.property('price');

            expect(produto.name).to.be.a('string').and.not.be.empty;

            cy.log('Lista de produtos retornada com sucesso!');
        });
    });


    // API-002 - Pesquisa de produtos
    it('API-002 - Deve pesquisar produtos utilizando o nome', () => {

        cy.request({
            method: 'POST',
            url: `${apiUrl}/searchProduct`,
            form: true,
            body: {
                search_product: 'top'
            }
        }).then((response) => {

            const body = converterResposta(response);

            expect(response.status).to.equal(200);
            expect(body.responseCode).to.equal(200);

            expect(body.products).to.be.an('array');
            expect(body.products).to.have.length.greaterThan(0);

            const produto = body.products[0];

            expect(produto).to.have.property('id');
            expect(produto).to.have.property('name');

            expect(produto.name).to.be.a('string').and.not.be.empty;

            cy.log('Pesquisa de produtos realizada com sucesso!');
        });
    });


    // API-003 - Listagem de marcas
    it('API-003 - Deve retornar a lista de marcas com sucesso', () => {

        cy.request({
            method: 'GET',
            url: `${apiUrl}/brandsList`
        }).then((response) => {

            const body = converterResposta(response);

            expect(response.status).to.equal(200);
            expect(body.responseCode).to.equal(200);

            expect(body.brands).to.be.an('array');
            expect(body.brands).to.have.length.greaterThan(0);

            const marca = body.brands[0];

            expect(marca).to.have.property('id');
            expect(marca).to.have.property('brand');

            expect(marca.brand).to.be.a('string').and.not.be.empty;

            cy.log('Lista de marcas retornada com sucesso!');
        });
    });

});

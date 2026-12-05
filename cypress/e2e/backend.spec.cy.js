/// <reference types="cypress"/>

describe("Teste de Back", () => {

    it("TC01 - Requisicao GET", () => {
       cy.request("https://httpbin.org/get")
       .should(function(response){
        const {status, statusText} = response;
        expect(status).to.be.equal(200);
        expect(statusText).to.be.equal('OK');
       })
    })

    it("TC01 - Requisicao POT", () => {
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
})
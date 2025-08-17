/// <reference types='cypress' />

import Login from '../support/Pages/Login'
import Produtos from '../support/Pages/Produtos'

describe('Realizar Compra', function () {

    beforeEach(function () {

        Login.acessarURL()
        Login.clicarEmCadastroLogin()

        cy.url().should('include', 'automationexercise.com/login')
        cy.fixture('cadastroFixture').then((dados) => {
            this.cadastro = dados
        })
        cy.fixture('credenciaisFixture').then((dados) => {
            this.credenciais = dados
        })
    })

    it("Realizar compra na categoria Men - Tshirts", function () {

        cy.realizarLogin(this.credenciais.users.userValido, this.credenciais.passwords.passwordValido)
        Login.validarUsuarioLogado(this.credenciais.textsCredenciais.userLogado)

        Produtos.clicarEmProdutos()
        Produtos.clicarNaCategoriaMen()
        Produtos.clicarEmMenTshirts()
        Produtos.clicarEmAddProduto()
        Produtos.clicarEmVerCarrinho()
        Produtos.clicarEmCheckOut()
        Produtos.preencherComentario(this.cadastro.textsPedido.comentario)
        Produtos.clicarEmPagar()
        Produtos.preencherNameCard(this.cadastro.pagamento.nameCard)
        Produtos.preencherCardNumber(this.cadastro.pagamento.cardNumber)
        Produtos.preencherCardCvc(this.cadastro.pagamento.CardCvc)
        Produtos.preencherCardExpiryMonth(this.cadastro.pagamento.cardExpiryMonth)
        Produtos.preencherCardExpiryYear(this.cadastro.pagamento.cardExpiryYear)
        Produtos.clicarEmConfirmarPedido()
        Produtos.validarPedidoRealizado(this.cadastro.textsPedido.labelPedidoRealizado)
        Produtos.clicarEmContinuar()
    })
})
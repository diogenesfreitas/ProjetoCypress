/// <reference types='cypress' />

import Cadastro from '../support/Pages/Cadastro'
import Login from '../support/Pages/Login'
import { criarUsuario } from '../support/Factories/usuario.js'

describe('Excluir Cadastro', function () {

    beforeEach(function () {

        Cadastro.acessarURL()
        Cadastro.clicarEmCadastroLogin()

        cy.url().should('include', 'automationexercise.com/login')
        cy.fixture('cadastroFixture').then((dados) => {
            this.cadastro = dados
        })
        cy.fixture('credenciaisFixture').then((dados) => {
            this.credenciais = dados
        })
    })

    it("Deletar conta de usuário", function () {

        const usuario = criarUsuario()

        cy.cadastrarUsuario(Cadastro, Login, this.cadastro, this.credenciais, usuario)
        cy.realizarLogin(this.credenciais.users.userValido, this.credenciais.passwords.passwordValido)

        Login.validarUsuarioLogado(this.credenciais.textsCredenciais.userLogado)

        Cadastro.clicarEmDeletarConta()
        Cadastro.validarMensagemContaDeletada(this.cadastro.textsCadastro.mensagemContaDeletada)
        Cadastro.clicarEmContinuar()
    })
})
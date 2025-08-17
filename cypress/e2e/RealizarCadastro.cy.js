/// <reference types='cypress' />

import Cadastro from '../support/Pages/Cadastro'
import Login from '../support/Pages/Login'
import { criarUsuario } from '../support/Factories/usuario.js'

describe('Realizar Cadastro', function () {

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

    it("Realizar cadastro com sucesso", function () {

        const usuario = criarUsuario()

        Cadastro.validarLabelNewUser(this.cadastro.textsCadastro.labelNewUser)
        Cadastro.preencherName(this.cadastro.dados.name)
        Cadastro.preencherEmail(this.cadastro.dados.email)
        Cadastro.clicarEmCadastro()
        Cadastro.validarLabelDadosConta(this.cadastro.textsCadastro.labelDadosConta)
        Cadastro.preencherTitleMr()
        Cadastro.preencherPassword(this.credenciais.passwords.passwordValido)
        Cadastro.preencherDayBirth(usuario.dayBirth)
        Cadastro.preencherMonthBirth(usuario.monthBirth)
        Cadastro.preencherYearBirth(usuario.yearBirth)
        Cadastro.preencherNewsletterCheck()
        Cadastro.preencherOffersCheck()
        Cadastro.preencherFirstName(usuario.firstName)
        Cadastro.preencherLastName(usuario.lastName)
        Cadastro.preencherCompany(usuario.company)
        Cadastro.preencherAddress(usuario.address)
        Cadastro.preencherAddress2(usuario.address2)
        Cadastro.preencherCountry(this.cadastro.dados.country)
        Cadastro.preencherState(usuario.state)
        Cadastro.preencherCity(usuario.city)
        Cadastro.preencherZipcode(usuario.zipcode)
        Cadastro.preencherMobileNumber(usuario.mobileNumber)
        Cadastro.clicarEmCriarConta()
        Cadastro.validarMensagemContaCriada(this.cadastro.textsCadastro.mensagemContaCriada)
        Cadastro.clicarEmContinuar()

        Login.validarUsuarioLogado(this.credenciais.textsCredenciais.userLogado)
        Login.clicarEmLogout()
    })

    it("Realizar cadastro com e-mail/usuário já existente", function () {

        Cadastro.validarLabelNewUser(this.cadastro.textsCadastro.labelNewUser)
        Cadastro.preencherName(this.cadastro.dados.name)
        Cadastro.preencherEmail(this.cadastro.dados.email)
        Cadastro.clicarEmCadastro()
        Cadastro.validarUsuarioJaCadastrado(this.cadastro.textsCadastro.labelUsuarioJaCadastrado)
    })
})
/// <reference types='cypress' />

import Login from '../support/Pages/Login'

describe('Realizar Login', function () {

     beforeEach(function () {

          Login.acessarURL()
          Login.clicarEmCadastroLogin()

          cy.url().should('include', 'automationexercise.com/login')
          cy.fixture('credenciaisFixture').then((dados) => {
               this.credenciais = dados
          })
     })

     it("Realizar login com sucesso", function () {
          cy.realizarLogin(this.credenciais.users.userValido, this.credenciais.passwords.passwordValido)
          Login.validarUsuarioLogado(this.credenciais.textsCredenciais.userLogado)
     })

     it("Realizar login com falha de e-mail inválido", function () {
          cy.realizarLogin(this.credenciais.users.userInvalido, this.credenciais.passwords.passwordValido)
          Login.validarErroLogin(this.credenciais.textsCredenciais.loginInvalido)
     })

     it("Realizar login com falha de senha inválida", function () {
          cy.realizarLogin(this.credenciais.users.userValido, this.credenciais.passwords.passwordInvalido)
          Login.validarErroLogin(this.credenciais.textsCredenciais.loginInvalido)
     })
})
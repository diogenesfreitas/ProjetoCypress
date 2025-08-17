const el = require('./Pages/Login/elements').ELEMENTS

Cypress.Commands.add('realizarLogin', (user, password) => {
    cy.get(el.campoEmail).type(user)
    cy.get(el.campoPassword).type(password)
    cy.get(el.botaoLogin).click()
})

Cypress.Commands.add('cadastrarUsuario', (Cadastro, Login, dadosCadastro, dadosCredenciais, dadosUsuario) => {

    Cadastro.validarLabelNewUser(dadosCadastro.textsCadastro.labelNewUser)
    Cadastro.preencherName(dadosCadastro.dados.name)
    Cadastro.preencherEmail(dadosCadastro.dados.email)
    Cadastro.clicarEmCadastro()
    Cadastro.validarLabelDadosConta(dadosCadastro.textsCadastro.labelDadosConta)
    Cadastro.preencherTitleMr()
    Cadastro.preencherPassword(dadosCredenciais.passwords.passwordValido)
    Cadastro.preencherDayBirth(dadosUsuario.dayBirth)
    Cadastro.preencherMonthBirth(dadosUsuario.monthBirth)
    Cadastro.preencherYearBirth(dadosUsuario.yearBirth)
    Cadastro.preencherNewsletterCheck()
    Cadastro.preencherOffersCheck()
    Cadastro.preencherFirstName(dadosUsuario.firstName)
    Cadastro.preencherLastName(dadosUsuario.lastName)
    Cadastro.preencherCompany(dadosUsuario.company)
    Cadastro.preencherAddress(dadosUsuario.address)
    Cadastro.preencherAddress2(dadosUsuario.address2)
    Cadastro.preencherCountry(dadosCadastro.dados.country)
    Cadastro.preencherState(dadosUsuario.state)
    Cadastro.preencherCity(dadosUsuario.city)
    Cadastro.preencherZipcode(dadosUsuario.zipcode)
    Cadastro.preencherMobileNumber(dadosUsuario.mobileNumber)
    Cadastro.clicarEmCriarConta()
    Cadastro.validarMensagemContaCriada(dadosCadastro.textsCadastro.mensagemContaCriada)
    Cadastro.clicarEmContinuar()

    Login.validarUsuarioLogado(dadosCredenciais.textsCredenciais.userLogado)
    Login.clicarEmLogout()
})
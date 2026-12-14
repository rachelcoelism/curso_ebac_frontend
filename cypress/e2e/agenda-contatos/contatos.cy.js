/// <reference types="cypress" />

describe('Testes E2E - Agenda de Contatos', () => {
  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Deve incluir um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Ana Teste')
    cy.get('input[placeholder="E-mail"]').type('ana@teste.com')
    cy.get('input[placeholder="Telefone"]').type('31999999999')
    cy.get('button.adicionar').click()

    cy.contains('Ana Teste').should('be.visible')
  })

  it('Deve alterar um contato existente', () => {
    cy.get('button.edit').last().click()
    cy.get('input[placeholder="Nome"]').clear().type('Ana Alterada')
    cy.get('input[placeholder="E-mail"]').clear().type('ana.alterada@teste.com')
    cy.get('input[placeholder="Telefone"]').clear().type('31988888888')
    cy.get('button.alterar').click()

    cy.contains('Ana Alterada').should('be.visible')
  })

  it('Deve remover um contato existente', () => {
    cy.get('button.delete').last().click()

    cy.contains('Ana Alterada').should('not.exist')
  })
})
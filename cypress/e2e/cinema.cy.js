const seats = require('../fixtures/seats.json');
const inputData = require('../fixtures/logindata.json');
const selectors = require('../fixtures/selectors.json');

afterEach(() => {
  cy.clearLocalStorage();
});

describe('Booking tests', () => {
  beforeEach(() => {
    cy.visit('qamid.tmweb.ru');
  });

  it('Should show correct number of days', () => {
    cy.get(selectors.days).should('have.length', 7);
  });

  it('Should be possible to book', () => {
    cy.get(selectors.choosenDay).click();
    cy.get(selectors.movie).first().contains('13:00').click();
    seats.forEach(seat => {
      cy.get(`.buying-scheme__wrapper>:nth-child(${seat.row})>:nth-child(${seat.seat})`).click();
    });
    cy.get(selectors.toBook).click();
    cy.contains('Вы выбрали билеты:').should('be.visible');
  });
});

describe('Admin tests', () => {
  beforeEach(() => {
    cy.visit('qamid.tmweb.ru/admin');
  });

  it('Should successful login', () => {
    cy.login(inputData[0].email, inputData[0].password);
    cy.contains('Управление залами').should('be.visible');
  });

  it('Should not login with wrong email', () => {
    cy.login(inputData[1].email, inputData[1].password);
    cy.contains('Ошибка авторизации!').should('be.visible');
  });

  it('Should be possible to book from admin', () => {
    cy.login(inputData[0].email, inputData[0].password);
    cy.get(selectors.movieTitle)
      .eq(2)
      .invoke('text')
      .then(text => {
        cy.visit('qamid.tmweb.ru');
        cy.get(selectors.choosenDay).click();
        cy.contains(selectors.movie, text).find(selectors.seanceTime).first().click();
        cy.contains('Забронировать').should('be.visible');
        cy.get(selectors.choosenSeat).click();
        cy.get(selectors.toBook).click();
        cy.contains('Вы выбрали билеты:').should('be.visible');
      });
  });
});

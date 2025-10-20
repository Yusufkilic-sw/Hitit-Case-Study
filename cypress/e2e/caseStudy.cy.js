describe('template spec', () => {
  const { searchPage } = require('../support/pages/searchPage');
  const { daysFromNow, formatDate } = require('../support/utilities/dateUtil');
  const { flightTypePage } = require('../support/pages/flightTypePage');
  const { passengerInformationPage } = require('../support/pages/passengerInformationPage');
 
  
 
  it('casestudy', function() {
 
  
  searchPage.visit();
  searchPage.selectDepartureFlight('[id="bs-select-1-3"]'); // karachi
  searchPage.selectArrivalFlight('[id="bs-select-2-3"]'); // Lahore
  
  searchPage.selectDepartureDate(daysFromNow(7, 'DD/MM/YYYY'));
  searchPage.selectReturnDate(daysFromNow(14, 'DD/MM/YYYY'));

  searchPage.selectPassengers(1, 1, 1)
  searchPage.submit();

  flightTypePage.chooseEconomy();
  flightTypePage.chooseSmartOption();
  flightTypePage.chooseExecutiveEconomy();
  flightTypePage.chooseSemiFlexOption();
  flightTypePage.continue();

  cy.wait(5000);
  passengerInformationPage.fillPassengerInformation(
    '0',
    'MR',
    'Male',
    'Ali',
    'Hitit',
    formatDate(new Date('1980-01-01'), 'DD/MM/YYYY'),
    'Kazakhstan',
    'A123123123',
    formatDate(new Date('2030-05-03'), 'DD/MM/YYYY'),
    'Angola',
    '13024234234',
    'testmail@mail.com',
    null
  );
  passengerInformationPage.chooseContactPersonCheckbox();
  passengerInformationPage.continue(); 
  
  passengerInformationPage.fillPassengerInformation(
    '1',
    'MS', 
    'Female',
    'Aliye',
    'Hitit',
    formatDate(new Date('2015-01-01'), 'DD/MM/YYYY'),
    'Brunei',
    'B123123123',
    formatDate(new Date('2029-08-05'), 'DD/MM/YYYY'),
    'Indonesia',
    '926454646523',
    'testmailabc@mail.com',
    null
  );
  passengerInformationPage.continue();

  passengerInformationPage.fillPassengerInformation(
    '2',
    'MISS',
    'Female',
    'Bebek',
    'Hitit',
    formatDate(new Date('2024-01-09'), 'DD/MM/YYYY'),
    'Pakistan',
    null,
    null,
    null,
    null,
    null,
    '1239876',
  );
  passengerInformationPage.continue();
  cy.get('[class*="passenger-tab__next-title"]').click();
  clickContinueUntilPaymentButton();
  cy.get('#continuePayment').click();
  cy.url().should('include', 'piauat-sapaygw.crane.aero/');

  cy.origin(
    'https://piauat-sapaygw.crane.aero',
    {
      args: {
        selectors: {
          creditCardPaymentOption: '#payment-input-type-16 > label',
          creditCardType: '#creditCardType',
          cardHolder: '#card-owner',
          cardNumber: '#card-number',
          expirationDate: '#expiry',
          cvc: '#cvc',
          acceptTermsCheckbox: '#crane > div > div.bottom-all.col-lg-12.col-md-12.col-xs-12 > div > div.col-12.col-md-12.col-xs-12.p-0 > div > div > div:nth-child(1) > label',
          closeButton: '#j_idt338',
          makePaymentButton: '#btnBuy'
        },
        card: {
          holderName: 'TEST TEST',
          number: '4242424242424242',
          expiry: '02/2029',
          cvc: '4242',
          cardType: 'VISA/MASTER 1111 TEST'
        }
      }
    },
    ({ selectors, card }) => {
      Cypress.on('uncaught:exception', (err) => {
        const msg = err && err.message ? err.message : '';
        if (msg.includes('Cardinal is not defined')) {
          console.warn('[origin] suppressed Cardinal error:', msg);
          return false;
        }
        return true;
      });
        
        
      cy.get(selectors.creditCardPaymentOption).scrollIntoView().should('be.visible').click();
      
      cy.get(selectors.creditCardType).select('VISA/MASTER 1111 TEST');

      cy.get(selectors.cardHolder).scrollIntoView().should('be.visible').clear().type(card.holderName);

      const firstSix = card.number.slice(0, 6);
      const remaining = card.number.slice(6);
      cy.get(selectors.cardNumber).scrollIntoView().should('be.visible').clear().type(firstSix, { delay: 200 });      
          
      cy.get(selectors.closeButton).click({ force: true });      
      
      cy.get(selectors.cardNumber).type(remaining, { delay: 200 });

      cy.get(selectors.expirationDate).scrollIntoView().should('be.visible').clear().type(card.expiry);
      cy.get(selectors.cvc).scrollIntoView().should('be.visible').clear().type(card.cvc);

      cy.get(selectors.acceptTermsCheckbox).scrollIntoView().should('be.visible').click({ force: true });
      cy.get(selectors.makePaymentButton).scrollIntoView().should('be.visible').click();
    }
  );
  
  

  });

  function clickContinueUntilPaymentButton() {
    cy.get('body').then($body => {
        if ($body.find('#continuePayment').length && $body.find('#continuePayment').is(':visible')) {
            return;
        } else {
            cy.wait(2000);
            cy.get('[class*="additional-tab__next continue-btn"]', { timeout: 10000 })
                .should('be.visible')
                .click({ force: true });            
            
            clickContinueUntilPaymentButton();
        }
    });
    
}
 
});
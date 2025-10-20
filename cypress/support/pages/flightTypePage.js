
const SELECTORS = {
    secondRowFirstColumn: "#availability-flight-table-0 > div.scheduled-flights.js-scheduled-flights-container > div:nth-child(2) > div > div > div.selection-item.js-border-point > div.row.w-100.no-gutters > div.fare-container.col-12.col-lg-6.col-xl-6 > div.desktop-fare-block > div:nth-child(1)",
    smartOption: "#branded-fare-accordion-1-0-0 > div > div:nth-child(2) > div",

    firstRowSecondColumn: "#availability-flight-table-1 > div.scheduled-flights.js-scheduled-flights-container > div:nth-child(1) > div > div > div.selection-item.js-border-point > div.row.w-100.no-gutters > div.fare-container.col-12.col-lg-6.col-xl-6 > div.desktop-fare-block > div:nth-child(2)",
    semiFlexOption: "#branded-fare-accordion-0-1-1 > div > div:nth-child(1)",
    ///// IMPORTANT NOTE:
    // in case above fails use below 2lines they are more stable (note that they can fail due to no seat availability)
    // firstRowSecondColumn: "#availability-flight-table-1 > div.scheduled-flights.js-scheduled-flights-container > div:nth-child(1) > div > div > div.selection-item.js-border-point > div.row.w-100.no-gutters > div.fare-container.col-12.col-lg-6.col-xl-6 > div.desktop-fare-block > div:nth-child(1)",
    // semiFlexOption: "#branded-fare-accordion-0-1-0 > div > div:nth-child(2) > div",
    continueButton: '[id="continueButton"]'
};

const flightTypePage = {
    chooseEconomy() {
        cy.get(SELECTORS.secondRowFirstColumn)
            .scrollIntoView()
            .should('be.visible')
            .click();
    },


    chooseSmartOption(options = {}) {
        cy.wait(2000);
        cy.get(SELECTORS.smartOption)
            .scrollIntoView()
            .should('be.visible')
            .click();       
    },

    chooseExecutiveEconomy() {
        cy.wait(2000);
        cy.get(SELECTORS.firstRowSecondColumn)
            .scrollIntoView()
            .should('be.visible')
            .click();
    },

    chooseSemiFlexOption() {
        cy.wait(2000);
        cy.get(SELECTORS.semiFlexOption)
            .scrollIntoView()
            .should('be.visible')
            .click();
    },

    continue() {
        cy.wait(2000);
        cy.get(SELECTORS.continueButton)
            .scrollIntoView()
            .should('be.visible')
            .click();
    }   

};
module.exports = { flightTypePage };
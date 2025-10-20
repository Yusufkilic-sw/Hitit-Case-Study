
const URL = 'https://pia-prep.crane.aero/ibe/search';
const SELECTORS = {
    selectDepartureFlight: '[data-id="firstDepPort"]',
    selectArrivalFlight: '[data-id="firstArrPort"]',

    selectDepartureDate: '[id="oneWayDepartureDate"]',
    selectReturnDate: '[id="roundTripDepartureDate"]',

    selectPassengers: 'button[id="textPersonCount"]',    

    minusAdultCount: '[class="counter__minus adultCount minus"]',
    plusAdultCount: '[class= "counter__plus adultCount plus"]',    
    adultCountInput: '[id="adultCount-desktop"]',

    minusChildCount: '[class= "counter__minus childCount minus"]',
    plusChildCount: '[class= "counter__plus childCount plus"]',
    childCountInput: '[id="childCount-desktop"]',

    minusInfantCount: '[class= "counter__minus infantCount minus"]',
    plusInfantCount: '[class= "counter__plus infantCount plus"]',
    infantCountInput: '[id="infantCount-desktop"]',

    submitButton: 'button[type="submit"]'
};

const searchPage = {
  visit() {
    cy.visit(URL);
  },

    selectDepartureFlight(optionSelector) {
        cy.get(SELECTORS.selectDepartureFlight).click();

        if (optionSelector) {
            this.selectDropdownOptionBySelector(optionSelector);
        }
    },

    selectArrivalFlight(optionSelector) {
        cy.get(SELECTORS.selectArrivalFlight).click();
        if (optionSelector) {
            this.selectDropdownOptionBySelector(optionSelector);
        }
    },

    selectDropdownOptionBySelector(optionSelector, dropdownToggleSelector) {
        if (dropdownToggleSelector) {
            cy.get(dropdownToggleSelector).click();
        }
        cy.get(optionSelector)
        .scrollIntoView({ offset: { top: 0, left: 0 } })
        .should('be.visible')
        .click({ force: false });
    },

    selectDepartureDate(datePickerFormat) {
        if (!datePickerFormat) throw new Error('selectDepartureDate requires a datePickerFormat string');

        cy.get(SELECTORS.selectDepartureDate).then($el => {
            if ($el.length === 0) throw new Error('Departure date input not found');
            this._applyPickerValue($el, datePickerFormat);
        });
    },

    selectReturnDate(datePickerFormat) {
        if (!datePickerFormat) throw new Error('selectReturnDate requires a datePickerFormat string');

        cy.get(SELECTORS.selectReturnDate).then($el => {
            if ($el.length === 0) throw new Error('Return date input not found');
            this._applyPickerValue($el, datePickerFormat);
        });
    },

    _applyPickerValue($el, value) {
        if ($el.prop('readonly') || $el.attr('data-allowed-manual') === 'false') {

        cy.wrap($el)
          .invoke('val', value)
          .trigger('input')
          .trigger('change')
          .should('have.value', value);
        } else {
            cy.wrap($el).clear().type(value).should('have.value', value);
        }
    },

    selectPassengers(adultCount = 0, childCount = 0, infantCount = 0) {
        cy.get(SELECTORS.selectPassengers).click();
        this.setAdultCount(adultCount);
        this.setChildCount(childCount);
        this.setInfantCount(infantCount);
        cy.get(SELECTORS.selectPassengers).click();
    },


    setPassengerCount(passengerType, target) {
        const desired = Number(target);
        if (!Number.isFinite(desired) || desired < 0) throw new Error('setPassengerCount expects a non-negative number');

        let inputSelector;
        let plusSelector;
        let minusSelector;

        switch ((passengerType || '').toUpperCase()) {
            case 'ADLT':
            case 'ADULT':
                inputSelector = SELECTORS.adultCountInput;
                plusSelector = SELECTORS.plusAdultCount;
                minusSelector = SELECTORS.minusAdultCount;
                break;
            case 'CHLD':
            case 'CHILD':
                inputSelector = SELECTORS.childCountInput;
                plusSelector = SELECTORS.plusChildCount;
                minusSelector = SELECTORS.minusChildCount;
                break;
            case 'INFT':
            case 'INFANT':
                inputSelector = SELECTORS.infantCountInput;
                plusSelector = SELECTORS.plusInfantCount;
                minusSelector = SELECTORS.minusInfantCount;
                break;
            default:
                throw new Error(`Unknown passenger type: ${passengerType}`);
        }

        cy.get(inputSelector).invoke('val').then((val) => {
            const current = Number(val);
            if (Number.isNaN(current)) throw new Error(`Unable to read current passenger count for ${passengerType}`);
            if (current === desired) return; 

            const diff = Math.abs(desired - current);
            const buttonSelector = current < desired ? plusSelector : minusSelector;

            for (let i = 0; i < diff; i++) {
                cy.get(buttonSelector).click();
            }

            // final assertion
            cy.get(inputSelector).should('have.value', String(desired));
        });

    },
  
    setAdultCount(target) { return this.setPassengerCount('ADLT', target); },
    setChildCount(target) { return this.setPassengerCount('CHLD', target); },
    setInfantCount(target) { return this.setPassengerCount('INFT', target); },

    submit(){
        cy.get(SELECTORS.submitButton).click();
    }  
};

module.exports = { searchPage, URL, SELECTORS };

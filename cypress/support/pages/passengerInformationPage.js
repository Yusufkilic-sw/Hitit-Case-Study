const { formatToPicker } = require('../utilities/dateUtil');

const SELECTORS = {
    title: (i) => `button[data-id="passenger_form_validate__title_${i}"]`,
    gender: (i) => `button[data-id="passenger_form__gender_${i}"]`,
    nationality: (i) => `button[data-id="passenger_form_validate__nationality_${i}"]`,
    firstName: (i) => `input[id="passenger_form_validate__name_${i}"]`,
    lastName: (i) => `input[id="passenger_form_validate__surname_${i}"]`,
    dateOfBirth: (i) => `input[id="passenger_form_birthday${i}"]`,
    passportNumber: (i) => `input[id="passenger_form_validate__passport_number_${i}"]`,
    passportExpireDate: (i) => `input[id="passenger_form_validate__expire_date_${i}"]`,
    issuingCountry: (i) => `button[data-id="passenger_form_doc_issue_country_${i}"]`,
    phoneNumber: (i) => `[class*="js-passenger_form_validate_contact__phoneNumber_${i}"]`,
    email: (i) => `input[id="passenger_form_validate_contact__email_${i}"]`,
    nationalIdNumber:'[id="passenger_form_validate__nationalId_2"]',
    checkBoxContainer: '#passenger-0 > div.form-box > div.contact-information > div > div > div > div',
    selectAsContactPersonCheckbox: '#passenger_form_validate__contact_person_0', 
    continueButton: '[class="passenger-tab__next-title js-passenger-continue-button-title font-weight-medium d-none d-md-inline-block"]',
    makePaymentButton: '#btnBuy'
};

const passengerInformationPage = {
    fillPassengerInformation(
        index,
        title,
        gender,
        firstName,
        lastName,
        dateOfBirth,
        nationality,
        passportNumber,
        passportExpireDate,
        issuingCountry,
        phoneNumber,
        email,
        nationalIdNumber
    ) {
        if (title != null) this.selectTitle(index, title);
        if (gender != null) this.selectGender(index, gender);
        if (firstName != null) this.setFirstName(index, firstName);
        if (lastName != null) this.setLastName(index, lastName);
        if (dateOfBirth != null) this.setDateOfBirth(index, formatToPicker(dateOfBirth));
        if (nationality != null) this.selectNationality(index, nationality);
        cy.wait(2000);
        if (passportNumber != null) this.setPassportNumber(index, passportNumber);
        if (passportExpireDate != null) this.setPassportExpireDate(index, formatToPicker(passportExpireDate));
        if (issuingCountry != null) this.selectIssuingCountry(index, issuingCountry);
        if (phoneNumber != null) this.setPhoneNumber(index, phoneNumber);
        if (email != null) this.setEmail(index, email);
        if (nationalIdNumber != null) this.setNationalIdNumber(index, nationalIdNumber);
    },

    continue() {
        cy.get(SELECTORS.continueButton)
            .scrollIntoView()
            .should('be.visible')
            .click();
    },

    chooseContactPersonCheckbox(index) {
        this.ensureContactPersonChecked(index);
    },

    ensureContactPersonChecked(index) {
        cy.get(SELECTORS.selectAsContactPersonCheckbox).then($input => {
            if ($input && $input.length && $input.prop('type') === 'checkbox') {
                const checked = $input.prop('checked');
                if (!checked) cy.wrap($input).check({ force: true });
                return;
            }

            cy.get(SELECTORS.checkBoxContainer).then($container => {
                const aria = $container.attr('aria-checked');
                const className = $container.prop('className') || '';
                const isChecked = aria === 'true' || className.includes('checked') || className.includes('active');
                if (!isChecked) cy.wrap($container).scrollIntoView().should('be.visible').click({ force: true });
            });
        });
    },

    selectTitle(index, titleText) {
        cy.get(SELECTORS.title(index), { timeout: 15000 })
            .scrollIntoView()
            .should('be.visible')
            .click();
        this.selectFromDropdownByText(titleText);
    },

    selectGender(index, genderText) {
        cy.get(SELECTORS.gender(index))
            .scrollIntoView()
            .should('be.visible')
            .click();
        this.selectFromDropdownByText(genderText);
    },

    selectNationality(index, nationalityText) {
        cy.get(SELECTORS.nationality(index))
            .scrollIntoView()
            .should('be.visible')
            .click()
            .type(`${nationalityText}{enter}`);
      
    },

    selectIssuingCountry(index, countryText) {
        cy.get(SELECTORS.issuingCountry(index))
            .scrollIntoView()
            .should('be.visible')
            .click()
            .type(`${countryText}{enter}`);
    },

    selectFromDropdownByText(menuItemTitle) {
        cy.get('.dropdown-item:visible').each(($el) => {
            const text = $el.find('.text').text().trim().toUpperCase();
            if (text === menuItemTitle.toUpperCase()) {
                cy.wrap($el)
                    .click({ force: true });
                return false; 
            }
        });
    },


    setFirstName(index, name) {
        cy.get(SELECTORS.firstName(index))
            .scrollIntoView()
            .should('be.visible')
            .clear()
            .type(name);
    },

    setLastName(index, name) {
        cy.get(SELECTORS.lastName(index))
            .scrollIntoView()
            .should('be.visible')
            .clear()
            .type(name);
    },

    setPassportNumber(index, number) {
        cy.get(SELECTORS.passportNumber(index))
            .scrollIntoView()
            .should('be.visible')
            .clear()
            .type(number);
    },

    setPhoneNumber(index, number) {
        cy.get(SELECTORS.phoneNumber(index))
            .scrollIntoView()
            .should('be.visible')
            .clear()
            .type(number);
    },

    setEmail(index, email) {
        cy.get(SELECTORS.email(index))
            .scrollIntoView()
            .should('be.visible')
            .clear()
            .type(email);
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

    setDateOfBirth(index, dateInput) {
        if (!dateInput) throw new Error('setDateOfBirth requires a valid date input');
        cy.get(SELECTORS.dateOfBirth(index)).then($el => this._applyPickerValue($el, dateInput));
    },

    setPassportExpireDate(index, dateInput) {
        if (!dateInput) throw new Error('setPassportExpireDate requires a valid date input');
        cy.get(SELECTORS.passportExpireDate(index)).then($el => this._applyPickerValue($el, dateInput));
    },

    setNationalIdNumber(idNumber) {
       cy.get(SELECTORS.nationalIdNumber)
         .scrollIntoView()
         .should('be.visible')
         .clear()
         .type(idNumber);
    }
};

module.exports = { passengerInformationPage };

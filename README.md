Install dependencies:

```powershell
npm install
```

Open Cypress (interactive):

```powershell
npx cypress open
```

Run headless (all specs) or a single spec:

```powershell
npx cypress run
npx cypress run --spec "cypress/e2e/caseStudy.cy.js"
```

Important notes and errors that might occur:

In `flightTypePage.js`, switch between the commented lines if the flight options are not available, which may cause an error.

Due to dynamic changes in the UI, tests might fail unexpectedly even if elements are found. In such cases, retrying the test can solve the problem.

The project structure might differ from the usual, as some parts are in the spec file. I organized the project this way to make debugging more familiar and to increase modularity.

`dateUtil.js` helps handle date inputs.
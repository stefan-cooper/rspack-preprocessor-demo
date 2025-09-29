import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// TypeScript interface for our test data
interface CounterTestData {
  initialValue: number;
  expectedAfterIncrement: number;
  expectedAfterDecrement: number;
}

// Helper function using TypeScript features
function getTestData(baseValue: number): CounterTestData {
  return {
    initialValue: baseValue,
    expectedAfterIncrement: baseValue + 1,
    expectedAfterDecrement: baseValue - 1
  };
}

// Shared test data that will be used across steps
let testData: CounterTestData;

// Step definitions
Given('I open the application', () => {
  // Add debugging
  cy.task('log', 'Opening application at baseUrl');
  
  // Visit with retry for more robustness
  cy.visit({"url": "http://localhost:3000/"});
});

Then('I should see the counter with value {int}', (value: number) => {
  // Initialize the test data for this scenario
  testData = getTestData(value);
  cy.task('log', `Test data initialized with value ${value}`);
  cy.task('log', JSON.stringify(testData));
  
  // Verify the counter shows the correct value with retry
  cy.get('h2', { timeout: 10000 })
    .should('be.visible')
    .should('contain', `Count: ${testData.initialValue}`);
});

When('I click the increment button', () => {
  cy.task('log', 'Clicking increment button');
  
  // Click with retry for more robustness
  cy.contains('button', 'Increment', { timeout: 10000 })
    .should('be.visible')
    .click();
  
  // After clicking increment, verify the new value matches our expected value
  cy.get('h2')
    .should('contain', `Count: ${testData.expectedAfterIncrement}`);
});

When('I click the decrement button', () => {
  cy.task('log', 'Clicking decrement button');
  
  // Click with retry for more robustness
  cy.contains('button', 'Decrement', { timeout: 10000 })
    .should('be.visible')
    .click();
  
  // After clicking decrement, verify the new value matches our expected value
  cy.get('h2')
    .should('contain', `Count: ${testData.expectedAfterDecrement}`);
});

Feature: Counter Component
  # As a user
  # I want to use a counter component
  # So that I can increment and decrement values

  Scenario: Initial counter value
    Given I open the application
    Then I should see the counter with value 5

  Scenario: Incrementing the counter
    Given I open the application
    When I click the increment button
    Then I should see the counter with value 6

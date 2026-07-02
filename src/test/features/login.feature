Feature: Login to Automation Exercise

  Background:
    Given the user is on the automation exercise home page
    And user clicks on the Signup or Login link

  @smoke
  Scenario: Valid login
    When user enters the email as "funofbun@gmail.com"
    And user enters the password as "funofbun"
    And user clicks on the login button
    Then user should be logged in successfully

  @smoke
  Scenario: Invalid login
    When user enters the email as "funofbu@gmail.com"
    And user enters the password as "funofbun"
    And user clicks on the login button
    Then user should see an invalid login error

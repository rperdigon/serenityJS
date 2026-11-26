Feature: hover
  Hover on elements in the page using the element selector

  Background:
    Given Alice go to web "https://the-internet.herokuapp.com/dropdown"

  @toDo
  Scenario Outline: Hover on elements
    The user hover on elements in the page
    In order to get access to the protected resource
    As a user with the correct credentials
    I'd like to be able to hover on elements

    Then check to "Dropdown" has loaded
    When select option "Option 1" from "dropdown"
    Then verify the selected option of "dropdown" is "Option 1"

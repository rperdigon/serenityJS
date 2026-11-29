Feature: hover
  Hover on elements in the page using the element selector

  Background:
    Given Alice go to web "https://the-internet.herokuapp.com/add_remove_elements/"

  @toDo
  Scenario Outline: Hover on elements
    The user hover on elements in the page
    In order to get access to the protected resource
    As a user with the correct credentials
    I'd like to be able to hover on elements

    Then check to "Add Remove Elements" has loaded
    When click on "Add Element"
    Then verify the element "Delete" is "visible"

Feature: hover
  Hover on elements in the page using the element selector

  Background:
    Given Alice go to web "https://the-internet.herokuapp.com/hovers"

  @toDo
  Scenario Outline: Hover on elements
    The user hover on elements in the page
    In order to get access to the protected resource
    As a user with the correct credentials
    I'd like to be able to hover on elements

    Then check to "Hovers" has loaded
    When hover on "first figure"
    Then verify the element "Name user 1" is "visible"
    Then verify the text element "Name user 1" include "user1"
    When hover on "second figure"
    Then verify the element "Name user 2" is "visible"
    Then verify the text element "Name user 2" include "user2"
    When hover on "third figure"
    Then verify the element "Name user 3" is "visible"
    Then verify the text element "Name user 3" include "user3"

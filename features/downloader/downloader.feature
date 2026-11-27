Feature: hover
  Hover on elements in the page using the element selector

  Background:
    Given Alice go to web "https://the-internet.herokuapp.com/download"

  @toDo
  Scenario Outline: Hover on elements
    The user hover on elements in the page
    In order to get access to the protected resource
    As a user with the correct credentials
    I'd like to be able to hover on elements

    Then check to "Downloader" has loaded
    When download file "1102__________.png" from "1102__________.png"
    Then verify the downloaded file exists
    And verify the downloaded file is not empty

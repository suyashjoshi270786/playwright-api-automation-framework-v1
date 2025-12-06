Feature: Update Place API

  Background:
Given I have Place id stored from Add Place API
  
  Scenario: Update place details of an existing place id

    When I call the Update Place API
    Then I should update place details successfully

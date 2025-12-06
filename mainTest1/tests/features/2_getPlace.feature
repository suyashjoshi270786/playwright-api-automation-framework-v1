Feature: Get Place API

Background:
Given I have Place id stored from Add Place API

Scenario: Get place details of an existing place id


When I call the Get Place API
Then I should receive the correct place details
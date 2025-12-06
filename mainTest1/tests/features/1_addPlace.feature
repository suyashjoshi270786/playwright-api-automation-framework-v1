Feature: Add Place API

Scenario: Add a new place successfully
Given I have a valid Add Place API
When I call the Add Place API
Then the place should be added successfully

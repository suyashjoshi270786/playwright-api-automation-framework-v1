import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { customWorld } from "../../support/world";

const updatePlace_URL =
  "https://rahulshettyacademy.com/maps/api/place/update/json";

When("I call the Update Place API", async function (this: customWorld) {
  const queryParams = {
    place_id: this.placeId,
    key: "qaclick123",
  };

  const payload = {
    place_id: this.placeId,
    address: "82 winter walk, USA",
    key: "qaclick123",
  };

  const response = await this.apiClient.updatePlace(
    updatePlace_URL,
    queryParams,
    payload
  );
  this.lastResponse = response;

  this.updatePlaceBody = await response.json();

  console.log("Update Place Response Body :", this.updatePlaceBody);
});

Then("I should update place details successfully", async function (this: customWorld) {
    expect(this.lastResponse.status()).toBe(200);
    expect(this.updatePlaceBody).toHaveProperty("msg");

    console.log(this.updatePlaceBody.msg);
  }
);

import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "playwright/test";
import { customWorld } from "../../support/world";
import{writeFileSync} from 'fs';
import{resolve} from 'path';

const Add_Place_Url = "https://rahulshettyacademy.com/maps/api/place/add/json";

Given("I have a valid Add Place API", async function (this: customWorld) {
  this.AddPlaceUrl = Add_Place_Url;
  const queryParams = {
    key: "qaClick123",
  };

  this.queryParams = queryParams;
  const payload = {
    location: {
      lat: -38.383494,
      lng: 33.427362,
    },
    accuracy: 50,
    name: "Frontline house",
    phone_number: "(+91) 983 893 3937",
    address: "29, side layout, cohen 09",
    types: ["shoe park", "shop"],
    website: "http://google.com",
    language: "French-IN",
  };

  this.payload = payload;
});

When("I call the Add Place API", async function (this: customWorld) {
  const response = await this.apiClient.postJson(
    this.AddPlaceUrl,
    this.queryParams,
    this.payload
  );

  this.lastResponse = response;
  const json = await response.json();
  this.placeId = json.place_id;

  console.log("Add Place Response", json);
});

Then("the place should be added successfully", async function (this: customWorld) {
    expect(this.lastResponse.status()).toBe(200);
    expect(this.placeId).toBeTruthy();

    console.log("Place id is", this.placeId);

    // Save place id for next scenario

    const filePath = resolve("temp/placeId.json");
    writeFileSync(filePath, JSON.stringify({placeId: this.placeId}, null, 2));
  }
);

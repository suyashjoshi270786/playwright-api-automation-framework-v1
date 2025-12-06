import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { customWorld } from "../../support/world";
import { readFileSync } from "fs";
import { resolve } from "path";


const GetPlace_Url = "https://rahulshettyacademy.com/maps/api/place/get/json";

Given("I have Place id stored from Add Place API",{timeout:8000}, async function (this: customWorld) {
    const filePath = resolve("temp/placeId.json");
    const data = JSON.parse(readFileSync(filePath, "utf-8"));
    this.placeId = data.placeId;

    console.log("Loaded place id is", this.placeId);


    
  }
);

When("I call the Get Place API", async function (this: customWorld) {
  const queryParams = {
    place_id: this.placeId,
    key: "qaclick123",
  };

  const response = await this.apiClient.getPlace(GetPlace_Url, queryParams);
  this.lastResponse = response;

  this.getPlaceBody = await response.json();


  
});

Then("I should receive the correct place details", async function (this: customWorld) {
    expect(this.lastResponse.status()).toBe(200);
    expect(this.getPlaceBody).toHaveProperty("address");

    console.log("Get Place API Response : ", this.getPlaceBody);
  }
);

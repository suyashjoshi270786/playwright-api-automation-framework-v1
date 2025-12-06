import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { customWorld } from "../../support/world";

When("I request OAuth token using client Credentials", async function (this: customWorld) {
    const url =
      "https://rahulshettyacademy.com/oauthapi/oauth2/resourceOwner/token";

    const formData = {
      client_id:
        "692183103107-p0m7ent2hk7suguv4vq22hjcfhcr43pj.apps.googleusercontent.com",
      client_secret: "erZOWM9g3UtwNRj340YYaK_W",
      grant_type: "client_credentials",
      scope: "trust",
    };

    const response = await this.apiClient.postForm(url, formData);
    this.lastResponse = response;

    const json = await response.json();
    this.token = json.access_token;

    console.log("OAuth Response Json", json);
  }
);

Then("I should receive a valid OAuth token", async function (this: customWorld) {
    expect(this.lastResponse.status()).toBe(200);
    expect(this.token).toBeTruthy();

    console.log("Access token is", this.token);
  }
);

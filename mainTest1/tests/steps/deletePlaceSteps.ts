import {Given, When, Then} from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import { customWorld } from '../../support/world';

const deletePlace_URL = "https://rahulshettyacademy.com/maps/api/place/delete/json";



         When('I call the Delete Place API',{ timeout: 20000 }, async function (this: customWorld) {
        const queryParams = {
            key: "qaclick123"
        };

        const payload = {
           

    "place_id": this.placeId


        };

        const response = await this.apiClient.deletePlace(deletePlace_URL, queryParams, payload);
        this.lastResponse = response;

        this.deletePlaceBody = await response.json();

        console.log("Delete Place Reponse Body: ", this.deletePlaceBody);
         });


         Then('I should delete the place details successfully', async function (this: customWorld) {
       expect(this.lastResponse.status()).toBe(200);
       expect(this.deletePlaceBody).toHaveProperty('status');

       console.log(this.deletePlaceBody.status);
         });
import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { customWorld } from "./world.js";
import { ApiClient } from "./apiClient"; 

setDefaultTimeout(90 * 1000);

Before(async function(this: customWorld){
    this.apiClient = await ApiClient.create();
});


After(async function(this: customWorld){
    if(this.apiClient){

        await this.apiClient.dispose();
    }
});
import {setWorldConstructor} from '@cucumber/cucumber';
import type { APIResponse } from '@playwright/test';
import { ApiClient } from './apiClient.js';

export class customWorld {
    apiClient!: ApiClient;
    lastResponse!: APIResponse;
    token!:string;
    placeId!: string;
    AddPlaceUrl!:string;
    queryParams!: Record<string, string>;
    payload!: any;
    getPlaceBody!: any;
    updatePlaceBody!:any;
    deletePlaceBody!:any;

}


setWorldConstructor(customWorld);
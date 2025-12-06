import { request, type APIRequestContext, type APIResponse } from "@playwright/test";

export class ApiClient {

    private requestContext!: APIRequestContext;

    private constructor(requestContext: APIRequestContext){
        this.requestContext = requestContext;
    }

    //create new API context
    static async create(): Promise<ApiClient> {
        const context = await request.newContext();
        return new ApiClient(context);

    }

    async dispose(): Promise<void> {
        await this.requestContext.dispose();
    }

      // POST with form-data body (application/x-www-form-urlencoded)
      async postForm(url: string, formData: Record<string, string>): Promise<APIResponse>{
        return this.requestContext.post(url, {
            form: formData
        });
      }

      // POST with JSON Body and query params
      async postJson(url: string, queryParams: Record<string, string>, body: any): Promise<APIResponse> {

        return this.requestContext.post(url, {
            params: queryParams,
            data: body,
            headers: { "Content-Type" : "application/json"}

        });
      }


      //Method for Get Place API
      async getPlace(url: string, queryParams: Record<string, string>): Promise<APIResponse> {
        return this.requestContext.get(url, {
            params: queryParams
        });
      }


      //Method for Update Place API
      async updatePlace(url: string, queryParams: Record<string, string>, body: any): Promise<APIResponse> {
        return this.requestContext.put(url, {
            params:queryParams,
            data: body,
            headers: {"Content-Type": "application/json"}
        });
      }

      //Method for Delete Place API
      async deletePlace(url: string, queryParams: Record<string, string>, body: any): Promise<APIResponse> {
        return this.requestContext.post(url, {
            params: queryParams,
            data: body,
            headers: {"Content-Type": "application/json"}
        });
      }

        // generic helpers for future use
        async post(url: string, data: any): Promise<APIResponse> {
            return this.requestContext.post(url, {data});
        }

        async get(url: string, data: any): Promise<APIResponse> {
            return this.requestContext.get(url);
        }

        async delete(url: string, data: any): Promise<APIResponse> {
            return this.requestContext.delete(url);
        }
}

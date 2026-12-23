# AccountRequestConfig

# AccountRequestConfigService
  Use these APIs to get and update who may submit a standalone human account request. These APIs are experimental
and require the &#x60;X-SailPoint-Experimental&#x60; header.
 
Every method returns an `Observable`. All request paths are relative to the `baseUrl` you pass to `provideSailPoint()`.

Method | HTTP request | Description
------------- | ------------- | -------------
[**get-account-request-config-v1**](#get-account-request-config-v1) | **GET** `/accounts/v1/account-request-config` | Get account request config
[**update-account-request-config-v1**](#update-account-request-config-v1) | **PATCH** `/accounts/v1/account-request-config` | Update account request config


## get-account-request-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Get account request config
Get the tenant configuration that controls who may submit a standalone human account request. The first read for a tenant creates the configuration with every option false.

[API Spec](https://developer.sailpoint.com/docs/api/get-account-request-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetAccountRequestConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<AccountRequestConfig>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { AccountRequestConfigService } from '@sailpoint/angular-sdk/account_request_config';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(AccountRequestConfigService);

  getAccountRequestConfigV1(): void {
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.getAccountRequestConfigV1({  }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## update-account-request-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Update account request config
Update who may submit a standalone human account request. The body is a JSON Patch document. Each operation must replace one of `/allowRequestForSelf`, `/requestOnBehalfOfConfig/allowRequestOnBehalfOfAnyoneByAnyone`, or `/requestOnBehalfOfConfig/allowRequestOnBehalfOfEmployeeByManager` with a boolean. A request with any other path or operation returns 400 and leaves the stored configuration unchanged.

[API Spec](https://developer.sailpoint.com/docs/api/update-account-request-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `UpdateAccountRequestConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**jsonPatchOperation** | `Array<JsonPatchOperation>` | JSON Patch operations, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902). | 
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<AccountRequestConfig>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { AccountRequestConfigService } from '@sailpoint/angular-sdk/account_request_config';
import { JsonPatchOperation } from '@sailpoint/angular-sdk/account_request_config';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(AccountRequestConfigService);

  updateAccountRequestConfigV1(): void {
    const jsonPatchOperation: Array<JsonPatchOperation> = ; // JSON Patch operations, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.updateAccountRequestConfigV1({ jsonPatchOperation: jsonPatchOperation }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)


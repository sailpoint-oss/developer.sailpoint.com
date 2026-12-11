# JITAccess

# JITAccessService
  Use these APIs to configure JIT provisioning activation policy for the tenant.
OAuth scopes: **idn:jit-policy:read** and **idn:jit-policy:manage** (get config), **idn:jit-policy:update** and **idn:jit-policy:manage** (update config). Ticket and notification configuration uses **idn:jit-config:read**, **idn:jit-config:create**, and **idn:jit-config:update**. JIT activation workflow APIs use **idn:jit-activation-workflow:*** scopes (activate, extend, deactivate, manage, and **idn:jit-activation-workflow-internal:manage**).
For REST contract details, use the JIT Access operations in this specification and the [SailPoint API documentation](https://developer.sailpoint.com/docs/api/).
 
Every method returns an `Observable`. All request paths are relative to the `baseUrl` you pass to `provideSailPoint()`.

Method | HTTP request | Description
------------- | ------------- | -------------
[**create-jit-notification-activation-config-v1**](#create-jit-notification-activation-config-v1) | **POST** `/jit-activation-config/v1/notification` | Create JIT notification configuration
[**create-jit-ticket-activation-config-v1**](#create-jit-ticket-activation-config-v1) | **POST** `/jit-activation-config/v1/ticket` | Create JIT ticket configuration
[**delete-jit-notification-activation-config-v1**](#delete-jit-notification-activation-config-v1) | **DELETE** `/jit-activation-config/v1/notification/{configId}` | Delete a JIT notification configuration
[**delete-jit-ticket-activation-config-v1**](#delete-jit-ticket-activation-config-v1) | **DELETE** `/jit-activation-config/v1/ticket/{configId}` | Delete a JIT ticket configuration
[**get-jit-activation-config-v1**](#get-jit-activation-config-v1) | **GET** `/jit-activation-config/v1/policy` | Get JIT activation policy configuration
[**get-jit-activation-configs-v1**](#get-jit-activation-configs-v1) | **GET** `/jit-activation-config/v1` | Get JIT activation configurations
[**get-jit-notification-activation-config-by-id-v1**](#get-jit-notification-activation-config-by-id-v1) | **GET** `/jit-activation-config/v1/notification/{configId}` | Get a JIT notification configuration
[**get-jit-notification-activation-config-v1**](#get-jit-notification-activation-config-v1) | **GET** `/jit-activation-config/v1/notification` | List JIT notification configurations
[**get-jit-ticket-activation-config-by-id-v1**](#get-jit-ticket-activation-config-by-id-v1) | **GET** `/jit-activation-config/v1/ticket/{configId}` | Get a JIT ticket configuration
[**get-jit-ticket-activation-config-v1**](#get-jit-ticket-activation-config-v1) | **GET** `/jit-activation-config/v1/ticket` | List JIT ticket configurations
[**patch-jit-activation-config-v1**](#patch-jit-activation-config-v1) | **PATCH** `/jit-activation-config/v1/policy` | Update JIT activation policy configuration
[**patch-jit-notification-activation-config-v1**](#patch-jit-notification-activation-config-v1) | **PATCH** `/jit-activation-config/v1/notification/{configId}` | Update a JIT notification configuration
[**patch-jit-ticket-activation-config-v1**](#patch-jit-ticket-activation-config-v1) | **PATCH** `/jit-activation-config/v1/ticket/{configId}` | Update a JIT ticket configuration
[**test-jit-ticket-connection-v1**](#test-jit-ticket-connection-v1) | **POST** `/jit-activation-config/v1/ticket/{configId}/test-connection` | Test JIT ticket connection
[**test-jit-ticket-reference-v1**](#test-jit-ticket-reference-v1) | **POST** `/jit-activation-config/v1/ticket/validate-reference` | Test JIT ticket reference


## create-jit-notification-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Create JIT notification configuration
Creates a notification configuration for the tenant.

The response is HTTP 200, not 201. **config** contains the saved row.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/create-jit-notification-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `CreateJitNotificationActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**jITNotificationConfigCreateRequest** | `JITNotificationConfigCreateRequest` |  | 
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigNotificationItem>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';
import { JITNotificationConfigCreateRequest } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  createJitNotificationActivationConfigV1(): void {
    const jITNotificationConfigCreateRequest: JITNotificationConfigCreateRequest = ; // 
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.createJitNotificationActivationConfigV1({ jITNotificationConfigCreateRequest: jITNotificationConfigCreateRequest }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## create-jit-ticket-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Create JIT ticket configuration
Creates a ticket configuration for the tenant.

Requires **idn:jit-config:create**. 

The response is HTTP 200, not 201. **config** contains the saved row. When the tenant already
has a row for the same **ticketType**, that row is updated and returned. A Parameter Storage
failure returns **500**.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/create-jit-ticket-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `CreateJitTicketActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**jITTicketConfigCreateRequest** | `JITTicketConfigCreateRequest` |  | 
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigTicketItem>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';
import { JITTicketConfigCreateRequest } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  createJitTicketActivationConfigV1(): void {
    const jITTicketConfigCreateRequest: JITTicketConfigCreateRequest = ; // 
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.createJitTicketActivationConfigV1({ jITTicketConfigCreateRequest: jITTicketConfigCreateRequest }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## delete-jit-notification-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Delete a JIT notification configuration
Deletes one notification configuration.

**configId** must be a UUID. A missing row returns **404** with an empty body. A successful
delete returns **204** with an empty body.

Requires **idn:jit-config:update**. There is no separate delete scope.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/delete-jit-notification-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `DeleteJitNotificationActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**configId** | `string` | Notification configuration id. |  [default to undefined]
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<void>` (empty response body)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  deleteJitNotificationActivationConfigV1(): void {
    const configId: string = ; // Notification configuration id.
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.deleteJitNotificationActivationConfigV1({ configId: configId }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## delete-jit-ticket-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Delete a JIT ticket configuration
Deletes one ticket configuration.

**configId** must be a UUID. A missing row returns **404** with an empty body. A successful
delete returns **204** with an empty body.

Deleting a ticket configuration also deletes its Parameter Storage reference when one is stored.
A failure from Parameter Storage returns **500** and leaves the ticket row in place.

Requires **idn:jit-config:update**. There is no separate delete scope.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/delete-jit-ticket-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `DeleteJitTicketActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**configId** | `string` | Ticket configuration id. |  [default to undefined]
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<void>` (empty response body)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  deleteJitTicketActivationConfigV1(): void {
    const configId: string = ; // Ticket configuration id.
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.deleteJitTicketActivationConfigV1({ configId: configId }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-jit-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Get JIT activation policy configuration
Returns the tenant's current JIT activation policy configuration, including governed entitlement IDs, activation and extension time limits, default periods, notification settings, and whether the policy applies to future assignments.
The tenant comes from the authenticated request context (not the URL). Returns **404** if the policy has not been stored yet.
**User level:** POLICY_ADMIN (policy administrator).


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetJitActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigResponse>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  getJitActivationConfigV1(): void {
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.getJitActivationConfigV1({  }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-jit-activation-configs-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Get JIT activation configurations
Returns the tenant's policy, ticket, and notification JIT activation configurations.

The tenant comes from the authenticated request context. Requires **idn:jit-config:read**.

A successful response is a JSON array of three entries in order: policy, ticket, and notification.
Each entry has top-level **type** and **config**. Policy **config** is one object. Ticket and
notification **config** are arrays of stored rows and may be empty. Notification rows are one per
stored subtype. When the policy configuration has not been stored, the service returns **404**
with an empty body.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-activation-configs-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetJitActivationConfigsV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<Array<JITActivationConfigListInner>>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  getJitActivationConfigsV1(): void {
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.getJitActivationConfigsV1({  }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-jit-notification-activation-config-by-id-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Get a JIT notification configuration
Returns one notification configuration by id.

**configId** must be a UUID. Requires **idn:jit-config:read**. A missing row returns **404** with an empty body.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-notification-activation-config-by-id-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetJitNotificationActivationConfigByIdV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**configId** | `string` | Notification configuration id. |  [default to undefined]
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigNotificationItem>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  getJitNotificationActivationConfigByIdV1(): void {
    const configId: string = ; // Notification configuration id.
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.getJitNotificationActivationConfigByIdV1({ configId: configId }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-jit-notification-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
List JIT notification configurations
Returns every notification configuration for the tenant, one row per subtype.

Requires **idn:jit-config:read**. 

HTTP 200 includes **type** **notification** and a **config** array. The array is empty when the
tenant has no notification configuration. This operation does not return 404 for an empty list.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-notification-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetJitNotificationActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigNotificationItem>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  getJitNotificationActivationConfigV1(): void {
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.getJitNotificationActivationConfigV1({  }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-jit-ticket-activation-config-by-id-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Get a JIT ticket configuration
Returns one ticket configuration by id.

**configId** must be a UUID. Requires **idn:jit-config:read**.  
A missing row returns **404** with an empty body.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-ticket-activation-config-by-id-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetJitTicketActivationConfigByIdV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**configId** | `string` | Ticket configuration id. |  [default to undefined]
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigTicketItem>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  getJitTicketActivationConfigByIdV1(): void {
    const configId: string = ; // Ticket configuration id.
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.getJitTicketActivationConfigByIdV1({ configId: configId }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-jit-ticket-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
List JIT ticket configurations
Returns every ticket configuration for the tenant.

Requires **idn:jit-config:read**. 

HTTP 200 includes **type** **ticket** and a **config** array. The array is empty when the tenant
has no ticket configuration. This operation does not return 404 for an empty list.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-ticket-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetJitTicketActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigTicketItem>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  getJitTicketActivationConfigV1(): void {
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.getJitTicketActivationConfigV1({  }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## patch-jit-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Update JIT activation policy configuration
Updates the tenant's JIT activation policy configuration by applying one or more **replace** operations (same shape as JSON Patch: **op**, **path**, **value**). Use this to change entitlement lists, max/default activation and extension durations, notification recipients or template, and the apply-to-future-assignments flag.
The body must be a non-empty array. Only **replace** is supported; each **path** must be one of the values documented on the request item schema. The tenant is taken from the request context.  Returns **404** if the configuration does not exist, or **400** for an empty body or an invalid path or value.
**User level:** POLICY_ADMIN (policy administrator).


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `PatchJitActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**jitAccessOperationRequest** | `Array<JitAccessOperationRequest>` |  | 
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigResponse>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';
import { JitAccessOperationRequest } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  patchJitActivationConfigV1(): void {
    const jitAccessOperationRequest: Array<JitAccessOperationRequest> = ; // 
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.patchJitActivationConfigV1({ jitAccessOperationRequest: jitAccessOperationRequest }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## patch-jit-notification-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Update a JIT notification configuration
Updates one notification configuration by applying one or more **replace** operations.

**configId** must be a UUID. A missing row returns **404** with an empty body.
The response is the updated row.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-notification-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `PatchJitNotificationActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**configId** | `string` | Notification configuration id. |  [default to undefined]
**jITActivationConfigResourcePatchOperation** | `Array<JITActivationConfigResourcePatchOperation>` |  | 
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigNotificationItem>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';
import { JITActivationConfigResourcePatchOperation } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  patchJitNotificationActivationConfigV1(): void {
    const configId: string = ; // Notification configuration id.
    const jITActivationConfigResourcePatchOperation: Array<JITActivationConfigResourcePatchOperation> = ; // 
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.patchJitNotificationActivationConfigV1({ configId: configId, jITActivationConfigResourcePatchOperation: jITActivationConfigResourcePatchOperation }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## patch-jit-ticket-activation-config-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Update a JIT ticket configuration
Updates one ticket configuration by applying one or more **replace** operations.

**configId** must be a UUID. A missing row returns **404** with an empty body.
The response is the updated row.

Requires **idn:jit-config:update**. 

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-ticket-activation-config-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `PatchJitTicketActivationConfigV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**configId** | `string` | Ticket configuration id. |  [default to undefined]
**jITActivationConfigResourcePatchOperation** | `Array<JITActivationConfigResourcePatchOperation>` |  | 
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITActivationConfigTicketItem>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';
import { JITActivationConfigResourcePatchOperation } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  patchJitTicketActivationConfigV1(): void {
    const configId: string = ; // Ticket configuration id.
    const jITActivationConfigResourcePatchOperation: Array<JITActivationConfigResourcePatchOperation> = ; // 
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.patchJitTicketActivationConfigV1({ configId: configId, jITActivationConfigResourcePatchOperation: jITActivationConfigResourcePatchOperation }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## test-jit-ticket-connection-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Test JIT ticket connection
Probes the ServiceNow instance stored on a ticket configuration.

Requires **idn:jit-config:update**. 

**configId** must be a UUID. A missing ticket configuration returns **404** with an empty body.

HTTP 200 means the probe succeeded. **success** is true, **statusCode** is the HTTP status
returned by ServiceNow, and **errorMessage** is null.

A failed probe returns **502** with the same body. That includes an unsupported integration
type, a missing Parameter Storage credential reference, an OAuth token failure, a ServiceNow
error, or a transport failure. **success** is false. **statusCode** is the upstream HTTP status
when one was received, and null when no HTTP response was received.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/test-jit-ticket-connection-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `TestJitTicketConnectionV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**configId** | `string` | Ticket configuration id. |  [default to undefined]
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITTicketConnectionTestResponse>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  testJitTicketConnectionV1(): void {
    const configId: string = ; // Ticket configuration id.
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.testJitTicketConnectionV1({ configId: configId }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## test-jit-ticket-reference-v1
:::warning experimental
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Test JIT ticket reference
Checks a Parameter Storage parameter or reference before it is saved on a ticket configuration.

Requires **idn:jit-config:update**. 

HTTP 200 is returned for both accepted and rejected references. **valid** is false when
**spsParameterId** is blank, when **spsReferenceId** is already linked to a ticket config for
the tenant, or when Parameter Storage does not return parameter data. **message** is null when
**valid** is true.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/test-jit-ticket-reference-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `TestJitTicketReferenceV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**jITTicketValidateReferenceRequest** | `JITTicketValidateReferenceRequest` |  | 
**xSailPointExperimental** | `string` | Use this header to enable this experimental API. | [optional] [default to &#39;true&#39;]

### Return type

`Observable<JITTicketValidateReferenceResponse>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { JITAccessService } from '@sailpoint/angular-sdk/jit_access';
import { JITTicketValidateReferenceRequest } from '@sailpoint/angular-sdk/jit_access';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(JITAccessService);

  testJitTicketReferenceV1(): void {
    const jITTicketValidateReferenceRequest: JITTicketValidateReferenceRequest = ; // 
    const xSailPointExperimental: string = ; // Use this header to enable this experimental API. (optional)
    this.api.testJitTicketReferenceV1({ jITTicketValidateReferenceRequest: jITTicketValidateReferenceRequest }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)


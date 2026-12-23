# ConnectorRuleManagement

# ConnectorRuleManagementService
  Use this API to implement connector rule management functionality. 
With this functionality in place, administrators can implement connector-executed rules in a programmatic, scalable way. 

In SailPoint Identity Security, [rules](https://developer.sailpoint.com/docs/extensibility/rules) serve as a flexible configuration framework you can leverage to perform complex or advanced configurations. 
[Connector-executed rules](https://developer.sailpoint.com/docs/extensibility/rules/connector-rules) are rules that are executed in the SailPoint Identity Security virtual appliance (VA), usually extensions of the [connector](https://documentation.sailpoint.com/connectors/isc/landingpages/help/landingpages/isc_landing.html) itself, the bridge between the data source and SailPoint Identity Security. 

This API allows administrators to view existing connector-executed rules, make changes to them, delete them, and create new ones from the available types.

Creating or updating a connector rule can require approval. When it does, the change is saved as a pending change and the API returns &#x60;202 Accepted&#x60;. The active rule is not changed until the change is approved, and approvers must re-authenticate to approve it. A rule can have only one pending change at a time. Use [Get pending connector rule change](https://developer.sailpoint.com/docs/api/get-connector-rule-draft-v-1) to read it.
 
Every method returns an `Observable`. All request paths are relative to the `baseUrl` you pass to `provideSailPoint()`.

Method | HTTP request | Description
------------- | ------------- | -------------
[**create-connector-rule-v1**](#create-connector-rule-v1) | **POST** `/connector-rules/v1` | Create connector rule
[**delete-connector-rule-v1**](#delete-connector-rule-v1) | **DELETE** `/connector-rules/v1/{id}` | Delete connector rule
[**get-connector-rule-draft-v1**](#get-connector-rule-draft-v1) | **GET** `/connector-rules/v1/{id}/draft` | Get pending connector rule change
[**get-connector-rule-list-v1**](#get-connector-rule-list-v1) | **GET** `/connector-rules/v1` | List connector rules
[**get-connector-rule-v1**](#get-connector-rule-v1) | **GET** `/connector-rules/v1/{id}` | Get connector rule
[**put-connector-rule-v1**](#put-connector-rule-v1) | **PUT** `/connector-rules/v1/{id}` | Update connector rule
[**test-connector-rule-v1**](#test-connector-rule-v1) | **POST** `/connector-rules/v1/validate` | Validate connector rule


## create-connector-rule-v1
Create connector rule
Create a connector rule from the available types.

When connector rule changes require approval, the rule is saved as a pending change and the response is `202 Accepted`. Until the change is approved, the rule is not listed and getting it by ID returns `404`. Use the returned `id` to get the pending change.

Returns `400` when the name is already used by a connector rule or by a pending change, or when connector rule changes are disabled for the tenant.

[API Spec](https://developer.sailpoint.com/docs/api/create-connector-rule-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `CreateConnectorRuleV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**connectorRuleCreateRequest** | `ConnectorRuleCreateRequest` | Connector rule to create. | 

### Return type

`Observable<ConnectorRuleResponse>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { ConnectorRuleManagementService } from '@sailpoint/angular-sdk/connector_rule_management';
import { ConnectorRuleCreateRequest } from '@sailpoint/angular-sdk/connector_rule_management';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(ConnectorRuleManagementService);

  createConnectorRuleV1(): void {
    const connectorRuleCreateRequest: ConnectorRuleCreateRequest = ; // Connector rule to create.
    this.api.createConnectorRuleV1({ connectorRuleCreateRequest: connectorRuleCreateRequest }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## delete-connector-rule-v1
Delete connector rule
Delete the connector rule for the given ID. Returns `400` when the rule has a pending change, or when connector rule changes are disabled for the tenant.

[API Spec](https://developer.sailpoint.com/docs/api/delete-connector-rule-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `DeleteConnectorRuleV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**id** | `string` | ID of the connector rule to delete. |  [default to undefined]

### Return type

`Observable<void>` (empty response body)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { ConnectorRuleManagementService } from '@sailpoint/angular-sdk/connector_rule_management';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(ConnectorRuleManagementService);

  deleteConnectorRuleV1(): void {
    const id: string = ; // ID of the connector rule to delete.
    this.api.deleteConnectorRuleV1({ id: id }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-connector-rule-draft-v1
Get pending connector rule change
Get the pending change to a connector rule, whether it is under review, waiting for approval, rejected by the review, or rejected, cancelled or expired in approval. When the approval ended without approving the change, the response includes how it ended and the approval's comments. This works for a new rule as well as for an update to an existing rule. Returns `404` when the rule has no pending change.

[API Spec](https://developer.sailpoint.com/docs/api/get-connector-rule-draft-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetConnectorRuleDraftV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**id** | `string` | ID of the connector rule, as returned when the change was submitted. |  [default to undefined]

### Return type

`Observable<ConnectorRuleDraftResponse>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { ConnectorRuleManagementService } from '@sailpoint/angular-sdk/connector_rule_management';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(ConnectorRuleManagementService);

  getConnectorRuleDraftV1(): void {
    const id: string = ; // ID of the connector rule, as returned when the change was submitted.
    this.api.getConnectorRuleDraftV1({ id: id }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-connector-rule-list-v1
List connector rules
List existing connector rules. New rules that are waiting for approval are not included.

[API Spec](https://developer.sailpoint.com/docs/api/get-connector-rule-list-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetConnectorRuleListV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**limit** | `number` | Note that for this API the maximum value for limit is 50. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. | [optional] [default to 50]
**offset** | `number` | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. | [optional] [default to 0]
**count** | `boolean` | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count&#x3D;true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. | [optional] [default to false]

### Return type

`Observable<Array<ConnectorRuleResponse>>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { ConnectorRuleManagementService } from '@sailpoint/angular-sdk/connector_rule_management';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(ConnectorRuleManagementService);

  getConnectorRuleListV1(): void {
    const limit: number = ; // Note that for this API the maximum value for limit is 50. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional)
    const offset: number = ; // Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional)
    const count: boolean = ; // If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count&#x3D;true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional)
    this.api.getConnectorRuleListV1({  }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## get-connector-rule-v1
Get connector rule
Get a connector rule by ID. Returns `404` for a new rule that is waiting for approval. While an update is waiting for approval, this returns the active version of the rule.

[API Spec](https://developer.sailpoint.com/docs/api/get-connector-rule-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `GetConnectorRuleV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**id** | `string` | ID of the connector rule to get. |  [default to undefined]

### Return type

`Observable<ConnectorRuleResponse>`

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { ConnectorRuleManagementService } from '@sailpoint/angular-sdk/connector_rule_management';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(ConnectorRuleManagementService);

  getConnectorRuleV1(): void {
    const id: string = ; // ID of the connector rule to get.
    this.api.getConnectorRuleV1({ id: id }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## put-connector-rule-v1
Update connector rule
Update an existing connector rule with the one provided in the request body. These fields are immutable: `id`, `name`, `type`.

When connector rule changes require approval, the change is saved as a pending change and the response is `202 Accepted`. The active rule is not changed until the change is approved.

Returns `400` when the rule already has a pending change, or when connector rule changes are disabled for the tenant.

[API Spec](https://developer.sailpoint.com/docs/api/put-connector-rule-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `PutConnectorRuleV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**id** | `string` | ID of the connector rule to update. |  [default to undefined]
**connectorRuleUpdateRequest** | `ConnectorRuleUpdateRequest` | Connector rule with updated data. | [optional]

### Return type

`Observable<ConnectorRuleResponse>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { ConnectorRuleManagementService } from '@sailpoint/angular-sdk/connector_rule_management';
import { ConnectorRuleUpdateRequest } from '@sailpoint/angular-sdk/connector_rule_management';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(ConnectorRuleManagementService);

  putConnectorRuleV1(): void {
    const id: string = ; // ID of the connector rule to update.
    const connectorRuleUpdateRequest: ConnectorRuleUpdateRequest = ; // Connector rule with updated data. (optional)
    this.api.putConnectorRuleV1({ id: id }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)

## test-connector-rule-v1
Validate connector rule
Detect issues within the connector rule's code to fix and list them.

[API Spec](https://developer.sailpoint.com/docs/api/test-connector-rule-v-1)

### Parameters

The service takes one object that holds every parameter. Its type is `TestConnectorRuleV1RequestParams`.


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**sourceCode** | `SourceCode` | Code to validate. | 

### Return type

`Observable<ConnectorRuleValidationResponse>`

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```typescript
import { Component, inject } from '@angular/core';
import { ConnectorRuleManagementService } from '@sailpoint/angular-sdk/connector_rule_management';
import { SourceCode } from '@sailpoint/angular-sdk/connector_rule_management';

@Component({ selector: 'app-example', template: '' })
export class ExampleComponent {
  private readonly api = inject(ConnectorRuleManagementService);

  testConnectorRuleV1(): void {
    const sourceCode: SourceCode = ; // Code to validate.
    this.api.testConnectorRuleV1({ sourceCode: sourceCode }).subscribe({
      next: (result) => console.log(result),
      error: (error) => console.error(error),
    });
  }
}
```

[[Back to top]](#)


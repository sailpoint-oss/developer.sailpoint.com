# JITAccess

# JITAccessAPI
  Use these APIs to configure JIT provisioning activation policy for the tenant.
OAuth scopes: **idn:jit-policy:read** and **idn:jit-policy:manage** (get config), **idn:jit-policy:update** and **idn:jit-policy:manage** (update config). Ticket and notification configuration uses **idn:jit-config:read**, **idn:jit-config:create**, and **idn:jit-config:update**. JIT activation workflow APIs use **idn:jit-activation-workflow:*** scopes (activate, extend, deactivate, manage, and **idn:jit-activation-workflow-internal:manage**).
For REST contract details, use the JIT Access operations in this specification and the [SailPoint API documentation](https://developer.sailpoint.com/docs/api/).
 
All URIs are relative to *https://sailpoint.api.identitynow.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**create-jit-notification-activation-config-v1**](#create-jit-notification-activation-config-v1) | **Post** `/jit-activation-config/v1/notification` | Create JIT notification configuration
[**create-jit-ticket-activation-config-v1**](#create-jit-ticket-activation-config-v1) | **Post** `/jit-activation-config/v1/ticket` | Create JIT ticket configuration
[**delete-jit-notification-activation-config-v1**](#delete-jit-notification-activation-config-v1) | **Delete** `/jit-activation-config/v1/notification/{configId}` | Delete a JIT notification configuration
[**delete-jit-ticket-activation-config-v1**](#delete-jit-ticket-activation-config-v1) | **Delete** `/jit-activation-config/v1/ticket/{configId}` | Delete a JIT ticket configuration
[**get-jit-activation-config-v1**](#get-jit-activation-config-v1) | **Get** `/jit-activation-config/v1/policy` | Get JIT activation policy configuration
[**get-jit-activation-configs-v1**](#get-jit-activation-configs-v1) | **Get** `/jit-activation-config/v1` | Get JIT activation configurations
[**get-jit-notification-activation-config-by-id-v1**](#get-jit-notification-activation-config-by-id-v1) | **Get** `/jit-activation-config/v1/notification/{configId}` | Get a JIT notification configuration
[**get-jit-notification-activation-config-v1**](#get-jit-notification-activation-config-v1) | **Get** `/jit-activation-config/v1/notification` | List JIT notification configurations
[**get-jit-ticket-activation-config-by-id-v1**](#get-jit-ticket-activation-config-by-id-v1) | **Get** `/jit-activation-config/v1/ticket/{configId}` | Get a JIT ticket configuration
[**get-jit-ticket-activation-config-v1**](#get-jit-ticket-activation-config-v1) | **Get** `/jit-activation-config/v1/ticket` | List JIT ticket configurations
[**patch-jit-activation-config-v1**](#patch-jit-activation-config-v1) | **Patch** `/jit-activation-config/v1/policy` | Update JIT activation policy configuration
[**patch-jit-notification-activation-config-v1**](#patch-jit-notification-activation-config-v1) | **Patch** `/jit-activation-config/v1/notification/{configId}` | Update a JIT notification configuration
[**patch-jit-ticket-activation-config-v1**](#patch-jit-ticket-activation-config-v1) | **Patch** `/jit-activation-config/v1/ticket/{configId}` | Update a JIT ticket configuration
[**test-jit-ticket-connection-v1**](#test-jit-ticket-connection-v1) | **Post** `/jit-activation-config/v1/ticket/{configId}/test-connection` | Test JIT ticket connection
[**test-jit-ticket-reference-v1**](#test-jit-ticket-reference-v1) | **Post** `/jit-activation-config/v1/ticket/validate-reference` | Test JIT ticket reference


## create-jit-notification-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Create JIT notification configuration
Creates a notification configuration for the tenant.

The response is HTTP 200, not 201. **config** contains the saved row.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/create-jit-notification-activation-config-v-1)

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiCreateJitNotificationActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]
 **jITNotificationConfigCreateRequest** | [**JITNotificationConfigCreateRequest**](../models/jit-notification-config-create-request) |  | 

### Return type

[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  "encoding/json"
    jit_access "github.com/sailpoint-oss/golang-sdk/v3/jit_access"
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")
    jitnotificationconfigcreaterequestJson := []byte(`{
          "sendTo" : [ "user", "userManager" ],
          "identities" : [ "2c9180837dfe6949017e208e25967b22" ],
          "subType" : "activationReady",
          "governanceGroups" : [ "7c2e1b44-1d0a-4f6e-9b3c-5a8d0e1f2468" ],
          "enabled" : true
        }`) // JITNotificationConfigCreateRequest | 

    var jITNotificationConfigCreateRequest jit_access.JITNotificationConfigCreateRequest
    if err := json.Unmarshal(jitnotificationconfigcreaterequestJson, &jITNotificationConfigCreateRequest); err != nil {
      fmt.Println("Error:", err)
      return
    }
    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.CreateJitNotificationActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JITNotificationConfigCreateRequest(jITNotificationConfigCreateRequest).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.CreateJitNotificationActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JITNotificationConfigCreateRequest(jITNotificationConfigCreateRequest).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.CreateJitNotificationActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `CreateJitNotificationActivationConfigV1`: JITActivationConfigNotificationItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.CreateJitNotificationActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## create-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Create JIT ticket configuration
Creates a ticket configuration for the tenant.

Requires **idn:jit-config:create**. 

The response is HTTP 200, not 201. **config** contains the saved row. When the tenant already
has a row for the same **ticketType**, that row is updated and returned. A Parameter Storage
failure returns **500**.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/create-jit-ticket-activation-config-v-1)

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiCreateJitTicketActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]
 **jITTicketConfigCreateRequest** | [**JITTicketConfigCreateRequest**](../models/jit-ticket-config-create-request) |  | 

### Return type

[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  "encoding/json"
    jit_access "github.com/sailpoint-oss/golang-sdk/v3/jit_access"
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")
    jitticketconfigcreaterequestJson := []byte(`{
          "serviceNowUrl" : "https://acme.service-now.com",
          "integrationType" : "SERVICE_NOW_TICKET_LOOKUP",
          "spsParameterId" : "param-1",
          "spsParameterType" : "BASIC",
          "name" : "ServiceNow",
          "ticketType" : "incident",
          "authenticationType" : "OAUTH",
          "connectionType" : "SAAS",
          "enabled" : true
        }`) // JITTicketConfigCreateRequest | 

    var jITTicketConfigCreateRequest jit_access.JITTicketConfigCreateRequest
    if err := json.Unmarshal(jitticketconfigcreaterequestJson, &jITTicketConfigCreateRequest); err != nil {
      fmt.Println("Error:", err)
      return
    }
    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.CreateJitTicketActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JITTicketConfigCreateRequest(jITTicketConfigCreateRequest).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.CreateJitTicketActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JITTicketConfigCreateRequest(jITTicketConfigCreateRequest).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.CreateJitTicketActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `CreateJitTicketActivationConfigV1`: JITActivationConfigTicketItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.CreateJitTicketActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## delete-jit-notification-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Delete a JIT notification configuration
Deletes one notification configuration.

**configId** must be a UUID. A missing row returns **404** with an empty body. A successful
delete returns **204** with an empty body.

Requires **idn:jit-config:update**. There is no separate delete scope.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/delete-jit-notification-activation-config-v-1)

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**configId** | **string** | Notification configuration id. | 

### Other Parameters

Other parameters are passed through a pointer to a apiDeleteJitNotificationActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

 (empty response body)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    configId := `8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d` // string | Notification configuration id. # string | Notification configuration id.
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    r, err := apiClient.JITAccessAPI.DeleteJitNotificationActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
	  //r, err := apiClient.JITAccessAPI.DeleteJitNotificationActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.DeleteJitNotificationActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    
}
```

[[Back to top]](#)

## delete-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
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

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**configId** | **string** | Ticket configuration id. | 

### Other Parameters

Other parameters are passed through a pointer to a apiDeleteJitTicketActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

 (empty response body)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    configId := `6d38a587-302a-41d1-a3b1-ffae2c25c960` // string | Ticket configuration id. # string | Ticket configuration id.
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    r, err := apiClient.JITAccessAPI.DeleteJitTicketActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
	  //r, err := apiClient.JITAccessAPI.DeleteJitTicketActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.DeleteJitTicketActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    
}
```

[[Back to top]](#)

## get-jit-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Get JIT activation policy configuration
Returns the tenant's current JIT activation policy configuration, including governed entitlement IDs, activation and extension time limits, default periods, notification settings, and whether the policy applies to future assignments.
The tenant comes from the authenticated request context (not the URL). Returns **404** if the policy has not been stored yet.
**User level:** POLICY_ADMIN (policy administrator).


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-activation-config-v-1)

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiGetJitActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

[**JITActivationConfigResponse**](../models/jit-activation-config-response)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.GetJitActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.GetJitActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.GetJitActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `GetJitActivationConfigV1`: JITActivationConfigResponse
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.GetJitActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## get-jit-activation-configs-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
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

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiGetJitActivationConfigsV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

[**[]JITActivationConfigListInner**](../models/jit-activation-config-list-inner)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.GetJitActivationConfigsV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.GetJitActivationConfigsV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.GetJitActivationConfigsV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `GetJitActivationConfigsV1`: []JITActivationConfigListInner
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.GetJitActivationConfigsV1`: %v\n", resp)
}
```

[[Back to top]](#)

## get-jit-notification-activation-config-by-id-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Get a JIT notification configuration
Returns one notification configuration by id.

**configId** must be a UUID. Requires **idn:jit-config:read**. A missing row returns **404** with an empty body.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-notification-activation-config-by-id-v-1)

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**configId** | **string** | Notification configuration id. | 

### Other Parameters

Other parameters are passed through a pointer to a apiGetJitNotificationActivationConfigByIdV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    configId := `8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d` // string | Notification configuration id. # string | Notification configuration id.
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.GetJitNotificationActivationConfigByIdV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.GetJitNotificationActivationConfigByIdV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.GetJitNotificationActivationConfigByIdV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `GetJitNotificationActivationConfigByIdV1`: JITActivationConfigNotificationItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.GetJitNotificationActivationConfigByIdV1`: %v\n", resp)
}
```

[[Back to top]](#)

## get-jit-notification-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
List JIT notification configurations
Returns every notification configuration for the tenant, one row per subtype.

Requires **idn:jit-config:read**. 

HTTP 200 includes **type** **notification** and a **config** array. The array is empty when the
tenant has no notification configuration. This operation does not return 404 for an empty list.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-notification-activation-config-v-1)

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiGetJitNotificationActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.GetJitNotificationActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.GetJitNotificationActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.GetJitNotificationActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `GetJitNotificationActivationConfigV1`: JITActivationConfigNotificationItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.GetJitNotificationActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## get-jit-ticket-activation-config-by-id-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Get a JIT ticket configuration
Returns one ticket configuration by id.

**configId** must be a UUID. Requires **idn:jit-config:read**.  
A missing row returns **404** with an empty body.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-ticket-activation-config-by-id-v-1)

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**configId** | **string** | Ticket configuration id. | 

### Other Parameters

Other parameters are passed through a pointer to a apiGetJitTicketActivationConfigByIdV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    configId := `6d38a587-302a-41d1-a3b1-ffae2c25c960` // string | Ticket configuration id. # string | Ticket configuration id.
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.GetJitTicketActivationConfigByIdV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.GetJitTicketActivationConfigByIdV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.GetJitTicketActivationConfigByIdV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `GetJitTicketActivationConfigByIdV1`: JITActivationConfigTicketItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.GetJitTicketActivationConfigByIdV1`: %v\n", resp)
}
```

[[Back to top]](#)

## get-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
List JIT ticket configurations
Returns every ticket configuration for the tenant.

Requires **idn:jit-config:read**. 

HTTP 200 includes **type** **ticket** and a **config** array. The array is empty when the tenant
has no ticket configuration. This operation does not return 404 for an empty list.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-ticket-activation-config-v-1)

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiGetJitTicketActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.GetJitTicketActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.GetJitTicketActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.GetJitTicketActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `GetJitTicketActivationConfigV1`: JITActivationConfigTicketItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.GetJitTicketActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## patch-jit-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Update JIT activation policy configuration
Updates the tenant's JIT activation policy configuration by applying one or more **replace** operations (same shape as JSON Patch: **op**, **path**, **value**). Use this to change entitlement lists, max/default activation and extension durations, notification recipients or template, and the apply-to-future-assignments flag.
The body must be a non-empty array. Only **replace** is supported; each **path** must be one of the values documented on the request item schema. The tenant is taken from the request context.  Returns **404** if the configuration does not exist, or **400** for an empty body or an invalid path or value.
**User level:** POLICY_ADMIN (policy administrator).


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-activation-config-v-1)

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiPatchJitActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]
 **jitAccessOperationRequest** | [**[]JitAccessOperationRequest**](../models/jit-access-operation-request) |  | 

### Return type

[**JITActivationConfigResponse**](../models/jit-activation-config-response)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  "encoding/json"
    jit_access "github.com/sailpoint-oss/golang-sdk/v3/jit_access"
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")
    jitaccessoperationrequestJson := []byte(``) // []JitAccessOperationRequest | 

    var jitAccessOperationRequest []jit_access.JitAccessOperationRequest
    if err := json.Unmarshal(jitaccessoperationrequestJson, &jitAccessOperationRequest); err != nil {
      fmt.Println("Error:", err)
      return
    }
    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.PatchJitActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JitAccessOperationRequest(jitAccessOperationRequest).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.PatchJitActivationConfigV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JitAccessOperationRequest(jitAccessOperationRequest).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.PatchJitActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `PatchJitActivationConfigV1`: JITActivationConfigResponse
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.PatchJitActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## patch-jit-notification-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Update a JIT notification configuration
Updates one notification configuration by applying one or more **replace** operations.

**configId** must be a UUID. A missing row returns **404** with an empty body.
The response is the updated row.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-notification-activation-config-v-1)

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**configId** | **string** | Notification configuration id. | 

### Other Parameters

Other parameters are passed through a pointer to a apiPatchJitNotificationActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]
 **jITActivationConfigResourcePatchOperation** | [**[]JITActivationConfigResourcePatchOperation**](../models/jit-activation-config-resource-patch-operation) |  | 

### Return type

[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  "encoding/json"
    jit_access "github.com/sailpoint-oss/golang-sdk/v3/jit_access"
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    configId := `8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d` // string | Notification configuration id. # string | Notification configuration id.
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")
    jitactivationconfigresourcepatchoperationJson := []byte(``) // []JITActivationConfigResourcePatchOperation | 

    var jITActivationConfigResourcePatchOperation []jit_access.JITActivationConfigResourcePatchOperation
    if err := json.Unmarshal(jitactivationconfigresourcepatchoperationJson, &jITActivationConfigResourcePatchOperation); err != nil {
      fmt.Println("Error:", err)
      return
    }
    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.PatchJitNotificationActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).JITActivationConfigResourcePatchOperation(jITActivationConfigResourcePatchOperation).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.PatchJitNotificationActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).JITActivationConfigResourcePatchOperation(jITActivationConfigResourcePatchOperation).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.PatchJitNotificationActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `PatchJitNotificationActivationConfigV1`: JITActivationConfigNotificationItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.PatchJitNotificationActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## patch-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
:::
Update a JIT ticket configuration
Updates one ticket configuration by applying one or more **replace** operations.

**configId** must be a UUID. A missing row returns **404** with an empty body.
The response is the updated row.

Requires **idn:jit-config:update**. 

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-ticket-activation-config-v-1)

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**configId** | **string** | Ticket configuration id. | 

### Other Parameters

Other parameters are passed through a pointer to a apiPatchJitTicketActivationConfigV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]
 **jITActivationConfigResourcePatchOperation** | [**[]JITActivationConfigResourcePatchOperation**](../models/jit-activation-config-resource-patch-operation) |  | 

### Return type

[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  "encoding/json"
    jit_access "github.com/sailpoint-oss/golang-sdk/v3/jit_access"
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    configId := `6d38a587-302a-41d1-a3b1-ffae2c25c960` // string | Ticket configuration id. # string | Ticket configuration id.
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")
    jitactivationconfigresourcepatchoperationJson := []byte(``) // []JITActivationConfigResourcePatchOperation | 

    var jITActivationConfigResourcePatchOperation []jit_access.JITActivationConfigResourcePatchOperation
    if err := json.Unmarshal(jitactivationconfigresourcepatchoperationJson, &jITActivationConfigResourcePatchOperation); err != nil {
      fmt.Println("Error:", err)
      return
    }
    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.PatchJitTicketActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).JITActivationConfigResourcePatchOperation(jITActivationConfigResourcePatchOperation).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.PatchJitTicketActivationConfigV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).JITActivationConfigResourcePatchOperation(jITActivationConfigResourcePatchOperation).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.PatchJitTicketActivationConfigV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `PatchJitTicketActivationConfigV1`: JITActivationConfigTicketItem
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.PatchJitTicketActivationConfigV1`: %v\n", resp)
}
```

[[Back to top]](#)

## test-jit-ticket-connection-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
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

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**configId** | **string** | Ticket configuration id. | 

### Other Parameters

Other parameters are passed through a pointer to a apiTestJitTicketConnectionV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]

### Return type

[**JITTicketConnectionTestResponse**](../models/jit-ticket-connection-test-response)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  
    
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    configId := `6d38a587-302a-41d1-a3b1-ffae2c25c960` // string | Ticket configuration id. # string | Ticket configuration id.
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")

    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.TestJitTicketConnectionV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.TestJitTicketConnectionV1(context.Background(), configId).XSailPointExperimental(xSailPointExperimental).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.TestJitTicketConnectionV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `TestJitTicketConnectionV1`: JITTicketConnectionTestResponse
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.TestJitTicketConnectionV1`: %v\n", resp)
}
```

[[Back to top]](#)

## test-jit-ticket-reference-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```go
   configuration = Configuration()
   configuration.Experimental = true
 ```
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

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiTestJitTicketReferenceV1Request struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **xSailPointExperimental** | **string** | Use this header to enable this experimental API. | [default to &quot;true&quot;]
 **jITTicketValidateReferenceRequest** | [**JITTicketValidateReferenceRequest**](../models/jit-ticket-validate-reference-request) |  | 

### Return type

[**JITTicketValidateReferenceResponse**](../models/jit-ticket-validate-reference-response)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json

### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
  "encoding/json"
    jit_access "github.com/sailpoint-oss/golang-sdk/v3/jit_access"
	sailpoint "github.com/sailpoint-oss/golang-sdk/v3"
)

func main() {
    xSailPointExperimental := `true` // string | Use this header to enable this experimental API. (default to "true") # string | Use this header to enable this experimental API. (default to "true")
    jitticketvalidatereferencerequestJson := []byte(`{
          "spsReferenceId" : "3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234",
          "spsParameterId" : "param-1",
          "certificate" : "pem-certificate"
        }`) // JITTicketValidateReferenceRequest | 

    var jITTicketValidateReferenceRequest jit_access.JITTicketValidateReferenceRequest
    if err := json.Unmarshal(jitticketvalidatereferencerequestJson, &jITTicketValidateReferenceRequest); err != nil {
      fmt.Println("Error:", err)
      return
    }
    

    configuration := sailpoint.NewDefaultConfiguration()
    apiClient := sailpoint.NewAPIClient(configuration)
    resp, r, err := apiClient.JITAccessAPI.TestJitTicketReferenceV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JITTicketValidateReferenceRequest(jITTicketValidateReferenceRequest).Execute()
	  //resp, r, err := apiClient.JITAccessAPI.TestJitTicketReferenceV1(context.Background()).XSailPointExperimental(xSailPointExperimental).JITTicketValidateReferenceRequest(jITTicketValidateReferenceRequest).Execute()
    if err != nil {
	    fmt.Fprintf(os.Stderr, "Error when calling `JITAccessAPI.TestJitTicketReferenceV1``: %v\n", err)
	    fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
    }
    // response from `TestJitTicketReferenceV1`: JITTicketValidateReferenceResponse
    fmt.Fprintf(os.Stdout, "Response from `JITAccessAPI.TestJitTicketReferenceV1`: %v\n", resp)
}
```

[[Back to top]](#)


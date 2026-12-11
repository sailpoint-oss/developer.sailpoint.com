# JIT_Access

# sailpoint.jit_access.JITAccessApi
  Use these APIs to configure JIT provisioning activation policy for the tenant.
OAuth scopes: **idn:jit-policy:read** and **idn:jit-policy:manage** (get config), **idn:jit-policy:update** and **idn:jit-policy:manage** (update config). Ticket and notification configuration uses **idn:jit-config:read**, **idn:jit-config:create**, and **idn:jit-config:update**. JIT activation workflow APIs use **idn:jit-activation-workflow:*** scopes (activate, extend, deactivate, manage, and **idn:jit-activation-workflow-internal:manage**).
For REST contract details, use the JIT Access operations in this specification and the [SailPoint API documentation](https://developer.sailpoint.com/docs/api/).
 
All URIs are relative to *https://sailpoint.api.identitynow.com*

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
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Create JIT notification configuration
Creates a notification configuration for the tenant.

The response is HTTP 200, not 201. **config** contains the saved row.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/create-jit-notification-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | jit_notification_config_create_request | [**JITNotificationConfigCreateRequest**](../models/jit-notification-config-create-request) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | The created notification configuration, wrapped with type notification. | JITActivationConfigNotificationItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_notification_item import JITActivationConfigNotificationItem
from sailpoint.jit_access.models.jit_notification_config_create_request import JITNotificationConfigCreateRequest
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    jit_notification_config_create_request = '''{
          "sendTo" : [ "user", "userManager" ],
          "identities" : [ "2c9180837dfe6949017e208e25967b22" ],
          "subType" : "activationReady",
          "governanceGroups" : [ "7c2e1b44-1d0a-4f6e-9b3c-5a8d0e1f2468" ],
          "enabled" : true
        }''' # JITNotificationConfigCreateRequest | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Create JIT notification configuration
        new_jit_notification_config_create_request = JitNotificationConfigCreateRequest.from_json(jit_notification_config_create_request)
        results = JITAccessApi(api_client).create_jit_notification_activation_config_v1(jit_notification_config_create_request=new_jit_notification_config_create_request)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).create_jit_notification_activation_config_v1(new_jit_notification_config_create_request, x_sail_point_experimental)
        print("The response of JITAccessApi->create_jit_notification_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->create_jit_notification_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## create-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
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

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | jit_ticket_config_create_request | [**JITTicketConfigCreateRequest**](../models/jit-ticket-config-create-request) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | The created or updated ticket configuration, wrapped with type ticket. | JITActivationConfigTicketItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_ticket_item import JITActivationConfigTicketItem
from sailpoint.jit_access.models.jit_ticket_config_create_request import JITTicketConfigCreateRequest
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    jit_ticket_config_create_request = '''{
          "serviceNowUrl" : "https://acme.service-now.com",
          "integrationType" : "SERVICE_NOW_TICKET_LOOKUP",
          "spsParameterId" : "param-1",
          "spsParameterType" : "BASIC",
          "name" : "ServiceNow",
          "ticketType" : "incident",
          "authenticationType" : "OAUTH",
          "connectionType" : "SAAS",
          "enabled" : true
        }''' # JITTicketConfigCreateRequest | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Create JIT ticket configuration
        new_jit_ticket_config_create_request = JitTicketConfigCreateRequest.from_json(jit_ticket_config_create_request)
        results = JITAccessApi(api_client).create_jit_ticket_activation_config_v1(jit_ticket_config_create_request=new_jit_ticket_config_create_request)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).create_jit_ticket_activation_config_v1(new_jit_ticket_config_create_request, x_sail_point_experimental)
        print("The response of JITAccessApi->create_jit_ticket_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->create_jit_ticket_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## delete-jit-notification-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Delete a JIT notification configuration
Deletes one notification configuration.

**configId** must be a UUID. A missing row returns **404** with an empty body. A successful
delete returns **204** with an empty body.

Requires **idn:jit-config:update**. There is no separate delete scope.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/delete-jit-notification-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | config_id | **str** | True  | Notification configuration id.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
 (empty response body)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
204 | No content - indicates the request was successful but there is no content to be returned in the response. |  |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    config_id = '8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d' # str | Notification configuration id. # str | Notification configuration id.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Delete a JIT notification configuration
        
        JITAccessApi(api_client).delete_jit_notification_activation_config_v1(config_id=config_id)
        # Below is a request that includes all optional parameters
        # JITAccessApi(api_client).delete_jit_notification_activation_config_v1(config_id, x_sail_point_experimental)
    except Exception as e:
        print("Exception when calling JITAccessApi->delete_jit_notification_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## delete-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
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

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | config_id | **str** | True  | Ticket configuration id.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
 (empty response body)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
204 | No content - indicates the request was successful but there is no content to be returned in the response. |  |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    config_id = '6d38a587-302a-41d1-a3b1-ffae2c25c960' # str | Ticket configuration id. # str | Ticket configuration id.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Delete a JIT ticket configuration
        
        JITAccessApi(api_client).delete_jit_ticket_activation_config_v1(config_id=config_id)
        # Below is a request that includes all optional parameters
        # JITAccessApi(api_client).delete_jit_ticket_activation_config_v1(config_id, x_sail_point_experimental)
    except Exception as e:
        print("Exception when calling JITAccessApi->delete_jit_ticket_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## get-jit-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Get JIT activation policy configuration
Returns the tenant's current JIT activation policy configuration, including governed entitlement IDs, activation and extension time limits, default periods, notification settings, and whether the policy applies to future assignments.
The tenant comes from the authenticated request context (not the URL). Returns **404** if the policy has not been stored yet.
**User level:** POLICY_ADMIN (policy administrator).


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigResponse**](../models/jit-activation-config-response)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Current JIT activation policy configuration, including limits, entitlements in scope, and notification-related fields. | JITActivationConfigResponse |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_response import JITActivationConfigResponse
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get JIT activation policy configuration
        
        results = JITAccessApi(api_client).get_jit_activation_config_v1()
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).get_jit_activation_config_v1(x_sail_point_experimental)
        print("The response of JITAccessApi->get_jit_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->get_jit_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## get-jit-activation-configs-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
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

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**List[JITActivationConfigListInner]**](../models/jit-activation-config-list-inner)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Policy, ticket, and notification entries. Each entry uses **type** and **config** as documented on the response schema.  | List[JITActivationConfigListInner] |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_list_inner import JITActivationConfigListInner
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get JIT activation configurations
        
        results = JITAccessApi(api_client).get_jit_activation_configs_v1()
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).get_jit_activation_configs_v1(x_sail_point_experimental)
        print("The response of JITAccessApi->get_jit_activation_configs_v1:\n")
        for item in results:
            print(item.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->get_jit_activation_configs_v1: %s\n" % e)
```



[[Back to top]](#) 

## get-jit-notification-activation-config-by-id-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Get a JIT notification configuration
Returns one notification configuration by id.

**configId** must be a UUID. Requires **idn:jit-config:read**. A missing row returns **404** with an empty body.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-notification-activation-config-by-id-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | config_id | **str** | True  | Notification configuration id.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | The notification configuration, wrapped with type notification. config has one element. | JITActivationConfigNotificationItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_notification_item import JITActivationConfigNotificationItem
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    config_id = '8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d' # str | Notification configuration id. # str | Notification configuration id.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get a JIT notification configuration
        
        results = JITAccessApi(api_client).get_jit_notification_activation_config_by_id_v1(config_id=config_id)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).get_jit_notification_activation_config_by_id_v1(config_id, x_sail_point_experimental)
        print("The response of JITAccessApi->get_jit_notification_activation_config_by_id_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->get_jit_notification_activation_config_by_id_v1: %s\n" % e)
```



[[Back to top]](#) 

## get-jit-notification-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
List JIT notification configurations
Returns every notification configuration for the tenant, one row per subtype.

Requires **idn:jit-config:read**. 

HTTP 200 includes **type** **notification** and a **config** array. The array is empty when the
tenant has no notification configuration. This operation does not return 404 for an empty list.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-notification-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Notification configurations for the tenant. The config array may be empty. | JITActivationConfigNotificationItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_notification_item import JITActivationConfigNotificationItem
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # List JIT notification configurations
        
        results = JITAccessApi(api_client).get_jit_notification_activation_config_v1()
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).get_jit_notification_activation_config_v1(x_sail_point_experimental)
        print("The response of JITAccessApi->get_jit_notification_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->get_jit_notification_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## get-jit-ticket-activation-config-by-id-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Get a JIT ticket configuration
Returns one ticket configuration by id.

**configId** must be a UUID. Requires **idn:jit-config:read**.  
A missing row returns **404** with an empty body.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-ticket-activation-config-by-id-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | config_id | **str** | True  | Ticket configuration id.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | The ticket configuration, wrapped with type ticket. config has one element. | JITActivationConfigTicketItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_ticket_item import JITActivationConfigTicketItem
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    config_id = '6d38a587-302a-41d1-a3b1-ffae2c25c960' # str | Ticket configuration id. # str | Ticket configuration id.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get a JIT ticket configuration
        
        results = JITAccessApi(api_client).get_jit_ticket_activation_config_by_id_v1(config_id=config_id)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).get_jit_ticket_activation_config_by_id_v1(config_id, x_sail_point_experimental)
        print("The response of JITAccessApi->get_jit_ticket_activation_config_by_id_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->get_jit_ticket_activation_config_by_id_v1: %s\n" % e)
```



[[Back to top]](#) 

## get-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
List JIT ticket configurations
Returns every ticket configuration for the tenant.

Requires **idn:jit-config:read**. 

HTTP 200 includes **type** **ticket** and a **config** array. The array is empty when the tenant
has no ticket configuration. This operation does not return 404 for an empty list.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-ticket-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Ticket configurations for the tenant. The config array may be empty. | JITActivationConfigTicketItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_ticket_item import JITActivationConfigTicketItem
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # List JIT ticket configurations
        
        results = JITAccessApi(api_client).get_jit_ticket_activation_config_v1()
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).get_jit_ticket_activation_config_v1(x_sail_point_experimental)
        print("The response of JITAccessApi->get_jit_ticket_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->get_jit_ticket_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## patch-jit-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Update JIT activation policy configuration
Updates the tenant's JIT activation policy configuration by applying one or more **replace** operations (same shape as JSON Patch: **op**, **path**, **value**). Use this to change entitlement lists, max/default activation and extension durations, notification recipients or template, and the apply-to-future-assignments flag.
The body must be a non-empty array. Only **replace** is supported; each **path** must be one of the values documented on the request item schema. The tenant is taken from the request context.  Returns **404** if the configuration does not exist, or **400** for an empty body or an invalid path or value.
**User level:** POLICY_ADMIN (policy administrator).


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | jit_access_operation_request | [**[]JitAccessOperationRequest**](../models/jit-access-operation-request) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigResponse**](../models/jit-activation-config-response)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Full JIT activation policy configuration after applying all requested replace operations. | JITActivationConfigResponse |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_response import JITActivationConfigResponse
from sailpoint.jit_access.models.jit_access_operation_request import JitAccessOperationRequest
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    jit_access_operation_request = '''[sailpoint.jit_access.JitAccessOperationRequest()]''' # List[JitAccessOperationRequest] | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Update JIT activation policy configuration
        new_jit_access_operation_request = JitAccessOperationRequest.from_json(jit_access_operation_request)
        results = JITAccessApi(api_client).patch_jit_activation_config_v1(jit_access_operation_request=new_jit_access_operation_request)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).patch_jit_activation_config_v1(new_jit_access_operation_request, x_sail_point_experimental)
        print("The response of JITAccessApi->patch_jit_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->patch_jit_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## patch-jit-notification-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Update a JIT notification configuration
Updates one notification configuration by applying one or more **replace** operations.

**configId** must be a UUID. A missing row returns **404** with an empty body.
The response is the updated row.

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-notification-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | config_id | **str** | True  | Notification configuration id.
 Body  | jit_activation_config_resource_patch_operation | [**[]JITActivationConfigResourcePatchOperation**](../models/jit-activation-config-resource-patch-operation) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigNotificationItem**](../models/jit-activation-config-notification-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | The updated notification configuration, wrapped with type notification. config has one element. | JITActivationConfigNotificationItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_notification_item import JITActivationConfigNotificationItem
from sailpoint.jit_access.models.jit_activation_config_resource_patch_operation import JITActivationConfigResourcePatchOperation
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    config_id = '8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d' # str | Notification configuration id. # str | Notification configuration id.
    jit_activation_config_resource_patch_operation = '''[sailpoint.jit_access.JITActivationConfigResourcePatchOperation()]''' # List[JITActivationConfigResourcePatchOperation] | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Update a JIT notification configuration
        new_jit_activation_config_resource_patch_operation = JitActivationConfigResourcePatchOperation.from_json(jit_activation_config_resource_patch_operation)
        results = JITAccessApi(api_client).patch_jit_notification_activation_config_v1(config_id=config_id, jit_activation_config_resource_patch_operation=new_jit_activation_config_resource_patch_operation)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).patch_jit_notification_activation_config_v1(config_id, new_jit_activation_config_resource_patch_operation, x_sail_point_experimental)
        print("The response of JITAccessApi->patch_jit_notification_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->patch_jit_notification_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## patch-jit-ticket-activation-config-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
 ```
:::
Update a JIT ticket configuration
Updates one ticket configuration by applying one or more **replace** operations.

**configId** must be a UUID. A missing row returns **404** with an empty body.
The response is the updated row.

Requires **idn:jit-config:update**. 

**User level:** ORG_ADMIN.


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-ticket-activation-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | config_id | **str** | True  | Ticket configuration id.
 Body  | jit_activation_config_resource_patch_operation | [**[]JITActivationConfigResourcePatchOperation**](../models/jit-activation-config-resource-patch-operation) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITActivationConfigTicketItem**](../models/jit-activation-config-ticket-item)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | The updated ticket configuration, wrapped with type ticket. config has one element. | JITActivationConfigTicketItem |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_activation_config_resource_patch_operation import JITActivationConfigResourcePatchOperation
from sailpoint.jit_access.models.jit_activation_config_ticket_item import JITActivationConfigTicketItem
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    config_id = '6d38a587-302a-41d1-a3b1-ffae2c25c960' # str | Ticket configuration id. # str | Ticket configuration id.
    jit_activation_config_resource_patch_operation = '''[sailpoint.jit_access.JITActivationConfigResourcePatchOperation()]''' # List[JITActivationConfigResourcePatchOperation] | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Update a JIT ticket configuration
        new_jit_activation_config_resource_patch_operation = JitActivationConfigResourcePatchOperation.from_json(jit_activation_config_resource_patch_operation)
        results = JITAccessApi(api_client).patch_jit_ticket_activation_config_v1(config_id=config_id, jit_activation_config_resource_patch_operation=new_jit_activation_config_resource_patch_operation)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).patch_jit_ticket_activation_config_v1(config_id, new_jit_activation_config_resource_patch_operation, x_sail_point_experimental)
        print("The response of JITAccessApi->patch_jit_ticket_activation_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->patch_jit_ticket_activation_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## test-jit-ticket-connection-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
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

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | config_id | **str** | True  | Ticket configuration id.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITTicketConnectionTestResponse**](../models/jit-ticket-connection-test-response)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | The ServiceNow probe succeeded. | JITTicketConnectionTestResponse |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |
502 | The probe failed. The body reports success false, the upstream status when one was received, and the error message.  | JITTicketConnectionTestResponse |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_ticket_connection_test_response import JITTicketConnectionTestResponse
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    config_id = '6d38a587-302a-41d1-a3b1-ffae2c25c960' # str | Ticket configuration id. # str | Ticket configuration id.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Test JIT ticket connection
        
        results = JITAccessApi(api_client).test_jit_ticket_connection_v1(config_id=config_id)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).test_jit_ticket_connection_v1(config_id, x_sail_point_experimental)
        print("The response of JITAccessApi->test_jit_ticket_connection_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->test_jit_ticket_connection_v1: %s\n" % e)
```



[[Back to top]](#) 

## test-jit-ticket-reference-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
:::tip setting x-sailpoint-experimental header
 on the configuration object you can set the `x-sailpoint-experimental` header to `true' to enable all experimantl endpoints within the SDK.
 Example:
 ```python
   configuration = Configuration()
   configuration.experimental = True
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

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | jit_ticket_validate_reference_request | [**JITTicketValidateReferenceRequest**](../models/jit-ticket-validate-reference-request) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**JITTicketValidateReferenceResponse**](../models/jit-ticket-validate-reference-response)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Reference check result. Invalid references are still returned with HTTP 200. | JITTicketValidateReferenceResponse |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetJitActivationConfigsV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetJitActivationConfigsV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.jit_access.api.jit_access_api import JITAccessApi
from sailpoint.jit_access.api_client import ApiClient
from sailpoint.jit_access.models.jit_ticket_validate_reference_request import JITTicketValidateReferenceRequest
from sailpoint.jit_access.models.jit_ticket_validate_reference_response import JITTicketValidateReferenceResponse
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    jit_ticket_validate_reference_request = '''{
          "spsReferenceId" : "3f2a9c1e-7b44-4d11-9a0e-6c5d8e7f1234",
          "spsParameterId" : "param-1",
          "certificate" : "pem-certificate"
        }''' # JITTicketValidateReferenceRequest | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Test JIT ticket reference
        new_jit_ticket_validate_reference_request = JitTicketValidateReferenceRequest.from_json(jit_ticket_validate_reference_request)
        results = JITAccessApi(api_client).test_jit_ticket_reference_v1(jit_ticket_validate_reference_request=new_jit_ticket_validate_reference_request)
        # Below is a request that includes all optional parameters
        # results = JITAccessApi(api_client).test_jit_ticket_reference_v1(new_jit_ticket_validate_reference_request, x_sail_point_experimental)
        print("The response of JITAccessApi->test_jit_ticket_reference_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling JITAccessApi->test_jit_ticket_reference_v1: %s\n" % e)
```



[[Back to top]](#) 




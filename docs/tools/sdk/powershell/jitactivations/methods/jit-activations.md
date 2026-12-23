# JITActivations

# JITActivations
  Use this API to start and manage Just-In-Time (JIT) Privileged activation workflows for entitlement connections,
to read effective activation durations, to read and submit activation frictions, and to search activation history.

OAuth scopes: **idn:jit-activation-workflow:*** (activate, extend, deactivate, manage) for workflow APIs.
Cancel uses **idn:jit-activation-workflow:deactivate** or **idn:jit-activation-workflow:manage**.
**idn:jit-activation-history:read** (admin history view) and **idn:jit-activation-history-self:read** (self history view).
 
  

All URIs are relative to *https://sailpoint.api.identitynow.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**Suspend-JitActivationV1**](#cancel-jit-activation-v1) | **POST** `/jit-activations/v1/cancel` | Cancel JIT activation before provisioning
[**Get-JitActivationEffectiveDurationForConnectionV1**](#get-jit-activation-effective-duration-for-connection-v1) | **GET** `/jit-activations/v1/effective-duration/connection/{connectionId}` | Get effective activation durations
[**Get-JitActivationFrictionsV1**](#get-jit-activation-frictions-v1) | **GET** `/jit-activations/v1/{activationId}/frictions` | Get JIT activation frictions
[**Get-JitActivationHistoryForCurrentIdentityV1**](#list-jit-activation-history-for-current-identity-v1) | **GET** `/jit-activation-history/v1/current-identity` | List JIT activation history (self)
[**Get-JitActivationHistoryV1**](#list-jit-activation-history-v1) | **GET** `/jit-activation-history/v1` | List JIT activation history (admin)
[**Update-JitActivationFrictionsV1**](#patch-jit-activation-frictions-v1) | **PATCH** `/jit-activations/v1/{activationId}/frictions` | Submit JIT activation friction
[**Start-ActivateWorkflowV1**](#start-activate-workflow-v1) | **POST** `/jit-activations/v1/activate` | Start JIT activation workflow
[**Start-DeactivateWorkflowV1**](#start-deactivate-workflow-v1) | **POST** `/jit-activations/v1/deactivate` | Deactivate JIT activation workflow
[**Start-ExtendWorkflowV1**](#start-extend-workflow-v1) | **POST** `/jit-activations/v1/extend` | Extend JIT activation workflow


## cancel-jit-activation-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Cancels a JIT Privileged (JIT P) activation before provisioning starts.

Either **idn:jit-activation-workflow:deactivate** or **idn:jit-activation-workflow:manage** is sufficient.
The request body uses the same fields as deactivate. Cancel reads **connectionId** only.

**connectionId** must be present and non-blank.

Cancel is accepted only while the workflow status is **CREATING**, **ACTIVATING**, or
**AWAITING_FRICTIONS**. Any other current status, including a missing status, returns **400**.
A missing workflow returns **404**. A workflow that has already completed returns **400**.

The response is HTTP 202 Accepted after the cancel signal is accepted. **status** is **CANCELLED**.


[API Spec](https://developer.sailpoint.com/docs/api/cancel-jit-activation-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.
 Body  | JitActivationDeactivateRequest | [**JitActivationDeactivateRequest**](../models/jit-activation-deactivate-request) | True  | 

### Return type
[**JITActivationCancelResponse**](../models/jit-activation-cancel-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
202 | Accepted. The cancel signal was accepted. The activation status is CANCELLED.  | JITActivationCancelResponse
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")
$JitActivationDeactivateRequest = @"{
  "metaData" : {
    "threadId" : "1699887766.123456",
    "slackUserId" : "U123",
    "messageId" : "1699887770.654321",
    "type" : "slack",
    "commandText" : "/jit activate",
    "channelId" : "C456",
    "workspaceId" : "T789"
  },
  "requestOrigin" : "slack",
  "connectionId" : "8c190e6787aa4ed9a90bd9d5344523fb"
}"@

# Cancel JIT activation before provisioning

try {
    $Result = ConvertFrom-JsonToJitActivationDeactivateRequest -Json $JitActivationDeactivateRequest
    Suspend-JitActivationV1 -XSailPointExperimental $XSailPointExperimental -JitActivationDeactivateRequest $Result 
    
    # Below is a request that includes all optional parameters
    # Suspend-JitActivationV1 -XSailPointExperimental $XSailPointExperimental -JitActivationDeactivateRequest $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Suspend-JitActivationV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## get-jit-activation-effective-duration-for-connection-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Returns the effective activation and extension duration limits for a JIT entitlement connection.
Use these values to show the allowed durations before you start or extend an activation.

Limits are resolved for the identity and entitlement of the connection. Matching JIT duration policies
are evaluated and the most restrictive values are returned. When no duration policy matches, the tenant
global JIT duration settings are returned.

You can only read durations for connections you are allowed to activate.

Returns HTTP 403 when JIT activation or JIT duration policies are not enabled for the tenant.

Returns HTTP 404 when the connection does not exist, is not a JIT connection, or the caller is not
authorized for it. HTTP 404 is also returned when no duration policy matches and the tenant JIT
activation policy configuration has not been stored.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-activation-effective-duration-for-connection-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | ConnectionId | **String** | True  | Identifier of the JIT entitlement connection.
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.

### Return type
[**JITActivationEffectiveDurationResponse**](../models/jit-activation-effective-duration-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | Effective activation and extension duration values for the connection. | JITActivationEffectiveDurationResponse
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$ConnectionId = "8c190e6787aa4ed9a90bd9d5344523fb" # String | Identifier of the JIT entitlement connection.
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")

# Get effective activation durations

try {
    Get-JitActivationEffectiveDurationForConnectionV1 -ConnectionId $ConnectionId -XSailPointExperimental $XSailPointExperimental 
    
    # Below is a request that includes all optional parameters
    # Get-JitActivationEffectiveDurationForConnectionV1 -ConnectionId $ConnectionId -XSailPointExperimental $XSailPointExperimental  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-JitActivationEffectiveDurationForConnectionV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## get-jit-activation-frictions-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Returns evaluated frictions for a JIT Privileged (JIT P) activation.

Requires OAuth scope **idn:jit-activation-workflow:activate** or
**idn:jit-activation-workflow:manage**. The JWT identity id must match the
activation identity.

Returns HTTP 404 when the activation does not exist.


[API Spec](https://developer.sailpoint.com/docs/api/get-jit-activation-frictions-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | ActivationId | **String** | True  | Identifier of the activation.
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.

### Return type
[**JITActivationFrictionsResponse**](../models/jit-activation-frictions-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | Friction state for the activation. | JITActivationFrictionsResponse
400 | Frictions could not be loaded within 30 seconds after activation start, or the activation was denied or failed.  | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$ActivationId = "857fb802-1034-786a-151e-d3a56e4c5bd9" # String | Identifier of the activation.
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")

# Get JIT activation frictions

try {
    Get-JitActivationFrictionsV1 -ActivationId $ActivationId -XSailPointExperimental $XSailPointExperimental 
    
    # Below is a request that includes all optional parameters
    # Get-JitActivationFrictionsV1 -ActivationId $ActivationId -XSailPointExperimental $XSailPointExperimental  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-JitActivationFrictionsV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## list-jit-activation-history-for-current-identity-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Returns JIT activation history records for the authenticated identity only.

This is the self-service view - results are automatically scoped to the calling identity.
Requires `idn:jit-activation-history-self:read`.


[API Spec](https://developer.sailpoint.com/docs/api/list-jit-activation-history-for-current-identity-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.
  Query | Limit | **Int32** |   (optional) (default to 250) | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Offset | **Int32** |   (optional) (default to 0) | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Count | **Boolean** |   (optional) (default to $false) | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Sorters | **String** |   (optional) (default to "-activationInitiated") | Sort results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#sorting-results)  Sorting is supported for the following fields: **activationInitiated, provisionCompleted, status**  Default sort is **-activationInitiated** (newest first).
  Query | SearchAfter | **String** |   (optional) (default to "") | Used to begin the search window at the values specified. This parameter consists of the last values of the sorted fields in the current record set.  searchAfter length must match the number of sorters. Used to paginate beyond the offset limit of 10,000.  It is recommended to always include the ID of the object in addition to any other sort fields to ensure no duplicate results while paging.  For example, if sorting by activationInitiated you will also want to include ID: searchAfter=2026-07-08T14:33:52.029Z,367fb802-1026-1835-a619-11a56e4c5be3&sorters=activationInitiated,id
  Query | Filters | **String** |   (optional) | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **entitlementId**: *eq, in*  **sourceId**: *eq*  **connectionId**: *eq*  **status**: *eq, in*  **activationInitiated**: *gt, lt, ge, le*  **policyFrictionOutcome**: *eq, in*

### Return type
[**Jitactivationhistorydocument[]**](../models/jitactivationhistorydocument)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | List of JIT activation history records for the authenticated identity. | Jitactivationhistorydocument[]
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")
$Limit = 250 # Int32 | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 250)
$Offset = 0 # Int32 | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 0)
$Count = $true # Boolean | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to $false)
$Sorters = "-activationInitiated" # String | Sort results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#sorting-results)  Sorting is supported for the following fields: **activationInitiated, provisionCompleted, status**  Default sort is **-activationInitiated** (newest first). (optional) (default to "-activationInitiated")
$SearchAfter = "2026-07-08T14:33:52.029Z,367fb802-1026-1835-a619-11a56e4c5be3" # String | Used to begin the search window at the values specified. This parameter consists of the last values of the sorted fields in the current record set.  searchAfter length must match the number of sorters. Used to paginate beyond the offset limit of 10,000.  It is recommended to always include the ID of the object in addition to any other sort fields to ensure no duplicate results while paging.  For example, if sorting by activationInitiated you will also want to include ID: searchAfter=2026-07-08T14:33:52.029Z,367fb802-1026-1835-a619-11a56e4c5be3&sorters=activationInitiated,id (optional) (default to "")
$Filters = 'status eq "PROVISIONED"' # String | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **entitlementId**: *eq, in*  **sourceId**: *eq*  **connectionId**: *eq*  **status**: *eq, in*  **activationInitiated**: *gt, lt, ge, le*  **policyFrictionOutcome**: *eq, in* (optional)

# List JIT activation history (self)

try {
    Get-JitActivationHistoryForCurrentIdentityV1 -XSailPointExperimental $XSailPointExperimental 
    
    # Below is a request that includes all optional parameters
    # Get-JitActivationHistoryForCurrentIdentityV1 -XSailPointExperimental $XSailPointExperimental -Limit $Limit -Offset $Offset -Count $Count -Sorters $Sorters -SearchAfter $SearchAfter -Filters $Filters  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-JitActivationHistoryForCurrentIdentityV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## list-jit-activation-history-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Returns JIT activation history records for the tenant.

This is the admin/operator view - it returns activations across all identities in the tenant.
Requires `idn:jit-activation-history:read`.


[API Spec](https://developer.sailpoint.com/docs/api/list-jit-activation-history-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.
  Query | Limit | **Int32** |   (optional) (default to 250) | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Offset | **Int32** |   (optional) (default to 0) | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Count | **Boolean** |   (optional) (default to $false) | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Sorters | **String** |   (optional) (default to "-activationInitiated") | Sort results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#sorting-results)  Sorting is supported for the following fields: **activationInitiated, provisionCompleted, status**  Default sort is **-activationInitiated** (newest first).
  Query | SearchAfter | **String** |   (optional) (default to "") | Used to begin the search window at the values specified. This parameter consists of the last values of the sorted fields in the current record set.  searchAfter length must match the number of sorters. Used to paginate beyond the offset limit of 10,000.  It is recommended to always include the ID of the object in addition to any other sort fields to ensure no duplicate results while paging.  For example, if sorting by activationInitiated you will also want to include ID: searchAfter=2026-07-08T14:33:52.029Z,367fb802-1026-1835-a619-11a56e4c5be3&sorters=activationInitiated,id
  Query | Filters | **String** |   (optional) | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **identityId**: *eq, in*  **entitlementId**: *eq, in*  **sourceId**: *eq*  **connectionId**: *eq*  **status**: *eq, in*  **activationInitiated**: *gt, lt, ge, le*  **policyFrictionOutcome**: *eq, in*

### Return type
[**Jitactivationhistorydocument[]**](../models/jitactivationhistorydocument)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | List of JIT activation history records matching the request. | Jitactivationhistorydocument[]
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")
$Limit = 250 # Int32 | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 250)
$Offset = 0 # Int32 | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 0)
$Count = $true # Boolean | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to $false)
$Sorters = "-activationInitiated" # String | Sort results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#sorting-results)  Sorting is supported for the following fields: **activationInitiated, provisionCompleted, status**  Default sort is **-activationInitiated** (newest first). (optional) (default to "-activationInitiated")
$SearchAfter = "2026-07-08T14:33:52.029Z,367fb802-1026-1835-a619-11a56e4c5be3" # String | Used to begin the search window at the values specified. This parameter consists of the last values of the sorted fields in the current record set.  searchAfter length must match the number of sorters. Used to paginate beyond the offset limit of 10,000.  It is recommended to always include the ID of the object in addition to any other sort fields to ensure no duplicate results while paging.  For example, if sorting by activationInitiated you will also want to include ID: searchAfter=2026-07-08T14:33:52.029Z,367fb802-1026-1835-a619-11a56e4c5be3&sorters=activationInitiated,id (optional) (default to "")
$Filters = 'status eq "PROVISIONED"' # String | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **identityId**: *eq, in*  **entitlementId**: *eq, in*  **sourceId**: *eq*  **connectionId**: *eq*  **status**: *eq, in*  **activationInitiated**: *gt, lt, ge, le*  **policyFrictionOutcome**: *eq, in* (optional)

# List JIT activation history (admin)

try {
    Get-JitActivationHistoryV1 -XSailPointExperimental $XSailPointExperimental 
    
    # Below is a request that includes all optional parameters
    # Get-JitActivationHistoryV1 -XSailPointExperimental $XSailPointExperimental -Limit $Limit -Offset $Offset -Count $Count -Sorters $Sorters -SearchAfter $SearchAfter -Filters $Filters  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-JitActivationHistoryV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## patch-jit-activation-frictions-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Submits the current friction step for a JIT Privileged (JIT P) activation.

Requires OAuth scope **idn:jit-activation-workflow:activate** or
**idn:jit-activation-workflow:manage**. The JWT identity id must match the
activation identity.

Request bodies larger than 16 KB return HTTP 413.


[API Spec](https://developer.sailpoint.com/docs/api/patch-jit-activation-frictions-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | ActivationId | **String** | True  | Identifier of the activation.
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.
 Body  | JITActivationFrictionPatchRequest | [**JITActivationFrictionPatchRequest**](../models/jit-activation-friction-patch-request) | True  | Submission for the current friction step.

### Return type
[**JITActivationFrictionsResponse**](../models/jit-activation-frictions-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | Updated friction state for the activation. | JITActivationFrictionsResponse
400 | Invalid friction submission, or the activation is not awaiting frictions. This includes frictions that are not loaded yet, a type that is not the active step, and ticket or justification validation failures.  | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
413 | Request body exceeds the 16 KB limit. | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$ActivationId = "857fb802-1034-786a-151e-d3a56e4c5bd9" # String | Identifier of the activation.
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")
$JITActivationFrictionPatchRequest = @"{
  "submittedData" : "",
  "bypass" : false,
  "type" : ""
}"@

# Submit JIT activation friction

try {
    $Result = ConvertFrom-JsonToJITActivationFrictionPatchRequest -Json $JITActivationFrictionPatchRequest
    Update-JitActivationFrictionsV1 -ActivationId $ActivationId -XSailPointExperimental $XSailPointExperimental -JITActivationFrictionPatchRequest $Result 
    
    # Below is a request that includes all optional parameters
    # Update-JitActivationFrictionsV1 -ActivationId $ActivationId -XSailPointExperimental $XSailPointExperimental -JITActivationFrictionPatchRequest $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Update-JitActivationFrictionsV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## start-activate-workflow-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Starts a JIT Privileged (JIT P) activation workflow for the given entitlement connection and duration.
The service performs quick validation; the workflow performs additional validation.

The response is returned with HTTP 202 Accepted while the workflow initializes.
The service returns 404 when the entitlement connection does not exist.


[API Spec](https://developer.sailpoint.com/docs/api/start-activate-workflow-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.
 Body  | JitActivationActivateRequest | [**JitActivationActivateRequest**](../models/jit-activation-activate-request) | True  | 

### Return type
[**JitActivationActivateResponse**](../models/jit-activation-activate-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
202 | Accepted. The activation workflow was accepted and is running.  | JitActivationActivateResponse
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")
$JitActivationActivateRequest = @"{
  "metaData" : {
    "threadId" : "1699887766.123456",
    "slackUserId" : "U123",
    "messageId" : "1699887770.654321",
    "type" : "slack",
    "commandText" : "/jit activate",
    "channelId" : "C456",
    "workspaceId" : "T789"
  },
  "activationPeriodMins" : 120,
  "requestOrigin" : "slack",
  "connectionId" : "8c190e6787aa4ed9a90bd9d5344523fb"
}"@

# Start JIT activation workflow

try {
    $Result = ConvertFrom-JsonToJitActivationActivateRequest -Json $JitActivationActivateRequest
    Start-ActivateWorkflowV1 -XSailPointExperimental $XSailPointExperimental -JitActivationActivateRequest $Result 
    
    # Below is a request that includes all optional parameters
    # Start-ActivateWorkflowV1 -XSailPointExperimental $XSailPointExperimental -JitActivationActivateRequest $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Start-ActivateWorkflowV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## start-deactivate-workflow-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Sends a signal to a running JIT Privileged (JIT P) activation workflow to deactivate.

This request cannot be applied to a workflow that does not exist or whose execution has already completed.
The client receives an error response in those cases.

The response is returned with HTTP 202 Accepted after the signal is sent.


[API Spec](https://developer.sailpoint.com/docs/api/start-deactivate-workflow-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.
 Body  | JitActivationDeactivateRequest | [**JitActivationDeactivateRequest**](../models/jit-activation-deactivate-request) | True  | 

### Return type
[**JitActivationDeactivateResponse**](../models/jit-activation-deactivate-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
202 | Accepted. The deactivation signal was sent to the workflow.  | JitActivationDeactivateResponse
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")
$JitActivationDeactivateRequest = @"{
  "metaData" : {
    "threadId" : "1699887766.123456",
    "slackUserId" : "U123",
    "messageId" : "1699887770.654321",
    "type" : "slack",
    "commandText" : "/jit activate",
    "channelId" : "C456",
    "workspaceId" : "T789"
  },
  "requestOrigin" : "slack",
  "connectionId" : "8c190e6787aa4ed9a90bd9d5344523fb"
}"@

# Deactivate JIT activation workflow

try {
    $Result = ConvertFrom-JsonToJitActivationDeactivateRequest -Json $JitActivationDeactivateRequest
    Start-DeactivateWorkflowV1 -XSailPointExperimental $XSailPointExperimental -JitActivationDeactivateRequest $Result 
    
    # Below is a request that includes all optional parameters
    # Start-DeactivateWorkflowV1 -XSailPointExperimental $XSailPointExperimental -JitActivationDeactivateRequest $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Start-DeactivateWorkflowV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## start-extend-workflow-v1
:::warning experimental 
This API is currently in an experimental state. The API is subject to change based on feedback and further testing. You must include the X-SailPoint-Experimental header and set it to `true` to use this endpoint.
:::
Sends a signal to a running JIT Privileged (JIT P) activation workflow to extend the activation period
by the requested number of minutes.

This request cannot be applied to a workflow that does not exist or whose execution has already completed.
The client receives an error response in those cases.

The response is returned with HTTP 202 Accepted after the signal is sent.


[API Spec](https://developer.sailpoint.com/docs/api/start-extend-workflow-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | XSailPointExperimental | **String** | True  (default to "true") | Use this header to enable this experimental API.
 Body  | JitActivationExtendRequest | [**JitActivationExtendRequest**](../models/jit-activation-extend-request) | True  | 

### Return type
[**JitActivationExtendResponse**](../models/jit-activation-extend-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
202 | Accepted. The extend signal was sent to the workflow.  | JitActivationExtendResponse
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | StartActivateWorkflowV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | StartActivateWorkflowV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$XSailPointExperimental = "true" # String | Use this header to enable this experimental API. (default to "true")
$JitActivationExtendRequest = @"{
  "metaData" : {
    "threadId" : "1699887766.123456",
    "slackUserId" : "U123",
    "messageId" : "1699887770.654321",
    "type" : "slack",
    "commandText" : "/jit activate",
    "channelId" : "C456",
    "workspaceId" : "T789"
  },
  "activationPeriodExtensionMins" : 120,
  "requestOrigin" : "slack",
  "connectionId" : "8c190e6787aa4ed9a90bd9d5344523fb"
}"@

# Extend JIT activation workflow

try {
    $Result = ConvertFrom-JsonToJitActivationExtendRequest -Json $JitActivationExtendRequest
    Start-ExtendWorkflowV1 -XSailPointExperimental $XSailPointExperimental -JitActivationExtendRequest $Result 
    
    # Below is a request that includes all optional parameters
    # Start-ExtendWorkflowV1 -XSailPointExperimental $XSailPointExperimental -JitActivationExtendRequest $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Start-ExtendWorkflowV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

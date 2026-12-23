# Launchers

# Launchers
  Use this API to manage Launchers.

A launcher lets users start a workflow on demand from SailPoint Identity Security, such as a Privileged Workflow or a workflow that creates an Active Directory group. Each launcher references a workflow. Launching it starts an interactive process that runs that workflow for the user who launched it, and the response returns the ID of that interactive process.

Users can launch only the launchers assigned to them, and only while the launcher is enabled.

A launcher&#39;s enabled state follows the workflow it references. When the workflow is disabled, the launcher is disabled, and when the workflow is enabled again, the launcher is enabled again. If the referenced workflow is deleted, the reference is removed from the launcher.

Launcher names must be unique within a tenant, and a tenant can have up to 100 launchers.
 
  

All URIs are relative to *https://sailpoint.api.identitynow.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**New-LauncherV1**](#create-launcher-v1) | **POST** `/launchers/v1` | Create launcher
[**Remove-LauncherV1**](#delete-launcher-v1) | **DELETE** `/launchers/v1/{launcherID}` | Delete launcher
[**Get-LauncherV1**](#get-launcher-v1) | **GET** `/launchers/v1/{launcherID}` | Get launcher by id
[**Get-LaunchersV1**](#get-launchers-v1) | **GET** `/launchers/v1` | List all launchers for tenant
[**Send-LauncherV1**](#put-launcher-v1) | **PUT** `/launchers/v1/{launcherID}` | Replace launcher
[**Start-LauncherV1**](#start-launcher-v1) | **POST** `/launchers/v1/{launcherID}/launch` | Launch a launcher


## create-launcher-v1
Create a Launcher with given information

[API Spec](https://developer.sailpoint.com/docs/api/create-launcher-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | LauncherRequest | [**LauncherRequest**](../models/launcher-request) | True  | Payload to create a Launcher

### Return type
[**Launcher**](../models/launcher)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
201 | Launcher created successfully | Launcher
400 | Client Error - Returned if the request body, a query parameter or the launcher ID is invalid. | LauncherError
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetLaunchersV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetLaunchersV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$LauncherRequest = @"{
  "reference" : {
    "id" : "2fd6ff94-2081-4d29-acbc-83a0a2f744a5",
    "type" : "WORKFLOW"
  },
  "name" : "Group Create",
  "description" : "Create a new Active Directory Group",
  "disabled" : false,
  "type" : "INTERACTIVE_PROCESS",
  "config" : "{\"workflowId\" : \"6b42d9be-61b6-46af-827e-ea29ba8aa3d9\"}"
}"@

# Create launcher

try {
    $Result = ConvertFrom-JsonToLauncherRequest -Json $LauncherRequest
    New-LauncherV1 -LauncherRequest $Result 
    
    # Below is a request that includes all optional parameters
    # New-LauncherV1 -LauncherRequest $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling New-LauncherV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## delete-launcher-v1
Delete the given Launcher ID

[API Spec](https://developer.sailpoint.com/docs/api/delete-launcher-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | LauncherID | **String** | True  | ID of the Launcher to be deleted

### Return type
 (empty response body)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
204 | Launcher deleted successfully. The service also returns 204 when no launcher exists for the given ID. | 
400 | Client Error - Returned if the request body, a query parameter or the launcher ID is invalid. | LauncherError
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetLaunchersV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetLaunchersV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$LauncherID = "e3012408-8b61-4564-ad41-c5ec131c325b" # String | ID of the Launcher to be deleted

# Delete launcher

try {
    Remove-LauncherV1 -LauncherID $LauncherID 
    
    # Below is a request that includes all optional parameters
    # Remove-LauncherV1 -LauncherID $LauncherID  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Remove-LauncherV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## get-launcher-v1
Get details for the given Launcher ID

[API Spec](https://developer.sailpoint.com/docs/api/get-launcher-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | LauncherID | **String** | True  | ID of the Launcher to be retrieved

### Return type
[**Launcher**](../models/launcher)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | Launcher retrieved successfully | Launcher
400 | Client Error - Returned if the request body, a query parameter or the launcher ID is invalid. | LauncherError
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetLaunchersV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - Returned if no launcher exists for the given ID. | LauncherError
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetLaunchersV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$LauncherID = "e3012408-8b61-4564-ad41-c5ec131c325b" # String | ID of the Launcher to be retrieved

# Get launcher by id

try {
    Get-LauncherV1 -LauncherID $LauncherID 
    
    # Below is a request that includes all optional parameters
    # Get-LauncherV1 -LauncherID $LauncherID  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-LauncherV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## get-launchers-v1
Return a list of Launchers for the authenticated tenant

[API Spec](https://developer.sailpoint.com/docs/api/get-launchers-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
  Query | Filters | **String** |   (optional) | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **disabled**: *eq*  **name**: *sw*
  Query | Next | **String** |   (optional) | Pagination marker
  Query | Limit | **Int32** |   (optional) (default to 10) | Number of Launchers to return

### Return type
[**GetLaunchersV1200Response**](../models/get-launchers-v1200-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | List of Launchers | GetLaunchersV1200Response
400 | Client Error - Returned if the request body, a query parameter or the launcher ID is invalid. | LauncherError
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetLaunchersV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetLaunchersV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$Filters = 'disabled eq "true"' # String | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **disabled**: *eq*  **name**: *sw* (optional)
$Next = "eyJuZXh0IjoxMjN9Cg==" # String | Pagination marker (optional)
$Limit = 42 # Int32 | Number of Launchers to return (optional) (default to 10)

# List all launchers for tenant

try {
    Get-LaunchersV1 
    
    # Below is a request that includes all optional parameters
    # Get-LaunchersV1 -Filters $Filters -Next $Next -Limit $Limit  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-LaunchersV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## put-launcher-v1
Replace the given Launcher ID with given payload

[API Spec](https://developer.sailpoint.com/docs/api/put-launcher-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | LauncherID | **String** | True  | ID of the Launcher to be replaced
 Body  | LauncherRequest | [**LauncherRequest**](../models/launcher-request) | True  | Payload to replace Launcher

### Return type
[**Launcher**](../models/launcher)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | Launcher replaced successfully | Launcher
400 | Client Error - Returned if the request body, a query parameter or the launcher ID is invalid. | LauncherError
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetLaunchersV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - Returned if no launcher exists for the given ID. | LauncherError
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetLaunchersV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$LauncherID = "e3012408-8b61-4564-ad41-c5ec131c325b" # String | ID of the Launcher to be replaced
$LauncherRequest = @"{
  "reference" : {
    "id" : "2fd6ff94-2081-4d29-acbc-83a0a2f744a5",
    "type" : "WORKFLOW"
  },
  "name" : "Group Create",
  "description" : "Create a new Active Directory Group",
  "disabled" : false,
  "type" : "INTERACTIVE_PROCESS",
  "config" : "{\"workflowId\" : \"6b42d9be-61b6-46af-827e-ea29ba8aa3d9\"}"
}"@

# Replace launcher

try {
    $Result = ConvertFrom-JsonToLauncherRequest -Json $LauncherRequest
    Send-LauncherV1 -LauncherID $LauncherID -LauncherRequest $Result 
    
    # Below is a request that includes all optional parameters
    # Send-LauncherV1 -LauncherID $LauncherID -LauncherRequest $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Send-LauncherV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## start-launcher-v1
Launch the given Launcher ID

[API Spec](https://developer.sailpoint.com/docs/api/start-launcher-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | LauncherID | **String** | True  | ID of the Launcher to be launched

### Return type
[**StartLauncherV1200Response**](../models/start-launcher-v1200-response)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | Launcher launched successfully | StartLauncherV1200Response
400 | Client Error - Returned if the request body, a query parameter or the launcher ID is invalid. | LauncherError
401 | Unauthorized - Returned if there is no authorization header or the JWT token is expired (body with &#x60;error&#x60;), or if the caller is not authorized to start this launcher (body in the launcher error format). | StartLauncherV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - Returned if no launcher exists for the given ID. | LauncherError
409 | Conflict - Returned if the launcher is disabled. Enable the launcher before you start it. | LauncherError
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetLaunchersV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$LauncherID = "e3012408-8b61-4564-ad41-c5ec131c325b" # String | ID of the Launcher to be launched

# Launch a launcher

try {
    Start-LauncherV1 -LauncherID $LauncherID 
    
    # Below is a request that includes all optional parameters
    # Start-LauncherV1 -LauncherID $LauncherID  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Start-LauncherV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

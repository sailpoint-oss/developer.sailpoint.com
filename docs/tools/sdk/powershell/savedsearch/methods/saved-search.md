# SavedSearch

# SavedSearch
  Use this API to implement saved search functionality. 
With saved search functionality in place, users can save search queries and then view those saved searches, as well as rerun them. 

Search queries in SailPoint Identity Security can grow very long and specific, which can make reconstructing them difficult or tedious, so it can be especially helpful to save search queries. 
It also opens the possibility to configure SailPoint Identity Security to run the saved queries on a schedule, which is essential to detecting user information and access changes throughout an organization&#39;s tenant and across all its sources. 
Refer to [Scheduled Search](https://developer.sailpoint.com/docs/api/scheduled-search) for more information about running saved searches on a schedule. 

In SailPoint Identity Security, users can save searches under a name, and then they can access that saved search and run it again when they want. 

Refer to [Managing Saved Searches](https://documentation.sailpoint.com/saas/help/search/saved-searches.html) for more information about saving searches and using them.
 
  

All URIs are relative to *https://sailpoint.api.identitynow.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**New-SavedSearchV1**](#create-saved-search-v1) | **POST** `/saved-searches/v1` | Create a saved search
[**Remove-SavedSearchV1**](#delete-saved-search-v1) | **DELETE** `/saved-searches/v1/{id}` | Delete document by id
[**Invoke-ExecuteSavedSearchV1**](#execute-saved-search-v1) | **POST** `/saved-searches/v1/{id}/execute` | Execute a saved search by id
[**Get-SavedSearchV1**](#get-saved-search-v1) | **GET** `/saved-searches/v1/{id}` | Return saved search by id
[**Get-SavedSearchesV1**](#list-saved-searches-v1) | **GET** `/saved-searches/v1` | A list of saved searches
[**Send-SavedSearchV1**](#put-saved-search-v1) | **PUT** `/saved-searches/v1/{id}` | Updates an existing saved search 


## create-saved-search-v1
Creates a new saved search.


[API Spec](https://developer.sailpoint.com/docs/api/create-saved-search-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | CreateSavedSearchV1Request | [**CreateSavedSearchV1Request**](../models/create-saved-search-v1-request) | True  | The saved search to persist.

### Return type
[**SavedSearch**](../models/saved-search)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
201 | The persisted saved search. | SavedSearch
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListSavedSearchesV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListSavedSearchesV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$CreateSavedSearchV1Request = @""@

# Create a saved search

try {
    $Result = ConvertFrom-JsonToCreateSavedSearchV1Request -Json $CreateSavedSearchV1Request
    New-SavedSearchV1 -CreateSavedSearchV1Request $Result 
    
    # Below is a request that includes all optional parameters
    # New-SavedSearchV1 -CreateSavedSearchV1Request $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling New-SavedSearchV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## delete-saved-search-v1
Deletes the specified saved search.


[API Spec](https://developer.sailpoint.com/docs/api/delete-saved-search-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | Id | **String** | True  | ID of the requested document.

### Return type
 (empty response body)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
204 | No Content - Indicates the request was successful but there is no content to be returned in the response. | 
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListSavedSearchesV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListSavedSearchesV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$Id = "2c91808568c529c60168cca6f90c1313" # String | ID of the requested document.

# Delete document by id

try {
    Remove-SavedSearchV1 -Id $Id 
    
    # Below is a request that includes all optional parameters
    # Remove-SavedSearchV1 -Id $Id  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Remove-SavedSearchV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## execute-saved-search-v1
Executes the specified saved search.


[API Spec](https://developer.sailpoint.com/docs/api/execute-saved-search-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | Id | **String** | True  | ID of the requested document.
 Body  | SearchArguments | [**SearchArguments**](../models/search-arguments) | True  | When saved search execution is triggered by a scheduled search, *scheduleId* will specify the ID of the triggering scheduled search.  If *scheduleId* is not specified (when execution is triggered by a UI test), the *owner* and *recipients* arguments must be provided. 

### Return type
 (empty response body)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
202 | Accepted - Returned if the request was successfully accepted into the system. | 
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListSavedSearchesV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListSavedSearchesV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$Id = "2c91808568c529c60168cca6f90c1313" # String | ID of the requested document.
$SearchArguments = @"{
  "owner" : "",
  "recipients" : [ {
    "id" : "2c91808568c529c60168cca6f90c1313",
    "type" : "IDENTITY"
  }, {
    "id" : "2c91808568c529c60168cca6f90c1313",
    "type" : "IDENTITY"
  } ],
  "scheduleId" : "7a724640-0c17-4ce9-a8c3-4a89738459c8"
}"@

# Execute a saved search by id

try {
    $Result = ConvertFrom-JsonToSearchArguments -Json $SearchArguments
    Invoke-ExecuteSavedSearchV1 -Id $Id -SearchArguments $Result 
    
    # Below is a request that includes all optional parameters
    # Invoke-ExecuteSavedSearchV1 -Id $Id -SearchArguments $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Invoke-ExecuteSavedSearchV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## get-saved-search-v1
Returns the specified saved search.


[API Spec](https://developer.sailpoint.com/docs/api/get-saved-search-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | Id | **String** | True  | ID of the requested document.

### Return type
[**SavedSearch**](../models/saved-search)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | The requested saved search. | SavedSearch
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListSavedSearchesV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListSavedSearchesV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$Id = "2c91808568c529c60168cca6f90c1313" # String | ID of the requested document.

# Return saved search by id

try {
    Get-SavedSearchV1 -Id $Id 
    
    # Below is a request that includes all optional parameters
    # Get-SavedSearchV1 -Id $Id  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-SavedSearchV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## list-saved-searches-v1
Returns a list of saved searches.


[API Spec](https://developer.sailpoint.com/docs/api/list-saved-searches-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
  Query | Offset | **Int32** |   (optional) (default to 0) | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Limit | **Int32** |   (optional) (default to 250) | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Count | **Boolean** |   (optional) (default to $false) | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | Filters | **String** |   (optional) | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **owner.id**: *eq*

### Return type
[**SavedSearch[]**](../models/saved-search)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | The list of requested saved searches. | SavedSearch[]
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListSavedSearchesV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListSavedSearchesV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: Not defined
- **Accept**: application/json

### Example
```powershell
$Offset = 0 # Int32 | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 0)
$Limit = 250 # Int32 | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 250)
$Count = $true # Boolean | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to $false)
$Filters = 'owner.id eq "7a724640-0c17-4ce9-a8c3-4a89738459c8"' # String | Filter results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#filtering-results)  Filtering is supported for the following fields and operators:  **owner.id**: *eq* (optional)

# A list of saved searches

try {
    Get-SavedSearchesV1 
    
    # Below is a request that includes all optional parameters
    # Get-SavedSearchesV1 -Offset $Offset -Limit $Limit -Count $Count -Filters $Filters  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Get-SavedSearchesV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

## put-saved-search-v1
Updates an existing saved search. 

>**NOTE: You cannot update the `owner` of the saved search.**


[API Spec](https://developer.sailpoint.com/docs/api/put-saved-search-v-1)

### Parameters 
Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | Id | **String** | True  | ID of the requested document.
 Body  | SavedSearch | [**SavedSearch**](../models/saved-search) | True  | The saved search to persist.

### Return type
[**SavedSearch**](../models/saved-search)

### Responses
Code | Description  | Data Type
------------- | ------------- | -------------
200 | The persisted saved search. | SavedSearch
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListSavedSearchesV1401Response
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListSavedSearchesV1429Response
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto

### HTTP request headers
- **Content-Type**: application/json
- **Accept**: application/json

### Example
```powershell
$Id = "2c91808568c529c60168cca6f90c1313" # String | ID of the requested document.
$SavedSearch = @"{
  "owner" : {
    "id" : "2c91808568c529c60168cca6f90c1313",
    "type" : "IDENTITY"
  },
  "created" : "2018-06-25T20:22:28.104Z",
  "columns" : {
    "identity" : [ {
      "field" : "displayName",
      "header" : "Display Name"
    }, {
      "field" : "e-mail",
      "header" : "Work Email"
    } ]
  },
  "query" : "@accounts(disabled:true)",
  "description" : "Disabled accounts",
  "orderBy" : {
    "identity" : [ "lastName", "firstName" ],
    "role" : [ "name" ]
  },
  "sort" : [ "displayName" ],
  "filters" : {
    "attributes.cloudAuthoritativeSource" : {
      "type" : "EXISTS",
      "exclude" : true
    },
    "accessCount" : {
      "type" : "RANGE",
      "range" : {
        "lower" : {
          "value" : "3"
        }
      }
    },
    "created" : {
      "type" : "RANGE",
      "range" : {
        "lower" : {
          "value" : "2019-12-01",
          "inclusive" : true
        },
        "upper" : {
          "value" : "2020-01-01"
        }
      }
    },
    "source.name" : {
      "type" : "TERMS",
      "terms" : [ "HR Employees", "Corporate Active Directory" ],
      "exclude" : true
    },
    "protected" : {
      "type" : "TERMS",
      "terms" : [ "true" ]
    }
  },
  "ownerId" : "2c91808568c529c60168cca6f90c1313",
  "indices" : [ "identities" ],
  "public" : false,
  "name" : "Disabled accounts",
  "modified" : "2018-06-25T20:22:28.104Z",
  "id" : "0de46054-fe90-434a-b84e-c6b3359d0c64",
  "fields" : [ "disabled" ]
}"@

# Updates an existing saved search 

try {
    $Result = ConvertFrom-JsonToSavedSearch -Json $SavedSearch
    Send-SavedSearchV1 -Id $Id -SavedSearch $Result 
    
    # Below is a request that includes all optional parameters
    # Send-SavedSearchV1 -Id $Id -SavedSearch $Result  
} catch {
    Write-Host $_.Exception.Response.StatusCode.value__ "Exception occurred when calling Send-SavedSearchV1"
    Write-Host $_.ErrorDetails
}
```
[[Back to top]](#) 

# Human_Account_Requests

# sailpoint.human_account_requests.HumanAccountRequestsApi
  Use these APIs to submit a standalone human account request and to read its status. These APIs are experimental
and require the &#x60;X-SailPoint-Experimental&#x60; header.
 
All URIs are relative to *https://sailpoint.api.identitynow.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**create-human-account-request-v1**](#create-human-account-request-v1) | **POST** `/accounts/v1/account-requests/human-account-create` | Submit human account create request
[**get-human-account-request-v1**](#get-human-account-request-v1) | **GET** `/accounts/v1/account-requests/human-account-create/{accountRequestId}` | Get human account create request


## create-human-account-request-v1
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
Submit human account create request
Submit a request for a new account of a HUMAN account subtype, for the caller or for another identity. A successful request is accepted and starts the account-create workflow. Follow it with `GET /accounts/v1/account-requests/human-account-create/{accountRequestId}`.
The tenant account request configuration decides who may submit. A self-request requires `allowRequestForSelf`. A request for someone else requires `allowRequestOnBehalfOfAnyoneByAnyone`, or `allowRequestOnBehalfOfEmployeeByManager` when the caller is that identity's manager. The subtype must be a HUMAN account subtype whose account creation is enabled, and its source must support provisioning. While human account provisioning is disabled, this endpoint returns 404.

[API Spec](https://developer.sailpoint.com/docs/api/create-human-account-request-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | human_account_create_request | [**HumanAccountCreateRequest**](../models/human-account-create-request) | True  | The identity, human account subtype, and optional form input for the account to create.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountCreateResponse**](../models/human-account-create-response)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
202 | The request was accepted. Use accountRequestId to read its status. | HumanAccountCreateResponse |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | CreateHumanAccountRequestV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | CreateHumanAccountRequestV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_requests.api.human_account_requests_api import HumanAccountRequestsApi
from sailpoint.human_account_requests.api_client import ApiClient
from sailpoint.human_account_requests.models.human_account_create_request import HumanAccountCreateRequest
from sailpoint.human_account_requests.models.human_account_create_response import HumanAccountCreateResponse
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    human_account_create_request = '''{
          "formId" : "f5dd23fe-3414-42b7-bb1c-869400ad7a10",
          "identityId" : "2c91808568c529c60168cca6f90c1313",
          "userInput" : {
            "department" : "Engineering",
            "location" : "Austin"
          },
          "subtypeId" : "38453251-6be2-5f8f-df93-5ce19e295838"
        }''' # HumanAccountCreateRequest | The identity, human account subtype, and optional form input for the account to create.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Submit human account create request
        new_human_account_create_request = HumanAccountCreateRequest.from_json(human_account_create_request)
        results = HumanAccountRequestsApi(api_client).create_human_account_request_v1(human_account_create_request=new_human_account_create_request)
        # Below is a request that includes all optional parameters
        # results = HumanAccountRequestsApi(api_client).create_human_account_request_v1(new_human_account_create_request, x_sail_point_experimental)
        print("The response of HumanAccountRequestsApi->create_human_account_request_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountRequestsApi->create_human_account_request_v1: %s\n" % e)
```



[[Back to top]](#) 

## get-human-account-request-v1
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
Get human account create request
Get the status of a human account create request. The caller must be the requester, the identity the account is for, or an admin. An unknown id, or the id of another kind of request, is not found. While human account provisioning is disabled, this endpoint returns 404.

[API Spec](https://developer.sailpoint.com/docs/api/get-human-account-request-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | account_request_id | **str** | True  | Id returned when the human account create request was submitted.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountCreateStatus**](../models/human-account-create-status)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Status of the human account create request. | HumanAccountCreateStatus |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | CreateHumanAccountRequestV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | CreateHumanAccountRequestV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_requests.api.human_account_requests_api import HumanAccountRequestsApi
from sailpoint.human_account_requests.api_client import ApiClient
from sailpoint.human_account_requests.models.human_account_create_status import HumanAccountCreateStatus
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    account_request_id = '2d81808474683da6017468693c260196' # str | Id returned when the human account create request was submitted. # str | Id returned when the human account create request was submitted.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get human account create request
        
        results = HumanAccountRequestsApi(api_client).get_human_account_request_v1(account_request_id=account_request_id)
        # Below is a request that includes all optional parameters
        # results = HumanAccountRequestsApi(api_client).get_human_account_request_v1(account_request_id, x_sail_point_experimental)
        print("The response of HumanAccountRequestsApi->get_human_account_request_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountRequestsApi->get_human_account_request_v1: %s\n" % e)
```



[[Back to top]](#) 




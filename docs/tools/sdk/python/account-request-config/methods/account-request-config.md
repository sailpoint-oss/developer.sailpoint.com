# Account_Request_Config

# sailpoint.account_request_config.AccountRequestConfigApi
  Use these APIs to get and update who may submit a standalone human account request. These APIs are experimental
and require the &#x60;X-SailPoint-Experimental&#x60; header.
 
All URIs are relative to *https://sailpoint.api.identitynow.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**get-account-request-config-v1**](#get-account-request-config-v1) | **GET** `/accounts/v1/account-request-config` | Get account request config
[**update-account-request-config-v1**](#update-account-request-config-v1) | **PATCH** `/accounts/v1/account-request-config` | Update account request config


## get-account-request-config-v1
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
Get account request config
Get the tenant configuration that controls who may submit a standalone human account request. The first read for a tenant creates the configuration with every option false.

[API Spec](https://developer.sailpoint.com/docs/api/get-account-request-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**AccountRequestConfig**](../models/account-request-config)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Account request configuration for the tenant. | AccountRequestConfig |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetAccountRequestConfigV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetAccountRequestConfigV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.account_request_config.api.account_request_config_api import AccountRequestConfigApi
from sailpoint.account_request_config.api_client import ApiClient
from sailpoint.account_request_config.models.account_request_config import AccountRequestConfig
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get account request config
        
        results = AccountRequestConfigApi(api_client).get_account_request_config_v1()
        # Below is a request that includes all optional parameters
        # results = AccountRequestConfigApi(api_client).get_account_request_config_v1(x_sail_point_experimental)
        print("The response of AccountRequestConfigApi->get_account_request_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling AccountRequestConfigApi->get_account_request_config_v1: %s\n" % e)
```



[[Back to top]](#) 

## update-account-request-config-v1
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
Update account request config
Update who may submit a standalone human account request. The body is a JSON Patch document. Each operation must replace one of `/allowRequestForSelf`, `/requestOnBehalfOfConfig/allowRequestOnBehalfOfAnyoneByAnyone`, or `/requestOnBehalfOfConfig/allowRequestOnBehalfOfEmployeeByManager` with a boolean. A request with any other path or operation returns 400 and leaves the stored configuration unchanged.

[API Spec](https://developer.sailpoint.com/docs/api/update-account-request-config-v-1)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
 Body  | json_patch_operation | [**[]JsonPatchOperation**](../models/json-patch-operation) | True  | JSON Patch operations, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**AccountRequestConfig**](../models/account-request-config)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Updated account request configuration for the tenant. | AccountRequestConfig |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | GetAccountRequestConfigV1401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | GetAccountRequestConfigV1429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.account_request_config.api.account_request_config_api import AccountRequestConfigApi
from sailpoint.account_request_config.api_client import ApiClient
from sailpoint.account_request_config.models.account_request_config import AccountRequestConfig
from sailpoint.account_request_config.models.json_patch_operation import JsonPatchOperation
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    json_patch_operation = '''[{"op":"replace","path":"/allowRequestForSelf","value":true}]''' # List[JsonPatchOperation] | JSON Patch operations, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Update account request config
        new_json_patch_operation = JsonPatchOperation.from_json(json_patch_operation)
        results = AccountRequestConfigApi(api_client).update_account_request_config_v1(json_patch_operation=new_json_patch_operation)
        # Below is a request that includes all optional parameters
        # results = AccountRequestConfigApi(api_client).update_account_request_config_v1(new_json_patch_operation, x_sail_point_experimental)
        print("The response of AccountRequestConfigApi->update_account_request_config_v1:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling AccountRequestConfigApi->update_account_request_config_v1: %s\n" % e)
```



[[Back to top]](#) 




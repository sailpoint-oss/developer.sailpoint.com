# Human_Account_Subtypes

# sailpoint.human_account_subtypes.HumanAccountSubtypesApi
  Use these APIs to get, create, update, and delete human account subtypes for sources, to get and update
the account-create configuration of a human account subtype, and to manage its CREATE provisioning policy.
These APIs are experimental and require the &#x60;X-SailPoint-Experimental&#x60; header.
 
All URIs are relative to *https://sailpoint.api.identitynow.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**create-human-account-subtype-provisioning-policy-v2**](#create-human-account-subtype-provisioning-policy-v2) | **POST** `/accounts/v2/source-subtypes/{subtypeId}/provisioning-policy` | Create human subtype provisioning policy
[**create-human-account-subtype-v2**](#create-human-account-subtype-v2) | **POST** `/accounts/v2/sources/{sourceId}/subtypes` | Create a human account subtype
[**delete-human-account-subtype-provisioning-policy-v2**](#delete-human-account-subtype-provisioning-policy-v2) | **DELETE** `/accounts/v2/source-subtypes/{subtypeId}/provisioning-policy` | Delete human subtype provisioning policy
[**delete-human-account-subtype-v2**](#delete-human-account-subtype-v2) | **DELETE** `/accounts/v2/sources/{sourceId}/subtypes/{subtypeId}` | Delete a human account subtype
[**get-human-account-subtype-config-v2**](#get-human-account-subtype-config-v2) | **GET** `/accounts/v2/source-subtypes/{subtypeId}/human-config` | Get human subtype config
[**get-human-account-subtype-provisioning-policy-v2**](#get-human-account-subtype-provisioning-policy-v2) | **GET** `/accounts/v2/source-subtypes/{subtypeId}/provisioning-policy` | Get human subtype provisioning policy
[**get-human-account-subtype-v2**](#get-human-account-subtype-v2) | **GET** `/accounts/v2/sources/{sourceId}/subtypes/{subtypeId}` | Get a human account subtype
[**list-human-account-subtypes-v2**](#list-human-account-subtypes-v2) | **GET** `/accounts/v2/sources/{sourceId}/subtypes` | List human account subtypes
[**update-human-account-subtype-config-v2**](#update-human-account-subtype-config-v2) | **PATCH** `/accounts/v2/source-subtypes/{subtypeId}/human-config` | Update human subtype config
[**update-human-account-subtype-provisioning-policy-v2**](#update-human-account-subtype-provisioning-policy-v2) | **PATCH** `/accounts/v2/source-subtypes/{subtypeId}/provisioning-policy` | Update human subtype provisioning policy
[**update-human-account-subtype-v2**](#update-human-account-subtype-v2) | **PATCH** `/accounts/v2/sources/{sourceId}/subtypes/{subtypeId}` | Update a human account subtype


## create-human-account-subtype-provisioning-policy-v2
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
Create human subtype provisioning policy
Create the CREATE provisioning policy of a human account subtype. A subtype has at most one policy.

The body must not contain `id` or `subtypeId`, and `usageType` must be `CREATE` (**400** otherwise). A blank
`name` defaults to the subtype's display name.

Returns **409** when the subtype already has a policy, or when creating human accounts by subtype is not enabled
for the tenant. Returns **404** when the subtype is unknown or is not a human account subtype, or when the
experimental header is missing or human account subtype management is not enabled for the tenant.

The caller needs `idn:source-subtypes:update`.


[API Spec](https://developer.sailpoint.com/docs/api/create-human-account-subtype-provisioning-policy-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | subtype_id | **str** | True  | ID of the human account subtype.
 Body  | human_account_subtype_provisioning_policy | [**HumanAccountSubtypeProvisioningPolicy**](../models/human-account-subtype-provisioning-policy) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtypeProvisioningPolicy**](../models/human-account-subtype-provisioning-policy)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
201 | Stored CREATE provisioning policy of the human account subtype. | HumanAccountSubtypeProvisioningPolicy |  * location - URL of the stored provisioning policy.  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
409 | Conflict - the subtype already has a provisioning policy, or creating human accounts by subtype is not enabled for the tenant. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype_provisioning_policy import HumanAccountSubtypeProvisioningPolicy
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    human_account_subtype_provisioning_policy = '''{
          "name" : "Create Contractor Account",
          "description" : "Fields used when creating an account for this human account subtype",
          "id" : "54f626b4-c9d8-4f7e-b768-046c20583abb",
          "subtypeId" : "38453251-6be2-5f8f-df93-5ce19e295838",
          "fields" : [ {
            "isRequired" : false,
            "transform" : {
              "type" : "rule",
              "attributes" : {
                "name" : "Create Unique LDAP Attribute"
              }
            },
            "isMultiValued" : false,
            "name" : "userName",
            "attributes" : {
              "template" : "firstname.lastname.uniqueCounter",
              "cloudMaxUniqueChecks" : "50",
              "cloudMaxSize" : "20",
              "cloudRequired" : "true"
            },
            "type" : "string"
          }, {
            "isRequired" : false,
            "transform" : {
              "type" : "rule",
              "attributes" : {
                "name" : "Create Unique LDAP Attribute"
              }
            },
            "isMultiValued" : false,
            "name" : "userName",
            "attributes" : {
              "template" : "firstname.lastname.uniqueCounter",
              "cloudMaxUniqueChecks" : "50",
              "cloudMaxSize" : "20",
              "cloudRequired" : "true"
            },
            "type" : "string"
          } ],
          "usageType" : "CREATE"
        }''' # HumanAccountSubtypeProvisioningPolicy | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Create human subtype provisioning policy
        new_human_account_subtype_provisioning_policy = HumanAccountSubtypeProvisioningPolicy.from_json(human_account_subtype_provisioning_policy)
        results = HumanAccountSubtypesApi(api_client).create_human_account_subtype_provisioning_policy_v2(subtype_id=subtype_id, human_account_subtype_provisioning_policy=new_human_account_subtype_provisioning_policy)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).create_human_account_subtype_provisioning_policy_v2(subtype_id, new_human_account_subtype_provisioning_policy, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->create_human_account_subtype_provisioning_policy_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->create_human_account_subtype_provisioning_policy_v2: %s\n" % e)
```



[[Back to top]](#) 

## create-human-account-subtype-v2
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
Create a human account subtype
Create a human account subtype for a source.

[API Spec](https://developer.sailpoint.com/docs/api/create-human-account-subtype-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | source_id | **str** | True  | ID of the source.
 Body  | human_account_subtype_create_request | [**HumanAccountSubtypeCreateRequest**](../models/human-account-subtype-create-request) | True  | 
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtype**](../models/human-account-subtype)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
201 | Created human account subtype. | HumanAccountSubtype |  * location - URL of the stored provisioning policy.  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
409 | Conflict - Returned if a subtype with the same technical name already exists for the source. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype import HumanAccountSubtype
from sailpoint.human_account_subtypes.models.human_account_subtype_create_request import HumanAccountSubtypeCreateRequest
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    source_id = '6d0458373bec4b4b80460992b76016da' # str | ID of the source. # str | ID of the source.
    human_account_subtype_create_request = '''{
          "default" : false,
          "displayName" : "Contractor",
          "description" : "Contractors with a limited account lifecycle",
          "technicalName" : "contractor"
        }''' # HumanAccountSubtypeCreateRequest | 
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Create a human account subtype
        new_human_account_subtype_create_request = HumanAccountSubtypeCreateRequest.from_json(human_account_subtype_create_request)
        results = HumanAccountSubtypesApi(api_client).create_human_account_subtype_v2(source_id=source_id, human_account_subtype_create_request=new_human_account_subtype_create_request)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).create_human_account_subtype_v2(source_id, new_human_account_subtype_create_request, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->create_human_account_subtype_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->create_human_account_subtype_v2: %s\n" % e)
```



[[Back to top]](#) 

## delete-human-account-subtype-provisioning-policy-v2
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
Delete human subtype provisioning policy
Delete the CREATE provisioning policy of a human account subtype. New accounts of the subtype no longer get its
attributes. This works whether or not creating human accounts by subtype is enabled for the tenant.

Returns **404** when the subtype has no policy, when the subtype is unknown or is not a human account subtype, or
when the experimental header is missing or human account subtype management is not enabled for the tenant.

The caller needs `idn:source-subtypes:delete`.


[API Spec](https://developer.sailpoint.com/docs/api/delete-human-account-subtype-provisioning-policy-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | subtype_id | **str** | True  | ID of the human account subtype.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
 (empty response body)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
204 | No content - indicates the request was successful but there is no content to be returned in the response. |  |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Delete human subtype provisioning policy
        
        HumanAccountSubtypesApi(api_client).delete_human_account_subtype_provisioning_policy_v2(subtype_id=subtype_id)
        # Below is a request that includes all optional parameters
        # HumanAccountSubtypesApi(api_client).delete_human_account_subtype_provisioning_policy_v2(subtype_id, x_sail_point_experimental)
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->delete_human_account_subtype_provisioning_policy_v2: %s\n" % e)
```



[[Back to top]](#) 

## delete-human-account-subtype-v2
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
Delete a human account subtype
Delete a human account subtype of a source, together with its account-create configuration.

[API Spec](https://developer.sailpoint.com/docs/api/delete-human-account-subtype-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | source_id | **str** | True  | ID of the source.
Path   | subtype_id | **str** | True  | ID of the human account subtype.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
 (empty response body)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
204 | Human account subtype deleted. |  |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
409 | Conflict - Returned if the subtype is in use and cannot be deleted. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    source_id = '6d0458373bec4b4b80460992b76016da' # str | ID of the source. # str | ID of the source.
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Delete a human account subtype
        
        HumanAccountSubtypesApi(api_client).delete_human_account_subtype_v2(source_id=source_id, subtype_id=subtype_id)
        # Below is a request that includes all optional parameters
        # HumanAccountSubtypesApi(api_client).delete_human_account_subtype_v2(source_id, subtype_id, x_sail_point_experimental)
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->delete_human_account_subtype_v2: %s\n" % e)
```



[[Back to top]](#) 

## get-human-account-subtype-config-v2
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
Get human subtype config
Get the account-create configuration of a human account subtype by subtype ID. A subtype with no stored configuration returns the default values.

[API Spec](https://developer.sailpoint.com/docs/api/get-human-account-subtype-config-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | subtype_id | **str** | True  | ID of the human account subtype.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtypeConfig**](../models/human-account-subtype-config)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Account-create configuration of the human account subtype. | HumanAccountSubtypeConfig |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype_config import HumanAccountSubtypeConfig
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get human subtype config
        
        results = HumanAccountSubtypesApi(api_client).get_human_account_subtype_config_v2(subtype_id=subtype_id)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).get_human_account_subtype_config_v2(subtype_id, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->get_human_account_subtype_config_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->get_human_account_subtype_config_v2: %s\n" % e)
```



[[Back to top]](#) 

## get-human-account-subtype-provisioning-policy-v2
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
Get human subtype provisioning policy
Get the CREATE provisioning policy of a human account subtype. The policy lists the attributes a new account of
the subtype gets.

Returns **404** when the subtype is unknown or is not a human account subtype, when it has no policy, or when the
experimental header is missing or human account subtype management is not enabled for the tenant.

The caller needs `idn:source-subtypes:read`.


[API Spec](https://developer.sailpoint.com/docs/api/get-human-account-subtype-provisioning-policy-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | subtype_id | **str** | True  | ID of the human account subtype.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtypeProvisioningPolicy**](../models/human-account-subtype-provisioning-policy)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | CREATE provisioning policy of the human account subtype. | HumanAccountSubtypeProvisioningPolicy |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype_provisioning_policy import HumanAccountSubtypeProvisioningPolicy
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get human subtype provisioning policy
        
        results = HumanAccountSubtypesApi(api_client).get_human_account_subtype_provisioning_policy_v2(subtype_id=subtype_id)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).get_human_account_subtype_provisioning_policy_v2(subtype_id, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->get_human_account_subtype_provisioning_policy_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->get_human_account_subtype_provisioning_policy_v2: %s\n" % e)
```



[[Back to top]](#) 

## get-human-account-subtype-v2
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
Get a human account subtype
Get a human account subtype of a source by subtype ID.

[API Spec](https://developer.sailpoint.com/docs/api/get-human-account-subtype-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | source_id | **str** | True  | ID of the source.
Path   | subtype_id | **str** | True  | ID of the human account subtype.
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtype**](../models/human-account-subtype)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Human account subtype. | HumanAccountSubtype |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype import HumanAccountSubtype
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    source_id = '6d0458373bec4b4b80460992b76016da' # str | ID of the source. # str | ID of the source.
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Get a human account subtype
        
        results = HumanAccountSubtypesApi(api_client).get_human_account_subtype_v2(source_id=source_id, subtype_id=subtype_id)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).get_human_account_subtype_v2(source_id, subtype_id, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->get_human_account_subtype_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->get_human_account_subtype_v2: %s\n" % e)
```



[[Back to top]](#) 

## list-human-account-subtypes-v2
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
List human account subtypes
Get the human account subtypes of a source.

[API Spec](https://developer.sailpoint.com/docs/api/list-human-account-subtypes-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | source_id | **str** | True  | ID of the source.
  Query | count | **bool** |   (optional) (default to False) | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | limit | **int** |   (optional) (default to 250) | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | offset | **int** |   (optional) (default to 0) | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information.
  Query | sorters | **str** |   (optional) (default to '') | Sort results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#sorting-results)  Sorting is supported for the following fields: **sourceId**
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**List[HumanAccountSubtype]**](../models/human-account-subtype)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | List of human account subtypes of the source. | List[HumanAccountSubtype] |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: Not defined
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype import HumanAccountSubtype
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    source_id = '6d0458373bec4b4b80460992b76016da' # str | ID of the source. # str | ID of the source.
    count = False # bool | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to False) # bool | If *true* it will populate the *X-Total-Count* response header with the number of results that would be returned if *limit* and *offset* were ignored.  Since requesting a total count can have a performance impact, it is recommended not to send **count=true** if that value will not be used.  See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to False)
    limit = 250 # int | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 250) # int | Max number of results to return. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 250)
    offset = 0 # int | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 0) # int | Offset into the full result set. Usually specified with *limit* to paginate through the results. See [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters) for more information. (optional) (default to 0)
    sorters = '' # str | Sort results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#sorting-results)  Sorting is supported for the following fields: **sourceId** (optional) (default to '') # str | Sort results using the standard syntax described in [API Standard Collection Parameters](https://developer.sailpoint.com/docs/api/standard-collection-parameters#sorting-results)  Sorting is supported for the following fields: **sourceId** (optional) (default to '')
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # List human account subtypes
        
        results = HumanAccountSubtypesApi(api_client).list_human_account_subtypes_v2(source_id=source_id)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).list_human_account_subtypes_v2(source_id, count, limit, offset, sorters, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->list_human_account_subtypes_v2:\n")
        for item in results:
            print(item.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->list_human_account_subtypes_v2: %s\n" % e)
```



[[Back to top]](#) 

## update-human-account-subtype-config-v2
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
Update human subtype config
Update the account-create configuration of a human account subtype. Only operations under `/humanAccountCreate` are supported.

[API Spec](https://developer.sailpoint.com/docs/api/update-human-account-subtype-config-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | subtype_id | **str** | True  | ID of the human account subtype.
 Body  | json_patch_operation | [**[]JsonPatchOperation**](../models/json-patch-operation) | True  | JSON Patch operations under `/humanAccountCreate`, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtypeConfig**](../models/human-account-subtype-config)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Updated account-create configuration of the human account subtype. | HumanAccountSubtypeConfig |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json-patch+json
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype_config import HumanAccountSubtypeConfig
from sailpoint.human_account_subtypes.models.json_patch_operation import JsonPatchOperation
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    json_patch_operation = '''[{"op":"replace","path":"/humanAccountCreate/accountCreateEnabled","value":true}]''' # List[JsonPatchOperation] | JSON Patch operations under `/humanAccountCreate`, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Update human subtype config
        new_json_patch_operation = JsonPatchOperation.from_json(json_patch_operation)
        results = HumanAccountSubtypesApi(api_client).update_human_account_subtype_config_v2(subtype_id=subtype_id, json_patch_operation=new_json_patch_operation)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).update_human_account_subtype_config_v2(subtype_id, new_json_patch_operation, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->update_human_account_subtype_config_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->update_human_account_subtype_config_v2: %s\n" % e)
```



[[Back to top]](#) 

## update-human-account-subtype-provisioning-policy-v2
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
Update human subtype provisioning policy
Update the CREATE provisioning policy of a human account subtype with
[JSON Patch](https://tools.ietf.org/html/rfc6902) operations. Only `/name`, `/description` and `/fields` (and
paths under them) can be patched (**400** otherwise). The operations can be sent as
`application/json-patch+json` or `application/json`.

Returns **404** when the subtype has no policy, when the subtype is unknown or is not a human account subtype, or
when the experimental header is missing or human account subtype management is not enabled for the tenant.
Returns **409** when creating human accounts by subtype is not enabled for the tenant.

The caller needs `idn:source-subtypes:update`.


[API Spec](https://developer.sailpoint.com/docs/api/update-human-account-subtype-provisioning-policy-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | subtype_id | **str** | True  | ID of the human account subtype.
 Body  | json_patch_operation | [**[]JsonPatchOperation**](../models/json-patch-operation) | True  | JSON Patch operations on `/name`, `/description` or `/fields`, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtypeProvisioningPolicy**](../models/human-account-subtype-provisioning-policy)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Updated CREATE provisioning policy of the human account subtype. | HumanAccountSubtypeProvisioningPolicy |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
409 | Conflict - creating human accounts by subtype is not enabled for the tenant. | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json-patch+json, application/json
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype_provisioning_policy import HumanAccountSubtypeProvisioningPolicy
from sailpoint.human_account_subtypes.models.json_patch_operation import JsonPatchOperation
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    json_patch_operation = '''[{"op":"replace","path":"/description","value":"Updated contractor account create fields"}]''' # List[JsonPatchOperation] | JSON Patch operations on `/name`, `/description` or `/fields`, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Update human subtype provisioning policy
        new_json_patch_operation = JsonPatchOperation.from_json(json_patch_operation)
        results = HumanAccountSubtypesApi(api_client).update_human_account_subtype_provisioning_policy_v2(subtype_id=subtype_id, json_patch_operation=new_json_patch_operation)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).update_human_account_subtype_provisioning_policy_v2(subtype_id, new_json_patch_operation, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->update_human_account_subtype_provisioning_policy_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->update_human_account_subtype_provisioning_policy_v2: %s\n" % e)
```



[[Back to top]](#) 

## update-human-account-subtype-v2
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
Update a human account subtype
Update the display name or description of a human account subtype. Only replace operations on `/displayName` and `/description` are supported.

[API Spec](https://developer.sailpoint.com/docs/api/update-human-account-subtype-v-2)

### Parameters 

Param Type | Name | Data Type | Required  | Description
------------- | ------------- | ------------- | ------------- | ------------- 
Path   | source_id | **str** | True  | ID of the source.
Path   | subtype_id | **str** | True  | ID of the human account subtype.
 Body  | json_patch_operation | [**[]JsonPatchOperation**](../models/json-patch-operation) | True  | JSON Patch operations to apply to the subtype, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
   | x_sail_point_experimental | **str** |   (optional) (default to 'true') | Use this header to enable this experimental API.

### Return type
[**HumanAccountSubtype**](../models/human-account-subtype)

### Responses
Code | Description  | Data Type | Response headers |
------------- | ------------- | ------------- |------------------|
200 | Updated human account subtype. | HumanAccountSubtype |  -  |
400 | Client Error - Returned if the request body is invalid. | ErrorResponseDto |  -  |
401 | Unauthorized - Returned if there is no authorization header, or if the JWT token is expired. | ListHumanAccountSubtypesV2401Response |  -  |
403 | Forbidden - Returned if the user you are running as, doesn&#39;t have access to this end-point. | ErrorResponseDto |  -  |
404 | Not Found - returned if the request URL refers to a resource or object that does not exist | ErrorResponseDto |  -  |
429 | Too Many Requests - Returned in response to too many requests in a given period of time - rate limited. The Retry-After header in the response includes how long to wait before trying again. | ListHumanAccountSubtypesV2429Response |  -  |
500 | Internal Server Error - Returned if there is an unexpected error. | ErrorResponseDto |  -  |

### HTTP request headers
 - **Content-Type**: application/json-patch+json
 - **Accept**: application/json

### Example

```python
from sailpoint.human_account_subtypes.api.human_account_subtypes_api import HumanAccountSubtypesApi
from sailpoint.human_account_subtypes.api_client import ApiClient
from sailpoint.human_account_subtypes.models.human_account_subtype import HumanAccountSubtype
from sailpoint.human_account_subtypes.models.json_patch_operation import JsonPatchOperation
from sailpoint.configuration import Configuration
configuration = Configuration()

configuration.experimental = True

with ApiClient(configuration) as api_client:
    source_id = '6d0458373bec4b4b80460992b76016da' # str | ID of the source. # str | ID of the source.
    subtype_id = '38453251-6be2-5f8f-df93-5ce19e295838' # str | ID of the human account subtype. # str | ID of the human account subtype.
    json_patch_operation = '''[{"op":"replace","path":"/displayName","value":"Senior Contractor"}]''' # List[JsonPatchOperation] | JSON Patch operations to apply to the subtype, as defined by [RFC 6902](https://tools.ietf.org/html/rfc6902).
    x_sail_point_experimental = 'true' # str | Use this header to enable this experimental API. (optional) (default to 'true') # str | Use this header to enable this experimental API. (optional) (default to 'true')

    try:
        # Update a human account subtype
        new_json_patch_operation = JsonPatchOperation.from_json(json_patch_operation)
        results = HumanAccountSubtypesApi(api_client).update_human_account_subtype_v2(source_id=source_id, subtype_id=subtype_id, json_patch_operation=new_json_patch_operation)
        # Below is a request that includes all optional parameters
        # results = HumanAccountSubtypesApi(api_client).update_human_account_subtype_v2(source_id, subtype_id, new_json_patch_operation, x_sail_point_experimental)
        print("The response of HumanAccountSubtypesApi->update_human_account_subtype_v2:\n")
        print(results.model_dump_json(by_alias=True, indent=4))
    except Exception as e:
        print("Exception when calling HumanAccountSubtypesApi->update_human_account_subtype_v2: %s\n" % e)
```



[[Back to top]](#) 




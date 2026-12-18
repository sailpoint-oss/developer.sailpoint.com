# GetAuthUserV1401Response

# GetAuthUserV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.auth_users.models.get_auth_user_v1401_response import GetAuthUserV1401Response

get_auth_user_v1401_response = GetAuthUserV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


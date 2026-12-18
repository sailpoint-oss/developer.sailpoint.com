# QueryPasswordInfoV1401Response

# QueryPasswordInfoV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.password_management.models.query_password_info_v1401_response import QueryPasswordInfoV1401Response

query_password_info_v1401_response = QueryPasswordInfoV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


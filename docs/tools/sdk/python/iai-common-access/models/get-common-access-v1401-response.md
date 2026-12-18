# GetCommonAccessV1401Response

# GetCommonAccessV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.iai_common_access.models.get_common_access_v1401_response import GetCommonAccessV1401Response

get_common_access_v1401_response = GetCommonAccessV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


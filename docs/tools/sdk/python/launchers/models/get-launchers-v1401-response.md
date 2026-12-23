# GetLaunchersV1401Response

# GetLaunchersV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.launchers.models.get_launchers_v1401_response import GetLaunchersV1401Response

get_launchers_v1401_response = GetLaunchersV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


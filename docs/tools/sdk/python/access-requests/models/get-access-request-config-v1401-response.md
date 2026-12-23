# GetAccessRequestConfigV1401Response

# GetAccessRequestConfigV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.access_requests.models.get_access_request_config_v1401_response import GetAccessRequestConfigV1401Response

get_access_request_config_v1401_response = GetAccessRequestConfigV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


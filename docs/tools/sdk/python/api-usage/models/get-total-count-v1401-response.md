# GetTotalCountV1401Response

# GetTotalCountV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.api_usage.models.get_total_count_v1401_response import GetTotalCountV1401Response

get_total_count_v1401_response = GetTotalCountV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


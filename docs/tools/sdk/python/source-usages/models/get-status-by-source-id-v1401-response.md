# GetStatusBySourceIdV1401Response

# GetStatusBySourceIdV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.source_usages.models.get_status_by_source_id_v1401_response import GetStatusBySourceIdV1401Response

get_status_by_source_id_v1401_response = GetStatusBySourceIdV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


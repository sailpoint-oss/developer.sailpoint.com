# GetObjectMappingsV1401Response

# GetObjectMappingsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.configuration_hub.models.get_object_mappings_v1401_response import GetObjectMappingsV1401Response

get_object_mappings_v1401_response = GetObjectMappingsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


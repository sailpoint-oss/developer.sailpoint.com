# ListRequestableObjectsV1401Response

# ListRequestableObjectsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.requestable_objects.models.list_requestable_objects_v1401_response import ListRequestableObjectsV1401Response

list_requestable_objects_v1401_response = ListRequestableObjectsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


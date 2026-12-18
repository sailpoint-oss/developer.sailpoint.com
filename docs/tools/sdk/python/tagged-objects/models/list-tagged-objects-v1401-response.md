# ListTaggedObjectsV1401Response

# ListTaggedObjectsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.tagged_objects.models.list_tagged_objects_v1401_response import ListTaggedObjectsV1401Response

list_tagged_objects_v1401_response = ListTaggedObjectsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


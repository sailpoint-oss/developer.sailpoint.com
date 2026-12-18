# ListTransformsV1401Response

# ListTransformsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.transforms.models.list_transforms_v1401_response import ListTransformsV1401Response

list_transforms_v1401_response = ListTransformsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


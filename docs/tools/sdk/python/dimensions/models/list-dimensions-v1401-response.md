# ListDimensionsV1401Response

# ListDimensionsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.dimensions.models.list_dimensions_v1401_response import ListDimensionsV1401Response

list_dimensions_v1401_response = ListDimensionsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


# ListSavedSearchesV1401Response

# ListSavedSearchesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.saved_search.models.list_saved_searches_v1401_response import ListSavedSearchesV1401Response

list_saved_searches_v1401_response = ListSavedSearchesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


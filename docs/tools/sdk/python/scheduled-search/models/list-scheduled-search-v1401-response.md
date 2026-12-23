# ListScheduledSearchV1401Response

# ListScheduledSearchV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.scheduled_search.models.list_scheduled_search_v1401_response import ListScheduledSearchV1401Response

list_scheduled_search_v1401_response = ListScheduledSearchV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


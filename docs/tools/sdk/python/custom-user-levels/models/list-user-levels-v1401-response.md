# ListUserLevelsV1401Response

# ListUserLevelsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.custom_user_levels.models.list_user_levels_v1401_response import ListUserLevelsV1401Response

list_user_levels_v1401_response = ListUserLevelsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


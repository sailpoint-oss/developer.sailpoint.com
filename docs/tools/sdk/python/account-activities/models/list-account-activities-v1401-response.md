# ListAccountActivitiesV1401Response

# ListAccountActivitiesV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.account_activities.models.list_account_activities_v1401_response import ListAccountActivitiesV1401Response

list_account_activities_v1401_response = ListAccountActivitiesV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


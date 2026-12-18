# GetTaskStatusV1401Response

# GetTaskStatusV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.task_management.models.get_task_status_v1401_response import GetTaskStatusV1401Response

get_task_status_v1401_response = GetTaskStatusV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


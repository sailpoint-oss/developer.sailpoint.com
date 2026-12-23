# ListWorkflowsV1401Response

# ListWorkflowsV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.list_workflows_v1401_response import ListWorkflowsV1401Response

list_workflows_v1401_response = ListWorkflowsV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


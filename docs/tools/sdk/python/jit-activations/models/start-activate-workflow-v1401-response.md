# StartActivateWorkflowV1401Response

# StartActivateWorkflowV1401Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**error** | **object** | A message describing the error | [optional] 
**error_description** | **str** | A longer description of the error, returned by some services. | [optional] 
\}

## Example

```python
from sailpoint.jit_activations.models.start_activate_workflow_v1401_response import StartActivateWorkflowV1401Response

start_activate_workflow_v1401_response = StartActivateWorkflowV1401Response(
error=JWT validation failed: JWT is expired,
error_description='Full authentication is required to access this resource'
)

```
[[Back to top]](#) 


# WorkflowValidationError

# WorkflowValidationError

Error body that the workflow service returns with status 400 when the workflow (its name, trigger or steps) is not valid. It is different from the standard error body.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** | Summary of the validation error. | [optional] 
**details** | **map[string]object** | More information about the error. The keys depend on the error; for errors in steps, each value describes the step and its error. | [optional] 
**step** | **str** | Name of the workflow step that has the error, if the error is about one step. | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.workflow_validation_error import WorkflowValidationError

workflow_validation_error = WorkflowValidationError(
message='Workflow name already exists',
details={"name":"Send Email"},
step='Send Email'
)

```
[[Back to top]](#) 


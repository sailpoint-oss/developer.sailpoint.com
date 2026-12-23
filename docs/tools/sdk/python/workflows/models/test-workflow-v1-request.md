# TestWorkflowV1Request

# TestWorkflowV1Request


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**input** | **object** | The test input for the workflow. It should resemble the payload that the trigger sends. It is optional; without it, the workflow runs with no trigger input. | [optional] 
**options** | [**TestWorkflowV1RequestOptions**](test-workflow-v1-request-options) |  | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.test_workflow_v1_request import TestWorkflowV1Request

test_workflow_v1_request = TestWorkflowV1Request(
input=None,
options={"simulated":{"Send Email":{"output":{}}}}
)

```
[[Back to top]](#) 


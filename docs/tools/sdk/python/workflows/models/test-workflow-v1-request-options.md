# TestWorkflowV1RequestOptions

# TestWorkflowV1RequestOptions

Simulation options. `simulated` maps a step name to the output that the step returns instead of running, for steps that support simulation.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**simulated** | [**map[string]TestWorkflowV1RequestOptionsSimulatedValue**](test-workflow-v1-request-options-simulated-value) |  | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.test_workflow_v1_request_options import TestWorkflowV1RequestOptions

test_workflow_v1_request_options = TestWorkflowV1RequestOptions(
simulated={
                    'key' : sailpoint.workflows.models.test_workflow_v1_request_options_simulated_value.testWorkflowV1_request_options_simulated_value(
                        output = null, )
                    }
)

```
[[Back to top]](#) 


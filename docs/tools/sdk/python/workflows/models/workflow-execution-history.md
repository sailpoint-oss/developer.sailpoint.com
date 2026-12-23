# WorkflowExecutionHistory

# WorkflowExecutionHistory


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**definition** | [**WorkflowDefinition**](workflow-definition) |  | [optional] 
**history** | [**[]WorkflowExecutionEvent**](workflow-execution-event) | List of workflow execution events for the given workflow execution | [optional] 
**trigger** | [**WorkflowTrigger**](workflow-trigger) |  | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.workflow_execution_history import WorkflowExecutionHistory

workflow_execution_history = WorkflowExecutionHistory(
definition=sailpoint.workflows.models.workflow_definition.WorkflowDefinition(
                    start = 'Send Email Test', 
                    steps = {"Send Email":{"actionId":"sp:send-email","attributes":{"body":"This is a test","from":"sailpoint@sailpoint.com","recipientId.$":"$.identity.id","subject":"test"},"nextStep":"success","selectResult":null,"type":"ACTION"},"success":{"type":"success"}}, ),
history=[
                    sailpoint.workflows.models.workflow_execution_event.WorkflowExecutionEvent(
                        type = 'WorkflowTaskScheduled', 
                        timestamp = '2022-02-07T20:13:31.640618296Z', 
                        attributes = {}, )
                    ],
trigger=sailpoint.workflows.models.workflow_trigger.WorkflowTrigger(
                    type = 'EVENT', 
                    display_name = '', 
                    mode = 'advanced', 
                    attributes = sailpoint.workflows.models.attributes.attributes(), )
)

```
[[Back to top]](#) 


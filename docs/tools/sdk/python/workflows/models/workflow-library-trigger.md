# WorkflowLibraryTrigger

# WorkflowLibraryTrigger


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Trigger ID. This is a static namespaced ID for the trigger. | [optional] 
**type** |  **Enum** [  'EVENT',    'SCHEDULED',    'EXTERNAL',    'AccessRequestTrigger',    'INTERNAL' ] | Trigger type | [optional] 
**deprecated** | **bool** | Whether the trigger is deprecated. | [optional] [default to False]
**deprecated_by** | **datetime** | Date the trigger was deprecated, if applicable. | [optional] 
**is_simulation_enabled** | **bool** | Whether the trigger can be simulated. | [optional] [default to False]
**output_schema** | **object** | Example output schema | [optional] 
**name** | **str** | Trigger Name | [optional] 
**description** | **str** | Trigger Description | [optional] 
**is_dynamic_schema** | **bool** | Determines whether the dynamic output schema is returned in place of the action's output schema. The dynamic schema lists non-static properties, like properties of a workflow form where each form has different fields. These will be provided dynamically based on available form fields. | [optional] [default to False]
**input_example** | **object** | Example trigger payload if applicable | [optional] 
**input_schema** | **map[string]object** | JSON schema of the trigger payload, if the trigger defines one. | [optional] 
**output_example** | **map[string]object** | Example of the output that an `INTERNAL` trigger expects from the workflow, if applicable. | [optional] 
**output_translation_rules** | [**map[string]WorkflowLibraryTriggerOutputTranslationRulesValue**](workflow-library-trigger-output-translation-rules-value) | For `INTERNAL` triggers, maps each output field of the trigger to the action and the path in the action's output that it is taken from. | [optional] 
**required_actions** | [**[]WorkflowLibraryTriggerRequiredActionsInner**](workflow-library-trigger-required-actions-inner) | For `INTERNAL` triggers, the actions that the workflow must contain. | [optional] 
**form_fields** | [**[]WorkflowLibraryFormFields**](workflow-library-form-fields) | One or more inputs that the trigger accepts | [optional] 
**filter_mode** | **[]str** | Modes that the trigger uses, however no filterMode means the trigger is not filtered | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.workflow_library_trigger import WorkflowLibraryTrigger

workflow_library_trigger = WorkflowLibraryTrigger(
id='idn:identity-attributes-changed',
type='EVENT',
deprecated=False,
deprecated_by='2023-01-01T00:00Z',
is_simulation_enabled=False,
output_schema={},
name='Identity Attributes Changed',
description='One or more identity attributes changed.',
is_dynamic_schema=False,
input_example={"changes":[{"attribute":"department","newValue":"marketing","oldValue":"sales"},{"attribute":"manager","newValue":{"id":"ee769173319b41d19ccec6c235423236c","name":"mean.guy","type":"IDENTITY"},"oldValue":{"id":"ee769173319b41d19ccec6c235423237b","name":"nice.guy","type":"IDENTITY"}},{"attribute":"email","newValue":"john.doe@gmail.com","oldValue":"john.doe@hotmail.com"}],"identity":{"id":"ee769173319b41d19ccec6cea52f237b","name":"john.doe","type":"IDENTITY"}},
input_schema={"type":"object","properties":{"requestId":{"type":"string"}}},
output_example={"output":{"approvedBy":[{"id":"327fc9ce7ae04ce2a306642f4a6cb3c7","name":"SailPoint Support","type":"IDENTITY"}]}},
output_translation_rules={"approvedBy":{"actionId":"sp:generic-approval","path":"approvedBy"}},
required_actions=[{"id":"sp:generic-approval","version":1}],
form_fields=[],
filter_mode=["basic","advanced"]
)

```
[[Back to top]](#) 


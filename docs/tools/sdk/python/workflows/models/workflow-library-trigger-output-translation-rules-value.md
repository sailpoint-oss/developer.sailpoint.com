# WorkflowLibraryTriggerOutputTranslationRulesValue

# WorkflowLibraryTriggerOutputTranslationRulesValue


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**action_id** | **str** | ID of the action whose output is used. | [optional] 
**path** | **str** | Path of the value in the action's output. | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.workflow_library_trigger_output_translation_rules_value import WorkflowLibraryTriggerOutputTranslationRulesValue

workflow_library_trigger_output_translation_rules_value = WorkflowLibraryTriggerOutputTranslationRulesValue(
action_id='sp:generic-approval',
path='approvedBy'
)

```
[[Back to top]](#) 


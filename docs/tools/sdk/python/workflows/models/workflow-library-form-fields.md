# WorkflowLibraryFormFields

# WorkflowLibraryFormFields


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**description** | **str** | Description of the form field | [optional] 
**help_text** | **str** | Describes the form field in the UI | [optional] 
**label** | **str** | A human readable name for this form field in the UI | [optional] 
**name** | **str** | The name of the input attribute | [optional] 
**required** | **bool** | Denotes if this field is a required attribute | [optional] [default to False]
**type** | **str** | The type of the form field. The list of types is defined by the workflow library data and grows over time. Known values include `text`, `textarea`, `boolean`, `email`, `url`, `number`, `json`, `checkbox`, `jsonpath`, `select`, `multiType`, `duration`, `toggle`, `formPicker`, `identityPicker`, `governanceGroupPicker`, `string`, `object`, `array`, `secret`, `keyValuePairs`, `sensitiveKeyValuePairs`, `emailPicker`, `advancedToggle`, `variableCreator`, `variableUpdater`, `htmlEditor`, `conditionBuilder`, `resultSelector`, `date`, `pagInstancePicker` and `pagCommandPicker`. | [optional] 
**placeholder** | **str** | Placeholder text that the UI shows in the empty form field. | [optional] 
**default** | **object** | Default value of the form field. Its type depends on the form field type. | [optional] 
**value_only** | **bool** | Whether the field only accepts a literal value (and not a JSONPath expression). | [optional] [default to False]
**checkbox_label** | **str** | Label that the UI shows next to a `checkbox` form field. | [optional] 
**options** | **[]Dict[str, object]** | The choices of a `select` or `multiType` form field. Each choice has a `label` and a `value` (or a `name` and `subfields` for `multiType`). | [optional] 
**config** | **map[string]object** | Extra UI configuration of the form field, such as the subfields of an `advancedToggle` field. | [optional] 
**dynamic_config** | **map[string]object** | Configuration that the UI uses to load the choices of the form field from an API, such as the service, method and path of the request. | [optional] 
\}

## Example

```python
from sailpoint.workflows.models.workflow_library_form_fields import WorkflowLibraryFormFields

workflow_library_form_fields = WorkflowLibraryFormFields(
description='First value to compare',
help_text='The name to give to this certification campaign.',
label='Campaign Name',
name='name',
required=False,
type='text',
placeholder='Enter a value',
default=false,
value_only=True,
checkbox_label='Send to all recipients',
options=[{"label":"Low","value":"LOW"},{"label":"High","value":"HIGH"}],
config={"advancedSubfields":[{"helpText":"A JSONPath expression to limit the conditions under which this trigger starts the workflow.","label":"Filter","name":"filter","required":false,"type":"jsonpath"}]},
dynamic_config={"method":"GET","path":"connector-instances","service":"sp-connect"}
)

```
[[Back to top]](#) 


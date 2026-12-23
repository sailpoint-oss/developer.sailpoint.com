# WorkflowLibraryFormFields

# WorkflowLibraryFormFields

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Description** | **String** | Description of the form field | [optional] 
**HelpText** | **String** | Describes the form field in the UI | [optional] 
**Label** | **String** | A human readable name for this form field in the UI | [optional] 
**Name** | **String** | The name of the input attribute | [optional] 
**Required** | **Boolean** | Denotes if this field is a required attribute | [optional] [default to $false]
**Type** | **String** | The type of the form field. The list of types is defined by the workflow library data and grows over time. Known values include `text`, `textarea`, `boolean`, `email`, `url`, `number`, `json`, `checkbox`, `jsonpath`, `select`, `multiType`, `duration`, `toggle`, `formPicker`, `identityPicker`, `governanceGroupPicker`, `string`, `object`, `array`, `secret`, `keyValuePairs`, `sensitiveKeyValuePairs`, `emailPicker`, `advancedToggle`, `variableCreator`, `variableUpdater`, `htmlEditor`, `conditionBuilder`, `resultSelector`, `date`, `pagInstancePicker` and `pagCommandPicker`. | [optional] 
**Placeholder** | **String** | Placeholder text that the UI shows in the empty form field. | [optional] 
**Default** | **AnyType** | Default value of the form field. Its type depends on the form field type. | [optional] 
**ValueOnly** | **Boolean** | Whether the field only accepts a literal value (and not a JSONPath expression). | [optional] [default to $false]
**CheckboxLabel** | **String** | Label that the UI shows next to a `checkbox` form field. | [optional] 
**Options** | **[]System.Collections.Hashtable** | The choices of a `select` or `multiType` form field. Each choice has a `label` and a `value` (or a `name` and `subfields` for `multiType`). | [optional] 
**Config** | **map[string]AnyType** | Extra UI configuration of the form field, such as the subfields of an `advancedToggle` field. | [optional] 
**DynamicConfig** | **map[string]AnyType** | Configuration that the UI uses to load the choices of the form field from an API, such as the service, method and path of the request. | [optional] 

## Examples

- Prepare the resource
```powershell
$WorkflowLibraryFormFields = Initialize-WorkflowLibraryFormFields  -Description First value to compare `
 -HelpText The name to give to this certification campaign. `
 -Label Campaign Name `
 -Name name `
 -Required false `
 -Type text `
 -Placeholder Enter a value `
 -Default false `
 -ValueOnly true `
 -CheckboxLabel Send to all recipients `
 -Options [{"label":"Low","value":"LOW"},{"label":"High","value":"HIGH"}] `
 -Config {"advancedSubfields":[{"helpText":"A JSONPath expression to limit the conditions under which this trigger starts the workflow.","label":"Filter","name":"filter","required":false,"type":"jsonpath"}]} `
 -DynamicConfig {"method":"GET","path":"connector-instances","service":"sp-connect"}
```

- Convert the resource to JSON
```powershell
$WorkflowLibraryFormFields | ConvertTo-JSON
```


[[Back to top]](#) 


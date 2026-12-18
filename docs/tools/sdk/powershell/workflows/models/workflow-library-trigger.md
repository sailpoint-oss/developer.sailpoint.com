# WorkflowLibraryTrigger

# WorkflowLibraryTrigger

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Trigger ID. This is a static namespaced ID for the trigger. | [optional] 
**Type** |  **Enum** [  "EVENT",    "SCHEDULED",    "EXTERNAL",    "AccessRequestTrigger",    "INTERNAL" ] | Trigger type | [optional] 
**Deprecated** | **Boolean** | Whether the trigger is deprecated. | [optional] [default to $false]
**DeprecatedBy** | **System.DateTime** | Date the trigger was deprecated, if applicable. | [optional] 
**IsSimulationEnabled** | **Boolean** | Whether the trigger can be simulated. | [optional] [default to $false]
**OutputSchema** | **SystemCollectionsHashtable** | Example output schema | [optional] 
**Name** | **String** | Trigger Name | [optional] 
**Description** | **String** | Trigger Description | [optional] 
**IsDynamicSchema** | **Boolean** | Determines whether the dynamic output schema is returned in place of the action's output schema. The dynamic schema lists non-static properties, like properties of a workflow form where each form has different fields. These will be provided dynamically based on available form fields. | [optional] [default to $false]
**InputExample** | **SystemCollectionsHashtable** | Example trigger payload if applicable | [optional] 
**InputSchema** | **map[string]AnyType** | JSON schema of the trigger payload, if the trigger defines one. | [optional] 
**OutputExample** | **map[string]AnyType** | Example of the output that an `INTERNAL` trigger expects from the workflow, if applicable. | [optional] 
**OutputTranslationRules** | [**map[string]WorkflowLibraryTriggerOutputTranslationRulesValue**](workflow-library-trigger-output-translation-rules-value) | For `INTERNAL` triggers, maps each output field of the trigger to the action and the path in the action's output that it is taken from. | [optional] 
**RequiredActions** | [**[]WorkflowLibraryTriggerRequiredActionsInner**](workflow-library-trigger-required-actions-inner) | For `INTERNAL` triggers, the actions that the workflow must contain. | [optional] 
**FormFields** | [**[]WorkflowLibraryFormFields**](workflow-library-form-fields) | One or more inputs that the trigger accepts | [optional] 
**FilterMode** | **[]String** | Modes that the trigger uses, however no filterMode means the trigger is not filtered | [optional] 

## Examples

- Prepare the resource
```powershell
$WorkflowLibraryTrigger = Initialize-WorkflowLibraryTrigger  -Id idn:identity-attributes-changed `
 -Type EVENT `
 -Deprecated false `
 -DeprecatedBy 2023-01-01T00:00Z `
 -IsSimulationEnabled false `
 -OutputSchema {} `
 -Name Identity Attributes Changed `
 -Description One or more identity attributes changed. `
 -IsDynamicSchema false `
 -InputExample {"changes":[{"attribute":"department","newValue":"marketing","oldValue":"sales"},{"attribute":"manager","newValue":{"id":"ee769173319b41d19ccec6c235423236c","name":"mean.guy","type":"IDENTITY"},"oldValue":{"id":"ee769173319b41d19ccec6c235423237b","name":"nice.guy","type":"IDENTITY"}},{"attribute":"email","newValue":"john.doe@gmail.com","oldValue":"john.doe@hotmail.com"}],"identity":{"id":"ee769173319b41d19ccec6cea52f237b","name":"john.doe","type":"IDENTITY"}} `
 -InputSchema {"type":"object","properties":{"requestId":{"type":"string"}}} `
 -OutputExample {"output":{"approvedBy":[{"id":"327fc9ce7ae04ce2a306642f4a6cb3c7","name":"SailPoint Support","type":"IDENTITY"}]}} `
 -OutputTranslationRules {"approvedBy":{"actionId":"sp:generic-approval","path":"approvedBy"}} `
 -RequiredActions [{"id":"sp:generic-approval","version":1}] `
 -FormFields [] `
 -FilterMode ["basic","advanced"]
```

- Convert the resource to JSON
```powershell
$WorkflowLibraryTrigger | ConvertTo-JSON
```


[[Back to top]](#) 


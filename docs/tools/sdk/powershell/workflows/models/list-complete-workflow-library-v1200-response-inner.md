# ListCompleteWorkflowLibraryV1200ResponseInner

# ListCompleteWorkflowLibraryV1200ResponseInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Operator ID. | [optional] 
**Name** | **String** | Operator friendly name | [optional] 
**Type** | **String** | Operator type | [optional] 
**Description** | **String** | Description of the operator | [optional] 
**FormFields** | [**[]WorkflowLibraryFormFields**](workflow-library-form-fields) | One or more inputs that the operator accepts | [optional] 
**ExampleOutput** | [**WorkflowLibraryActionExampleOutput**](workflow-library-action-example-output) |  | [optional] 
**Deprecated** | **Boolean** |  | [optional] 
**DeprecatedBy** | **System.DateTime** |  | [optional] 
**VersionNumber** | **Int32** | Version number | [optional] 
**IsSimulationEnabled** | **Boolean** |  | [optional] 
**IsDynamicSchema** | **Boolean** | Determines whether the dynamic output schema is returned in place of the action's output schema. The dynamic schema lists non-static properties, like properties of a workflow form where each form has different fields. These will be provided dynamically based on available form fields. | [optional] 
**OutputSchema** | **SystemCollectionsHashtable** | Example output schema | [optional] 
**InputExample** | **SystemCollectionsHashtable** | Example trigger payload if applicable | [optional] 
**InputSchema** | **map[string]AnyType** | JSON schema of the trigger payload, if the trigger defines one. | [optional] 
**OutputExample** | **map[string]AnyType** | Example of the output that an `INTERNAL` trigger expects from the workflow, if applicable. | [optional] 
**OutputTranslationRules** | [**map[string]WorkflowLibraryTriggerOutputTranslationRulesValue**](workflow-library-trigger-output-translation-rules-value) | For `INTERNAL` triggers, maps each output field of the trigger to the action and the path in the action's output that it is taken from. | [optional] 
**RequiredActions** | [**[]WorkflowLibraryTriggerRequiredActionsInner**](workflow-library-trigger-required-actions-inner) | For `INTERNAL` triggers, the actions that the workflow must contain. | [optional] 
**FilterMode** | **[]String** | Modes that the trigger uses, however no filterMode means the trigger is not filtered | [optional] 

## Examples

- Prepare the resource
```powershell
$ListCompleteWorkflowLibraryV1200ResponseInner = Initialize-ListCompleteWorkflowLibraryV1200ResponseInner  -Id sp:compare-boolean `
 -Name Compare Boolean Values `
 -Type OPERATOR `
 -Description Compare two boolean values and decide what happens based on the result. `
 -FormFields [{description=Enter the JSONPath to a value from the input to compare to Variable B., helpText=, label=Variable A, name=variableA.$, required=true, type=text}, {helpText=Select an operation., label=Operation, name=operator, options=[{label=Equals, value=BooleanEquals}], required=true, type=select}, {description=Enter the JSONPath to a value from the input to compare to Variable A., helpText=, label=Variable B, name=variableB.$, required=false, type=text}, {description=Enter True or False., helpText=, label=Variable B, name=variableB, required=false, type=text}] `
 -ExampleOutput null `
 -Deprecated null `
 -DeprecatedBy null `
 -VersionNumber null `
 -IsSimulationEnabled null `
 -IsDynamicSchema false `
 -OutputSchema {} `
 -InputExample {changes=[{attribute=department, newValue=marketing, oldValue=sales}, {attribute=manager, newValue={id=ee769173319b41d19ccec6c235423236c, name=mean.guy, type=IDENTITY}, oldValue={id=ee769173319b41d19ccec6c235423237b, name=nice.guy, type=IDENTITY}}, {attribute=email, newValue=john.doe@gmail.com, oldValue=john.doe@hotmail.com}], identity={id=ee769173319b41d19ccec6cea52f237b, name=john.doe, type=IDENTITY}} `
 -InputSchema {type=object, properties={requestId={type=string}}} `
 -OutputExample {output={approvedBy=[{id=327fc9ce7ae04ce2a306642f4a6cb3c7, name=SailPoint Support, type=IDENTITY}]}} `
 -OutputTranslationRules {approvedBy={actionId=sp:generic-approval, path=approvedBy}} `
 -RequiredActions [{id=sp:generic-approval, version=1}] `
 -FilterMode [basic, advanced]
```

- Convert the resource to JSON
```powershell
$ListCompleteWorkflowLibraryV1200ResponseInner | ConvertTo-JSON
```


[[Back to top]](#) 


# WorkflowLibraryTriggerOutputTranslationRulesValue

# WorkflowLibraryTriggerOutputTranslationRulesValue

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ActionId** | **String** | ID of the action whose output is used. | [optional] 
**Path** | **String** | Path of the value in the action's output. | [optional] 

## Examples

- Prepare the resource
```powershell
$WorkflowLibraryTriggerOutputTranslationRulesValue = Initialize-WorkflowLibraryTriggerOutputTranslationRulesValue  -ActionId sp:generic-approval `
 -Path approvedBy
```

- Convert the resource to JSON
```powershell
$WorkflowLibraryTriggerOutputTranslationRulesValue | ConvertTo-JSON
```


[[Back to top]](#) 


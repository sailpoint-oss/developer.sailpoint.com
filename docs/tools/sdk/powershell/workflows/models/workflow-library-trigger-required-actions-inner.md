# WorkflowLibraryTriggerRequiredActionsInner

# WorkflowLibraryTriggerRequiredActionsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Action ID. | [optional] 
**Version** | **Int32** | Action version. | [optional] 

## Examples

- Prepare the resource
```powershell
$WorkflowLibraryTriggerRequiredActionsInner = Initialize-WorkflowLibraryTriggerRequiredActionsInner  -Id sp:generic-approval `
 -Version 1
```

- Convert the resource to JSON
```powershell
$WorkflowLibraryTriggerRequiredActionsInner | ConvertTo-JSON
```


[[Back to top]](#) 


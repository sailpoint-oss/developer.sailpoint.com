# WorkflowTrigger

# WorkflowTrigger

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "EVENT",    "EXTERNAL",    "SCHEDULED",    "AccessRequestTrigger",    "" ] | The trigger type. `AccessRequestTrigger` is used by workflows that are attached to access requests. | [required]
**DisplayName** | **String** | The trigger display name | [optional] 
**Mode** |  **Enum** [  "basic",    "advanced" ] | Mode used by the trigger. | [optional] 
**Attributes** | [**WorkflowTriggerAttributes**](workflow-trigger-attributes) |  | [required]

## Examples

- Prepare the resource
```powershell
$WorkflowTrigger = Initialize-WorkflowTrigger  -Type EVENT `
 -DisplayName null `
 -Mode advanced `
 -Attributes null
```

- Convert the resource to JSON
```powershell
$WorkflowTrigger | ConvertTo-JSON
```


[[Back to top]](#) 


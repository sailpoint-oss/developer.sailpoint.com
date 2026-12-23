# SubscriptionWorkflowConfig

# SubscriptionWorkflowConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**WorkflowId** | **String** | ID of the workflow that the trigger invokes. | [required]

## Examples

- Prepare the resource
```powershell
$SubscriptionWorkflowConfig = Initialize-SubscriptionWorkflowConfig  -WorkflowId 0e6a1e3a-6b8d-4f4b-9b7c-2c4e8a3f1d2a
```

- Convert the resource to JSON
```powershell
$SubscriptionWorkflowConfig | ConvertTo-JSON
```


[[Back to top]](#) 


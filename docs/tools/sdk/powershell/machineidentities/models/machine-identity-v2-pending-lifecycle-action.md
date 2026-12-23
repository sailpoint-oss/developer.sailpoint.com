# MachineIdentityV2PendingLifecycleAction

# MachineIdentityV2PendingLifecycleAction

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**RequestId** | **String** | ID of the lifecycle action request. | [optional] 
**Status** | **String** | Status of the lifecycle action request. | [optional] 
**Action** | **String** | The lifecycle action that is in progress. | [optional] 

## Examples

- Prepare the resource
```powershell
$MachineIdentityV2PendingLifecycleAction = Initialize-MachineIdentityV2PendingLifecycleAction  -RequestId 8fc9a1e8-3f17-4a69-983f-bc9ca202f675 `
 -Status PROVISIONING `
 -Action BLOCK
```

- Convert the resource to JSON
```powershell
$MachineIdentityV2PendingLifecycleAction | ConvertTo-JSON
```


[[Back to top]](#) 


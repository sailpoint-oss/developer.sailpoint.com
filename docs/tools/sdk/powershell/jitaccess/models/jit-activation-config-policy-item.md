# JITActivationConfigPolicyItem

# JITActivationConfigPolicyItem

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "policy" ] | Config kind. This entry is the policy configuration. | [required]
**Config** | [**JITActivationConfigResponse**](jit-activation-config-response) |  | [required]

## Examples

- Prepare the resource
```powershell
$JITActivationConfigPolicyItem = Initialize-JITActivationConfigPolicyItem  -Type policy `
 -Config null
```

- Convert the resource to JSON
```powershell
$JITActivationConfigPolicyItem | ConvertTo-JSON
```


[[Back to top]](#) 


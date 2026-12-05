# JITActivationConfigListInner

# JITActivationConfigListInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "policy",    "ticket",    "notification" ] | Config kind. This entry is the policy configuration. | [required]
**Config** | [**[]JITNotificationConfig**](jit-notification-config) |  | [required]

## Examples

- Prepare the resource
```powershell
$JITActivationConfigListInner = Initialize-JITActivationConfigListInner  -Type policy `
 -Config null
```

- Convert the resource to JSON
```powershell
$JITActivationConfigListInner | ConvertTo-JSON
```


[[Back to top]](#) 


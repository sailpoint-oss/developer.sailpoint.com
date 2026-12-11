# JITActivationConfigNotificationItem

# JITActivationConfigNotificationItem

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "notification" ] | Config kind. This entry is the notification configuration. | [required]
**Config** | [**[]JITNotificationConfig**](jit-notification-config) |  | [required]

## Examples

- Prepare the resource
```powershell
$JITActivationConfigNotificationItem = Initialize-JITActivationConfigNotificationItem  -Type notification `
 -Config null
```

- Convert the resource to JSON
```powershell
$JITActivationConfigNotificationItem | ConvertTo-JSON
```


[[Back to top]](#) 


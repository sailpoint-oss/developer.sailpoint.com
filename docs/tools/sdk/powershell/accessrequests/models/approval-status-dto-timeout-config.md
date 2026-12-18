# ApprovalStatusDtoTimeoutConfig

# ApprovalStatusDtoTimeoutConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Enabled** | **Boolean** | Indicates if timeout is enabled. | [optional] [default to $false]
**DaysUntilTimeout** | **Int64** | Number of days until the approval request times out. | [optional] 
**TimeoutResult** | **String** | Result of the approval when it times out. | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalStatusDtoTimeoutConfig = Initialize-ApprovalStatusDtoTimeoutConfig  -Enabled true `
 -DaysUntilTimeout 2 `
 -TimeoutResult EXPIRED
```

- Convert the resource to JSON
```powershell
$ApprovalStatusDtoTimeoutConfig | ConvertTo-JSON
```


[[Back to top]](#) 


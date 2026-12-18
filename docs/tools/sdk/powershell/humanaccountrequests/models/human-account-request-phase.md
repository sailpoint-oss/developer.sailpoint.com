# HumanAccountRequestPhase

# HumanAccountRequestPhase

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** |  **Enum** [  "APPROVAL_PHASE",    "PROVISIONING_PHASE" ] | Phase of the request. | [optional] 
**State** |  **Enum** [  "NOT_STARTED",    "PENDING",    "CANCELLED",    "APPROVED",    "AUTO_APPROVED",    "REJECTED",    "EXPIRED",    "PASSED",    "FAILED",    "SKIPPED" ] | State of this phase. | [optional] 
**Started** | **System.DateTime** | Date and time this phase started. Null when the phase has not started. | [optional] [readonly] 
**Finished** | **System.DateTime** | Date and time this phase finished. Null when the phase has not finished. | [optional] [readonly] 

## Examples

- Prepare the resource
```powershell
$HumanAccountRequestPhase = Initialize-HumanAccountRequestPhase  -Name APPROVAL_PHASE `
 -State APPROVED `
 -Started 2026-11-01T10:16Z `
 -Finished 2026-11-01T11:00Z
```

- Convert the resource to JSON
```powershell
$HumanAccountRequestPhase | ConvertTo-JSON
```


[[Back to top]](#) 


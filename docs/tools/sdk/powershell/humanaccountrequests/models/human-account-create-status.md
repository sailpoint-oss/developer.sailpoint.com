# HumanAccountCreateStatus

# HumanAccountCreateStatus

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccountRequestId** | **String** | Id of the human account create request. | [optional] 
**RequestType** | **String** | Kind of account request. Human account creation is CREATE_HUMAN_ACCOUNT. | [optional] 
**CreatedAt** | **System.DateTime** | Date and time the request was created. | [optional] [readonly] 
**CompletedAt** | **System.DateTime** | Date and time the request completed. Null while the request is still in progress. | [optional] [readonly] 
**OverallStatus** |  **Enum** [  "PENDING",    "SUCCESS",    "WARNING",    "ERROR",    "TERMINATED",    "TEMPERROR" ] | Overall status of the request. PENDING while provisioning has not finished. Otherwise the tracking task completion status: SUCCESS, WARNING, ERROR, TERMINATED, or TEMPERROR. | [optional] 
**Requester** | [**HumanAccountCreateStatusRequester**](human-account-create-status-requester) |  | [optional] 
**ApprovalRequestId** | **String** | Id of the approval request. Null when the request has no approval. | [optional] 
**AccountRequestPhases** | [**[]HumanAccountRequestPhase**](human-account-request-phase) | Approval and provisioning phases of the request, in that order. | [optional] 
**ErrorDetails** | **String** | Error recorded on the request. Null when the request has no error. | [optional] 

## Examples

- Prepare the resource
```powershell
$HumanAccountCreateStatus = Initialize-HumanAccountCreateStatus  -AccountRequestId 2d81808474683da6017468693c260196 `
 -RequestType CREATE_HUMAN_ACCOUNT `
 -CreatedAt 2026-11-01T10:15:30Z `
 -CompletedAt 2026-11-01T11:05:01Z `
 -OverallStatus SUCCESS `
 -Requester null `
 -ApprovalRequestId 90a7b947-578b-4285-98dc-5d5d01c7b736 `
 -AccountRequestPhases [{"name":"APPROVAL_PHASE","state":"APPROVED","started":"2026-11-01T10:16:00Z","finished":"2026-11-01T11:00:00Z"},{"name":"PROVISIONING_PHASE","state":"PASSED","started":"2026-11-01T11:01:00Z","finished":"2026-11-01T11:05:00Z"}] `
 -ErrorDetails Provisioning failed for source 6d0458373bec4b4b80460992b76016da
```

- Convert the resource to JSON
```powershell
$HumanAccountCreateStatus | ConvertTo-JSON
```


[[Back to top]](#) 


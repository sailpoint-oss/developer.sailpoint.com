# ConnectorRuleDraftMetadata

# ConnectorRuleDraftMetadata

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**RequestType** |  **Enum** [  "CREATE",    "UPDATE" ] | Whether the change creates a new rule or updates an existing one. | [required]
**Status** |  **Enum** [  "PENDING_REVIEW",    "PENDING_APPROVAL",    "REVIEW_REJECTED",    "APPROVAL_REJECTED",    "APPROVAL_CANCELLED",    "APPROVAL_EXPIRED" ] | Status of the change. `PENDING_REVIEW` means the rule is being reviewed automatically and has not been sent to approvers yet. `PENDING_APPROVAL` means it is waiting for approvers. `REVIEW_REJECTED` means the automatic review rejected the rule, so it was not sent to approvers. `APPROVAL_REJECTED`, `APPROVAL_CANCELLED` and `APPROVAL_EXPIRED` mean the approval was rejected by an approver, cancelled, or expired before anyone approved it. In those four statuses the change is not applied and does not block the rule: the next create or update of the rule replaces it, and deleting the rule removes it. | [required]
**AuthorId** | **String** | The ID of the identity that submitted the change. | [optional] 
**Created** | **System.DateTime** | An ISO 8601 UTC timestamp when the change was submitted. | [required]
**Modified** | **System.DateTime** | An ISO 8601 UTC timestamp when the change was last modified. | [optional] 
**Approval** | [**ConnectorRuleDraftMetadataApproval**](connector-rule-draft-metadata-approval) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$ConnectorRuleDraftMetadata = Initialize-ConnectorRuleDraftMetadata  -RequestType UPDATE `
 -Status PENDING_APPROVAL `
 -AuthorId 2c9180848186a61001818726beaa057c `
 -Created 2026-12-08T15:59:23Z `
 -Modified 2026-12-08T15:59:23Z `
 -Approval null
```

- Convert the resource to JSON
```powershell
$ConnectorRuleDraftMetadata | ConvertTo-JSON
```


[[Back to top]](#) 


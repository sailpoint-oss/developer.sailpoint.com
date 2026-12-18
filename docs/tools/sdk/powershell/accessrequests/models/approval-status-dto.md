# ApprovalStatusDto

# ApprovalStatusDto

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ApprovalId** | **String** | Unique identifier for the approval. May be null; use the `approvalIds` list on the item status to get the populated approval IDs. | [optional] 
**Forwarded** | **Boolean** | True if the request for this item was forwarded from one owner to another. | [optional] [default to $false]
**ForwardHistory** | [**[]ApprovalForwardHistory**](approval-forward-history) | The history of approval forward action. | [optional] 
**OriginalOwner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**CurrentOwner** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**CurrentOwners** | [**[]ApprovalOwnerGroupReference**](approval-owner-group-reference) | Current owners of the work item, when it is assigned to several owners or owner groups. | [optional] 
**ReviewedBy** | [**IdentityReferenceWithEmail**](identity-reference-with-email) |  | [optional] 
**ReviewedByIdentities** | [**[]ApprovalDecisionReference**](approval-decision-reference) | Identities or groups that reviewed the item, with their decisions. | [optional] 
**Modified** | **System.DateTime** | Time at which item was modified. | [optional] 
**Status** | **ManualWorkItemState** |  | [optional] 
**Scheme** | **ApprovalScheme** |  | [optional] 
**ErrorMessages** | [**[]ErrorMessageDto**](error-message-dto) | If the request failed, includes any error messages that were generated. | [optional] 
**Comment** | **String** | Comment, if any, provided by the approver. | [optional] 
**ApproverComments** | [**[]ApprovalStatusDtoApproverCommentsInner**](approval-status-dto-approver-comments-inner) | Comments added by approvers on this approval step. | [optional] 
**StartDate** | **System.DateTime** | The date the access is scheduled to be provisioned (sunrise date), if one was requested. | [optional] 
**RemoveDate** | **System.DateTime** | The date the role or access profile or entitlement is no longer assigned to the specified identity. | [optional] 
**TimeoutConfig** | [**ApprovalStatusDtoTimeoutConfig**](approval-status-dto-timeout-config) |  | [optional] 
**ApprovalCriteria** | [**ApprovalStatusDtoApprovalCriteria**](approval-status-dto-approval-criteria) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$ApprovalStatusDto = Initialize-ApprovalStatusDto  -ApprovalId 2c9180877b2b6ea4017b2c545f971429 `
 -Forwarded false `
 -ForwardHistory null `
 -OriginalOwner null `
 -CurrentOwner null `
 -CurrentOwners null `
 -ReviewedBy null `
 -ReviewedByIdentities null `
 -Modified 2019-08-23T18:52:57.398Z `
 -Status null `
 -Scheme null `
 -ErrorMessages null `
 -Comment I approve this request `
 -ApproverComments null `
 -StartDate 2020-07-01T00:00Z `
 -RemoveDate 2020-07-11T00:00Z `
 -TimeoutConfig null `
 -ApprovalCriteria null
```

- Convert the resource to JSON
```powershell
$ApprovalStatusDto | ConvertTo-JSON
```


[[Back to top]](#) 

